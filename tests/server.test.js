const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

test("GET / should return Hello from Express!", async (t) => {
  const server = app.listen(0);

  await new Promise((resolve) => {
    server.once("listening", resolve);
  });

  t.after(() => {
    return new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  });

  const address = server.address();
  const response = await fetch(`http://localhost:${address.port}/`);

  assert.equal(response.status, 200);
  assert.equal(await response.text(), "Hello from GitHub Actions!");
});
