function loadEvents() {
  const storedEvents = localStorage.getItem("events");
  return storedEvents ? JSON.parse(storedEvents) : [];
}

function loadEvent(id) {
  return loadEvents().find((event) => event.id === id);
}

function saveEvent(id, organizerKey) {
  const existingEvent = loadEvent(id);
  const events = loadEvents().filter((event) => event.id !== id);
  const savedEvent = { ...existingEvent, id };

  if (organizerKey !== undefined) {
    savedEvent.organizerKey = organizerKey;
  }

  events.push(savedEvent);
  localStorage.setItem("events", JSON.stringify(events));
}

function removeEvent(id) {
  const events = loadEvents();
  localStorage.setItem(
    "events",
    JSON.stringify(events.filter((event) => event.id !== id)),
  );
}

function loadSettings() {
  const storedSettings = localStorage.getItem("settings");
  return storedSettings
    ? { theme: "light", tutorialCompleted: false, ...JSON.parse(storedSettings) }
    : { theme: "light", tutorialCompleted: false };
}

function saveSettings(settings) {
  localStorage.setItem("settings", JSON.stringify(settings));
}

export {
  loadEvents,
  loadEvent,
  saveEvent,
  removeEvent,
  loadSettings,
  saveSettings,
};
