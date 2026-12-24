import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { pageSeo, type PublicPath } from "../src/data/seo/pages";
import { absoluteUrl } from "../src/lib/seo/metadata";
import { site } from "../src/config/site";

// Run against a production build (next start), including routes rendered per request.
const origin = process.env.SEO_TEST_ORIGIN ?? "http://127.0.0.1:3100";
const pages = new Map<PublicPath, Promise<string>>();
function htmlFor(path: PublicPath) {
  const existing = pages.get(path);
  if (existing) return existing;
  const pending = fetch(new URL(path, origin)).then((response) => {
    assert.equal(response.status, 200, path);
    return response.text();
  });
  pages.set(path, pending);
  return pending;
}

function decode(value: string): string {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function attributes(tag: string): Record<string, string> {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], decode(match[2])]));
}

for (const path of Object.keys(pageSeo) as PublicPath[]) {
  test(`production HTML: ${path}`, async () => {
    const html = await htmlFor(path);
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1];
    assert.ok(head, "Expected metadata in the initial document head.");
    const meta = Object.fromEntries([...head.matchAll(/<meta\s[^>]+>/g)].map(([tag]) => {
      const attrs = attributes(tag);
      return [attrs.name ?? attrs.property, attrs.content];
    }));
    const canonical = [...html.matchAll(/<link\s[^>]+>/g)].map(([tag]) => attributes(tag)).find((attrs) => attrs.rel === "canonical")?.href;
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    assert.equal(title, `${pageSeo[path].title} | ${site.name}`);
    assert.equal(meta.description, pageSeo[path].description);
    assert.ok(canonical);
    assert.equal(new URL(canonical).href, absoluteUrl(path));
    assert.equal(meta["og:url"], canonical);
    assert.equal(meta["og:title"], title);
    assert.equal(meta["og:description"], meta.description);
    assert.equal(meta["og:type"], "website");
    assert.equal(meta["og:image"], absoluteUrl(site.socialImage));
    assert.equal(meta["twitter:card"], "summary_large_image");
    assert.equal(meta["twitter:title"], title);
    assert.equal(meta["twitter:description"], meta.description);
    const withoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    assert.equal([...withoutScripts.matchAll(/<h1\b/g)].length, 1, "One H1 must exist in initial HTML.");
    const graphs = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attrs]) => attributes(attrs).type === "application/ld+json")
      .flatMap(([, , content]) => JSON.parse(content)["@graph"] as { "@id": string; "@type": string }[]);
    assert.equal(graphs.filter((entity) => entity["@type"] === "Organization").length, 1);
    assert.equal(graphs.filter((entity) => entity["@type"] === "ProfessionalService").length, 1);
    assert.equal(new Set(graphs.map((entity) => entity["@id"])).size, graphs.length);
    if (path.startsWith("/services/")) assert.ok(graphs.some((entity) => entity["@type"] === "Service"));
    if (path === "/" || path.startsWith("/industry/")) assert.ok(graphs.some((entity) => entity["@type"] === "FAQPage"));
  });
}

test("production sitemap and robots are generated correctly", async () => {
  const xml = await (await fetch(new URL("/sitemap.xml", origin))).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).sort();
  assert.deepEqual(urls, (Object.keys(pageSeo) as PublicPath[]).map(absoluteUrl).sort());
  const robots = await (await fetch(new URL("/robots.txt", origin))).text();
  assert.ok(robots.includes(`Sitemap: ${site.url}/sitemap.xml`));
  assert.ok(robots.includes("Disallow: /admin"));
  assert.ok(!robots.includes("_next"));
  const missing = await fetch(new URL("/missing-seo-test-page", origin));
  assert.equal(missing.status, 404);
  const notFound = await missing.text();
  assert.match(notFound, /<meta name="robots" content="noindex"/);
});

test("public navigation points to existing routes and section anchors", async () => {
  const documents = new Map(await Promise.all((Object.keys(pageSeo) as PublicPath[]).map(async (path) => {
    const html = await htmlFor(path);
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => decode(match[1])));
    const links = [...html.matchAll(/<a\s[^>]+>/g)].map(([tag]) => attributes(tag).href).filter(Boolean);
    return [path, { ids, links }] as const;
  })));
  for (const [path, page] of documents) for (const href of page.links) {
    const url = new URL(href, absoluteUrl(path));
    if (url.origin !== site.url) continue;
    const target = documents.get(url.pathname as PublicPath);
    if (!target) {
      const pathname = decodeURIComponent(url.pathname);
      assert.ok(existsSync(`public${pathname}`), `${path} links to missing route ${href}`);
    } else if (url.hash) {
      assert.ok(target.ids.has(decodeURIComponent(url.hash.slice(1))), `${path} links to missing section ${href}`);
    }
  }
});
