const API_URL = import.meta.env.VITE_API_URL;
const api = (path) => `${API_URL}/api${path}`;
const headers = {
  "Content-Type": "application/json",
};

async function request(path, options = {}) {
  const result = await fetch(api(path), {
    ...options,
    headers: {
      ...(options.body ? headers : {}),
      ...options.headers,
    },
  });

  const text = await result.text();
  let data;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error("The server returned invalid JSON");
  }

  if (!result.ok) {
    const error = new Error(
      data?.error || `Request failed with status ${result.status}`,
    );

    error.status = result.status;
    throw error;
  }

  return data;
}

async function getEvent(id) {
  return request(`/events/${id}`);
}

async function getManagedEvent(organizerKey) {
  return request("/events/managed", {
    headers: {
      Authorization: `Bearer ${organizerKey}`,
    },
  });
}

async function createEvent(payload) {
  return request("/events", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

async function updateEvent(id, organizerKey, payload) {
  return request(`/events/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
    headers: {
      Authorization: `Bearer ${organizerKey}`,
    },
  });
}

async function deleteEvent(id, organizerKey) {
  return request(`/events/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${organizerKey}`,
    },
  });
}

async function createResponse(eventId, payload) {
  return request(`/events/${eventId}/responses`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

async function updateResponse(eventId, responseId, payload) {
  return request(`/events/${eventId}/responses/${responseId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export {
  getEvent,
  getManagedEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  createResponse,
  updateResponse,
};
