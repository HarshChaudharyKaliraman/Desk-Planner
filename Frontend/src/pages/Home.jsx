import { useNavigate } from "react-router-dom";
import PlannerForm from "../components/PlannerForm";

export default function Home() {
    const navigate = useNavigate();

  const handlePlannerSubmit = (data) => {
    navigate("/results", {state: data});
  };

  return (
    <div className="container">
      <h1>Desk Planner</h1>
      <p>
        Design a clean, functional desk for small spaces.
      </p>
      <PlannerForm onSubmit={handlePlannerSubmit} />
    </div>
  );
}