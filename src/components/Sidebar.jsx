import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "250px",
      height: "100vh",
      borderRight: "1px solid #ddd",
      padding: "20px"
    }}>
      <h2>CareerPilot AI</h2>

      <p><Link to="/dashboard">Dashboard</Link></p>
      <p><Link to="/roadmap">Roadmap</Link></p>
      <p><Link to="/resume-builder">Resume Builder</Link></p>
      <p><Link to="/interview-coach">Interview Coach</Link></p>
      <p><Link to="/skill-gap">Skill Gap</Link></p>
      <p><Link to="/view-resumes">Resumes</Link></p>
      <p><Link to="/profile">Profile</Link></p>
    </div>
  );
}

export default Sidebar;