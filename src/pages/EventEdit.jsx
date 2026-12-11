import EventSetup from "./EventSetup";
import { useParams } from "react-router";
import "../forms.css";

function EventEdit({ events, setEvents }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);
  if (!event) {
    return <div>Event not found</div>;
  }

  function onUpdateEvent(updatedEvent) {
    setEvents((currentEvents) =>
      currentEvents.map((currentEvent) =>
        currentEvent.id === updatedEvent.id ? updatedEvent : currentEvent,
      ),
    );
  }
  return <EventSetup event={event} onUpdateEvent={onUpdateEvent} />;
}

export default EventEdit;
