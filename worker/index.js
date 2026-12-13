export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true });
    }

    if (request.method === "GET" && url.pathname === "/api/events") {
      const result = await env.DB
        .prepare("SELECT * FROM events ORDER BY created_at DESC")
        .all();

      return Response.json({
        events: result.results,
      });
    }

    return new Response("Not found", { status: 404 });
  },
};
