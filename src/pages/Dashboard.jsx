import { Link } from "react-router";
import "../Dashboard.css";

function Dashboard() {
  return (
    <main className="dashboard-page">
      <header className="page-header">
        <h1>Dashboard</h1>
      </header>

      <section className="dashboard-actions" aria-label="Event actions">
        <article className="dashboard-card">
          <h2>Create an event</h2>
          <p>Set up a new availability poll and share it with participants.</p>
          <Link to="/app/events/new" className="button button-primary">
            Create Event
          </Link>
        </article>

        <article className="dashboard-card">
          <h2>Manage your events</h2>
          <p>View and update the events you have created on this device.</p>
          <Link
            to="/app/events?tab=managed"
            className="button button-primary-outline"
          >
            View Managed Events
          </Link>
        </article>

        <article className="dashboard-card">
          <h2>Review your responses</h2>
          <p>Return to availability responses you have submitted.</p>
          <Link
            to="/app/events?tab=joined"
            className="button button-primary-outline"
          >
            View Joined Events
          </Link>
        </article>
      </section>
    </main>
  );
}

export default Dashboard;
