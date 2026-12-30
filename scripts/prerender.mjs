import { readFile, writeFile, mkdir, rm, access } from "node:fs/promises";
import { join } from "node:path";
// React external dependencies must use the same production mode as the client.
process.env.NODE_ENV = "production";
const { render, posts } = await import("../.ssg/entry-server.js");

const origin = "https://jongtaekchoi.github.io";
const base = "/profile/";
const site = origin + base;
const dist = "dist";
const template = await readFile(join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(join(dist, ".vite/manifest.json"), "utf8"));
function routeCss(entry, visited = new Set()) {
  if (visited.has(entry)) return [];
  visited.add(entry);
  const asset = manifest[entry];
  if (!asset) throw new Error("Missing client manifest entry: " + entry);
  return [...(asset.imports ?? []).flatMap(key => routeCss(key, visited)), ...(asset.css ?? [])];
}
const blogListCss = routeCss("src/pages/BlogList.tsx");
const blogPostCss = routeCss("src/pages/BlogPost.tsx");
const escape = value => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const json = value => JSON.stringify(value).replace(/</g, "\\u003c");
const publicUrl = path => new URL(path.replace(/^\/+/, ""), site).href;
const routes = [
  { path: "", title: "최종택 — Product Maker", description: "최종택이 직접 만들고 출시한 앱과 일상에서 발견한 과학·개발 이야기를 소개합니다." },
  { path: "blog/", title: "글과 기록 — 최종택", description: "일상에서 발견한 궁금증과 만들면서 배운 것들. 과학과 개발에 관한 글 모음." },
  { path: "projects/cube-brain-trainer/", title: "Cube Brain Trainer — 최종택", description: "큐브 연습과 학습을 위한 앱, Cube Brain Trainer." },
  { path: "projects/sansu/", title: "산수 — 최종택", description: "초등 산수 프로젝트 소개." },
  { path: "projects/scroll-stitch/", title: "Scroll Stitch — 최종택", description: "긴 스크린샷을 만들 수 있는 iOS 앱 Scroll Stitch." },
  { path: "tactics-board/", title: "Tactics Board — 최종택", description: "축구 전술 설계와 공유를 위한 앱." },
  { path: "privacy-policy/", title: "개인정보처리방침 — Tactics Board", description: "Tactics Board 개인정보처리방침." },
  { path: "scroll-stitch/privacy/", title: "Privacy Policy — Scroll Stitch", description: "Scroll Stitch 개인정보처리방침." },
  { path: "scroll-stitch/support/", title: "Support — Scroll Stitch", description: "Scroll Stitch 사용자 지원 및 문의." },
  ...posts.map(({slug,meta}) => ({
    path: "blog/" + slug + "/", title: meta.title + " — 최종택",
    description: meta.description ?? meta.title, post: meta,
  })),
];

function head(route) {
  const url = site + route.path;
  const meta = [
    `<title>${escape(route.title)}</title>`,
    `<meta name="description" content="${escape(route.description)}">`,
    `<link rel="canonical" href="${escape(url)}">`,
    `<meta property="og:title" content="${escape(route.title)}">`,
    `<meta property="og:description" content="${escape(route.description)}">`,
    `<meta property="og:type" content="${route.post ? "article" : "website"}">`,
    `<meta property="og:url" content="${escape(url)}">`,
    '<meta property="og:site_name" content="최종택 — Product Maker">',
    '<meta property="og:locale" content="ko_KR">',
    `<meta name="twitter:card" content="${route.post?.cover ? "summary_large_image" : "summary"}">`,
  ];
  if (route.post) {
    const p = route.post;
    const data = {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title,
      description: route.description, datePublished: p.date,
      author: {"@type":"Person", name:"최종택", url:site},
      mainEntityOfPage: {"@type":"WebPage", "@id":url}, inLanguage:"ko-KR",
      ...(p.cover ? {image: publicUrl(p.cover)} : {}),
    };
    meta.push(`<meta property="article:published_time" content="${escape(p.date)}">`);
    if (p.cover) {
      meta.push(`<meta property="og:image" content="${escape(publicUrl(p.cover))}">`);
      if (p.coverAlt) meta.push(`<meta property="og:image:alt" content="${escape(p.coverAlt)}">`);
    }
    meta.push(`<script type="application/ld+json">${json(data)}</script>`);
  }
  if (route.path.startsWith("blog/")) {
    for (const name of new Set(route.post ? blogPostCss : blogListCss)) {
      if (!template.includes(base + name)) meta.push(`<link rel="stylesheet" href="${base}${escape(name)}">`);
    }
  }
  return meta.join("\n    ");
}

const shell = template
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .replace(/<meta\s+(?:name="description"|property="og:[^"]+")[^>]*>\s*/g, "");

for (const route of routes) {
  const markup = await render("/" + route.path);
  if (!markup || !/<(?:main|h1|header)\b/.test(markup)) throw new Error("Missing static content: " + route.path);
  if (route.post?.cover) await access(join(dist, route.post.cover));
  const html = shell.replace("</head>", () => head(route) + "\n  </head>")
    .replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>');
  const dir = join(dist, route.path);
  await mkdir(dir, {recursive:true});
  await writeFile(join(dir, "index.html"), html);
  console.log("SSG", site + route.path);
}

for (const [from, to] of [["projects/", ""], ["profile/", ""], ["profile/tactics-board/", "tactics-board/"], ["profile/privacy-policy/", "privacy-policy/"]]) {
  const dir = join(dist, from);
  await mkdir(dir, {recursive:true});
  const url = site + to;
  await writeFile(join(dir, "index.html"), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${escape(url)}"><link rel="canonical" href="${escape(url)}"><meta name="robots" content="noindex"><title>이동 중</title></head><body><a href="${escape(url)}">페이지로 이동</a></body></html>`);
}
await writeFile(join(dist,"404.html"), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>페이지를 찾을 수 없습니다</title></head><body><h1>페이지를 찾을 수 없습니다.</h1><p><a href="${site}">프로필 홈</a> · <a href="${site}blog/">글 목록</a></p></body></html>`);
await writeFile(join(dist, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(r => `  <url><loc>${escape(site + r.path)}</loc></url>`).join("\n") + "\n</urlset>\n");
// Do not publish the SSR bundle or the client manifest.
await rm(".ssg", {recursive:true, force:true});
await rm(join(dist, ".vite"), {recursive:true, force:true});
