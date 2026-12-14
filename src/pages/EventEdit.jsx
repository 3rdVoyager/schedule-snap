import EventSetup from "../components/EventSetup";
import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getEvent, updateEvent } from "../utils/api.js";
import "../forms.css";

function EventEdit() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    getEvent(eventId).then(setEvent);
  }, [eventId]);

  if (!event) {
    return <p>Loading event...</p>;
  }

  async function onUpdateEvent(updatedEvent) {
    return await updateEvent(eventId, updatedEvent);
  }

  return <EventSetup event={event} onUpdateEvent={onUpdateEvent} />;
}

export default EventEdit;
