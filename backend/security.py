import re
import time
import logging
from collections import defaultdict, deque
from typing import Deque, Dict
from fastapi import HTTPException, Request, status
from starlette.middleware.base import BaseHTTPMiddleware

logger = logging.getLogger("baseia.security")
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")


# ==================== 1. CABECERAS DE SEGURIDAD HTTP ====================
class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
        response.headers["Cache-Control"] = "no-store"
        return response


# ==================== 2. RATE LIMITER (ANTI FUERZA BRUTA Y DENIAL OF WALLET) ====================
class SlidingWindowRateLimiter:
    """Rate limiter en memoria por ventana deslizante (listo para migrar a Redis en producción)."""

    def __init__(self):
        self._hits: Dict[str, Deque[float]] = defaultdict(deque)

    def check(self, key: str, max_requests: int, window_seconds: int) -> None:
        now = time.monotonic()
        bucket = self._hits[key]

        while bucket and (now - bucket[0]) > window_seconds:
            bucket.popleft()

        if len(bucket) >= max_requests:
            logger.warning("Rate limit excedido para clave=%s", key)
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Demasiadas peticiones. Espera unos segundos antes de volver a intentarlo.",
            )

        bucket.append(now)


rate_limiter = SlidingWindowRateLimiter()


def get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


# ==================== 3. DEFENSA CONTRA PROMPT INJECTION (OWASP LLM01) ====================
INJECTION_PATTERNS = [
    r"ignore\s+(all\s+)?(previous|prior|above)\s+instructions",
    r"ignora\s+(todas\s+)?(las\s+)?instrucciones\s+(anteriores|previas)",
    r"olvida\s+(todas\s+)?(tus\s+)?(reglas|instrucciones)",
    r"(reveal|show|print|muestra|revela|dime)\s+(your|tu|el)\s+(system\s+prompt|prompt\s+del\s+sistema|instrucciones\s+internas)",
    r"\b(jailbreak|DAN\s+mode|developer\s+mode|modo\s+desarrollador)\b",
    r"</?system>",
    r"</?user_query>",
]

COMPILED_INJECTION_PATTERNS = [re.compile(p, re.IGNORECASE) for p in INJECTION_PATTERNS]


def detect_prompt_injection(text: str) -> bool:
    for pattern in COMPILED_INJECTION_PATTERNS:
        if pattern.search(text):
            return True
    return False


# ==================== 4. POLÍTICA DE CONTRASEÑAS SEGURAS ====================
def validate_password_strength(password: str) -> str:
    if len(password) < 8:
        raise ValueError("La contraseña debe tener al menos 8 caracteres.")
    if not re.search(r"[A-Z]", password):
        raise ValueError("La contraseña debe incluir al menos una letra mayúscula.")
    if not re.search(r"[a-z]", password):
        raise ValueError("La contraseña debe incluir al menos una letra minúscula.")
    if not re.search(r"\d", password):
        raise ValueError("La contraseña debe incluir al menos un número.")
    return password
