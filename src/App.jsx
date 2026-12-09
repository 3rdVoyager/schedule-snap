import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import EventPage from "./pages/EventPage";
import "./variables.css";
import "./typography.css";
import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Events from "./pages/Events.jsx";

function App() {
  const [events, setEvents] = useState(() => {
    const storedEvents = localStorage.getItem("events");
    if (storedEvents) {
      return JSON.parse(storedEvents);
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
        <Route path="/events/:id" element={<EventPage />} />
      </Routes>
    </Router>
  );
}

export default App;
