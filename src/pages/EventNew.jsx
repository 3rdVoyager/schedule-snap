import EventSetup from "../components/EventSetup";
import { createEvent } from "../utils/api.js";
import "../forms.css";

function EventNew(){
  async function onCreateEvent(newEvent) {
    return await createEvent(newEvent);
  }
  return <EventSetup onCreateEvent={onCreateEvent} />;
}

export default EventNew;
