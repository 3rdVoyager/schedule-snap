import { useState } from "react";
import { useNavigate } from "react-router";
import "../Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [eventId, setEventId] = useState("");
  const [joinError, setJoinError] = useState("");

  function handleJoinSubmit(event) {
    event.preventDefault();
    const trimmedEventId = eventId.trim();

    if (!trimmedEventId) {
      setJoinError("Enter an event ID to continue.");
      return;
    }

    setJoinError("");
    navigate(`/app/events/${trimmedEventId}`);
  }

  return (
    <main className="dashboard-page">
      <header className="page-header">
        <h1>Dashboard</h1>
      </header>

      <section className="dashboard-actions" aria-label="Event actions">
        <article className="dashboard-card">
          <h2>Join an event</h2>
          <p>Enter the event ID shared by your organizer.</p>
          <form className="dashboard-form" onSubmit={handleJoinSubmit}>
            <label htmlFor="event-id-input">Event ID</label>
            <input
              id="event-id-input"
              className="dashboard-input"
              value={eventId}
              onChange={(event) => setEventId(event.target.value)}
              autoComplete="off"
              spellCheck="false"
              placeholder="Paste an event UUID"
              required
            />
            {joinError ? <p className="dashboard-form-error">{joinError}</p> : null}
            <button type="submit" className="button-primary-outline">
              Continue
            </button>
          </form>
        </article>

      </section>
    </main>
  );
}

export default Dashboard;
