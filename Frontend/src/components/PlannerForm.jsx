import { useState } from "react";

export default function PlannerForm({ onSubmit }) {
  const [deskSize, setDeskSize] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");
  const [usage, setUsage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ deskSize, budget, style, usage });
  };

  return (
    <form onSubmit={handleSubmit}>
      <select onChange={(e) => setDeskSize(e.target.value)}>
        <option value="">Desk Size</option>
        <option value="small">Small</option>
        <option value="medium">Medium</option>
      </select>

      <select onChange={(e) => setBudget(e.target.value)}>
        <option value="">Budget(₹)</option>
        <option value="500">500</option>
        <option value="1000">1000</option>
        <option value="1500">1500</option>
      </select>

      <select onChange={(e) => setStyle(e.target.value)}>
        <option value="">Style</option>
        <option value="minimal">Minimal</option>
        <option value="aesthetic">Aesthetic</option>
      </select>

      <select onChange={(e) => setUsage(e.target.value)}>
        <option value="">Usage</option>
        <option value="study">Study</option>
        <option value="laptop">Laptop</option>
        <option value="both">Both</option>
      </select>

      <button type="submit">Get Recommendations</button>
      <footer style={{ marginTop: "40px", fontSize: "12px", color: "#777" }}>
        © 2026 Desk Planner
      </footer>
    </form>
  );
}