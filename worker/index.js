const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

async function getRequestBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function createJson(data, options = {}) {
  return Response.json(data, {
    ...options,
    headers: {
      ...corsHeaders,
      ...options.headers,
    },
  });
}

function eventFromRow(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    startDate: row.start_date,
    endDate: row.end_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    responses: [],
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathParts = url.pathname.split("/").slice(1);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    if (
      request.method === "GET" &&
      pathParts[0] === "api" &&
      pathParts[1] === "health" &&
      pathParts.length === 2
    ) {
      return createJson({ ok: true });
    }

    if (
      request.method === "POST" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts.length === 2
    ) {
      const body = await getRequestBody(request);
      if (!body) {
        return createJson(
          { error: "Request body must be valid JSON" },
          { status: 400 },
        );
      }

      const { title, description = "", startDate, endDate } = body;
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (
        typeof title !== "string" ||
        !title.trim() ||
        !startDate ||
        !endDate ||
        Number.isNaN(start.getTime()) ||
        Number.isNaN(end.getTime()) ||
        start >= end
      ) {
        return createJson({ error: "Invalid event data" }, { status: 400 });
      }

      const id = crypto.randomUUID();
      const organizerKey = crypto.randomUUID();
      const now = new Date().toISOString();

      await env.DB.prepare(
        `
      INSERT INTO events (
        id,
        organizer_key,
        title,
        description,
        start_date,
        end_date,
        created_at,
        updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
      )
        .bind(
          id,
          organizerKey,
          title.trim(),
          description,
          startDate,
          endDate,
          now,
          now,
        )
        .run();

      return createJson(
        {
          id,
          organizerKey,
          title: title.trim(),
          description,
          startDate,
          endDate,
          createdAt: now,
          updatedAt: now,
          responses: [],
        },
        { status: 201 },
      );
    }

    if (
      request.method === "GET" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts[2] === "managed" &&
      pathParts.length === 3
    ) {
      const authorization = request.headers.get("Authorization");
      const organizerKey = authorization?.startsWith("Bearer ")
        ? authorization.slice(7).trim()
        : "";

      if (!organizerKey) {
        return createJson(
          { error: "Organizer authorization is required" },
          { status: 401 },
        );
      }

      const event = await env.DB.prepare(
        "SELECT * FROM events WHERE organizer_key = ? LIMIT 1",
      )
        .bind(organizerKey)
        .first();

      if (!event) {
        return createJson({ error: "Managed event not found" }, { status: 404 });
      }

      return createJson(eventFromRow(event));
    }

    if (
      request.method === "GET" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts[2] &&
      pathParts.length === 3
    ) {
      const id = pathParts[2];
      const event = await env.DB.prepare("SELECT * FROM events WHERE id = ?")
        .bind(id)
        .first();

      if (!event) {
        return createJson({ error: "Event not found" }, { status: 404 });
      }

      const responseRows = await env.DB.prepare(
        `
            SELECT id, participant_name, times_json, created_at, updated_at
            FROM responses
            WHERE event_id = ?
            ORDER BY created_at
        `,
      )
        .bind(id)
        .all();

      const responses = responseRows.results.map((row) => ({
        id: row.id,
        name: row.participant_name,
        times: JSON.parse(row.times_json),
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));

      return createJson({
        ...eventFromRow(event),
        responses,
      });
    }

    if (
      request.method === "PATCH" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts[2] &&
      pathParts.length === 3
    ) {
      const id = pathParts[2];
      const organizerKey = request.headers.get("Authorization")?.split(" ")[1];
      const body = await getRequestBody(request);

      if (!body) {
        return createJson(
          { error: "Request body must be valid JSON" },
          { status: 400 },
        );
      }

      const existingEvent = await env.DB.prepare(
        "SELECT * FROM events WHERE id = ?",
      )
        .bind(id)
        .first();

      if (!existingEvent) {
        return createJson({ error: "Event not found" }, { status: 404 });
      }
      if (existingEvent.organizer_key !== organizerKey) {
        return createJson({ error: "Unauthorized" }, { status: 401 });
      }

      const patchedEvent = {
        title: body.title ?? existingEvent.title,
        description: body.description ?? existingEvent.description,
        startDate: body.startDate ?? existingEvent.start_date,
        endDate: body.endDate ?? existingEvent.end_date,
      };

      if (
        typeof patchedEvent.title !== "string" ||
        !patchedEvent.title.trim() ||
        !patchedEvent.startDate ||
        !patchedEvent.endDate ||
        Number.isNaN(new Date(patchedEvent.startDate).getTime()) ||
        Number.isNaN(new Date(patchedEvent.endDate).getTime()) ||
        new Date(patchedEvent.startDate) >= new Date(patchedEvent.endDate)
      ) {
        return createJson({ error: "Invalid event data" }, { status: 400 });
      }

      const now = new Date().toISOString();

      await env.DB.prepare(
        `UPDATE events SET title = ?, description = ?, start_date = ?, end_date = ?, updated_at = ? WHERE id = ?`,
      )
        .bind(
          patchedEvent.title.trim(),
          patchedEvent.description,
          patchedEvent.startDate,
          patchedEvent.endDate,
          now,
          id,
        )
        .run();

      const patchedEventFromDb = await env.DB.prepare(
        "SELECT * FROM events WHERE id = ?",
      )
        .bind(id)
        .first();

      if (!patchedEventFromDb) {
        return createJson({ error: "Event not found" }, { status: 404 });
      }

      return createJson(eventFromRow(patchedEventFromDb));
    }

    if (
      request.method === "DELETE" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts[2] &&
      pathParts.length === 3
    ) {
      const id = pathParts[2];
      const organizerKey = request.headers.get("Authorization")?.split(" ")[1];
      const existingEvent = await env.DB.prepare(
        "SELECT * FROM events WHERE id = ?",
      )
        .bind(id)
        .first();
      if (!existingEvent) {
        return createJson({ error: "Event not found" }, { status: 404 });
      }
      if (existingEvent.organizer_key !== organizerKey) {
        return createJson({ error: "Unauthorized" }, { status: 401 });
      }
      await env.DB.prepare("DELETE FROM events WHERE id = ?").bind(id).run();
      return createJson({ ok: true });
    }

    if (
      request.method === "POST" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts[2] &&
      pathParts[3] === "responses" &&
      pathParts.length === 4
    ) {
      const eventId = pathParts[2];
      const body = await getRequestBody(request);
      if (!body) {
        return createJson(
          { error: "Request body must be valid JSON" },
          { status: 400 },
        );
      }

      const { participantName, times } = body;

      if (
        typeof participantName !== "string" ||
        !participantName.trim() ||
        !Array.isArray(times)
      ) {
        return createJson({ error: "Invalid response data" }, { status: 400 });
      }

      for (const time of times) {
        if (typeof time !== "string" || !time.trim()) {
          return createJson(
            { error: "Invalid response data" },
            { status: 400 },
          );
        }
      }

      const dbHasEvent = await env.DB.prepare(
        "SELECT * FROM events WHERE id = ?",
      )
        .bind(eventId)
        .first();

      if (!dbHasEvent) {
        return createJson({ error: "Event not found" }, { status: 404 });
      }

      const dbHasResponse = await env.DB.prepare(
        "SELECT * FROM responses WHERE event_id = ? AND participant_name = ?",
      )
        .bind(eventId, participantName.trim())
        .first();

      if (dbHasResponse) {
        return createJson(
          {
            error:
              "Response already exists for this event and participant name",
          },
          { status: 409 },
        );
      }

      const now = new Date().toISOString();

      const result = await env.DB.prepare(
        `INSERT INTO responses (event_id, participant_name, times_json, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`,
      )
        .bind(eventId, participantName.trim(), JSON.stringify(times), now, now)
        .run();

      const id = result.meta.last_row_id;

      return createJson(
        {
          id,
          name: participantName.trim(),
          times,
          createdAt: now,
          updatedAt: now,
        },
        { status: 201 },
      );
    }

    if (
      request.method === "PATCH" &&
      pathParts[0] === "api" &&
      pathParts[1] === "events" &&
      pathParts[2] &&
      pathParts[3] === "responses" &&
      pathParts[4] &&
      pathParts.length === 5
    ) {
      const eventId = pathParts[2];
      const responseId = pathParts[4];
      const body = await getRequestBody(request);
      if (!body) {
        return createJson(
          { error: "Request body must be valid JSON" },
          { status: 400 },
        );
      }
      const existingResponse = await env.DB.prepare(
        "SELECT * FROM responses WHERE event_id = ? AND id = ?",
      )
        .bind(eventId, responseId)
        .first();

      if (!existingResponse) {
        return createJson({ error: "Response not found" }, { status: 404 });
      }

      const updatedResponse = {
        times: body.times ?? JSON.parse(existingResponse.times_json),
      };

      if (!Array.isArray(updatedResponse.times)) {
        return createJson({ error: "Invalid response data" }, { status: 400 });
      }

      for (const time of updatedResponse.times) {
        if (typeof time !== "string" || !time.trim()) {
          return createJson(
            { error: "Invalid response data" },
            { status: 400 },
          );
        }
      }

      const now = new Date().toISOString();
      await env.DB.prepare(
        "UPDATE responses SET times_json = ?, updated_at = ? WHERE event_id = ? AND id = ?",
      )
        .bind(JSON.stringify(updatedResponse.times), now, eventId, responseId)
        .run();

      const updatedResponseFromDb = await env.DB.prepare(
        "SELECT * FROM responses WHERE event_id = ? AND id = ?",
      )
        .bind(eventId, responseId)
        .first();
      if (!updatedResponseFromDb) {
        return createJson({ error: "Response not found" }, { status: 404 });
      }

      return createJson(
        {
          id: updatedResponseFromDb.id,
          name: updatedResponseFromDb.participant_name,
          times: JSON.parse(updatedResponseFromDb.times_json),
          createdAt: updatedResponseFromDb.created_at,
          updatedAt: updatedResponseFromDb.updated_at,
        },
        { status: 200 },
      );
    }

    return createJson({ error: "Not found" }, { status: 404 });
  },
};
