import { Link, useLocation } from "react-router";
import "../Header.css";

function Header() {
  const location = useLocation();
  const isApp = location.pathname.startsWith("/app");

  return isApp ? (
    <header className="site-header">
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
        <Link className="nav-link" to="/app">
          Dashboard
        </Link>
        <Link className="nav-link" to="/app/events">
          Events
        </Link>
        <Link className="button button-primary" to="/app/events/new">
          Create Event
        </Link>
      </nav>
    </header>
  ) : (
    <header className="site-header">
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
        <Link className="button button-primary" to="/app">
          Get Started
        </Link>
      </nav>
    </header>
  );
}

export default Header;
