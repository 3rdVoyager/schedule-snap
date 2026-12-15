import EventSetup from "../components/EventSetup";
import { createEvent } from "../utils/api.js";
import { saveEvent } from "../utils/storage.js";
import "../forms.css";

function EventNew() {
  async function onCreateEvent(newEvent) {
    const event = await createEvent(newEvent);
    saveEvent(event.id, event.organizerKey);
    return event;
  }
  return <EventSetup onCreateEvent={onCreateEvent} />;
}

export default EventNew;
