# Release & Evolution Roadmap

## Phase 1: Stabilization & Accessibility (Next 3 Months)

**Goal:** Move beyond the CLI (Command Line) MVP to a user-friendly web interface accessible to non-developers.

- **Web Interface (v1.0):** Port the MVP logic to a modern, responsive web application using **React**. This allows users to use interactive dropdowns and sliders instead of typing text inputs.
- **Database Expansion:** Manually expand the `cars.json` dataset from 10 cars to ~50 popular market options (including used variants like 2018 models).
- **Comparison View:** Add a "Side-by-Side" feature allowing users to pin two recommended cars and compare their specs (Mileage vs. Price) directly.
- **Feedback Loop:** Add a simple "Was this helpful?" button to collect initial user data on recommendation quality.

## Phase 2: Market Integration & Growth (1 Year)

**Goal:** Replace static data with live market intelligence and support user retention.

- **Live Data Pipeline:** Integrate web scraping or APIs to fetch real-time listings from platforms like PakWheels or OLX. This ensures prices are always current.
- **User Accounts:** Implement "Sign Up/Login" to allow users to save their searches and "Favorite" specific cars.
- **Mobile Application:** Launch a cross-platform mobile app (React Native) to capture the mobile-first Pakistani audience.
- **Smart Filters:** Introduce advanced filters for "Resale Value" and "Spare Parts Availability" (crowdsourced data).

## Phase 3: Intelligence & Ecosystem (2 Years)

**Goal:** Become a full-service automotive consultant using AI and financial integrations.

- **Price Prediction AI:** Deploy a Machine Learning model to predict future price trends (e.g., "Buy now, price likely to rise by 5% next month").
- **Financing Integration:** Partner with local banks (Meezan/HBL) to show "Monthly Installment" estimates directly on the car card based on the user's credit profile.
- **Augmented Reality (AR):** A "Virtual Showroom" feature allowing users to visualize how the car size looks in their specific parking garage/driveway via their phone camera.
- **Direct Seller Chat:** Secure in-app messaging to connect buyers directly with verified sellers without sharing phone numbers.
