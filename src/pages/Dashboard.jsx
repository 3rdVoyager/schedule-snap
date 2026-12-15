import { Link } from "react-router";
import { useState, useEffect } from "react";
import { saveEvent, loadEvents } from "../utils/storage.js";
import { getEvent } from "../utils/api.js";
import "../Dashboard.css";

function Dashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setEvents(loadEvents());
  }, []);

  return (
    <main className="dashboard-page">
      <header className="dashboard-intro">
        <h1>Dashboard</h1>
        <p>
          Join an event, manage one you organize, or pick up where you left off.
        </p>
      </header>

      <section className="dashboard-actions" aria-label="Event actions">
        <article className="dashboard-card">
          <h2>Join an event</h2>
          <p>Enter the event code from your organizer.</p>
          <form id="join-form" className="dashboard-form">
            <label htmlFor="join-code-input">Event code</label>
            <input
              id="join-code-input"
              className="dashboard-input"
              name="code"
              inputMode="numeric"
              maxLength="11"
              autoComplete="off"
              placeholder="12345678"
            />
            <button type="submit" className="button-primary-outline">
              Continue
            </button>
          </form>
        </article>

        <article className="dashboard-card">
          <h2>Manage an event</h2>
          <p>Paste your organizer key to open an event you organize.</p>
          <form id="add-organizer-form" className="dashboard-form">
            <label htmlFor="organizer-key-input">Organizer key</label>
            <input
              id="organizer-key-input"
              className="dashboard-input"
              name="organizerKey"
              autoComplete="off"
              spellCheck="false"
              placeholder="Paste your organizer key"
            />
            <button type="submit" className="button-primary-outline">
              Continue
            </button>
          </form>
        </article>
      </section>

      <section className="dashboard-saved">
        <article className="dashboard-card" id="organizer-section">
          <h2>Your events</h2>
          <p>Events you organize on this device.</p>
          <ul id="organizer-events-list"></ul>
          <div id="organizer-empty" className="dashboard-empty" hidden>
            <p>No events yet.</p>
            <p>Create a new event or add one with an organizer key.</p>
            <Link className="button button-primary" to="/app/events/new">
              Create an event
            </Link>
          </div>
        </article>

        <article className="dashboard-card" id="responses-section">
          <h2>Your responses</h2>
          <p>Events you have responded to on this device.</p>
          <ul id="my-responses-list"></ul>
          <div id="responses-empty" className="dashboard-empty" hidden>
            <p>No responses yet.</p>
            <p>Join an event to submit your availability.</p>
          </div>
        </article>
      </section>

      <p className="dashboard-note">
        Saved events and responses are stored on this device only.
      </p>
    </main>
  );
}

export default Dashboard;
