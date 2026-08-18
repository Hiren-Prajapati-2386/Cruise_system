# Unit Test Cases

Below are the critical test scenarios designed to verify the core requirements, boundary conditions, and failure modes of the Cruise Booking System.

## 1. Positive Test Scenarios

### 1.1 Valid Booking (Mixed Demographics)
* **Scenario:** A booking with 1 Adult (Age 30), 1 Child (Age 10), and 1 Infant (Age 3).
* **Expected Outcome:** 
  - Adult is charged 100% of base fare.
  - Child is charged 50% of base fare.
  - Infant is charged 0% (Free).
  - Status 200 OK. Database successfully creates `Booking` and 3 `BookingPassenger` records.

### 1.2 Valid Booking with Group Discount
* **Scenario:** A booking with 5 Adults.
* **Expected Outcome:** 
  - A 10% group discount is automatically applied to the total base fare.
  - Final price accurately reflects the discount before tax.

### 1.3 Valid Promo Code Application
* **Scenario:** A booking with a valid percentage-based promo code (e.g., `SUMMER10`).
* **Expected Outcome:**
  - 10% discount is applied to the fare.
  - The promo code's `current_uses` increments by 1 in the database upon successful checkout.

## 2. Negative Test Scenarios

### 2.1 Exceeding Cruise Capacity
* **Scenario:** Attempting to book 5 passengers on a cruise that only has a `capacity_left` of 4.
* **Expected Outcome:** 
  - API returns `400 Bad Request`.
  - Error message specifies "Cannot book. Only 4 seats remaining."
  - No database records are created.

### 2.2 Exceeding Booking Passenger Limit
* **Scenario:** Attempting to book 7 passengers on a cruise with plenty of capacity.
* **Expected Outcome:**
  - API returns `400 Bad Request`.
  - Error message specifies "Maximum 6 passengers allowed per booking."

### 2.3 Invalid/Expired Promo Code
* **Scenario:** Attempting to use a promo code that expired last year.
* **Expected Outcome:**
  - API returns `400 Bad Request`.
  - Error specifies "Promotional code is expired or not yet valid."

### 2.4 Promo Code Usage Limit Reached (Global)
* **Scenario:** Attempting to use a promo code where `current_uses` equals `max_uses`.
* **Expected Outcome:**
  - API returns `400 Bad Request`.
  - Error specifies "Promotional code has reached its maximum usage limit."

### 2.5 Promo Code Usage Limit Reached (Per Customer)
* **Scenario:** A customer attempts to use a promo code they have already used 3 times, when `max_uses_per_customer` is 3.
* **Expected Outcome:**
  - API returns `400 Bad Request`.
  - Error specifies "You have exceeded the usage limit for this promotional code."

### 2.6 Missing Adult Requirement
* **Scenario:** Attempting to book a cruise with only children (e.g., Age 10 and Age 15) and zero adults.
* **Expected Outcome:**
  - API returns `400 Bad Request`.
  - Error specifies "At least one adult is required on every booking."

## 3. Boundary & Edge Cases

### 3.1 Age Boundaries
* **Scenario:** Passenger ages exactly 4, 5, 11, 12, 17, and 18.
* **Expected Outcome:**
  - Age 4 = Free
  - Age 5 = 50% fare
  - Age 11 = 50% fare
  - Age 12 = 75% fare
  - Age 17 = 75% fare
  - Age 18 = 100% fare (Adult requirement met)

### 3.2 Exactly Maximum Capacity
* **Scenario:** Booking exactly 6 passengers on a cruise with exactly 6 `capacity_left`.
* **Expected Outcome:**
  - Booking succeeds.
  - Cruise `capacity_left` drops exactly to 0. Subsequent fetches show it as sold out.
