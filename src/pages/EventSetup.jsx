import { useState } from "react";
import { useNavigate } from "react-router";
import "../forms.css";

function EventSetup({ setEvents }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("indefinite");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }
    const id = Date.now();
    const newEvent = { id, title, description, type, responses: [] };
    setEvents((currentEvents) => [...currentEvents, newEvent]);
    navigate(`/events/${id}`);
  }
  return (
    <main className="form-page">
      <h1>Event Setup</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            className="form-input"
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="description">Description</label>
          <input
            className="form-input"
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="type">Type</label>
          <select
            className="form-input"
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="indefinite">Indefinite</option>
            <option value="definite">Definite</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="period">Start Date</label>
          <input
            className="form-input"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            type="date"
          />
        </div>
        <div className="form-field">
          <label htmlFor="endDate">End Date</label>
          <input
            className="form-input"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            type="date"
          />
        </div>
        <button type="submit">Create Event</button>
      </form>
    </main>
  );
}

export default EventSetup;
