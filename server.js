const server = Bun.serve({
  fetch({ url }) {
    return new Response(Bun.file("." + new URL(url).pathname));
  },
});

console.log(`Point your browser at http://localhost:${server.port}/index.html`);
