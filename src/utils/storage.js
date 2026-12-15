function loadEvents() {
  const storedEvents = localStorage.getItem("events");
  return storedEvents ? JSON.parse(storedEvents) : [];
}

function saveEvent(id, organizerKey) {
  const events = loadEvents();
  events.push({ id, organizerKey });
  localStorage.setItem("events", JSON.stringify(events));
}

function removeEvent(id) {
  const events = loadEvents();
  localStorage.setItem(
    "events",
    JSON.stringify(events.filter((event) => event.id !== id)),
  );
}

export { loadEvents, saveEvent, removeEvent };
