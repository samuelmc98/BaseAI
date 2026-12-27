import os
import json
import logging
from typing import Dict, List, Optional, Any
from fastapi import FastAPI, Depends, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field, field_validator
from sqlalchemy.orm import Session
from dotenv import load_dotenv

from database import init_db, get_db, User, UserModuleProgress
from campus_backup import router as campus_router
from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    get_optional_user,
)
from tutor import ask_gemini_tutor
from security import (
    SecurityHeadersMiddleware,
    rate_limiter,
    get_client_ip,
    validate_password_strength,
)

load_dotenv()
init_db()

logger = logging.getLogger("baseia.api")

app = FastAPI(title="BaseIA API", version="1.2.0")
app.include_router(campus_router)

# 1. Cabeceras de seguridad HTTP
app.add_middleware(SecurityHeadersMiddleware)

# 2. CORS seguro (sin wildcard '*' si allow_credentials=True)
raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:5500,http://127.0.0.1:5500,http://localhost:8000")
origins = [o.strip() for o in raw_origins.split(",") if o.strip() and o.strip() not in ("*", "null")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


# ==================== ESQUEMAS PYDANTIC ====================
class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)

    @field_validator("password")
    @classmethod
    def check_password(cls, v: str) -> str:
        return validate_password_strength(v)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)


class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    plan: str
    selected_career: str


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class ProgressPayload(BaseModel):
    selected_career: str = Field(default="ai-engineer", max_length=50)
    study_seconds: int = Field(default=0, ge=0, le=10_000_000)
    notes: str = Field(default="", max_length=20_000)
    quiz_scores: Dict[str, int] = Field(default_factory=dict)
    exercises_done: Dict[str, bool] = Field(default_factory=dict)
    exercise_code: Dict[str, str] = Field(default_factory=dict)
    lab_projects: Dict[str, Any] = Field(default_factory=dict)


class TutorRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2500)
    mode: str = Field(default="Profesor", max_length=30)
    current_view: str = Field(default="academia", max_length=40)
    career_path: str = Field(default="ai-engineer", max_length=60)
    weak_modules: List[str] = Field(default_factory=list, max_length=20)


class TutorResponse(BaseModel):
    reply: str
    mode: str


# ==================== ENDPOINTS ====================
@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "BaseIA FastAPI", "version": "1.2.0"}


@app.post("/api/auth/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, request: Request, db: Session = Depends(get_db)):
    ip = get_client_ip(request)
    rate_limiter.check(f"register:{ip}", max_requests=5, window_seconds=300)

    existing = db.query(User).filter(User.email == payload.email.lower()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No se pudo completar el registro con ese correo.",
        )

    user = User(
        name=payload.name.strip(),
        email=payload.email.lower(),
        password_hash=hash_password(payload.password),
        plan="free",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id, user.email, user.plan)
    return AuthResponse(
        access_token=token,
        user=UserResponse(
            id=user.id,
            name=user.name,
            email=user.email,
            plan=user.plan,
            selected_career=user.selected_career,
        ),
    )


@app.post("/api/auth/login", response_model=AuthResponse)
def login(payload: LoginRequest, request: Request, db: Session = Depends(get_db)):
    ip = get_client_ip(request)
    rate_limiter.check(f"login:{ip}", max_requests=8, window_seconds=60)

    user = db.query(User).filter(User.email == payload.email.lower()).first()
    if not user or not verify_password(payload.password, user.password_hash):
        logger.warning("Intento de login fallido desde IP=%s", ip)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Correo o contraseña incorrectos.",
        )

    token = create_access_token(user.id, user.email, user.plan)
    return AuthResponse(
        access_token=token,
        user=UserResponse(
            id=user.id,
            name=user.name,
            email=user.email,
            plan=user.plan,
            selected_career=user.selected_career,
        ),
    )


@app.get("/api/auth/me", response_model=UserResponse)
def me(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=current_user.id,
        name=current_user.name,
        email=current_user.email,
        plan=current_user.plan,
        selected_career=current_user.selected_career,
    )


@app.get("/api/progress", response_model=ProgressPayload)
def get_progress(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(UserModuleProgress)
        .filter(UserModuleProgress.user_id == current_user.id)
        .all()
    )
    quiz_scores = {row.module_id: row.quiz_score for row in rows}
    return ProgressPayload(
        selected_career=current_user.selected_career or "ai-engineer",
        study_seconds=current_user.study_seconds or 0,
        notes=current_user.personal_notes or "",
        quiz_scores=quiz_scores,
        exercises_done=current_user.exercises_done or {},
        exercise_code=current_user.exercise_code or {},
        lab_projects=current_user.lab_projects or {},
    )


@app.put("/api/progress", response_model=ProgressPayload)
def update_progress(
    payload: ProgressPayload,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rate_limiter.check(f"progress:{current_user.id}", max_requests=30, window_seconds=60)

    # Protección contra payloads sobredimensionados (DoS en BBDD)
    serialized_size = len(json.dumps(payload.model_dump()).encode("utf-8"))
    if serialized_size > 150_000:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="El tamaño de los datos excede el límite permitido (150 KB).",
        )

    current_user.selected_career = payload.selected_career
    current_user.study_seconds = payload.study_seconds
    current_user.personal_notes = payload.notes
    current_user.exercises_done = payload.exercises_done
    current_user.exercise_code = payload.exercise_code
    current_user.lab_projects = payload.lab_projects

    for module_id, score in payload.quiz_scores.items():
        if len(module_id) > 20:
            continue
        clamped = max(0, min(100, int(score)))
        existing = (
            db.query(UserModuleProgress)
            .filter(
                UserModuleProgress.user_id == current_user.id,
                UserModuleProgress.module_id == module_id,
            )
            .first()
        )
        if existing:
            existing.quiz_score = clamped
        else:
            db.add(
                UserModuleProgress(
                    user_id=current_user.id,
                    module_id=module_id,
                    quiz_score=clamped,
                )
            )

    db.commit()
    db.refresh(current_user)
    return payload


@app.post("/api/tutor", response_model=TutorResponse)
def tutor_chat(
    payload: TutorRequest,
    request: Request,
    current_user: Optional[User] = Depends(get_optional_user),
):
    ip = get_client_ip(request)
    # Límite más estricto para usuarios anónimos/free (anti Denial of Wallet)
    if current_user and current_user.plan == "pro":
        rate_limiter.check(f"tutor:{current_user.id}", max_requests=20, window_seconds=60)
    else:
        rate_limiter.check(f"tutor:{ip}", max_requests=6, window_seconds=60)

    plan = current_user.plan if current_user else "free"
    try:
        reply = ask_gemini_tutor(
            message=payload.message,
            mode=payload.mode,
            current_view=payload.current_view,
            career_path=payload.career_path,
            weak_modules=payload.weak_modules,
            user_plan=plan,
        )
        return TutorResponse(reply=reply, mode=payload.mode)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception:
        # Nunca exponer trazas internas al cliente
        logger.exception("Error interno al consultar el Tutor IA")
        raise HTTPException(
            status_code=500,
            detail="Error interno al consultar el Tutor IA. Inténtalo de nuevo más tarde.",
        )
