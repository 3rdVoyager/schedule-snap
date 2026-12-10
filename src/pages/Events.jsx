import { Link } from "react-router";
import "../Events.css";

function Events({ events }) {
  return (
    <main className="events-page">
      {events.length > 0 ? (
        <section className="saved-events">
          <div className="page-header">
            <h2>Your events</h2>
            <Link to="/events/new" className="button button-primary">
              Create an event
            </Link>
          </div>
          <ul>
            {events.map((event) => (
              <li key={event.id}>
                <Link to={`/events/${event.id}`}>{event.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="no-events">
          <h2>No events found</h2>
          <p>Create an event to get started.</p>
          <Link to="/events/new" className="button button-primary">
            Create an event
          </Link>
        </section>
      )}
    </main>
  );
}

export default Events;
