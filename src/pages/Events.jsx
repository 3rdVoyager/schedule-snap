import { Link } from "react-router";
import "../Events.css";
import { useState, useEffect } from "react";
import { getEvent, deleteEvent } from "../utils/api.js";
import { loadEvents, removeEvent } from "../utils/storage.js";

function Events() {
  const [events, setEvents] = useState(null);

  useEffect(() => {
    async function loadSavedEvents() {
      const savedEvents = loadEvents();
      const loadedEvents = await Promise.all(
        savedEvents.map((event) => getEvent(event.id)),
      );
      setEvents(loadedEvents);
    }
    loadSavedEvents();
  }, []);

  if (!events) {
    return <p>Loading events...</p>;
  }

  async function onDeleteEvent(eventId) {
    if (!window.confirm("Delete this event?")) {
      return;
    }
    const savedEvent = loadEvents().find((event) => event.id === eventId);
    await deleteEvent(eventId, savedEvent.organizerKey);
    removeEvent(eventId);
    await loadSavedEvents();
  }
  return (
    <main className="events-page">
      {events.length > 0 ? (
        <section className="saved-events">
          <div className="page-header">
            <h1>Your Events</h1>
            <Link to="/events/new" className="button button-primary">
              Create an event
            </Link>
          </div>
          <ul>
            {events.map((event) => (
              <li key={event.id}>
                <Link className="saved-event-title" to={`/events/${event.id}`}>
                  {event.title}
                </Link>
                <div className="saved-event-actions">
                  <Link
                    to={`/events/${event.id}/edit`}
                    className="button button-small button-secondary-outline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => onDeleteEvent(event.id)}
                    className="button button-small button-secondary-outline"
                  >
                    Delete
                  </button>
                  <Link
                    to={`/events/${event.id}/results`}
                    className="button button-small button-primary-outline"
                  >
                    View Results
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="no-events">
          <h2>No events found</h2>
          <p>Create an event to get started.</p>
          <Link to="/events/new" className="button button-primary">
            Create an event
          </Link>
        </section>
      )}
    </main>
  );
}

export default Events;
