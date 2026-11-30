/**
 * Video detail — streams the real MP4 from dorhi.ir inside a branded player.
 */
import { icon, breadcrumbs, sectionHead } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { videos } from '../data/academy.js'

function video(slug) {
  return videos.find((v) => v.slug === slug)
}

export function meta({ T, lang, slug }) {
  const v = video(slug)
  return { title: `${v[lang].title} | ${T.brand.name}`, desc: v[lang].desc }
}

export function crumbs({ T, lang, slug }) {
  const v = video(slug)
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.academy, href: urlFor('academy', lang) },
    { label: T.videos.heroTitle, href: urlFor('videos', lang) },
    { label: v[lang].title, href: urlFor('video', lang, slug) },
  ]
}

export function jsonld({ T, lang, slug }) {
  const v = video(slug)
  return [{
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v[lang].title,
    description: v[lang].desc,
    thumbnailUrl: v.thumb,
    uploadUrl: v.mp4,
    publisher: { '@type': 'Organization', name: T.brand.name },
  }]
}

export function render({ T, lang, slug }) {
  const v = video(slug)
  const D = v[lang]
  const related = videos.filter((x) => x.slug !== slug && x.mp4).slice(0, 4)

  return `<main id="page-main">
  <section class="page-hero relative overflow-hidden bg-midnight text-warmwhite on-dark">
    <div class="absolute inset-0 bg-grid-dark opacity-50"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative pt-4 pb-14 md:pb-20">
      ${breadcrumbs(crumbs({ T, lang, slug }), { dark: true })}
      <div class="grid items-start gap-10 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <div class="kicker-row mb-5">
            <span class="kicker-rule"></span>
            <span class="text-[0.78rem] font-bold">${T.videos.categories[v.cat] || ''}</span>
            <span class="status-badge status-info">${T.videos.accessPublic}</span>
          </div>
          <h1 class="statement text-display-md text-warmwhite" data-reveal-lines>${D.title}</h1>
          <p class="lead-text mt-5 max-w-2xl">${D.desc}</p>

          <!-- player -->
          <div class="mt-8 overflow-hidden rounded-2xl border border-warmwhite/15 bg-abyss shadow-card-lg" data-reveal="up">
            <video controls preload="metadata" playsinline class="aspect-video w-full bg-black" poster="${v.thumb}">
              <source src="${v.mp4}" type="video/mp4">
              ${T.videos.playerNote}
            </video>
          </div>
          <p class="mt-3 flex items-center gap-2 text-[0.72rem] text-warmwhite/45">
            ${icon('spark', { size: 12, cls: 'text-brand-tint' })}${T.videos.playerNote}
          </p>
        </div>

        <aside class="lg:col-span-4">
          <div class="card-dark on-dark p-6" data-reveal="up">
            <p class="text-brand-tint">مرتبط</p>
            <ul class="mt-4 space-y-4">
              ${related.map((r) => `
              <li>
                <a href="${urlFor('video', lang, r.slug)}" class="group flex items-center gap-4" data-curtain-label="${r[lang].title}">
                  <figure class="media-frame h-16 w-12 shrink-0 !rounded-lg"><img src="${r.thumb}" alt="${r[lang].title}" loading="lazy" class="img-zoom"></figure>
                  <span class="min-w-0">
                    <span class="line-clamp-2 block text-[0.82rem] font-extrabold leading-snug text-warmwhite group-hover:text-brand-tint">${r[lang].title}</span>
                    <span class="mt-1 block text-[0.68rem] text-warmwhite/45">${T.videos.categories[r.cat] || ''}</span>
                  </span>
                </a>
              </li>`).join('')}
            </ul>
            <a href="${urlFor('videos', lang)}" class="btn-outline-light btn-sm mt-6 w-full justify-center">${icon('arrow', { size: 13 })}<span>${T.videos.backToLibrary}</span></a>
          </div>
        </aside>
      </div>
    </div>
  </section>
  </main>`
}

export function init() { /* nothing beyond global systems */ }
