import { Link } from "react-router";

function MissingEvent() {
  return (
    <main>
      <Link className="button button-primary" to="/events">
        All Events
      </Link>
      <h1>Event not found</h1>
    </main>
  );
}

export default MissingEvent;
