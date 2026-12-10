import { Link } from "react-router";
import "../Events.css";

function Events({ events }) {
  return (
    <main className="events-page">
      <Link to="/events/setup" className="button button-primary">
        Create an event
      </Link>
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
