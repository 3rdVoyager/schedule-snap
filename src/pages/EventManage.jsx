import { useParams } from "react-router";
import "../EventOverview.css";
import { loadEvent } from "../utils/storage.js";
import OrganizerOverview from "../components/OrganizerOverview.jsx";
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

  return <OrganizerOverview event={event} />;
}

export default EventManage;
