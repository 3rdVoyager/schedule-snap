import EventSetup from "./EventSetup";
import "../forms.css";

function EventNew({ setEvents }) {
  function onCreateEvent(newEvent) {
    setEvents((currentEvents) => [...currentEvents, newEvent]);
  }
  return <EventSetup onCreateEvent={onCreateEvent} />;
}

export default EventNew;
