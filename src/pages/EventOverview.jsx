import { useParams } from "react-router";
import "../EventOverview.css";
import ParticipantOverview from "../components/ParticipantOverview.jsx";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";

function EventOverview() {
  const { eventId } = useParams();
  const { event, error, loading } = useEvent(eventId);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (loading) {
    return <LoadingState message="Loading event..." />;
  }

  return <ParticipantOverview event={event} />;
}

export default EventOverview;
