import { Link, useSearchParams } from "react-router";
import "../Events.css";
import ManagedEventsList from "../components/ManagedEventsList.jsx";
import JoinedEventsList from "../components/JoinedEventsList.jsx";
import TabBar from "../components/TabBar.jsx";

function Events() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") === "joined" ? "joined" : "managed";

  return (
    <main className="events-page">
      <div className="page-header">
        <h1>Events</h1>
        <Link to="/app/events/new" className="button button-primary">
          Create Event
        </Link>
      </div>

      <TabBar
        ariaLabel="Event views"
        defaultTo="/app/events?tab=managed"
        tabs={[
          {
            label: "Managed",
            to: "/app/events?tab=managed",
            panelId: "managed-events-panel",
          },
          {
            label: "Joined",
            to: "/app/events?tab=joined",
            panelId: "joined-events-panel",
          },
        ]}
      />

      <div
        id={`${activeTab}-events-panel`}
        role="tabpanel"
        aria-labelledby={`${activeTab}-events-tab`}
      >
        {activeTab === "managed" ? (
          <ManagedEventsList />
        ) : (
          <JoinedEventsList />
        )}
      </div>
    </main>
  );
}

export default Events;
