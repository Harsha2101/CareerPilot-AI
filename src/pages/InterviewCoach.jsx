import { useState } from "react";

function InterviewCoach() {
  const [role, setRole] = useState("");
  const [questions, setQuestions] = useState([]);

  const startInterview = () => {
    if (role.toLowerCase() === "frontend developer") {
      setQuestions([
        "What is HTML?",
        "What is CSS?",
        "What is JavaScript?",
        "What is React?",
        "What is Virtual DOM?",
        "What is JSX?",
        "Explain useState Hook.",
        "Explain useEffect Hook.",
      ]);
    } else if (role.toLowerCase() === "full stack developer") {
      setQuestions([
        "What is React?",
        "What is Node.js?",
        "What is Express.js?",
        "What is MongoDB?",
        "What is JWT?",
        "Difference between SQL and NoSQL?",
        "What is REST API?",
      ]);
    } else {
      setQuestions([
        "Interview questions for this role will be added soon.",
      ]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Interview Coach</h1>

      <input
        type="text"
        placeholder="Enter Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <button onClick={startInterview}>
        Start Interview
      </button>

      <h2>Questions</h2>

      <ul>
        {questions.map((question, index) => (
          <li key={index}>{question}</li>
        ))}
      </ul>
    </div>
  );
}

export default InterviewCoach;