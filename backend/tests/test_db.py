from app.models.models import Customer
from tests.conftest import TestingSessionLocal

def test_database_connection(test_client):
    # Arrange
    db = TestingSessionLocal()
    
    try:
        # Act: Try to fetch the test customer seeded in conftest.py
        customer = db.query(Customer).filter(Customer.email == "hhprajapati123@gmail.com").first()
        
        # Assert
        assert customer is not None
        assert customer.first_name == "Hiren"
        assert customer.last_name == "Prajapati"
    finally:
        db.close()