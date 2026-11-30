/**
 * build-pages.mjs — the static site generator.
 *
 * Renders every route (both languages) into real HTML files with full SEO
 * metadata, bakes the page body at build time (content is visible without
 * JS), and emits sitemap.xml + robots.txt.
 *
 * Usage: node scripts/build-pages.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { fa } = await import('../src/js/data/translations/fa.js')
const { staticRoutes, siteOrigin, urlFor } = await import('../src/js/data/routes.js')
const { courses, videos, articles } = await import('../src/js/data/academy.js')
const { articles: insightArticles } = await import('../src/js/data/insights.js')
const { renderLayout } = await import('../src/js/components/layout.js')

/* Page modules (render + meta; init is browser-only and imported by Vite) */
const pages = {}
for (const f of fs.readdirSync(new URL('../src/js/pages/', import.meta.url))) {
  if (f.endsWith('.js')) pages[f.replace('.js', '')] = await import(`../src/js/pages/${f}`)
}

const langs = { fa }

/* ---------------------------- route table ---------------------------- */
function buildRouteTable() {
  const routes = []
  for (const lang of ['fa']) {
    for (const r of staticRoutes) {
      if (r.page === 'notFound') continue // handled separately
      routes.push({ page: r.page, lang, slug: r.slug || null, chrome: r.chrome || 'site' })
    }
    // dynamic routes
    for (const c of courses) routes.push({ page: 'course', lang, slug: c.slug, chrome: 'site' })
    for (const a of insightArticles) routes.push({ page: 'article', lang, slug: a.slug, chrome: 'site' })
    for (const v of videos.filter((v) => v.mp4)) routes.push({ page: 'video', lang, slug: v.slug, chrome: 'site' })
  }
  return routes
}

/* ------------------------------ output ------------------------------- */
const written = []

function write(file, content) {
  const dest = path.join(root, file)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, content)
  written.push(file)
}

function breadcrumbJsonLd(lang, crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${siteOrigin}${c.href}`,
    })),
  }
}

/* ------------------------------ pages -------------------------------- */
const table = buildRouteTable()
for (const r of table) {
  const mod = pages[r.page]
  if (!mod || !mod.render) {
    console.warn(`⚠ no page module for "${r.page}" — skipped`)
    continue
  }
  const T = langs[r.lang]
  const meta = mod.meta({ T, lang: r.lang, slug: r.slug })
  const crumbs = mod.crumbs ? mod.crumbs({ T, lang: r.lang, slug: r.slug }) : null
  const extraJsonLd = []
  if (crumbs) extraJsonLd.push(breadcrumbJsonLd(r.lang, crumbs))
  if (mod.jsonld) extraJsonLd.push(...mod.jsonld({ T, lang: r.lang, slug: r.slug }))

  const body = mod.render({ T, lang: r.lang, slug: r.slug })
  const url = urlFor(r.page, r.lang, r.slug)
  const file = url === '/' ? 'index.html' : `${url.replace(/^\/|\/$/g, '')}/index.html`
  const html = renderLayout({
    lang: r.lang,
    T,
    page: r.page,
    slug: r.slug,
    body,
    meta,
    jsonld: extraJsonLd,
    chrome: r.chrome,
    path: url,
  })
  write(file, html)
}

/* Root index — Persian home page (default language) */
const T = langs.fa
const homeMod = pages.home
const homeBody = homeMod.render({ T, lang: 'fa', slug: null })
const homeMeta = homeMod.meta({ T, lang: 'fa', slug: null })
const homeHtml = renderLayout({
  lang: 'fa',
  T,
  page: 'home',
  slug: null,
  body: homeBody,
  meta: homeMeta,
  jsonld: [],
  chrome: 'site',
  path: '/',
})
write('index.html', homeHtml)

/* 404 page (fa default) */
const T404 = langs.fa
const mod = pages.notFound
const body = mod.render({ T: T404, lang: 'fa' })
const html = renderLayout({
  lang: 'fa',
  T: T404,
  page: 'notFound',
  slug: null,
  body,
  meta: mod.meta({ T: T404, lang: 'fa' }),
  jsonld: [],
  chrome: 'site',
  path: '/404',
})
write('404.html', html)

/* ------------------------------ sitemap ------------------------------ */
const sitemapUrls = table
  .filter((r) => r.page !== 'notFound')
  .map((r) => {
    const url = urlFor(r.page, 'fa', r.slug)
    const faUrl = urlFor(r.page, 'fa', r.slug)
    return `  <url>
    <loc>${siteOrigin}${url}</loc>
    <xhtml:link rel="alternate" hreflang="fa" href="${siteOrigin}${faUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteOrigin}${faUrl}"/>
  </url>`
  })
  .join('\n')

fs.mkdirSync(path.join(root, 'public'), { recursive: true })
fs.writeFileSync(
  path.join(root, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls}
</urlset>
`
)
fs.writeFileSync(
  path.join(root, 'public/robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${siteOrigin}/sitemap.xml
`
)

console.log(`✓ generated ${written.length} pages + sitemap.xml + robots.txt`)
for (const w of written) console.log('  ·', w)
