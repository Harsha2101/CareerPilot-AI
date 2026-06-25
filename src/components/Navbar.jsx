import { Link } from "react-router-dom";

const handleLogout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};

function Navbar() {
  return (
    <div style={{ padding: "15px", borderBottom: "1px solid #ccc" }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      <Link to="/resume-builder">Resume</Link> |{" "}
      <Link to="/roadmap">Roadmap</Link> |{" "}
      <Link to="/interview-coach">Interview</Link> |{" "}
      <Link to="/skill-gap">Skill Gap</Link> |{" "}
      <Link to="/profile">Profile</Link> |{" "}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Navbar;