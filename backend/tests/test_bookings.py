def test_create_valid_booking(test_client):
    # Arrange: Create a booking payload for 1 Adult and 1 Child (age 10)
    payload = {
        "customer_id": 1,
        "cruise_id": 1,
        "promo_code": "TEST10",
        "passengers": [
            {"age": 25}, # Adult: $1000
            {"age": 10}  # Child (5-11): 50% off = $500
        ],
        "wants_insurance": False,
        "wants_wifi": False,
        "wants_excursion": False
    }

    # Act
    response = test_client.post("/api/bookings/", json=payload)
    
    # Assert
    assert response.status_code == 200
    data = response.json()
    
    # Verify calculated totals
    # Base = 1000 + 500 = 1500
    # Promo (10%) = -150
    # Subtotal = 1350
    # Tax (12%) = 162
    # Final Total = 1512
    assert data["tax_amount"] == 162.0
    assert data["total_amount"] == 1512.0
    
    # Verify historical passenger fares were recorded
    assert len(data["passengers"]) == 2
    assert data["passengers"][0]["fare_charged"] == 1000.0
    assert data["passengers"][1]["fare_charged"] == 500.0

def test_booking_exceeds_capacity(test_client):
    # Arrange: Attempt to book 11 passengers on a cruise with only 10 capacity
    payload = {
        "customer_id": 1,
        "cruise_id": 1,
        "passengers": [{"age": 25} for _ in range(11)],
        "wants_insurance": False,
        "wants_wifi": False,
        "wants_excursion": False
    }

    # Act
    response = test_client.post("/api/bookings/", json=payload)
    
    # Assert
    assert response.status_code == 400
    assert "Maximum 6 passengers allowed" in response.json()["detail"]