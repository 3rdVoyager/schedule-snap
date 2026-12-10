import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import "./variables.css";
import "./typography.css";
import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Events from "./pages/Events.jsx";
import EventSetup from "./pages/EventSetup.jsx";
import EventOverview from "./pages/EventOverview.jsx";
import EventRespond from "./pages/EventRespond.jsx";
import EventResults from "./pages/EventResults.jsx";

function App() {
  const [events, setEvents] = useState(() => {
    const storedEvents = localStorage.getItem("events");
    if (storedEvents) {
      return JSON.parse(storedEvents);
    } else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/events"
          element={<Events setEvents={setEvents} events={events} />}
        />
        <Route
          path="/events/new"
          element={<EventSetup setEvents={setEvents} />}
        />
        <Route
          path="/events/:eventId"
          element={<EventOverview events={events} />}
        />
        <Route
          path="/events/:eventId/respond"
          element={<EventRespond events={events} setEvents={setEvents} />}
        />
        <Route
          path="/events/:eventId/results"
          element={<EventResults events={events} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
