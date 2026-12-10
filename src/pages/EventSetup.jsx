import { useState } from "react";
import { useNavigate } from "react-router";

function EventSetup({ setEvents }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("indefinite");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }
    const id = Date.now();
    const newEvent = { id, title, type, responses: [] };
    setEvents((currentEvents) => [...currentEvents, newEvent]);
    navigate(`/events/${id}`);
  }
  return (
    <div>
      <h1>Event Setup</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="type">Type</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="indefinite">Indefinite</option>
            <option value="definite">Definite</option>
          </select>
        </div>
        <button type="submit">Create Event</button>
      </form>
    </div>
  );
}

export default EventSetup;
