# Pytest Execution Results

**Date Run:** August 18, 2026
**Command:** `python -m pytest -v`

## Summary
- **Total Tests Run:** 4
- **Passed:** 2 ✅
- **Failed:** 2 ❌
- **Warnings:** 6 ⚠️ (Mostly deprecation warnings from Pydantic and SQLAlchemy)

---

## ✅ Passing Tests

1. **`test_create_valid_booking`** (`tests/test_bookings.py`)
   - **Status:** PASSED
   - **What it does:** Verifies that a booking payload for 1 adult and 1 child successfully calculates fares, applies a promotional code, adds tax, and stores historical passenger fares accurately.

2. **`test_get_available_cruises`** (`tests/test_cruises.py`)
   - **Status:** PASSED
   - **What it does:** Verifies that the API fetches all available cruises with remaining capacity, and correctly returns the test cruise seeded in the SQLite database.

---

## ❌ Failing Tests

### 1. `test_booking_exceeds_capacity` (`tests/test_bookings.py`)
- **Status:** FAILED
- **Error:** `AssertionError`
- **Why it failed:** 
  The test expects the API to reject the booking with the specific message `"Maximum 6 passengers allowed"`. However, the test payload includes 11 passengers for a cruise that only has `10` capacity left. 
  In your code, the check for `cruise.capacity_left` happens **before** the pricing engine's check for `> 6 passengers`. Therefore, the API throws the capacity error (`"Cannot book. Only 10 seats remaining."`) instead of the maximum passenger limit error, causing the assertion to fail.
- **How to fix:** 
  Change the assertion in your test to look for the capacity message, OR change the payload to have 7 passengers (which is `> 6` but `< 10`) so it triggers the exact error you are asserting against.

### 2. `test_database_connection` (`tests/test_db.py`)
- **Status:** FAILED
- **Error:** `sqlalchemy.exc.OperationalError: (sqlite3.OperationalError) no such table: customers`
- **Why it failed:** 
  In `tests/conftest.py`, the code that creates the test database tables (`Base.metadata.create_all`) is inside the `test_client` fixture. However, `test_database_connection()` doesn't use the `test_client` fixture as a parameter! Because the fixture never runs for this specific test, the database tables are never created before it tries to query the `Customer` table.
- **How to fix:** 
  In `tests/test_db.py`, pass `test_client` as an argument to the test function so it runs the setup fixture first:
  ```python
  def test_database_connection(test_client):  # <--- Add fixture here
      db = TestingSessionLocal()
      ...
  ```

---

## ⚠️ Note on Warnings
The test run outputted 6 warnings. These are just **Deprecation Warnings** letting you know that some syntax (like `class Config` in Pydantic or `declarative_base()` in SQLAlchemy) will be changing in future major versions. They do not affect your code's functionality right now.
