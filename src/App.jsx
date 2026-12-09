import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import PollPage from "./pages/PollPage";
import "./App.css";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Header from "./components/Header.jsx";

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
        <Route path="/about" element={<About />} />
        <Route path="/polls/:id" element={<PollPage />} />
      </Routes>
    </Router>
  );
}

export default App;
