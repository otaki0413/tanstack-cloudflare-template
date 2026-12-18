import { afterAll, beforeAll, expect, test } from "vite-plus/test";
import { createTestApp } from "void/testing";

import type { TestApp } from "void/testing";

// Sends HTTP requests to the built Worker (`vp build` first) in a local Workers runtime.
let app: TestApp;

beforeAll(async () => {
  app = await createTestApp({ vars: { GREETING: "Hello from the test!" } });
});

afterAll(() => app.dispose());

test("index page renders the heading and the loader greeting", async () => {
  const res = await app.fetch("/");
  expect(res.status).toBe(200);

  const html = await res.text();
  expect(html).toContain("Hello World!");
  expect(html).toContain("Hello from the test!");
  expect(html).toContain('lang="ja"');
});

test("unknown routes render the custom 404 page", async () => {
  const res = await app.fetch("/does-not-exist");
  expect(res.status).toBe(404);
  expect(await res.text()).toContain("ページが見つかりませんでした。");
});
