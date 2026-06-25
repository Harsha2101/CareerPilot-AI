import { useState } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    careerGoal: "",
    skills: "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Profile</h1>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="careerGoal"
        placeholder="Career Goal"
        onChange={handleChange}
      />

      <br /><br />

      <textarea
        name="skills"
        placeholder="Your Skills"
        rows="4"
        cols="40"
        onChange={handleChange}
      />

      <hr />

      <h2>Profile Preview</h2>

      <p><strong>Name:</strong> {profile.name}</p>

      <p><strong>Career Goal:</strong> {profile.careerGoal}</p>

      <p><strong>Skills:</strong> {profile.skills}</p>
    </div>
  );
}

export default Profile;