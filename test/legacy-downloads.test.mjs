import test from "node:test";
import assert from "node:assert/strict";
import worker from "../site/_worker.js";

const origin = "https://paulloeb.net";
const request = path => worker.fetch(new Request(origin + path));

test("old WordPress IDs and names resolve to the matching download page", async () => {
  for (const path of ["/dl/index.php?page_id=81", "/dl/index.php?p=81",
    "/dl/index.php?name=after-math-free-download", "/dl/index.php/after-math-free-download/"]) {
    const response = await request(path);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get("Location"), origin + "/dl/after-math-free-download/");
  }
});

test("canonicalizing an old download link preserves tracking parameters", async () => {
  const response = await request("/dl/index.php?page_id=81&utm_source=old-link");
  assert.equal(response.headers.get("Location"), origin + "/dl/after-math-free-download/?utm_source=old-link");
});

test("the legacy search finds matching tracks and escapes the search term", async () => {
  const match = await request("/dl/index.php?s=After+Math");
  assert.equal(match.status, 200);
  assert.match(await match.text(), /href="\/dl\/after-math-free-download\//);
  const empty = await request("/dl/index.php?s=%3Cscript%3E");
  assert.match(await empty.text(), /value="&lt;script&gt;"/);
});

test("unmatched legacy links retain the directory home redirect", async () => {
  const response = await request("/dl/index.php?page_id=999999");
  assert.equal(response.headers.get("Location"), origin + "/dl/?page_id=999999");
});
