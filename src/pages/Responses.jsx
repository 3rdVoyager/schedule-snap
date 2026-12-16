import { useEffect, useState } from "react";
import { Link } from "react-router";
import "../Responses.css";
import { getEvent } from "../utils/api.js";
import { loadResponses } from "../utils/storage.js";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";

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
      {responses.length > 0 ? (
        <section className="saved-responses">
          <div className="page-header">
            <h1>Your Responses</h1>
          </div>
          <ul>
            {responses.map(({ event, response, participantName, responseId }) => (
              <li key={`${event.id}-${responseId}`}>
                <div>
                  <Link
                    className="saved-response-title"
                    to={`/app/events/${event.id}`}
                  >
                    {event.title}
                  </Link>
                  <p>
                    Responding as <strong>{participantName}</strong>
                  </p>
                </div>
                <div className="saved-response-actions">
                  <span>
                    {response?.times?.length ?? 0} available{" "}
                    {response?.times?.length === 1 ? "time" : "times"}
                  </span>
                  <Link
                    to={`/app/events/${event.id}/respond`}
                    className="button button-small button-primary-outline"
                  >
                    Open
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="no-responses">
          <h1>No responses yet</h1>
          <p>Join an event and submit your availability to see it here.</p>
          <Link to="/app" className="button button-primary">
            Find an event
          </Link>
        </section>
      )}
    </main>
  );
}

export default Responses;
