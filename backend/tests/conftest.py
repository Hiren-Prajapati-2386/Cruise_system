import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import date

from app.main import app
from app.db.database import Base, get_db
from app.models import models

# Use a local SQLite database file for testing to isolate from PostgreSQL
SQLALCHEMY_DATABASE_URL = "sqlite:///./test_app.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Override the get_db dependency to use the test database
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

@pytest.fixture(scope="module")
def test_client():
    # Create the test tables
    Base.metadata.create_all(bind=engine)
    
    # Seed the test database with predictable data
    db = TestingSessionLocal()
    
    # 1. Create a Test Customer
    test_customer = models.Customer(
        first_name="Hiren", 
        last_name="Prajapati", 
        email="hhprajapati123@gmail.com"
    )
    db.add(test_customer)
    
    # 2. Create a Test Cruise
    test_cruise = models.Cruise(
        cruise_line="Test Line", 
        ship="Test Ship", 
        destination="Test Dest", 
        nights=5, 
        adult_fare=1000.0, 
        capacity_left=10
    )
    db.add(test_cruise)
    
    # 3. Create a Test Promo Code
    test_promo = models.PromoCode(
        code="TEST10", 
        discount_type="percentage", 
        value=10.0,
        valid_from=date(2020, 1, 1), 
        valid_to=date(2099, 12, 31),
        max_uses=100, 
        max_uses_per_customer=1, 
        min_spend=500.0
    )
    db.add(test_promo)
    
    db.commit()
    db.close()

    # Yield the test client
    client = TestClient(app)
    yield client

    # Teardown: Drop the test tables after tests are done
    Base.metadata.drop_all(bind=engine)