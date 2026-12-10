import { useParams, Link } from "react-router";
import MissingEvent from "../components/MissingEvent";

function EventOverview({ events }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);

  if (!event) {
    return <MissingEvent />;
  }

  return (
    <>
      <main>
        <Link className="button button-primary" to="/events">
          All Events
        </Link>
        <h1>{event.title}</h1>
        <p>{event.description}</p>
        <Link
          className="button button-primary"
          to={`/events/${eventId}/respond`}
        >
          Respond
        </Link>
        <Link
          className="button button-primary"
          to={`/events/${eventId}/results`}
        >
          Results
        </Link>
      </main>
    </>
  );
}

export default EventOverview;
