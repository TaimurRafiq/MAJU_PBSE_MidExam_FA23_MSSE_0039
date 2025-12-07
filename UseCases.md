# Use Cases & High-Level Design

## Part 1: Use Cases

### Actor

- [cite_start]**Car Buyer (End User):** A user looking for vehicle recommendations based on budget and specific usage needs (e.g., commuting, family trips)[cite: 65, 66].

### Use Case 1: Get Car Recommendations

- **Trigger:** User enters their preferences (Budget, Fuel Type, Usage) and clicks "Find Best Fit."
- **Preconditions:** The application is loaded, and the vehicle data catalog (JSON) is accessible.
- **Main Flow:**
  1.  [cite_start]User inputs a maximum **Budget** (e.g., 30 Lakhs)[cite: 66].
  2.  User selects a **Primary Usage** (e.g., City Commuting) and **Fuel Type** preference.
  3.  System filters the car catalog to exclude vehicles above the budget.
  4.  System calculates a "Suitability Score" for remaining cars based on the Primary Usage (e.g., if Usage = "City", cars with high fuel average get higher scores).
  5.  System ranks the results by score (descending).
  6.  System displays the top 3 recommended cars with a summary card for each.
- **Alternate Flow (No Results):**
  1.  User enters a budget too low for any available car.
  2.  System detects zero matches after filtering.
  3.  System displays a message: "No cars found in this range. Please increase your budget or adjust preferences."

### Use Case 2: View Car Justification (Why this car?)

- **Trigger:** User clicks on a specific car card from the recommendation list.
- **Preconditions:** The "Get Car Recommendations" use case has successfully executed and displayed a list.
- **Main Flow:**
  1.  User selects a specific car (e.g., Suzuki Alto).
  2.  System retrieves the detailed attributes (Mileage, Trunk Space, Price) for that ID.
  3.  [cite_start]System generates/displays a **Justification Statement** explaining the trade-offs (e.g., "Fits your budget and fuel preference, but has limited trunk space")[cite: 67].
  4.  User reads the trade-offs to understand the fit.
- **Alternate Flow:**
  1.  Data for the selected car is missing or corrupted.
  2.  System displays "Details currently unavailable."

### Use Case 3: Refine Search Criteria

- **Trigger:** User modifies an input field (e.g., changes Fuel Type from "Petrol" to "Hybrid") while viewing results.
- **Preconditions:** A list of recommendations is currently displayed.
- **Main Flow:**
  1.  User changes the **Fuel Type** dropdown.
  2.  System immediately re-applies the filter to the existing dataset.
  3.  System re-calculates the ranking based on the new constraints.
  4.  System refreshes the display with the updated list of cars.

---

## Part 2: High-Level Design & Data Flow

### Architecture Style

We will use a simple **Input-Process-Output (IPO)** model suitable for this MVP script.

- **Data Store:** A static JSON file (`cars.json`) containing the vehicle catalog.
- **Logic Core:** Python script containing the scoring algorithm.
- **Interface:** Command Line Interface (CLI) for the MVP (as per standard engineering MVPs).

### Data Flow Description

1.  **Input Layer:**
    The user inputs raw constraints: `Budget (int)`, `Fuel (string)`, `Usage (string)`.

2.  **Filtering Logic:**
    The system reads `cars.json`. It performs a "Hard Filter" first:
    `IF car.price <= user.budget AND car.fuel == user.fuel THEN keep car.`

3.  **Scoring Engine (The "Intelligence"):**
    The system iterates through the filtered list and assigns points based on `Usage`.

    - _Example Logic:_
      - If `Usage == "City Commute"`: Award +10 points for High Mileage (>18km/l).
      - If `Usage == "Family"`: Award +10 points for High Seating Capacity or Trunk Space.

4.  **Ranking & Output:**
    The system sorts the list by `Score` (Highest to Lowest). The top 3 results are printed to the screen with their generated justification strings.

### Conceptual Data Model (Car Object)

```json
{
  "id": 101,
  "model": "Suzuki Alto",
  "price": 2300000,
  "fuel_type": "Petrol",
  "mileage_city": 20,
  "trunk_capacity": "Small",
  "category": "Hatchback"
}
```
