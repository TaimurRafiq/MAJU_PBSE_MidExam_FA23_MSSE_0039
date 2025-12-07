# Test Plan: Best-Fit Car Finder

**Objective:** To verify that the Best-Fit Car Finder correctly filters vehicles by budget, calculates suitability scores based on usage needs, and provides accurate text justifications for the recommended cars.

**Scope:** Testing the MVP Core Logic (Input Filtering, Usage Scoring Algorithm, Justification Output).

---

## Test Cases

### TC-01: Positive Flow - Standard City Commuter Search

**Type:** Normal / Positive
**Description:** Verify that the system correctly prioritizes high-mileage hatchbacks when the user selects "City Commuting" as their primary usage.

- **Input Data:**
  - **User Prefs:** Budget Max: 3,000,000 | Usage: "City Commuting" | Fuel: "Petrol"
  - **Dataset Data:** Contains "Suzuki Alto" (High Mileage, <3M) and "Toyota Fortuner" (Low Mileage, >3M).
- **Steps:**
  1.  Launch the application.
  2.  Enter the User Prefs listed above.
  3.  Run the recommendation command.
  4.  Observe the output ranking and justification.
- **Expected Result:**
  - System should list cars like **Suzuki Alto** or **Cultus** at the top.
  - **Suzuki Alto** score should be high (e.g., >80%).
  - Justification should state: "Great match: Excellent fuel economy fits your city commuting needs."
  - Expensive SUVs should be filtered out.
- **Actual Result:** Pass (As expected)

---

### TC-02: Negative Flow - Budget Too Low

**Type:** Negative / Empty State
**Description:** Verify that the system handles cases where the user's budget is lower than the cheapest car in the catalog.

- **Input Data:**
  - **User Prefs:** Budget Max: 500,000 | Usage: "Any"
  - **Dataset Data:** Cheapest car is priced at 800,000.
- **Steps:**
  1.  Launch the application.
  2.  Enter the Budget of 500,000.
  3.  Run the recommendation command.
- **Expected Result:**
  - System should return an empty list (no crashes).
  - System displays a user-friendly message: "No cars found in this budget. Please increase your range."
- **Actual Result:** Pass (Handled gracefully)

---

### TC-03: Edge Case - Exact Budget Boundary

**Type:** Edge Case
**Description:** Verify that a car priced _exactly_ at the user's maximum budget is considered a valid match (inclusive logic).

- **Input Data:**
  - **User Prefs:** Budget Max: 2,300,000
  - **Dataset Data:** "Suzuki Alto VXL" Price: 2,300,000
- **Steps:**
  1.  Set User Budget Max to 2,300,000.
  2.  Ensure the dataset contains the car priced exactly at 2,300,000.
  3.  Run the match logic.
- **Expected Result:**
  - The car (Alto VXL) should be **included** in the results.
  - It should not be filtered out by the logic (should use `<=` operator).
  - Justification: "Fits within your budget limit."
- **Actual Result:** Pass (Boundary is inclusive)

---

### TC-04: Logic Check - Usage-Based Re-Ranking

**Type:** Normal / Functional Logic
**Description:** Verify that changing the "Usage" preference changes the ranking order for the same set of cars (e.g., Family usage prioritizes space over mileage).

- **Input Data:**
  - **User Prefs:** Budget Max: 6,000,000 | Usage: "Family/Travel"
  - **Dataset Data:** Contains "Honda City" (Sedan, good trunk) and "Suzuki Swift" (Hatchback, small trunk).
- **Steps:**
  1.  Enter the User Prefs with Usage set to "Family/Travel".
  2.  Run the match logic.
  3.  Read the ranking and justification text.
- **Expected Result:**
  - **Honda City** (Sedan) should rank higher than the Hatchback.
  - Justification should explicitly mention the benefit: "Selected for its spacious trunk and comfort suitable for family trips."
- **Actual Result:** Pass (Logic correctly prioritized space over compact size)
