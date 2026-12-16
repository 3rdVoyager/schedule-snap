import { useEffect, useState } from "react";
import { Link } from "react-router";
import "../Events.css";
import { deleteEvent, getEvent } from "../utils/api.js";
import { loadEvents, removeEvent } from "../utils/storage.js";
import ErrorState from "./ErrorState.jsx";
import LoadingState from "./LoadingState.jsx";
import EmptyState from "./EmptyState.jsx";

async function fetchManagedEvents() {
  const savedEvents = loadEvents().filter((event) => event.organizerKey);
  const events = await Promise.all(
    savedEvents.map(async (savedEvent) => {
      try {
        return await getEvent(savedEvent.id);
      } catch (error) {
        if (error.status === 404) {
          removeEvent(savedEvent.id);
          return null;
        }

        throw error;
      }
    }),
  );

  return events.filter(Boolean);
}

function ManagedEventsList() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadManagedEvents() {
      try {
        setEvents(await fetchManagedEvents());
      } catch (error) {
        setError(error);
      }
    }

    loadManagedEvents();
  }, []);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (!events) {
    return <LoadingState message="Loading managed events..." />;
  }

  async function onDeleteEvent(eventId) {
    if (!window.confirm("Delete this event?")) {
      return;
    }

    try {
      const savedEvent = loadEvents().find((event) => event.id === eventId);
      await deleteEvent(eventId, savedEvent.organizerKey);
      removeEvent(eventId);
      setEvents(await fetchManagedEvents());
    } catch (error) {
      setError(error);
    }
  }

  if (events.length === 0) {
    return (
      <EmptyState
        title="No managed events yet"
        message="Create your first event to start finding a time that works for everyone."
        actionLabel="Create your first event"
        actionTo="/app/events/new"
      />
    );
  }

  return (
    <section className="saved-events">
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
                to={`/app/events/${event.id}/manage`}
                className="button button-small button-secondary-outline"
              >
                Manage
              </Link>
              <Link
                to={`/app/events/${event.id}/edit`}
                className="button button-small button-secondary-outline"
              >
                Edit
              </Link>
              <Link
                to={`/app/events/${event.id}/results`}
                className="button button-small button-secondary-outline"
              >
                Results
              </Link>
              <button
                onClick={() => onDeleteEvent(event.id)}
                className="button button-small button-danger-outline"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ManagedEventsList;
