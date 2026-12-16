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

function loadResponses() {
  const storedResponses = localStorage.getItem("responses");
  return storedResponses ? JSON.parse(storedResponses) : [];
}

function loadResponse(eventId, participantName) {
  return loadResponses().find(
    (response) =>
      response.eventId === eventId &&
      response.participantName === participantName,
  );
}

function saveResponse(eventId, responseId, participantName) {
  const responses = loadResponses().filter(
    (response) =>
      response.eventId !== eventId ||
      response.participantName !== participantName,
  );

  responses.push({ eventId, responseId, participantName });
  localStorage.setItem("responses", JSON.stringify(responses));
}

function removeResponse(eventId) {
  const responses = loadResponses();
  localStorage.setItem(
    "responses",
    JSON.stringify(responses.filter((response) => response.eventId !== eventId)),
  );
}

function loadSettings() {
  const storedSettings = localStorage.getItem("settings");
  return storedSettings
    ? { theme: "light", ...JSON.parse(storedSettings) }
    : { theme: "light" };
}

function saveSettings(settings) {
  localStorage.setItem("settings", JSON.stringify(settings));
}

export {
  loadEvents,
  loadEvent,
  saveEvent,
  removeEvent,
  loadResponses,
  loadResponse,
  saveResponse,
  removeResponse,
  loadSettings,
  saveSettings,
};
