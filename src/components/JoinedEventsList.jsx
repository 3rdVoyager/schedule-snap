import { useEffect, useState } from "react";
import { Link } from "react-router";
import "../Events.css";
import { getEvent } from "../utils/api.js";
import { loadEvents, removeEvent } from "../utils/storage.js";
import ErrorState from "./ErrorState.jsx";
import LoadingState from "./LoadingState.jsx";
import EmptyState from "./EmptyState.jsx";

async function fetchJoinedEvents() {
  const savedEvents = loadEvents().filter((event) => !event.organizerKey);

  return Promise.all(
    savedEvents.map(async (savedEvent) => {
      try {
        return {
          ...savedEvent,
          event: await getEvent(savedEvent.id),
        };
      } catch (error) {
        if (error.status === 404) {
          removeEvent(savedEvent.id);
          return null;
        }

        throw error;
      }
    }),
  ).then((events) => events.filter(Boolean));
}

function JoinedEventsList() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadJoinedEvents() {
      try {
        setEvents(await fetchJoinedEvents());
      } catch (error) {
        setError(error);
      }
    }

    loadJoinedEvents();
  }, []);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (!events) {
    return <LoadingState message="Loading joined events..." />;
  }

  async function onRemoveEvent(eventId) {
    if (!window.confirm("Remove this event?")) {
      return;
    }

    try {
      removeEvent(eventId);
      setEvents(await fetchJoinedEvents());
    } catch (error) {
      setError(error);
    }
  }

  if (events.length === 0) {
    return (
      <EmptyState
        title="No joined events yet"
        message="Open an event link or paste an event ID into the dashboard to see it here."
        actionLabel="Go to Dashboard"
        actionTo="/app"
      />
    );
  }

  return (
    <section className="saved-events">
      <ul>
        {events.map(({ event, id }) => (
          <li key={id}>
            <Link className="saved-event-title" to={`/app/events/${event.id}`}>
              {event.title}
            </Link>
            <div className="saved-event-actions">
              <Link
                to={`/app/events/${event.id}`}
                className="button button-small button-secondary-outline"
              >
                View
              </Link>
              <Link
                to={`/app/events/${event.id}/respond`}
                className="button button-small button-secondary-outline"
              >
                Respond
              </Link>
              <Link
                to={`/app/events/${event.id}/results`}
                className="button button-small button-secondary-outline"
              >
                Results
              </Link>
              <button
                onClick={() => onRemoveEvent(event.id)}
                className="button button-small button-danger-outline"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default JoinedEventsList;
