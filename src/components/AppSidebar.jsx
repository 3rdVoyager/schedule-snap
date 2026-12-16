import { Link } from "react-router";
import "../Navigation.css";
import "../AppSidebar.css";

function AppSidebar() {
  return (
    <aside className="app-sidebar" aria-label="Application navigation">
      <div className="brand">
        <Link to="/app">
          <img src="/favicon/logo.png" alt="Schedule Snap Logo" />
          <h1>
            <span className="text-primary">Schedule</span>
            <span className="text-accent">Snap</span>
          </h1>
        </Link>
      </div>
      <nav className="nav-links">
        <Link className="button button-primary" to="/app/events/new">
          Create Event
        </Link>
        <Link className="nav-link" to="/app">
          Dashboard
        </Link>
        <Link className="nav-link" to="/app/events">
          Events
        </Link>
        <Link className="nav-link" to="/app/responses">
          Responses
        </Link>
        <Link className="nav-link settings-nav-link" to="/app/settings">
          Settings
        </Link>
      </nav>
    </aside>
  );
}

export default AppSidebar;
