import { useParams, Link } from "react-router";
import { useState } from "react";
import Scheduler from "../components/scheduler/Scheduler";
import UserInput from "../components/UserInput";
import MissingEvent from "../components/MissingEvent";

function EventRespond({ events, setEvents }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);
  const [participantName, setParticipantName] = useState("");

  if (!event) {
    return <MissingEvent />;
  }

  const response = event.responses.find(
    (response) => response.name === participantName,
  );
  const selectedTimes = response ? response.times : [];

  function updateEvent(updatedEvent) {
    setEvents((currentEvents) =>
      currentEvents.map((currentEvent) =>
        String(currentEvent.id) === eventId ? updatedEvent : currentEvent,
      ),
    );
  }

  function handleUserSubmit(name) {
    setParticipantName(name);
    if (!event.responses.find((response) => response.name === name)) {
      updateEvent({
        ...event,
        responses: [...event.responses, { name, times: [] }],
      });
    }
  }

  function handleToggleTime(timeRange) {
    updateEvent({
      ...event,
      responses: event.responses.map((response) => {
        if (response.name !== participantName) {
          return response;
        }

        const isSelected = response.times.includes(timeRange);

        const updatedTimes = isSelected
          ? response.times.filter((time) => time !== timeRange)
          : [...response.times, timeRange];

        return {
          ...response,
          times: updatedTimes,
        };
      }),
    });
  }

  return (
    <>
      {participantName ? (
        <main>
          <div className="page-header">
            <h1>{event.title}</h1>
            <Link className="button button-primary" to={`/events/${eventId}`}>
              Back to Event Overview
            </Link>
          </div>
          <Scheduler
            startDate={new Date(event.startDate)}
            endDate={new Date(event.endDate)}
            selectedTimes={selectedTimes}
            onTimeSelect={handleToggleTime}
          />
        </main>
      ) : (
        <main className="form-page">
          <h1>Respond to {event.title}</h1>
          <UserInput onSubmit={handleUserSubmit} />
        </main>
      )}
    </>
  );
}

export default EventRespond;
