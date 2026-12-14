import { BrowserRouter as Router, Routes, Route } from "react-router";
import "./variables.css";
import "./typography.css";
import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Events from "./pages/Events.jsx";
import EventOverview from "./pages/EventOverview.jsx";
import EventRespond from "./pages/EventRespond.jsx";
import EventResults from "./pages/EventResults.jsx";
import EventNew from "./pages/EventNew.jsx";
import EventEdit from "./pages/EventEdit.jsx";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/events"
          element={<Events />}
        />
        <Route
          path="/events/new"
          element={<EventNew />}
        />
        <Route
          path="/events/:eventId"
          element={<EventOverview />}
        />
        <Route
          path="/events/:eventId/respond"
          element={<EventRespond />}
        />
        <Route
          path="/events/:eventId/results"
          element={<EventResults />}
        />
        <Route
          path="/events/:eventId/edit"
          element={<EventEdit />}
        />
      </Routes>
    </Router>
  );
}

export default App;
