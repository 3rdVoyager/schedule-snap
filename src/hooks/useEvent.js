import { useEffect, useState } from "react";
import { getEvent } from "../utils/api.js";
import { saveEvent } from "../utils/storage.js";

function useEvent(eventId) {
  const [event, setEvent] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadEvent() {
      setEvent(null);
      setError(null);
      setLoading(true);

      try {
        const eventFromServer = await getEvent(eventId);

        if (active) {
          saveEvent(eventId);
          setEvent(eventFromServer);
        }
      } catch (error) {
        if (active) {
          setError(error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadEvent();

    return () => {
      active = false;
    };
  }, [eventId]);

  return { event, error, loading };
}

export default useEvent;
