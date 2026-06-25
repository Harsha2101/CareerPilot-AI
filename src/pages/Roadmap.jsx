import { useState } from "react";

function Roadmap() {
  const [goal, setGoal] = useState("");
  const [roadmap, setRoadmap] = useState([]);

  const generateRoadmap = () => {
    if (goal.toLowerCase() === "full stack developer") {
      setRoadmap([
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Git & GitHub",
        "Build Projects",
        "Deploy Applications",
      ]);
    } else if (goal.toLowerCase() === "react developer") {
      setRoadmap([
        "HTML",
        "CSS",
        "JavaScript",
        "React Basics",
        "React Router",
        "API Integration",
        "State Management",
        "Projects",
      ]);
    } else {
      setRoadmap([
        "Research Required",
        "Learning Plan Coming Soon",
      ]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Career Roadmap Generator</h1>

      <input
        type="text"
        placeholder="Enter Career Goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <button onClick={generateRoadmap}>
        Generate Roadmap
      </button>

      <h2>Roadmap</h2>

      <ul>
        {roadmap.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ul>
    </div>
  );
}

export default Roadmap;