import { useEffect, useState } from "react";
import axios from "axios";

function ViewResumes() {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/resume/all"
      );

      setResumes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Saved Resumes</h1>

      {resumes.map((resume) => (
        <div
          key={resume._id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{resume.name}</h3>

          <p>{resume.email}</p>

          <p>{resume.skills}</p>
        </div>
      ))}
    </div>
  );
}

export default ViewResumes;