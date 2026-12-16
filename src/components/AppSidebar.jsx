import { Link, NavLink } from "react-router";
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
        <div className="nav-link-group">
          <Link className="button button-primary" to="/app/events/new">
            <span className="material-symbols-outlined" aria-hidden="true">
              add_circle
            </span>
            Create Event
          </Link>
          <NavLink className="nav-link" to="/app/join" end>
            <span className="material-symbols-outlined" aria-hidden="true">
              group_add
            </span>
            Join an Event
          </NavLink>
        </div>
        <div className="nav-link-group">
          <NavLink className="nav-link" to="/app" end>
            <span className="material-symbols-outlined" aria-hidden="true">
              dashboard
            </span>
            Dashboard
          </NavLink>
          <NavLink className="nav-link" to="/app/events">
            <span className="material-symbols-outlined" aria-hidden="true">
              event
            </span>
            Events
          </NavLink>
        </div>
        <div className="nav-link-group">
          <NavLink
            className="nav-link settings-nav-link"
            to="/app/settings"
            end
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              settings
            </span>
            Settings
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}

export default AppSidebar;
