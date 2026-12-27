"""Run with python -m unittest test_campus_backup from backend/."""
import unittest
from types import SimpleNamespace
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from campus_backup import router, get_db, get_current_user, CampusBackup


class TestCampus(unittest.TestCase):
    def setUp(self):
        engine = create_engine("sqlite://", poolclass=StaticPool,
                               connect_args={"check_same_thread": False})
        CampusBackup.__table__.create(engine)
        sessions = sessionmaker(bind=engine)
        def local_db():
            with sessions() as session:
                yield session
        self.app = FastAPI()
        self.app.include_router(router)
        self.app.dependency_overrides[get_db] = local_db
        self.client = TestClient(self.app)
        self.path = '/api/campus/backup'
        self.payload = dict(revision=0, record=dict(version=2, notes={"0":"Una nota"},
                            grades={"1":80}, done={"0":True}, archive={}, attempts={"1":1}))

    def account(self, name):
        self.app.dependency_overrides[get_current_user] = lambda: SimpleNamespace(id=name)

    def test_roundtrip(self):
        self.account("student-A")
        self.assertEqual(self.client.put(self.path,json=self.payload).json(),{"revision":1})
        copy = self.client.get(self.path)
        self.assertEqual(copy.headers['cache-control'],'no-store')
        self.assertEqual(copy.json()['record'],self.payload['record'])
        self.assertEqual(self.client.put(self.path,json=self.payload).status_code,409)
        self.assertEqual(self.client.put(self.path,json=copy.json()).json(),{"revision":2})
        self.assertEqual(self.client.put(self.path,json=copy.json()).status_code,409)
        self.account("student-B")
        self.assertEqual(self.client.get(self.path).json(),{"record":None,"revision":0})

    def test_validation(self):
        self.account("student-C")
        self.payload["record"]["notes"]={"240":"fuera de rango"}
        self.assertEqual(self.client.put(self.path,json=self.payload).status_code,422)

    def test_requires_account(self):
        self.assertIn(self.client.get(self.path).status_code,(401,403))
