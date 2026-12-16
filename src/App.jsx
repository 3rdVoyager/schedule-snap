import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router";
import { useEffect } from "react";
import "./variables.css";
import "./typography.css";
import { loadSettings } from "./utils/storage.js";
import Home from "./pages/Home.jsx";
import Navigation from "./components/Navigation.jsx";
import Events from "./pages/Events.jsx";
import EventOverview from "./pages/EventOverview.jsx";
import EventManage from "./pages/EventManage.jsx";
import EventRespond from "./pages/EventRespond.jsx";
import EventResults from "./pages/EventResults.jsx";
import EventNew from "./pages/EventNew.jsx";
import EventEdit from "./pages/EventEdit.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ManageAccess from "./pages/ManageAccess.jsx";
import Settings from "./pages/Settings.jsx";

function AppLayout() {
  const location = useLocation();
  const isApp = location.pathname.startsWith("/app");

  useEffect(() => {
    document.documentElement.dataset.theme = loadSettings().theme;
  }, []);

  return (
    <>
      <Navigation />
      <div className={isApp ? "app-content" : "site-content"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/app" element={<Dashboard />} />
          <Route path="/app/events" element={<Events />} />
          <Route path="/app/manage" element={<ManageAccess />} />
          <Route path="/app/settings" element={<Settings />} />
          <Route path="/app/events/new" element={<EventNew />} />
          <Route path="/app/events/:eventId" element={<EventOverview />} />
          <Route path="/app/events/:eventId/manage" element={<EventManage />} />
          <Route
            path="/app/events/:eventId/respond"
            element={<EventRespond />}
          />
          <Route
            path="/app/events/:eventId/results"
            element={<EventResults />}
          />
          <Route path="/app/events/:eventId/edit" element={<EventEdit />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
