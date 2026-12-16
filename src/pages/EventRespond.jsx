import { useParams, Link } from "react-router";
import Scheduler from "../components/scheduler/Scheduler";
import UserInput from "../components/UserInput";
import { useState } from "react";
import { createResponse, updateResponse } from "../utils/api.js";
import ErrorState from "../components/ErrorState.jsx";
import useEvent from "../hooks/useEvent.js";
import LoadingState from "../components/LoadingState.jsx";
import { saveResponse } from "../utils/storage.js";

function EventRespond() {
  const { eventId } = useParams();
  const { event, error: eventError, loading } = useEvent(eventId);
  const [participantName, setParticipantName] = useState("");
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  if (eventError || error) {
    return <ErrorState error={eventError || error} />;
  }

  if (loading) {
    return <LoadingState message="Loading event..." />;
  }

  if (!event) {
    return <ErrorState error={new Error("Event not found")} />;
  }

  async function handleUserSubmit(name) {
    try {
      const cleanName = name.trim();
      const existingResponse = event.responses.find(
        (response) => response.name === cleanName,
      );
      const savedResponse =
        existingResponse ||
        (await createResponse(eventId, {
          participantName: cleanName,
          times: [],
        }));

      saveResponse(eventId, savedResponse.id, cleanName);
      setResponse(savedResponse);
      setParticipantName(cleanName);
    } catch (error) {
      setError(error);
    }
  }

  async function handleToggleTime(timeRange) {
    try {
      const updatedTimes = response.times.includes(timeRange)
        ? response.times.filter((time) => time !== timeRange)
        : [...response.times, timeRange];
      const updatedResponse = await updateResponse(eventId, response.id, {
        times: updatedTimes,
      });

      setResponse(updatedResponse);
    } catch (error) {
      setError(error);
    }
  }

  return (
    <>
      {participantName ? (
        <main>
          <div className="page-header">
            <h1>{event.title}</h1>
            <Link className="button button-primary" to={`/app/events/${eventId}`}>
              Back to Event Overview
            </Link>
          </div>
          <p>Responding as <strong>{participantName}</strong></p>
          <Scheduler
            startDate={new Date(event.startDate)}
            endDate={new Date(event.endDate)}
            selectedTimes={response.times}
            onTimeSelect={handleToggleTime}
          />
        </main>
      ) : (
        <main className="form-page">
          <h1>{event.title}</h1>
          <UserInput onSubmit={handleUserSubmit} />
        </main>
      )}
    </>
  );
}

export default EventRespond;
