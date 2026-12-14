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
  await request("/api/events", { method: "OPTIONS" });
  console.log("OPTIONS /api/events passed");

  console.log("GET /api/health", await request("/api/health"));
  console.log("GET /api/events", await request("/api/events"));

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

  const eventId = created.event.id;
  console.log("POST /api/events created", eventId);

  console.log(
    "PATCH /api/events/:id",
    await request(`/api/events/${eventId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Updated title for Worker endpoint test",
      }),
    }),
  );

  const participantName = `Endpoint Tester ${Date.now()}`;
  const response = await request(`/api/events/${eventId}/responses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: participantName,
      times: ["2026-12-17 9:00 - 10:00"],
    }),
  });
  const responseId = response.response.id;
  console.log("POST /api/events/:id/responses", response);

  console.log("GET /api/events/:id", await request(`/api/events/${eventId}`));

  console.log(
    "PATCH /api/events/:id/responses/:responseId",
    await request(`/api/events/${eventId}/responses/${responseId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ times: ["2026-12-17 10:00 - 11:00"] }),
    }),
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
