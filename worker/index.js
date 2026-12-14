const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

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

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders,
      });
    }

    if (url.pathname === "/api/health") {
      return createJson({ ok: true });
    }

    if (request.method === "GET" && url.pathname === "/api/events") {
      const result = await env.DB.prepare(
        "SELECT * FROM events ORDER BY created_at DESC",
      ).all();

      return createJson({
        events: result.results.map((row) => eventFromRow(row)),
      });
    }

    if (request.method === "POST" && url.pathname === "/api/events") {
      let body;

      try {
        body = await request.json();
      } catch {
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
      const now = new Date().toISOString();

      await env.DB.prepare(
        `
      INSERT INTO events (
        id,
        title,
        description,
        start_date,
        end_date,
        created_at,
        updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
      )
        .bind(id, title.trim(), description, startDate, endDate, now, now)
        .run();

      return createJson(
        {
          event: {
            id,
            title: title.trim(),
            description,
            startDate,
            endDate,
            createdAt: now,
            updatedAt: now,
            responses: [],
          },
        },
        { status: 201 },
      );
    }

    return new Response("Not found", {
      status: 404,
      headers: corsHeaders,
    });
  },
};
