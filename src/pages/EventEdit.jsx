import EventSetup from "../components/EventSetup";
import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getEvent, updateEvent } from "../utils/api.js";
import "../forms.css";
import { loadEvents } from "../utils/storage.js";
import ErrorMessage from "../components/ErrorMessage.jsx";

function EventEdit() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvent() {
      try {
        const eventFromServer = await getEvent(eventId);
        setEvent(eventFromServer);
      } catch (error) {
        setError(error);
      }
    }
    loadEvent();
  }, [eventId]);

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!event) {
    return <p>Loading event...</p>;
  }

  async function onUpdateEvent(updatedEvent) {
    const savedEvent = loadEvents().find((event) => event.id === eventId);
    return await updateEvent(eventId, savedEvent.organizerKey, updatedEvent);
  }

  return <EventSetup event={event} onUpdateEvent={onUpdateEvent} />;
}

export default EventEdit;
