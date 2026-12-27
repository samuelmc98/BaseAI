"""Opt-in copies of the local campus record, independent of library progress."""
import json
from typing import Annotated, Literal

from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from auth import get_current_user
from database import CampusBackup, User, get_db
from security import rate_limiter

router = APIRouter(prefix="/api/campus")
Day = Annotated[str, Field(pattern=r"^(0|[1-9][0-9]?|1[0-9]{2}|2[0-3][0-9])$")]
Week = Annotated[str, Field(pattern=r"^(0|[1-9]|[1-3][0-9])$")]
Note = Annotated[str, Field(max_length=20000)]


class Record(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    version: Literal[2]
    done: dict[Day, bool]
    notes: dict[Day, Note]
    grades: dict[Week, Annotated[float, Field(ge=0, le=100)]]
    attempts: dict[Week, Annotated[int, Field(ge=0, le=9999)]]
    archive: dict[Annotated[str, Field(pattern=r"^(0|[1-9]|1[0-9]|2[0-3])$")], Note]


class Backup(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    revision: int = Field(ge=0, le=2147483646)
    record: Record


@router.get("/backup")
def read_backup(response: Response, user: User = Depends(get_current_user),
                db: Session = Depends(get_db)):
    response.headers["Cache-Control"] = "no-store"
    row = db.get(CampusBackup, user.id)
    return {"revision": row.revision, "record": row.record} if row else {"revision": 0, "record": None}


@router.put("/backup")
def write_backup(payload: Backup, user: User = Depends(get_current_user),
                 db: Session = Depends(get_db)):
    rate_limiter.check(f"campus:{user.id}", max_requests=20, window_seconds=60)
    data = payload.record.model_dump()
    if len(json.dumps(data, ensure_ascii=False).encode()) > 6000000:
        raise HTTPException(413, "Copia demasiado grande.")
    revision = payload.revision + 1
    conflict = HTTPException(409, "La copia ha cambiado. Revisa la versión más reciente.")
    try:
        if payload.revision == 0:
            db.add(CampusBackup(user_id=user.id, revision=revision, record=data))
        else:
            changed = db.query(CampusBackup).filter_by(
                user_id=user.id, revision=payload.revision
            ).update({"revision": revision, "record": data}, synchronize_session=False)
            if not changed:
                db.rollback()
                raise conflict
        db.commit()
    except IntegrityError:
        db.rollback()
        raise conflict
    return {"revision": revision}
