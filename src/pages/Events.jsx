import { useNavigate, Link } from "react-router";
import "../Events.css";

function Events({ setEvents, events }) {
  const navigate = useNavigate();

  function createEvent() {
    const newEvent = { id: Date.now() };
    setEvents((currentEvents) => [...currentEvents, newEvent]);
    navigate(`/events/${newEvent.id}`);
  }

  return (
    <main className="events-page">
      <button onClick={createEvent} className="button button-primary">
        Create an event
      </button>
      {events.length > 0 && (
        <section className="saved-events">
          <h2>Your events</h2>
          <ul>
            {events.map((event) => (
              <li key={event.id}>
                <Link to={`/events/${event.id}`}>Event {event.id}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default Events;
