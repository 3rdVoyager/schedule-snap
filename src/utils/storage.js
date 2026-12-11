function loadEvents() {
  const storedEvents = localStorage.getItem("events");
  return storedEvents ? JSON.parse(storedEvents) : [];
}

function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}

export { loadEvents, saveEvents };