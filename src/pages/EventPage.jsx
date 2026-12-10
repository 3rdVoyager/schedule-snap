import { useParams, Link } from "react-router";
import { useState } from "react";
import SchedulingGrid from "../components/SchedulingGrid";
import UserInput from "../components/UserInput";

function EventPage({ events, setEvents }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);
  const [participantName, setParticipantName] = useState("");

  if (!event) {
    return (
      <main>
        <Link className="button button-primary" to="/events">
          All Events
        </Link>
        <h1>Event not found</h1>
      </main>
    );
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

  function updateEventResponse(timeRange) {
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
      <main>
        <Link className="button button-primary" to="/events">
          All Events
        </Link>
        <h1>{event.title}</h1>
        {participantName ? (
          <SchedulingGrid
            selectedTimes={selectedTimes}
            onUpdateEventResponse={updateEventResponse}
          />
        ) : (
          <UserInput onSubmit={handleUserSubmit} />
        )}
      </main>
    </>
  );
}

export default EventPage;
