# Problem Statement: Best-Fit Car Finder

## 1. Problem Overview

**The Pain Point:**
Potential car buyers often suffer from decision paralysis due to the overwhelming number of options available in the market. While platforms like PakWheels or Zillow provide listings, they do not effectively guide a user who lacks technical automotive knowledge. Users struggle to manually trade off conflicting constraints—such as needing a "family car" vs. "fuel economy" vs. "budget limitations"—leading to confusion and time wasted filtering through irrelevant listings.

**Primary Users:**

- **First-time Car Buyers:** Individuals who do not understand technical specifications (torque, suspension) but know their usage needs (e.g., "daily city commute").
- **Budget-Conscious Families:** Users who need to maximize value and utility within a strict financial cap.
- **Non-Technical Users:** People who need a recommendation engine to translate "usage requirements" into "vehicle models."

**Why It Matters:**
Simplifying the decision-making process reduces buyer's remorse and saves significant time. By making trade-offs visible (e.g., "This car fits your budget but has high fuel consumption"), the system provides transparency and aids in quicker, more confident decision-making.

## 2. Solution Goals (MVP)

The goal is to develop a "Best-Fit Car Finder" Assistant. This Minimal Viable Product (MVP) will accept high-level user constraints and utilize a weighted scoring algorithm to rank a static catalog of vehicles. It will output the top suggestions accompanied by a generated justification for _why_ that specific car was chosen.

## 3. Scope

### In-Scope (MVP Features)

- **User Input Interface:** A mechanism to collect:
  - Price Range (Budget Cap).
  - Condition preference (New vs. Used).
  - Fuel Type (Petrol, Hybrid, Electric, Diesel).
  - Primary Usage Purpose (City Commuting, Highway/Travel, Family/Cargo).
- **Recommendation Engine:** A logic layer that filters the dataset and calculates a "Suitability Score" for remaining vehicles based on the user's "Primary Usage" input.
- **Car Catalog:** A small, pre-populated dataset (JSON/CSV) of common vehicles acting as the database.
- **Output Display:** A list of top 3 recommended cars including:
  - Car Name & Model.
  - Price.
  - **Justification:** A brief text explaining the match (e.g., "Great for city commuting due to high fuel average").

### Out-of-Scope (for MVP)

- **Live Data Fetching:** No real-time API integration with external sites (e.g., PakWheels, OLX).
- **User Accounts:** No login/signup or save history features.
- **Advanced Filters:** No filtering by color, specific mileage, or aesthetic modifications.
- **Financing Calculator:** No EMI or loan calculations.
- **Direct messaging:** No functionality to contact sellers.

## 4. Assumptions

- The "Price" data in the static catalog is an estimated average and may not reflect real-time market fluctuations.
- The user provides accurate budget constraints.
- A static dataset of 10-15 cars is sufficient to demonstrate the MVP logic.
