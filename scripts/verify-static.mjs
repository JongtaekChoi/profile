import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";

const dist = "dist";
const site = "https://jongtaekchoi.github.io/profile/";
const sitemap = await readFile(join(dist, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert(urls.length > 0 && new Set(urls).size === urls.length, "Sitemap must contain unique URLs");
for (const url of urls) {
  assert(url.startsWith(site) && !url.includes("#") && url.endsWith("/"), url);
  const path = url.slice(site.length);
  const html = await readFile(join(dist, path, "index.html"), "utf8");
  assert(html.includes(`<link rel="canonical" href="${url}">`), "canonical: " + path);
  assert(html.includes('<meta name="description" content="'), "description: " + path);
  for (const icon of ["favicon.svg", "favicon-32.png"]) {
    assert(html.includes(`href="/profile/${icon}"`), "favicon: " + path);
    await access(join(dist, icon));
  }
  if (path === "") {
    assert(html.includes("아들이 그려 준, 나의 첫 파비콘.") && html.includes('src="/profile/drawing.png"'), "Original favicon keepsake");
    await access(join(dist, "drawing.png"));
  }
  const body = html.split('<div id="root">')[1];
  assert(body && /<h1\b/.test(body), "Empty static body: " + path);
  if (path.startsWith("blog/") && path !== "blog/") {
    assert(/<article\b/.test(body) && /class="journal-body"/.test(body), "Missing article: " + path);
    // Paired emphasis delimiters must not leak into prose (e.g. Korean particles after parentheses).
    // Code, math, and SVG can contain literal asterisks, so exclude them.
    const article = body.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
    const prose = article.replace(/<(pre|code|math|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
    for (const [, value] of prose.matchAll(/>([^<]+)</g)) {
      assert(!/\*\*[^*\s](?:[^*]*?[^*\s])?\*\*/u.test(value),
        "Unrendered bold Markdown: " + path + " — " + value.trim());
      assert(!/(?:^|[^*])\*[^*\s](?:[^*]*?[^*\s])?\*(?!\*)/u.test(value),
        "Unrendered italic Markdown: " + path + " — " + value.trim());
    }
    const data = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert(data && JSON.parse(data[1])["@type"] === "BlogPosting", "article data: " + path);
    const cover = html.match(/<meta property="og:image" content="([^"]+)">/);
    if (cover) {
      assert(cover[1].startsWith(site), "cover URL: " + path);
      await access(join(dist, cover[1].slice(site.length)));
    }
  }
  for (const match of body.matchAll(/<(?:a|img)\b[^>]*?\b(?:href|src)="(\/profile\/[^"#?]*)"/g)) {
    const target = match[1].slice("/profile/".length);
    await access(join(dist, target));
  }
  for (const match of html.matchAll(/<link\b[^>]*?rel="stylesheet"[^>]*?href="(\/profile\/[^"]+)"/g)) {
    await access(join(dist, match[1].slice("/profile/".length)));
  }
}
for (const [slug, demo] of [
  ["2026-12-29-from-pinhole-to-lens", "pinhole-demo"],
  ["2026-12-29-from-pinhole-to-lens", "focus-demo"],
  ["2026-12-29-heart-shaped-bokeh", "bokeh-demo"],
  ["2026-12-30-eye-and-curved-sensor", "projection-demo"],
  ["2026-12-30-eye-and-curved-sensor", "curved-display-demo"],
]) {
  const html = await readFile(join(dist,"blog",slug,"index.html"),"utf8");
  assert(html.includes(demo) && html.includes('type="range"'), "Missing initial simulation: " + slug);
}
const focusHtml = await readFile(join(dist,"blog","2026-12-29-from-pinhole-to-lens","index.html"),"utf8");
assert(focusHtml.includes('<video') && focusHtml.includes('src="/profile/notes/pinhole/camera-focus.mp4"'), "Missing camera focus video");
await access(join(dist,"notes","pinhole","camera-focus.mp4"));
await access(join(dist,"notes","pinhole","camera-focus-poster.webp"));
console.log(`Verified ${urls.length} static pages (HTML, metadata, links, images, simulation markup).`);
