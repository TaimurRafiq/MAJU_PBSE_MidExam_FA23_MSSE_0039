import React, { useState } from "react";
import "./App.css";
import carData from "./data/cars.json";

function App() {
  const [budget, setBudget] = useState("");
  const [usage, setUsage] = useState("City");
  const [fuel, setFuel] = useState("Any");
  const [recommendations, setRecommendations] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const findCars = () => {
    // 1. Filter
    let filtered = carData.filter((car) => {
      const withinBudget = budget ? car.price <= parseInt(budget) : true;
      const fuelMatch = fuel === "Any" ? true : car.fuel_type === fuel;
      return withinBudget && fuelMatch;
    });

    // 2. Score
    const scoredCars = filtered.map((car) => {
      let score = 0;
      let reasons = [];

      if (usage === "City") {
        if (car.mileage >= 18) {
          score += 50;
          reasons.push("Excellent fuel economy for city driving");
        }
        if (car.trunk_space === "Small") {
          score += 10;
          reasons.push("Compact size makes parking easy");
        }
      } else if (usage === "Family") {
        if (car.trunk_space === "Large") {
          score += 50;
          reasons.push("Spacious trunk for luggage");
        }
        if (car.make === "Honda" || car.make === "Toyota") {
          score += 20;
          reasons.push("High comfort standard for long trips");
        }
      }

      // Default reason if none added
      if (reasons.length === 0)
        reasons.push("Fits your budget and fuel preference");

      return { ...car, matchScore: score, justification: reasons.join(". ") };
    });

    // 3. Sort
    scoredCars.sort((a, b) => b.matchScore - a.matchScore);

    setRecommendations(scoredCars);
    setHasSearched(true);
  };

  return (
    <div className="App">
      <h1>🚗 Best-Fit Car Finder</h1>
      <p className="subtitle">
        Find the perfect car based on your budget and lifestyle.
      </p>

      {/* Input Section */}
      <div className="filter-container">
        <div className="input-group">
          <label>Max Budget (PKR)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. 3000000"
          />
        </div>

        <div className="input-group">
          <label>Primary Usage</label>
          <select value={usage} onChange={(e) => setUsage(e.target.value)}>
            <option value="City">City Commuting (Prioritize Mileage)</option>
            <option value="Family">Family Trips (Prioritize Space)</option>
          </select>
        </div>

        <div className="input-group">
          <label>Fuel Preference</label>
          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option value="Any">Any</option>
            <option value="Petrol">Petrol</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <button className="search-btn" onClick={findCars}>
          Find My Car
        </button>
      </div>

      {/* Results Section */}
      <div className="results-section">
        {hasSearched && recommendations.length === 0 && (
          <p className="error-msg">
            No cars found in this budget. Try increasing your range.
          </p>
        )}

        {recommendations.map((car, index) => (
          <div key={car.id} className="car-card">
            <div className="car-details">
              <h3>
                {index + 1}. {car.make} {car.model}
              </h3>
              <p className="car-meta">
                <strong>Price:</strong> PKR {car.price.toLocaleString()} &bull;
                <strong> Mileage:</strong> {car.mileage} km/l &bull;
                <strong> Fuel:</strong> {car.fuel_type}
              </p>

              <div className="justification-box">
                <strong>💡 Why this car?</strong> {car.justification}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
