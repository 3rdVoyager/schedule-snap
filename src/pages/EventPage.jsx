import { useParams, Link } from "react-router";
import SchedulingGrid from "../components/SchedulingGrid";

function EventPage() {
  const { id } = useParams();

  return (
    <>
      <main>
      <Link className="button button-primary" to="/events">All Events</Link>
      <h1>Event {id}</h1>
        <SchedulingGrid></SchedulingGrid>
      </main>
    </>
  );
}

export default EventPage;
