import React, { useState } from "react";
import axios from "axios";
import "../styles/Plan.css";

const Plan = () => {
  const [goal, setGoal] = useState("");
  const [preference, setPreference] = useState("");
  const [allergies, setAllergies] = useState("");
  const [dietPlan, setDietPlan] = useState("");

  const handleChatSubmit = async (e) => {
    e.preventDefault();

    const prompt = `Create a weekly diet plan for a person whose goal is ${goal}, prefers ${preference} food, and has allergies to ${allergies || "none"}. The plan should be detailed with meals for each day with recipe and ingrediant and how to make that recipe along  with the youtube links .`;

    try {
      const res = await axios.post("http://localhost:11434/api/generate", {
        model: "gemma:2b",
        prompt: prompt,
        stream: false,
      });
      setDietPlan(res.data.response);
    } catch (error) {
      console.error("Error:", error);
      setDietPlan("An error occurred while generating the diet plan.");
    }
  };

  return (
    <div className="plan">
      <h2 className="fade-slide">Generate Weekly AI Diet Plan</h2>
      <form onSubmit={handleChatSubmit} className="fade-slide">
        <select value={goal} onChange={(e) => setGoal(e.target.value)} required>
          <option value="">Select your goal</option>
          <option value="weight loss">Weight Loss</option>
          <option value="muscle gain">Muscle Gain</option>
          <option value="maintain weight">Maintain Weight</option>
          <option value="increase energy">Increase Energy</option>
          <option value="improve digestion">Improve Digestion</option>
          <option value="better sleep">Better Sleep</option>
          <option value="manage diabetes">Manage Diabetes</option>
          <option value="heart health">Heart Health</option>
          <option value="mental clarity">Mental Clarity</option>
          <option value="custom">Custom (Enter below)</option>
        </select>
        {goal === "custom" && (
          <input
            type="text"
            placeholder="Enter your goal"
            onChange={(e) => setGoal(e.target.value)}
            required
          />
        )}

        <select
          value={preference}
          onChange={(e) => setPreference(e.target.value)}
          required
        >
          <option value="">Select food preference</option>
          <option value="vegetarian">Vegetarian</option>
          <option value="vegan">Vegan</option>
          <option value="non-vegetarian">Non-Vegetarian</option>
          <option value="pescatarian">Pescatarian</option>
          <option value="keto">Keto</option>
          <option value="paleo">Paleo</option>
          <option value="mediterranean">Mediterranean</option>
          <option value="low carb">Low Carb</option>
          <option value="high protein">High Protein</option>
          <option value="custom">Custom (Enter below)</option>
        </select>
        {preference === "custom" && (
          <input
            type="text"
            placeholder="Enter food preference"
            onChange={(e) => setPreference(e.target.value)}
            required
          />
        )}

        <select
          value={allergies}
          onChange={(e) => setAllergies(e.target.value)}
        >
          <option value="">Select any allergy</option>
          <option value="nuts">Nuts</option>
          <option value="dairy">Dairy</option>
          <option value="gluten">Gluten</option>
          <option value="eggs">Eggs</option>
          <option value="soy">Soy</option>
          <option value="shellfish">Shellfish</option>
          <option value="sesame">Sesame</option>
          <option value="corn">Corn</option>
          <option value="fish">Fish</option>
          <option value="custom">Custom (Enter below)</option>
          
          <option value="None">None</option>
        </select>
        {allergies === "custom" && (
          <input
            type="text"
            placeholder="Enter allergies"
            onChange={(e) => setAllergies(e.target.value)}
          />
        )}

        <button type="submit">Generate Plan</button>
      </form>

      <div className="diet-output">
        <h3>AI Diet Plan:</h3>
        <div className="diet-cards">
          {dietPlan &&
            dietPlan
              .split(/Day\s*\d:/i)
              .filter(Boolean)
              .map((plan, index) => (
                <div className="diet-card fade-in" key={index}>
                  <h4>Day {index + 1}</h4>
                  <p>{plan.trim()}</p>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default Plan;
