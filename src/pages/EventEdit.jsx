import EventSetup from "../components/EventSetup";
import { useParams } from "react-router";
import { updateEvent } from "../utils/api.js";
import "../forms.css";
import { loadEvents } from "../utils/storage.js";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";

function EventEdit() {
  const { eventId } = useParams();
  const { event, error, loading } = useEvent(eventId);

  if (error) {
    return <ErrorState error={error} />;
  }

  if (loading) {
    return <LoadingState message="Loading event..." />;
  }

  async function onUpdateEvent(updatedEvent) {
    const savedEvent = loadEvents().find((event) => event.id === eventId);
    return updateEvent(eventId, savedEvent.organizerKey, updatedEvent);
  }

  return (
    <EventSetup
      event={event}
      onUpdateEvent={onUpdateEvent}
      successPath={`/app/events/${eventId}/manage`}
    />
  );
}

export default EventEdit;
