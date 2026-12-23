export default {
  async fetch(request, env) {
    if (!env.GAME_PASSWORD) {
      return new Response("Setup required", {
        status: 503
      });
    }

    const expected = "Basic " +
      btoa("hero:" + env.GAME_PASSWORD);

    if (request.headers.get("Authorization") !== expected) {
      return new Response("Login required", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Random Hero"',
          "Cache-Control": "no-store"
        }
      });
    }

    const response = await env.ASSETS.fetch(request);
    const result = new Response(response.body, response);
    result.headers.set("Cache-Control", "private, no-store");
    return result;
  }
};
