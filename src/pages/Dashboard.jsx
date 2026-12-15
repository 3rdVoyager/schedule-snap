import { Link } from "react-router";
import { useEffect, useState } from "react";
import { getEvent } from "../utils/api.js";
import { loadEvents } from "../utils/storage.js";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import "../Dashboard.css";

function Dashboard() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSavedEvents() {
      try {
        const savedEvents = loadEvents();
        const eventDetails = await Promise.all(
          savedEvents.map((savedEvent) => getEvent(savedEvent.id)),
        );

        setEvents(eventDetails);
      } catch (error) {
        setError(error);
      }
    }

    loadSavedEvents();
  }, []);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (!events) {
    return <LoadingState message="Loading saved events..." />;
  }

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
          {events.length > 0 ? (
            <ul id="organizer-events-list" className="dashboard-event-list">
              {events.map((event) => (
                <li className="dashboard-event" key={event.id}>
                  <div>
                    <Link
                      className="dashboard-event-title"
                      to={`/app/events/${event.id}`}
                    >
                      {event.title}
                    </Link>
                  </div>
                  <Link
                    className="button button-primary-outline button-small"
                    to={`/app/events/${event.id}`}
                  >
                    Open
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div id="organizer-empty" className="dashboard-empty">
              <p>No saved events found.</p>
            </div>
          )}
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
