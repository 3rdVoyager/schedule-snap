import { useParams, Link } from "react-router";
import SchedulingGrid from "../components/SchedulingGrid";

function EventPage( {events} ) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);

  if (!event) {
    return(
    <main>
      <Link className="button button-primary" to="/events">All Events</Link>
      <h1>Event not found</h1>
    </main>
    )
  }

  return (
    <>
      <main>
      <Link className="button button-primary" to="/events">All Events</Link>
      <h1>{event.title}</h1>
        <SchedulingGrid></SchedulingGrid>
      </main>
    </>
  );
}

export default EventPage;
