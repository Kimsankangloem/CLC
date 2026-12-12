# CLC Auto Car Rental System

## Project overview

CLC Auto Car Rental needs a simple website where customers can check cars, prices, and rental conditions. Staff need a dashboard that shows which cars are rented and when they are due back.

## Problems and proposed solutions

| Current problem | Proposed solution |
| --- | --- |
| Staff spend time answering repeated questions about cars, rates, and rental conditions. | Publish vehicle details, daily and monthly rates, payment requirements, and answers to common questions on the website. |
| Staff have difficulty tracking return dates for individual cars. | Show active rentals, upcoming return dates, and overdue cars in a staff dashboard. |
| Staff check Telegram frequently to follow up on rentals. | Send automatic Telegram reminders before a car is due back once CLC confirms the recipients and timing. |

## Current operations

- A Toyota Prius costs **$35 per day** or **$350 per month**.
- Customers pay the full rental amount when they rent a car.
- CLC records rental details and conditions in the rental contract.
- Staff use Telegram to communicate and follow up on rentals.
- CLC uses TrackSolid Pro for GPS tracking. The reported cost is **$15 per year**. CLC still needs to confirm whether the price applies to each tracker or the whole account.

## First version

### Customer website

- Let customers switch between **Khmer, English, and Chinese**.
- Show the car catalog with a vehicle-type filter for categories such as **SUV** and **sedan**.
- Give each car a page with vehicle details and daily and monthly rates, where offered.
- Explain payment requirements, rental terms, return instructions, and how to rent a car.
- Keep the main flow short. Customers can choose a car type, open a listing, and see the price and how to rent.

### Staff dashboard

- Record the assigned vehicle, customer, rental start date, agreed return date, and payment status.
- Show which rentals are active, due soon, overdue, or returned.
- Let staff mark a car as returned so it drops off the list of vehicles awaiting return.

## Decisions to confirm with CLC

| Topic | Decision |
| --- | --- |
| Telegram reminders | Should reminders go to staff, customers, or both? How far in advance should they be sent? |
| Rental requests | Should customers contact CLC from the website, or should they be able to submit a rental request through a form? |
| GPS integration | Does staff need to see vehicle locations in the dashboard, or can they continue using TrackSolid Pro separately? If integration is needed, confirm API access and any fees. |
| Contract damage clause | What does the signed contract require when damage cannot be repaired? Confirm the exact wording before publishing a customer-facing summary. |
