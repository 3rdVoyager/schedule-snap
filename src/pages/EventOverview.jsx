import { useParams } from "react-router";
import "../EventOverview.css";
import { loadEvent } from "../utils/storage.js";
import OrganizerOverview from "../components/OrganizerOverview.jsx";
import ParticipantOverview from "../components/ParticipantOverview.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import useEvent from "../hooks/useEvent.js";

function EventOverview() {
  const { eventId } = useParams();
  const { event, error, loading } = useEvent(eventId);
  const organizerKey = loadEvent(eventId)?.organizerKey;

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (loading) {
    return <p>Loading event...</p>;
  }

  return organizerKey ? (
    <OrganizerOverview event={event} />
  ) : (
    <ParticipantOverview event={event} />
  );
}

export default EventOverview;
