import { useParams } from "react-router";
import "../EventOverview.css";
import { loadEvent } from "../utils/storage.js";
import OrganizerOverview from "../components/OrganizerOverview.jsx";
import ParticipantOverview from "../components/ParticipantOverview.jsx";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";

function EventOverview() {
  const { eventId } = useParams();
  const { event, error, loading } = useEvent(eventId);
  const organizerKey = loadEvent(eventId)?.organizerKey;

  if (error) {
    return <ErrorState error={error} />;
  }

  if (loading) {
    return <LoadingState message="Loading event..." />;
  }

  return organizerKey ? (
    <OrganizerOverview event={event} />
  ) : (
    <ParticipantOverview event={event} />
  );
}

export default EventOverview;
