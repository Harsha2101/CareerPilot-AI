import { useState } from "react";

function SkillGap() {
  const [goal, setGoal] = useState("");
  const [skills, setSkills] = useState("");
  const [missingSkills, setMissingSkills] = useState([]);

  const analyzeSkills = () => {
    const currentSkills = skills
      .toLowerCase()
      .split(",")
      .map(skill => skill.trim());

    const mernSkills = [
      "html",
      "css",
      "javascript",
      "react",
      "node.js",
      "express",
      "mongodb",
      "git"
    ];

    if (goal.toLowerCase() === "mern developer") {
      const missing = mernSkills.filter(
        skill => !currentSkills.includes(skill)
      );

      setMissingSkills(missing);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Skill Gap Analyzer</h1>

      <input
        type="text"
        placeholder="Career Goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Enter skills separated by commas"
        rows="4"
        cols="50"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <br /><br />

      <button onClick={analyzeSkills}>
        Analyze Skills
      </button>

      <h2>Missing Skills</h2>

      <ul>
        {missingSkills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default SkillGap;