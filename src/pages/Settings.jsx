import { useState } from "react";
import { loadSettings, saveSettings } from "../utils/storage.js";
import "../Settings.css";

function Settings() {
  const settings = loadSettings();
  const [theme, setTheme] = useState(settings.theme);
  const [showTutorial, setShowTutorial] = useState(!settings.tutorialCompleted);

  function handleThemeChange(event) {
    const nextTheme = event.target.checked ? "dark" : "light";

    setTheme(nextTheme);
    saveSettings({ ...loadSettings(), theme: nextTheme });
    document.documentElement.dataset.theme = nextTheme;
  }

  function handleTutorialChange(event) {
    const shouldShow = event.target.checked;
    setShowTutorial(shouldShow);
    saveSettings({ ...loadSettings(), tutorialCompleted: !shouldShow });
  }

  return (
    <main className="settings-page">
      <header className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Customize your Schedule Snap experience.</p>
        </div>
      </header>

      <section className="settings-card">
        <div>
          <h3>Theme</h3>
          <p>Choose the color theme used throughout the app.</p>
        </div>
        <label className="settings-toggle">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={handleThemeChange}
          />
          <span>Dark mode</span>
        </label>
      </section>
      <section className="settings-card">
        <div>
          <h3>Getting started tutorial</h3>
          <p>Show the first-time setup guide on your dashboard.</p>
        </div>
        <label className="settings-toggle">
          <input
            type="checkbox"
            checked={showTutorial}
            onChange={handleTutorialChange}
          />
          <span>Show tutorial</span>
        </label>
      </section>
    </main>
  );
}

export default Settings;
