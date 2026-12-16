import { useState } from "react";
import { useNavigate } from "react-router";
import { getManagedEvent } from "../utils/api.js";
import { saveEvent } from "../utils/storage.js";
import "../forms.css";

function JoinEvent() {
  const navigate = useNavigate();
  const [eventId, setEventId] = useState("");
  const [organizerKey, setOrganizerKey] = useState("");
  const [joinError, setJoinError] = useState(null);
  const [manageError, setManageError] = useState(null);

  function handleJoinSubmit(event) {
    event.preventDefault();
    const cleanEventId = eventId.trim();

    if (!cleanEventId) {
      setJoinError("Enter an event ID to continue.");
      return;
    }

    navigate(`/app/events/${cleanEventId}`);
  }

  async function handleManageSubmit(event) {
    event.preventDefault();
    const cleanKey = organizerKey.trim();

    if (!cleanKey) {
      setManageError("Enter your organizer key to continue.");
      return;
    }

    try {
      const managedEvent = await getManagedEvent(cleanKey);
      saveEvent(managedEvent.id, cleanKey);
      navigate(`/app/events/${managedEvent.id}/manage`);
    } catch (error) {
      setManageError(error);
    }
  }

  return (
    <main className="form-page join-event-page">
      <header>
        <h1>Join an event</h1>
        <p>Access an event as a participant or organizer.</p>
      </header>
      <div className="join-event-forms">
        <section className="form-card">
          <h2>Join as a participant</h2>
          <p>Enter the event ID shared by the organizer.</p>
          <form onSubmit={handleJoinSubmit}>
            <div className="form-field">
              <label htmlFor="event-id">Event ID</label>
              <input
                className="form-input"
                id="event-id"
                value={eventId}
                onChange={(event) => {
                  setEventId(event.target.value);
                  setJoinError(null);
                }}
                autoComplete="off"
                spellCheck="false"
                placeholder="Paste an event UUID"
                required
              />
            </div>
            {joinError ? <p className="form-error">{joinError}</p> : null}
            <button type="submit">Continue</button>
          </form>
        </section>

        <section className="form-card">
          <h2>Manage as an organizer</h2>
          <p>Enter the organizer key for the event.</p>
          <form onSubmit={handleManageSubmit}>
            <div className="form-field">
              <label htmlFor="organizer-key">Organizer key</label>
              <input
                className="form-input"
                id="organizer-key"
                type="password"
                value={organizerKey}
                onChange={(event) => {
                  setOrganizerKey(event.target.value);
                  setManageError(null);
                }}
                autoComplete="off"
                required
              />
            </div>
            {manageError ? (
              <p className="form-error">
                {manageError.message || manageError}
              </p>
            ) : null}
            <button type="submit">Continue</button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default JoinEvent;
