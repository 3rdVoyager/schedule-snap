import EventSetup from "../components/EventSetup";
import { useParams } from "react-router";
import { updateEvent } from "../utils/api.js";
import "../forms.css";
import { loadEvents } from "../utils/storage.js";
import ErrorMessage from "../components/ErrorMessage.jsx";
import useEvent from "../hooks/useEvent.js";

function EventEdit() {
  const { eventId } = useParams();
  const { event, error, loading } = useEvent(eventId);

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (loading) {
    return <p>Loading event...</p>;
  }

  async function onUpdateEvent(updatedEvent) {
    const savedEvent = loadEvents().find((event) => event.id === eventId);
    return updateEvent(eventId, savedEvent.organizerKey, updatedEvent);
  }

  return <EventSetup event={event} onUpdateEvent={onUpdateEvent} />;
}

export default EventEdit;
