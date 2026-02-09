import { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import StatusPanel from "./components/StatusPanel";
import "./App.css";

export default function App() {
  const [profile, setProfile] = useState({
    name: "Aditya",
    role: "Student",
    status: "Active",
  });

  function toggleStatus() {
    setProfile((prev) => ({
      ...prev,
      status: prev.status === "Active" ? "Inactive" : "Active",
    }));
  }

  return (
    <div className="container">
      <h1> My Profile Dashboard</h1>

      <ProfileCard name={profile.name} role={profile.role} />

      <StatusPanel status={profile.status} onToggleStatus={toggleStatus} />
    </div>
  );
}
