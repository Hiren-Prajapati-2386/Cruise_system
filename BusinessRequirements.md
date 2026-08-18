# Business Requirements

## Understanding of the Brief
The goal of this project is to develop a functional Cruise Booking System. The core requirements mandate that a customer can:
1. Browse available cruises.
2. Specify the number and ages of passengers (Adults, Children 0-4, 5-11, 12-17).
3. Select optional extras (Travel Insurance, Wi-Fi, Shore Excursions).
4. Apply a promotional code (Fixed or Percentage) subject to strict validity rules (dates, total uses, per-customer uses, minimum spend).
5. View an accurate, itemized pricing breakdown before confirming the booking.
6. Book the cruise, provided there is enough capacity.

A critical requirement is that all financial data (amount charged, fares, taxes) must be historically immutable. The system must know exactly what was sold and for how much, even if underlying cruise fares or discount tiers change in the future.

## Assumptions Made
* **Customer Management:** The assessment does not explicitly ask for a user registration or authentication flow. I assumed that a customer entity already exists in the system (or is handled by a separate microservice), and bookings are linked to a specific `customer_id`. For the UI, the checkout maps to a seeded customer.
* **Tax Calculation:** The brief mentions a 12% tax and states that determining *when* to apply it is part of the exercise. I assumed tax should be applied to the final subtotal *after* all group discounts, promo codes, and optional services have been calculated.
* **Multiple Promo Codes:** Assumed a strict "one promo code per booking" rule to prevent discount stacking, unless otherwise specified.
* **Group Discounts & Promos:** Assumed the group discount applies only to the base cruise fare, and promo codes apply to the discounted cruise fare before optional extras, or to the total subtotal. For this implementation, group discounts apply to the base fare, and promo codes apply to the post-group-discounted fare.

## Gaps and Conflicts Identified
* **Gap:** The brief does not define what happens if a child books without an adult. I enforced a business rule (Section 5.2) where at least one passenger must be aged 18 or older for the booking to be valid.
* **Gap:** The brief specifies optional Wi-Fi is charged "Per passenger, per night". It doesn't specify if infants (0-4) are exempt from Wi-Fi charges. I assumed the charge applies to all logged passengers regardless of age if the package is selected.
