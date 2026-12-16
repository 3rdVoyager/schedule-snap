import { useState } from "react";
import Tutorial from "../components/Tutorial.jsx";
import { loadSettings } from "../utils/storage.js";
import "../Dashboard.css";

function Dashboard() {
  const [showTutorial] = useState(!loadSettings().tutorialCompleted);

  return (
    <main className="dashboard-page">
      <header className="page-header">
        <h1>Dashboard</h1>
      </header>
      <p>Manage your scheduling events from one place.</p>
      {showTutorial ? <Tutorial /> : null}
    </main>
  );
}

export default Dashboard;
