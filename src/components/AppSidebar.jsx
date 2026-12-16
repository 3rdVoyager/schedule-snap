import { useState } from "react";
import { Link, NavLink } from "react-router";
import "../Navigation.css";
import "../AppSidebar.css";

function AppSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="sidebar-toggle"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="app-navigation"
        onClick={() => setIsOpen(true)}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          menu
        </span>
      </button>
      <aside
        className={`app-sidebar${isOpen ? " is-open" : ""}`}
        id="app-navigation"
        aria-label="Application navigation"
      >
      <div className="brand">
        <Link to="/app" onClick={() => setIsOpen(false)}>
          <img src="/favicon/logo.png" alt="Schedule Snap Logo" />
          <h1>
            <span className="text-primary">Schedule</span>
            <span className="text-accent">Snap</span>
          </h1>
        </Link>
        <button
          className="sidebar-close"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            close
          </span>
        </button>
      </div>
      <nav className="nav-links" onClick={() => setIsOpen(false)}>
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
    </>
  );
}

export default AppSidebar;
