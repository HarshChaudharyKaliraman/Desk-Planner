import { useEffect } from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Results() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        if (!state) {
            navigate("/");
            return;
        }

        const payload = {
            deskSize: state.deskSize,
            budget: Number(state.budget),
            style: state.style,
            usage: state.usage,
        };

        console.log("FRONTEND PAYLOAD:", payload);

        fetch("http://localhost:5000/api/recommend", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }).then((res) => res.json()).then((data) => {
            console.log("BACKEND RESPONSE:", data);
            setProducts(data);
        }).catch((err) => console.error(err));
    }, [state, navigate]);

    if (!state) return <p>No data received.</p>

    return (
        <div className="container">
            <h2>Your Desk Setup</h2>

            <p><strong>Desk Size:</strong> {state.deskSize}</p>
            <p><strong>Budget:</strong> ₹{state.budget}</p>
            <p><strong>Style:</strong> {state.style}</p>
            <p><strong>Usage:</strong> {state.usage}</p>

            <h3>Suggested Setup</h3>
            {products.length === 0 ? (
                <p>No recommendations found.</p>
            ) : (
                <ul>
                    {products.map((item) => (
                        <li style={{padding: 10}} key={item._id}>
                            {item.name}-₹{item.price}_({item.platform})
                        </li>
                    ))}
                </ul>
            )}

            <h4>Why these items?</h4>
            <ul>
                <li>They fit your desk size and budget</li>
                <li>They match your selected style</li>
                <li>They help keep your desk organized</li>
            </ul>
            <footer style={{ marginTop: "40px", fontSize: "12px", color: "#777" }}>
                © 2026 Desk Planner
            </footer>
        </div>
    );
}