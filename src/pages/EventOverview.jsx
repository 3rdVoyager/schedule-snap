import { Link, useNavigate, useParams } from "react-router";
import "../EventOverview.css";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";
import { removeEvent } from "../utils/storage.js";

function EventOverview() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { event, error, loading } = useEvent(eventId);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (loading) {
    return <LoadingState message="Loading event..." />;
  }

  async function onRemoveEvent() {
    if (!window.confirm("Remove this event?")) {
      return;
    }
    removeEvent(event.id);
    navigate("/app/events?tab=joined");
  }

  return (
    <main className="event-overview">
      <div className="event-overview-header">
        <div>
          <h1>{event.title}</h1>
        </div>
        <Link className="button button-primary" to="/app/events?tab=joined">
          All Events
        </Link>
      </div>

      <div className="event-overview-meta">
        <div className="event-overview-header-dates">
          <p className="event-overview-header-date">
            <strong>Created at:</strong>{" "}
            {new Date(event.createdAt).toLocaleString()}
          </p>
          <p className="event-overview-header-date">
            <strong>Updated at:</strong>{" "}
            {new Date(event.updatedAt).toLocaleString()}
          </p>
        </div>
        <p>{event.description || "No description provided."}</p>
      </div>

      <section className="event-details" aria-label="Event details">
        <div>
          <strong>Starts</strong>
          <span>
            {new Date(event.startDate).toLocaleDateString()} at{" "}
            {new Date(event.startDate).toLocaleTimeString()}
          </span>
        </div>
        <div>
          <strong>Ends</strong>
          <span>
            {new Date(event.endDate).toLocaleDateString()} at{" "}
            {new Date(event.endDate).toLocaleTimeString()}
          </span>
        </div>
        <div>
          <strong>Responses</strong>
          <span>{event.responses.length}</span>
        </div>
      </section>

      <section className="event-actions" aria-label="Event actions">
        <h2>Actions</h2>
        <div>
          <Link
            className="button button-secondary-outline"
            to={`/app/events/${event.id}/respond`}
          >
            Respond
          </Link>
          <Link
            className="button button-secondary-outline"
            to={`/app/events/${event.id}/results`}
          >
            View Results
          </Link>
        </div>
      </section>

      <section className="remove-event">
        <h2>Remove Event</h2>
        <p>Remove this event from your list of joined events.</p>
        <button className="button button-danger" onClick={onRemoveEvent}>
          Remove Event
        </button>
      </section>
    </main>
  );
}

export default EventOverview;
