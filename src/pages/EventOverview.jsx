import { useParams, Link } from "react-router";
import MissingEvent from "../components/MissingEvent";
import "../EventOverview.css";

function EventOverview({ events }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);

  if (!event) {
    return <MissingEvent />;
  }

  async function copyResponseLink(eventId) {
    const link = `${window.location.origin}/events/${eventId}/respond`;
    await navigator.clipboard.writeText(link);
  }

  return (
    <main className="event-overview">
      <div className="event-overview-header">
        <div>
          <h1>{event.title}</h1>
          <div className="event-overview-header-dates">
            <p className="event-overview-header-date"><strong>Created at:</strong> {new Date(event.createdAt).toLocaleString()}</p>
            <p className="event-overview-header-date"><strong>Updated at:</strong> {new Date(event.updatedAt).toLocaleString()}</p>
          </div>
          <p>{event.description || "No description provided."}</p>
        </div>
        <Link className="button button-secondary" to="/events">
          Back to Events List
        </Link>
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
            className="button button-primary"
            to={`/events/${eventId}/respond`}
          >
            Respond
          </Link>
          <Link
            className="button button-secondary"
            to={`/events/${eventId}/results`}
          >
            View Results
          </Link>
          <Link
            className="button button-secondary"
            to={`/events/${eventId}/edit`}
          >
            Edit Event
          </Link>
        </div>
      </section>

      <section className="event-share">
        <div>
          <h2>Share this event</h2>
          <p>
            Send this link to participants so they can add their availability.
          </p>
        </div>
        <button
          className="button button-primary"
          onClick={() => copyResponseLink(eventId)}
        >
          Copy Response Link
        </button>
      </section>
    </main>
  );
}

export default EventOverview;
