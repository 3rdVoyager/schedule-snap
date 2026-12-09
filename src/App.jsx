import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import PollPage from "./pages/PollPage";
import "./variables.css";
import "./typography.css";
import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Polls from "./pages/Polls.jsx";

function App() {
  const [polls, setPolls] = useState(() => {
    const storedPolls = localStorage.getItem("polls");
    return storedPolls ? JSON.parse(storedPolls) : [];
  });

  useEffect(() => {
    localStorage.setItem("polls", JSON.stringify(polls));
  }, [polls]);

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home setPolls={setPolls} polls={polls} />} />
        <Route path="/polls" element={<Polls setPolls={setPolls} polls={polls} />} />
        <Route path="/polls/:id" element={<PollPage />} />
      </Routes>
    </Router>
  );
}

export default App;
