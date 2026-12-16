import { Link, useNavigate, useParams } from "react-router";
import { useState } from "react";
import "../EventOverview.css";
import { loadEvent, removeEvent } from "../utils/storage.js";
import { deleteEvent as deleteEventRequest } from "../utils/api.js";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";

function EventManage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { event, error: eventError, loading } = useEvent(eventId);
  const [actionError, setActionError] = useState(null);
  const savedEvent = loadEvent(eventId);

  if (eventError || actionError) {
    return <ErrorState error={eventError || actionError} />;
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

  async function copyResponseCode() {
    await navigator.clipboard.writeText(event.id);
  }

  async function copyResponseLink() {
    const link = `${window.location.origin}/app/events/${event.id}/respond`;
    await navigator.clipboard.writeText(link);
  }

  async function copyOrganizerKey() {
    await navigator.clipboard.writeText(savedEvent.organizerKey);
  }

  async function onDeleteEvent() {
    if (!window.confirm("Delete this event?")) {
      return;
    }
    try {
      await deleteEventRequest(event.id, savedEvent.organizerKey);
    } catch (error) {
      setActionError(error);
    }
    removeEvent(event.id);
    navigate("/app/events?tab=managed");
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

      <div className="manage-sharing">
        <section className="event-share">
          <div>
            <h2>Share this event</h2>
            <p>
              Send this link to participants so they can respond to the event.
              Or copy the code below to share with participants.
            </p>
            <code>{savedEvent.id}</code>
          </div>
          <div className="event-share-buttons">
            <button
              className="button button-primary-outline"
              onClick={copyResponseCode}
            >
              Copy Code
            </button>
            <button
              className="button button-primary-outline"
              onClick={copyResponseLink}
            >
              Copy Link
            </button>
          </div>
        </section>

        <section className="organizer-key" aria-label="Organizer key">
          <div>
            <h2>Organizer key</h2>
            <p>
              <strong>Keep this key private.</strong> Anyone with it can manage
              or delete this event. Copy it if you need to share it with
              someone, or manage an event on another device.
            </p>
            <code>{savedEvent.organizerKey}</code>
          </div>
          <div className="event-share-buttons">
            <button
              className="button button-secondary-outline"
              onClick={copyOrganizerKey}
            >
              Copy Key
            </button>
          </div>
        </section>
      </div>

      <section className="danger-zone">
        <div>
          <h2>Danger Zone</h2>
          <p>
            Delete this event and all associated data. You will not be able to
            recover it, and all responses and event data will be lost.
          </p>
        </div>
        <button className="button button-danger" onClick={onDeleteEvent}>
          Delete Event
        </button>
      </section>
    </main>
  );
}

export default EventManage;
