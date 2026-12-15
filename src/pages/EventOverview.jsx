import { useParams } from "react-router";
import "../EventOverview.css";
import { useState, useEffect } from "react";
import { getEvent } from "../utils/api.js";
import { loadEvent } from "../utils/storage.js";
import OrganizerOverview from "../components/OrganizerOverview.jsx";
import ParticipantOverview from "../components/ParticipantOverview.jsx";

function EventOverview() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [organizerKey, setOrganizerKey] = useState(null);

  useEffect(() => {
    async function loadOverview() {
      const savedEvent = loadEvent(eventId);
      const eventFromServer = await getEvent(eventId);
      setOrganizerKey(savedEvent?.organizerKey ?? null);
      setEvent(eventFromServer);
    }
    loadOverview();
  }, [eventId]);

  if (!event) {
    return <p>Loading event...</p>;
  }

  return ( organizerKey ? (
    <OrganizerOverview event={event} />
  ) : (
    <ParticipantOverview event={event} />
  ));
}

export default EventOverview;
