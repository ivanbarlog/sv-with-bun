import { serve } from "bun";
import api from "./build/server/handler.js";

const server = serve({
  routes: {
    "/*": api.fetch,
    "/robots.txt": () =>
      new Response(Bun.file(`${__dirname}/build/client/robots.txt`)),
    "/_app/*": (request: Request) => {
      const url = new URL(request.url);
      return new Response(
        Bun.file(`${__dirname}/build/client/${url.pathname}`),
      );
    },
  },
});

console.log(`🚀 Server running at ${server.url}`);
