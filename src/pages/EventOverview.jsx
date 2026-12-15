import { useParams } from "react-router";
import "../EventOverview.css";
import { useState, useEffect } from "react";
import { getEvent } from "../utils/api.js";
import { loadEvent } from "../utils/storage.js";
import OrganizerOverview from "../components/OrganizerOverview.jsx";
import ParticipantOverview from "../components/ParticipantOverview.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function EventOverview() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [organizerKey, setOrganizerKey] = useState(null);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    async function loadOverview() {
      try {
        const savedEvent = loadEvent(eventId);
        const eventFromServer = await getEvent(eventId);
        setOrganizerKey(savedEvent?.organizerKey ?? null);
        setEvent(eventFromServer);
      } catch (error) {
        setError(error);
      }
    }
    loadOverview();
  }, [eventId]);

  if (error) {
    return <ErrorMessage error={error} />;
  }

  if (!event) {
    return <p>Loading event...</p>;
  }

  return organizerKey ? (
    <OrganizerOverview event={event} />
  ) : (
    <ParticipantOverview event={event} />
  );
}

export default EventOverview;
