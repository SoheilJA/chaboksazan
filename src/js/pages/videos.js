/**
 * Video library — the "Experience Cinema": searchable, filterable collection
 * of the real videos (portrait social format) hosted on dorhi.ir.
 */
import { icon, sectionHead, pageHero } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { videos } from '../data/academy.js'

export function meta({ T }) {
  return { title: T.meta.videos.title, desc: T.meta.videos.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.academy, href: urlFor('academy', lang) },
    { label: T.videos.heroTitle, href: urlFor('videos', lang) },
  ]
}

export function render({ T, lang }) {
  const V = T.videos
  const cats = Object.entries(V.categories).map(([id, label]) => ({ id, label }))

  return `<main id="page-main">
  ${pageHero({
    kicker: V.heroKicker,
    title: V.heroTitle,
    lead: V.heroLead,
    crumbs: crumbs({ T, lang }),
    dark: true,
    ctas: `<a href="${urlFor('courses', lang)}" class="btn-outline-light">${T.courses.heroTitle}</a>`,
  })}

  <section class="section bg-warmwhite">
    <div class="shell">
      <!-- discovery -->
      <div class="flex flex-wrap items-center gap-3" data-reveal="up">
        <div class="relative min-w-56 flex-1">
          <span class="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-inkfaint">${icon('search', { size: 16 })}</span>
          <input type="search" id="video-search" class="input !ps-11" placeholder="${T.common.searchPlaceholder}" aria-label="${V.searchLabel}">
        </div>
        <div class="flex flex-wrap gap-2" role="group">
          <button type="button" class="filter-chip" data-video-filter="all" aria-pressed="true">${T.common.all}</button>
          ${cats.map((c) => `<button type="button" class="filter-chip" data-video-filter="${c.id}" aria-pressed="false">${c.label}</button>`).join('')}
        </div>
      </div>

      <div id="video-grid" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
        ${videos.map((v) => `
        <article class="video-card group" data-cat="${v.cat}" data-title="${v[lang].title.toLowerCase()}" ${v.mp4 ? '' : 'data-external="1"'}>
          ${v.mp4 ? `
          <a href="${urlFor('video', lang, v.slug)}" class="relative block overflow-hidden rounded-2xl" data-cursor="${T.videos.watchNow}" data-curtain-label="${v[lang].title}">
            <figure class="media-frame aspect-[9/14]">
              <img src="${v.thumb}" alt="${v[lang].title}" loading="lazy" class="img-zoom">
            </figure>
            <span class="absolute inset-0 grid place-items-center bg-midnight/20 transition-colors group-hover:bg-midnight/40">
              <span class="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-brand shadow-pop transition-transform duration-500 ease-out-expo group-hover:scale-110">${icon('play', { size: 20 })}</span>
            </span>
            <span class="absolute bottom-3 start-3 status-badge status-info">${V.accessPublic}</span>
          </a>` : `
          <a href="${v.link}" target="_blank" rel="noopener" class="relative block overflow-hidden rounded-2xl border border-ink/10 bg-stone" data-cursor="${V.watchOnSite}">
            <figure class="media-frame aspect-[9/14] grid place-items-center">
              <div class="text-center">
                <span class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy text-warmwhite">${icon('video', { size: 20 })}</span>
                <p class="mt-4 text-inkfaint">DORHI.IR</p>
              </div>
            </figure>
            <span class="absolute bottom-3 start-3 status-badge status-off">${icon('external', { size: 11 })}${V.watchOnSite}</span>
          </a>`}
          <div class="mt-4">
            <p class="text-[0.7rem] font-bold text-inkfaint">${V.categories[v.cat] || ''}</p>
            <h2 class="mt-1.5 line-clamp-2 text-[0.92rem] font-extrabold leading-snug text-ink">${v[lang].title}</h2>
            <p class="mt-1.5 line-clamp-2 text-[0.78rem] leading-relaxed text-inkfaint">${v[lang].desc}</p>
          </div>
        </article>`).join('')}
      </div>

      <div id="video-empty" class="hidden py-20 text-center">
        <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ivory text-inkfaint">${icon('search', { size: 26 })}</span>
        <p class="mt-5 text-[1.05rem] font-extrabold text-ink">${T.common.noResults}</p>
        <p class="mt-2 text-[0.84rem] text-inkfaint">${T.common.noResultsHint}</p>
      </div>

      <p class="mt-10 flex items-center gap-2 text-[0.74rem] text-inkfaint">
        ${icon('spark', { size: 13, cls: 'text-brand' })}
        ${V.playerNote}
      </p>
    </div>
  </section>
  </main>`
}

export function init({ T }) {
  const grid = document.getElementById('video-grid')
  const search = document.getElementById('video-search')
  const chips = document.querySelectorAll('[data-video-filter]')
  const empty = document.getElementById('video-empty')
  if (!grid) return
  let cat = 'all'
  let q = ''

  const apply = () => {
    let visible = 0
    grid.querySelectorAll('.video-card').forEach((card) => {
      const show = (cat === 'all' || card.dataset.cat === cat) && (!q || card.dataset.title.includes(q))
      card.classList.toggle('hidden', !show)
      if (show) visible++
    })
    empty.classList.toggle('hidden', visible > 0)
  }
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)))
    cat = chip.dataset.videoFilter
    apply()
  }))
  search?.addEventListener('input', () => { q = search.value.trim().toLowerCase(); apply() })
}
