def test_get_available_cruises(test_client):
    # Act
    response = test_client.get("/api/cruises/")
    
    # Assert
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 1
    
    # Check that the seed data exists in the response
    test_cruise = next((c for c in data if c["ship"] == "Test Ship"), None)
    assert test_cruise is not None
    assert test_cruise["capacity_left"] == 10
    assert test_cruise["adult_fare"] == 1000.0