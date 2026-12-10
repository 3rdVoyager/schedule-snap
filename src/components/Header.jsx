import { Link } from "react-router";
import "../Header.css";

function Header() {
  return (
    <header>
      <div className="brand">
        <Link to="/">
          <img src="/favicon/logo.png" alt="Schedule Snap Logo" />
          <h1>
            <span className="text-primary">Schedule</span>
            <span className="text-accent">Snap</span>
          </h1>
        </Link>
      </div>
      <nav className="nav-links">
        <Link className="nav-link" to="/">
          Home
        </Link>
        <Link className="nav-link" to="/events">
          Events
        </Link>
        <Link className="button button-primary" to="/events/new">
          Create Event
        </Link>
      </nav>
    </header>
  );
}

export default Header;
