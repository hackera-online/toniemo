import * as chat from "./functions/api/chat.js";
import * as visit from "./functions/api/visit.js";
import * as admin from "./functions/api/admin.js";

function pagesContext(request, env, ctx) {
  return {
    request,
    env,
    params: {},
    data: {},
    waitUntil: ctx.waitUntil.bind(ctx),
    passThroughOnException: ctx.passThroughOnException?.bind(ctx),
    next: async () => env.ASSETS.fetch(request),
    functionPath: new URL(request.url).pathname
  };
}

function missingDb() {
  return new Response("Database is not configured", { status: 503 });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    if (!env.DB) return missingDb();

    const context = pagesContext(request, env, ctx);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (path === "/api/chat") {
        if (request.method === "GET") return chat.onRequestGet(context);
        if (request.method === "POST") return chat.onRequestPost(context);
        return new Response("Method Not Allowed", { status: 405 });
      }
      if (path === "/api/visit") {
        if (request.method === "POST") return visit.onRequestPost(context);
        return new Response("Method Not Allowed", { status: 405 });
      }
      if (path === "/api/admin") {
        return admin.onRequest(context);
      }
      return new Response("Not Found", { status: 404 });
    } catch (err) {
      return new Response("Backend error", { status: 500 });
    }
  }
};
