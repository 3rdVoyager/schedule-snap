import { useState } from "react";
import { useNavigate } from "react-router";
import { getManagedEvent } from "../utils/api.js";
import { saveEvent } from "../utils/storage.js";
import "../forms.css";

function ManageAccess() {
  const navigate = useNavigate();
  const [organizerKey, setOrganizerKey] = useState("");
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanKey = organizerKey.trim();

    if (!cleanKey) {
      setError("Enter your organizer key to continue.");
      return;
    }

    try {
      const managedEvent = await getManagedEvent(cleanKey);
      saveEvent(managedEvent.id, cleanKey);
      navigate(`/app/events/${managedEvent.id}/manage`);
    } catch (error) {
      setError(error);
    }
  }

  return (
    <main className="form-page">
      <h1>Manage an event</h1>
      <p>Enter the organizer key for the event.</p>
      <section className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="organizer-key">Organizer key</label>
            <input
              className="form-input"
              id="organizer-key"
              type="password"
              value={organizerKey}
              onChange={(event) => {
                setOrganizerKey(event.target.value);
                setError(null);
              }}
              autoComplete="off"
              spellCheck="false"
              required
            />
          </div>
          {error ? (
            <p className="form-error">{error.message || error}</p>
          ) : null}
          <button type="submit">Continue</button>
        </form>
      </section>
    </main>
  );
}

export default ManageAccess;
