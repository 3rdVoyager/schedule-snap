import { useEffect, useState } from "react";
import { Link } from "react-router";
import "../Responses.css";
import { getEvent } from "../utils/api.js";
import { loadResponses } from "../utils/storage.js";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import EmptyState from "../components/EmptyState.jsx";

async function fetchSavedResponses() {
  const savedResponses = loadResponses();

  return Promise.all(
    savedResponses.map(async (savedResponse) => {
      const event = await getEvent(savedResponse.eventId);
      const response = event.responses.find(
        (eventResponse) => eventResponse.id === savedResponse.responseId,
      );

      return {
        ...savedResponse,
        event,
        response,
      };
    }),
  );
}

function Responses() {
  const [responses, setResponses] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSavedResponses() {
      try {
        setResponses(await fetchSavedResponses());
      } catch (error) {
        setError(error);
      }
    }

    loadSavedResponses();
  }, []);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (!responses) {
    return <LoadingState message="Loading responses..." />;
  }

  return (
    <main className="responses-page">
      <div className="page-header">
        <h1>Your Responses</h1>
      </div>
      {responses.length > 0 ? (
        <section className="saved-responses">
          <ul>
            {responses.map(({ event, responseId }) => (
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
      ) : (
        <EmptyState
          title="No responses yet"
          message="Join an event and submit your availability to see it here."
          actionLabel="Go to Dashboard"
          actionTo="/app"
        />
      )}
    </main>
  );
}

export default Responses;
