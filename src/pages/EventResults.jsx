import { Link, useParams } from "react-router";
import MissingEvent from "../components/MissingEvent";

function EventResults({ events }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);

  if (!event) {
    return <MissingEvent />;
  }

  return (
    <main>
      <Link className="button button-primary" to="/events">
        All Events
      </Link>
      <h1>Event Results</h1>
    </main>
  );
}

export default EventResults;
