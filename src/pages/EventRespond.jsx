import { useParams, Link } from "react-router";
import Scheduler from "../components/scheduler/Scheduler";
import UserInput from "../components/UserInput";
import { useState, useEffect } from "react";
import { getEvent, createResponse, updateResponse } from "../utils/api.js";
import ErrorMessage from "../components/ErrorMessage.jsx";

function EventRespond() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [participantName, setParticipantName] = useState("");
  const [response, setResponse] = useState(null);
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

  async function handleUserSubmit(name) {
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

    setResponse(savedResponse);
    setParticipantName(cleanName);
  }

  async function handleToggleTime(timeRange) {
    const updatedTimes = response.times.includes(timeRange)
      ? response.times.filter((time) => time !== timeRange)
      : [...response.times, timeRange];

    const updatedResponse = await updateResponse(eventId, response.id, {
      times: updatedTimes,
    });

    setResponse(updatedResponse);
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
