import { Link } from "react-router";
import "../Events.css";
import { useState, useEffect } from "react";
import { getEvent, deleteEvent } from "../utils/api.js";
import { loadEvents, removeEvent } from "../utils/storage.js";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";

async function fetchSavedEvents() {
  const savedEvents = loadEvents();

  return Promise.all(savedEvents.map((event) => getEvent(event.id)));
}

function Events() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        const loadedEvents = await fetchSavedEvents();
        setEvents(loadedEvents);
      } catch (error) {
        setError(error);
      }
    }

    loadEvents();
  }, []);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (!events) {
    return <LoadingState message="Loading events..." />;
  }

  async function onDeleteEvent(eventId) {
    if (!window.confirm("Delete this event?")) {
      return;
    }

    try {
      const savedEvent = loadEvents().find((event) => event.id === eventId);

      await deleteEvent(eventId, savedEvent.organizerKey);
      removeEvent(eventId);

      setEvents(await fetchSavedEvents());
    } catch (error) {
      setError(error);
    }
  }
  return (
    <main className="events-page">
      {events.length > 0 ? (
        <section className="saved-events">
          <div className="page-header">
            <h1>Your Events</h1>
            <Link to="/app/events/new" className="button button-primary">
              Create an event
            </Link>
          </div>
          <ul>
            {events.map((event) => (
              <li key={event.id}>
                <Link
                  className="saved-event-title"
                  to={`/app/events/${event.id}/manage`}
                >
                  {event.title}
                </Link>
                <div className="saved-event-actions">
                  <Link
                    to={`/app/events/${event.id}/results`}
                    className="button button-small button-primary-outline"
                  >
                    View Results
                  </Link>
                  <Link
                    to={`/app/events/${event.id}/edit`}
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
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="no-events">
          <h1>No events yet</h1>
          <p>Create your first event to start finding a time that works for
            everyone.</p>
          <Link to="/app/events/new" className="button button-primary">
            Create your first event
          </Link>
        </section>
      )}
    </main>
  );
}

export default Events;
