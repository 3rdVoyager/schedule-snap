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
        <div className="page-header">
          <h1>{event.title}</h1>
          <Link className="button button-primary" to="/events">
            Back to Events List
          </Link>
        </div>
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
