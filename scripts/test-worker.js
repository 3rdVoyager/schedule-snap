const BASE_URL = process.env.WORKER_URL || "http://localhost:8787";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, options);
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(
      `${options.method || "GET"} ${path} failed with ${response.status}: ${text}`,
    );
  }

  return data;
}

async function main() {
  // Test OPTIONS /api/events
  await request("/api/events", { method: "OPTIONS" });
  console.log("OPTIONS /api/events passed");

  // Test GET /api/health
  console.log("GET /api/health", await request("/api/health"));

  // Test POST /api/events
  const created = await request("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Worker endpoint test",
      description: "Temporary event created by the smoke test",
      startDate: "2026-12-17T09:00",
      endDate: "2026-12-17T17:00",
    }),
  });

  // Test PATCH /api/events/:id
  const eventId = created.id;
  console.log("POST /api/events created", eventId);

  console.log(
    "GET /api/events/managed",
    await request("/api/events/managed", {
      headers: {
        Authorization: `Bearer ${created.organizerKey}`,
      },
    }),
  );

  console.log(
    "PATCH /api/events/:id",
    await request(`/api/events/${eventId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${created.organizerKey}`,
      },
      body: JSON.stringify({
        title: "Updated title for Worker endpoint test",
      }),
    }),
  );

  // Test POST /api/events/:id/responses
  const participantName = `Endpoint Tester ${Date.now()}`;
  const response = await request(`/api/events/${eventId}/responses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      participantName,
      times: ["2026-12-17 9:00 - 10:00"],
    }),
  });
  const responseId = response.id;
  console.log("POST /api/events/:id/responses", response);

  // Test GET /api/events/:id
  console.log("GET /api/events/:id", await request(`/api/events/${eventId}`));

  // Test PATCH /api/events/:id/responses/:responseId
  console.log(
    "PATCH /api/events/:id/responses/:responseId",
    await request(`/api/events/${eventId}/responses/${responseId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ times: ["2026-12-17 10:00 - 11:00"] }),
    }),
  );

  // Test DELETE /api/events/:id
  console.log(
    "DELETE /api/events/:id",
    await request(`/api/events/${eventId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${created.organizerKey}` },
    }),
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
