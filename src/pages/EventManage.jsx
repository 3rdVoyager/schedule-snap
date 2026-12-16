import { Link, useParams } from "react-router";
import "../EventOverview.css";
import { loadEvent } from "../utils/storage.js";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";

function EventManage() {
  const { eventId } = useParams();
  const { event, error, loading } = useEvent(eventId);
  const savedEvent = loadEvent(eventId);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (loading) {
    return <LoadingState message="Loading event..." />;
  }

  if (!savedEvent?.organizerKey) {
    const accessError = new Error(
      "You do not have organizer access to this event.",
    );
    accessError.status = 403;
    return <ErrorState error={accessError} />;
  }

  async function copyResponseLink() {
    const link = `${window.location.origin}/app/events/${event.id}/respond`;
    await navigator.clipboard.writeText(link);
  }

  return (
    <main className="event-overview">
      <div className="event-overview-header">
        <div>
          <h1>{event.title}</h1>
        </div>
        <Link className="button button-primary" to="/app/events?tab=managed">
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
          <Link
            className="button button-secondary-outline"
            to={`/app/events/${event.id}/edit`}
          >
            Edit Event
          </Link>
          <Link
            className="button button-secondary-outline"
            to={`/app/events/${event.id}/`}
          >
            Open Participant View
          </Link>
        </div>
      </section>

      <section className="event-share">
        <div>
          <h2>Share this event</h2>
          <p>
            Send this link to participants so they can respond to the event.
          </p>
        </div>
        <button
          className="button button-primary"
          onClick={copyResponseLink}
        >
          Copy Link
        </button>
      </section>
    </main>
  );
}

export default EventManage;
