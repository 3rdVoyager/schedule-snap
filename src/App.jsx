import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router";
import PollPage from "./pages/PollPage";
import "./App.css";
import Home from "./pages/Home.jsx";

function App() {
  const [polls, setPolls] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home setPolls={setPolls} polls={polls} />} />
        <Route path="/polls/:id" element={<PollPage />} />
      </Routes>
    </Router>
  );
}

export default App;
