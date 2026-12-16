import { useEffect, useState } from "react";
import { Link } from "react-router";
import "../Responses.css";
import { getEvent } from "../utils/api.js";
import { loadResponses } from "../utils/storage.js";
import ErrorState from "./ErrorState.jsx";
import LoadingState from "./LoadingState.jsx";
import EmptyState from "./EmptyState.jsx";

async function fetchJoinedEvents() {
  const savedResponses = loadResponses();

  return Promise.all(
    savedResponses.map(async (savedResponse) => ({
      ...savedResponse,
      event: await getEvent(savedResponse.eventId),
    })),
  );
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

  if (events.length === 0) {
    return (
      <EmptyState
        title="No joined events yet"
        message="Join an event and submit your availability to see it here."
        actionLabel="Go to Dashboard"
        actionTo="/app"
      />
    );
  }

  return (
    <section className="saved-responses">
      <ul>
        {events.map(({ event, responseId }) => (
          <li key={`${event.id}-${responseId}`}>
            <Link
              className="saved-response-title"
              to={`/app/events/${event.id}`}
            >
              {event.title}
            </Link>
            <div className="saved-response-actions">
              <Link
                to={`/app/events/${event.id}/respond`}
                className="button button-small button-primary-outline"
              >
                Respond
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default JoinedEventsList;
