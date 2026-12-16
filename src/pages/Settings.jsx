import { useState } from "react";
import { loadSettings, saveSettings } from "../utils/storage.js";
import "../Settings.css";

function Settings() {
  const [theme, setTheme] = useState(loadSettings().theme);

  function handleThemeChange(event) {
    const nextTheme = event.target.checked ? "dark" : "light";

    setTheme(nextTheme);
    saveSettings({ ...loadSettings(), theme: nextTheme });
    document.documentElement.dataset.theme = nextTheme;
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
    </main>
  );
}

export default Settings;
