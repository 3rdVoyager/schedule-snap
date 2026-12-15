import { BrowserRouter as Router, Routes, Route } from "react-router";
import "./variables.css";
import "./typography.css";
import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Events from "./pages/Events.jsx";
import EventOverview from "./pages/EventOverview.jsx";
import EventManage from "./pages/EventManage.jsx";
import EventRespond from "./pages/EventRespond.jsx";
import EventResults from "./pages/EventResults.jsx";
import EventNew from "./pages/EventNew.jsx";
import EventEdit from "./pages/EventEdit.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/app" element={<Dashboard />} />
        <Route path="/app/events" element={<Events />} />
        <Route path="/app/events/new" element={<EventNew />} />
        <Route path="/app/events/:eventId" element={<EventOverview />} />
        <Route path="/app/events/:eventId/manage" element={<EventManage />} />
        <Route path="/app/events/:eventId/respond" element={<EventRespond />} />
        <Route path="/app/events/:eventId/results" element={<EventResults />} />
        <Route path="/app/events/:eventId/edit" element={<EventEdit />} />
      </Routes>
    </Router>
  );
}

export default App;
