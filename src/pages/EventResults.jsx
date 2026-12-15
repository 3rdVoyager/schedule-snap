import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import { getEvent } from "../utils/api.js";
import ErrorMessage from "../components/ErrorMessage.jsx";
import "../EventResults.css";

function getSlotLevel(count, participantCount) {
  if (participantCount === 0 || count === 0) {
    return "0-percent";
  }

  const percentage = count / participantCount;

  if (percentage === 1) {
    return "100-percent";
  }

  if (percentage >= 0.8) {
    return "80-percent";
  }

  if (percentage >= 0.6) {
    return "60-percent";
  }
  if (percentage >= 0.4) {
    return "40-percent";
  }
  return "20-percent";
}

function getSlotPercentage(count, participantCount) {
  if (participantCount === 0 || count === 0) {
    return 0;
  }
  return count / participantCount;
}

function EventResults() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvent() {
      try {
        const eventFromServer = await getEvent(eventId);
        setEvent(eventFromServer);
      } catch (error) {
        setError(error);
      }
    }
    loadEvent();
  }, [eventId]);

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!event) {
    return <p>Loading event...</p>;
  }

  const slotCounts = {};
  event.responses.forEach((response) => {
    response.times.forEach((time) => {
      slotCounts[time] = (slotCounts[time] || 0) + 1;
    });
  });

  const participantCount = event.responses.length;
  const slotLevels = {};
  Object.entries(slotCounts).forEach(([time, count]) => {
    slotLevels[time] = {
      level: getSlotLevel(count, participantCount),
      percentage: getSlotPercentage(count, participantCount),
    };
  });

  return (
    <main>
      <div className="page-header">
        <h1>{event.title} Results</h1>
        <Link className="button button-primary" to={`/app/events/${eventId}`}>
          Back to Event Overview
        </Link>
      </div>
      <section className="results-summary">
        <h2>Best Dates and Times</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Date and Time</th>
              <th scope="col">Percent Available</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(slotLevels).map(([time, { level, percentage }]) =>
              percentage >= 0.75 ? (
                <tr key={time}>
                  <td>{time}</td>
                  <td>
                    <span className={`percentage-badge level-${level}`}>
                      {Math.round(percentage * 100)}%
                    </span>
                  </td>
                </tr>
              ) : null,
            )}
          </tbody>
        </table>
      </section>

      <section className="results-dates-summary">
        <h2>All Dates and Times</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Date and Time</th>
              <th scope="col">Percent Available</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(slotLevels).map(([time, { level, percentage }]) => (
              <tr key={time}>
                <td>{time}</td>
                <td>
                  <span className={`percentage-badge level-${level}`}>
                    {Math.round(percentage * 100)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <h2>Participant Responses ({event.responses.length})</h2>
      {event.responses.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th scope="col">Participant</th>
              <th scope="col">Available times</th>
            </tr>
          </thead>
          <tbody>
            {event.responses.map((response) => (
              <tr key={response.name}>
                <th scope="row">{response.name}</th>
                <td>
                  {response.times.map((time) => (
                    <span
                      key={time}
                      className={`time-widget level-${slotLevels[time].level}`}
                    >
                      {time}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No responses yet.</p>
      )}
    </main>
  );
}

export default EventResults;
