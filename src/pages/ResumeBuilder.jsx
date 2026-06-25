import { useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";

function ResumeBuilder() {
  const [resume, setResume] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    education: "",
    projects: "",
  });

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSave = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/resume/save",
      resume
    );

    alert(response.data.message);
    console.log(response.data);
  } catch (error) {
    console.error(error);
    alert("Failed to save resume");
  }
};

const downloadPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text(resume.name, 20, 20);

  doc.setFontSize(12);

  doc.text(`Email: ${resume.email}`, 20, 40);
  doc.text(`Phone: ${resume.phone}`, 20, 50);

  doc.text("Skills:", 20, 70);
  doc.text(resume.skills, 20, 80);

  doc.text("Education:", 20, 110);
  doc.text(resume.education, 20, 120);

  doc.text("Projects:", 20, 150);
  doc.text(resume.projects, 20, 160);

  doc.save("Resume.pdf");
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>Resume Builder</h1>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
      />
      <br /><br />

      <textarea
        name="skills"
        placeholder="Skills"
        rows="3"
        cols="40"
        onChange={handleChange}
      />
      <br /><br />

      <textarea
        name="education"
        placeholder="Education"
        rows="3"
        cols="40"
        onChange={handleChange}
      />
      <br /><br />

      <textarea
        name="projects"
        placeholder="Projects"
        rows="3"
        cols="40"
        onChange={handleChange}
      />
      <br /><br />

      <h2>Resume Preview</h2>

      <hr />

      <h3>{resume.name}</h3>

      <p>Email: {resume.email}</p>

      <p>Phone: {resume.phone}</p>

      <h4>Skills</h4>
      <p>{resume.skills}</p>

      <h4>Education</h4>
      <p>{resume.education}</p>

      <h4>Projects</h4>
      <p>{resume.projects}</p>

        <button onClick={handleSave}>Save Resume</button>
        
        <button onClick={downloadPDF}>Download PDF</button>

    </div>

    
  );
}

export default ResumeBuilder;