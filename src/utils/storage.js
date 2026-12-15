function loadEvents() {
  const storedEvents = localStorage.getItem("events");
  return storedEvents ? JSON.parse(storedEvents) : [];
}

function loadEvent(id) {
  return loadEvents().find((event) => event.id === id);
}

function saveEvent(id, organizerKey) {
  const events = loadEvents().filter((event) => event.id !== id);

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

export { loadEvents, loadEvent, saveEvent, removeEvent };
