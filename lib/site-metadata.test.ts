import assert from "node:assert/strict";
import test from "node:test";

import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { prisma } from "@/lib/db/prisma";
import { SITE_URL } from "./site-metadata";

test("sitemap advertises only publication snapshots and their published chapters", async () => {
  const original = prisma.publishedStory.findMany;
  const updatedAt = new Date("2026-12-07T12:00:00Z");
  let query: unknown;
  prisma.publishedStory.findMany = (async (args: unknown) => {
    query = args;
    return [{ slug: "a story & friends", updatedAt, chapters: [{ number: 2 }, { number: 7 }] }];
  }) as unknown as typeof original;
  try {
    const entries = await sitemap();
    assert.deepEqual(entries, [
      { url: `${SITE_URL}/store` },
      { url: `${SITE_URL}/store/a%20story%20%26%20friends`, lastModified: updatedAt },
      { url: `${SITE_URL}/store/a%20story%20%26%20friends/chapters/2`, lastModified: updatedAt },
      { url: `${SITE_URL}/store/a%20story%20%26%20friends/chapters/7`, lastModified: updatedAt },
    ]);
    assert.deepEqual(query, {
      select: {
        slug: true,
        updatedAt: true,
        chapters: { select: { number: true }, orderBy: { number: "asc" } },
      },
      orderBy: { slug: "asc" },
    });
    prisma.publishedStory.findMany = (async () => []) as unknown as typeof original;
    assert.deepEqual(await sitemap(), [{ url: `${SITE_URL}/store` }]);
  } finally {
    prisma.publishedStory.findMany = original;
  }
});

test("robots points to the production sitemap and excludes workspace and auth routes", () => {
  const result = robots();
  assert.equal(result.sitemap, `${SITE_URL}/sitemap.xml`);
  assert.deepEqual(result.rules, {
    userAgent: "*",
    allow: "/",
    disallow: ["/api/", "/auth/", "/library", "/login", "/register"],
  });
});
