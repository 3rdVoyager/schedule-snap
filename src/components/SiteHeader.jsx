import { Link } from "react-router";
import "../Navigation.css";
import "../SiteHeader.css";

function SiteHeader() {
  return (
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

export default SiteHeader;
