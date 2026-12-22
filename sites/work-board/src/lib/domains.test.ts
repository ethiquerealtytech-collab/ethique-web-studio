import assert from "node:assert/strict";
import test from "node:test";
import { customDomains, parseProjects } from "./deployments";
import { checkUrlFor, isVercelHost } from "./tv";
import type { BoardProject } from "../data/types";

test("custom domains skip vercel.app and www twins, apex first", () => {
  const project = {
    targets: {
      production: {
        alias: ["swan-engine-x.vercel.app", "www.dholerabazaar.in", "dholerabazaar.in", "swan-engine-x-git-main-team.vercel.app"],
      },
    },
  };
  assert.deepEqual(customDomains(project), ["dholerabazaar.in"]);
  assert.deepEqual(customDomains({ alias: [{ domain: "lothal.dsirgyan.com" }, { domain: "a.vercel.app" }] }), ["lothal.dsirgyan.com"]);
  assert.deepEqual(customDomains({}), []);
  assert.deepEqual(parseProjects({ projects: [{ id: "p1", name: "n1" }] }), [{ id: "p1", name: "n1", domains: [] }]);
});

test("only a real domain counts as live", () => {
  assert.equal(isVercelHost("https://swan-engine-x.vercel.app"), true);
  assert.equal(isVercelHost("swan-engine-x.vercel.app/tv"), true);
  assert.equal(isVercelHost("https://dholerabazaar.in"), false);
  const base = { liveUrl: null, previews: [], previewUrl: null } as unknown as BoardProject;
  assert.equal(checkUrlFor({ ...base, liveUrl: "https://dholerabazaar.in" }).stage, "live");
  assert.equal(checkUrlFor({ ...base, liveUrl: "https://swan-engine-x.vercel.app" }).stage, "preview");
});
