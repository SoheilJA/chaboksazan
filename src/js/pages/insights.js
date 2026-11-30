/**
 * Insights hub — the editorial content center (articles + videos).
 */
import { icon, sectionHead, pageHero, mediaCard } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { articles } from '../data/insights.js'
import { videos } from '../data/academy.js'

export function meta({ T }) {
  return { title: T.meta.insights.title, desc: T.meta.insights.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.insights, href: urlFor('insights', lang) },
  ]
}

export function render({ T, lang }) {
  const I = T.insights
  const featured = articles[0]
  const featuredVideo = videos.find((v) => v.mp4)

  const catCards = [
    { id: 'management', label: I.catManagement, icon: 'management', count: articles.filter((a) => a.cat === 'management').length },
    { id: 'marketing', label: I.catMarketing, icon: 'growth', count: 0 },
    { id: 'org-dev', label: I.catOrgDev, icon: 'structure', count: articles.filter((a) => a.cat === 'org-dev').length },
    { id: 'productivity', label: I.catProductivity, icon: 'chart', count: articles.filter((a) => a.cat === 'productivity').length },
  ]

  return `<main id="page-main">
  ${pageHero({
    kicker: I.heroKicker,
    title: I.heroTitle,
    lead: I.heroLead,
    crumbs: crumbs({ T, lang }),
    image: '/images/insights-hero.webp',
    imageAlt: I.heroTitle,
  })}

  <!-- FEATURED -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="grid gap-6 lg:grid-cols-12">
        <a href="${urlFor('article', lang, featured.slug)}" class="card group relative flex flex-col overflow-hidden lg:col-span-7" data-curtain-label="${featured[lang].title}">
          ${mediaCard(featured.image, featured[lang].title, { ratio: 'aspect-[16/9]' })}
          <div class="flex flex-1 flex-col p-7 md:p-8">
            <div class="flex items-center gap-2.5 text-[0.72rem] font-bold text-brand">
              <span class="status-badge status-info">${I.featuredLabel}</span>
              <span class="text-inkfaint">${featured.date[lang]}</span>
              <span class="text-inkfaint">· ${featured.readMinutes} ${I.minRead}</span>
            </div>
            <h2 class="statement mt-4 text-[1.4rem] text-ink">${featured[lang].title}</h2>
            <p class="mt-3 line-clamp-2 text-sm-body text-inkmute">${featured[lang].excerpt}</p>
            <span class="mt-6 inline-flex items-center gap-1.5 text-[0.85rem] font-bold text-brand">${I.typeArticle}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 14, flip: true })}</span></span>
          </div>
        </a>
        <div class="lg:col-span-5">
          <a href="${urlFor('video', lang, featuredVideo.slug)}" class="card group relative flex h-full flex-col overflow-hidden" data-curtain-label="${featuredVideo[lang].title}">
            <div class="relative flex-1">
              <figure class="media-frame h-full min-h-[16rem]"><img src="${featuredVideo.thumb}" alt="${featuredVideo[lang].title}" loading="lazy" class="img-zoom"></figure>
              <span class="absolute inset-0 grid place-items-center bg-midnight/25 transition-colors group-hover:bg-midnight/40">
                <span class="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-brand shadow-pop transition-transform duration-500 group-hover:scale-110">${icon('play', { size: 22 })}</span>
              </span>
              <span class="absolute bottom-4 start-4 status-badge status-info">${I.videoLabel}</span>
            </div>
            <div class="p-6">
              <h3 class="statement text-[1.05rem] text-ink">${featuredVideo[lang].title}</h3>
              <p class="mt-2 line-clamp-2 text-[0.82rem] text-inkfaint">${featuredVideo[lang].desc}</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- SEARCH & FILTER -->
  <section class="section bg-ivory" id="archive">
    <div class="shell">
      <div class="flex flex-wrap items-center justify-between gap-6">
        ${sectionHead({ kicker: I.latestKicker, index: '۰۰۱', title: I.latestTitle })}
        <div class="flex flex-wrap items-center gap-3" data-reveal="up">
          <div class="relative min-w-52">
            <span class="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-inkfaint">${icon('search', { size: 15 })}</span>
            <input type="search" id="insight-search" class="input !ps-11 !py-2.5" placeholder="${I.searchPlaceholder}" aria-label="${T.common.search}">
          </div>
          <div class="flex gap-2">
            <button type="button" class="filter-chip" data-insight-filter="all" aria-pressed="true">${I.allFilter}</button>
            <button type="button" class="filter-chip" data-insight-filter="article" aria-pressed="false">${I.articlesFilter}</button>
            <button type="button" class="filter-chip" data-insight-filter="video" aria-pressed="false">${I.videosFilter}</button>
          </div>
        </div>
      </div>

      <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" id="insight-grid" data-reveal-group>
        ${articles.map((a) => insightCard(a, T, lang)).join('')}
        ${videos.filter((v) => v.mp4).map((v) => videoCard(v, T, lang)).join('')}
      </div>
      <div id="insight-empty" class="hidden py-20 text-center">
        <p class="text-[1.02rem] font-extrabold text-ink">${T.common.noResults}</p>
        <p class="mt-2 text-[0.84rem] text-inkfaint">${T.common.noResultsHint}</p>
      </div>
    </div>
  </section>

  <!-- CATEGORIES -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: I.categoriesKicker, index: '۰۰۲', title: I.categoriesTitle })}
      <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
        ${catCards.map((c) => `
        <div class="card group p-7">
          <div class="flex items-start justify-between">
            <span class="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">${icon(c.icon, { size: 19 })}</span>
            <span class="chip">${String(c.count).replace(/\d/g, (x) => '۰۱۲۳۴۵۶۷۸۹'[+x])} مطلب</span>
          </div>
          <h3 class="mt-5 text-[0.98rem] font-extrabold text-ink">${c.label}</h3>
          <a href="#archive" class="mt-3 inline-flex items-center gap-1 text-[0.76rem] font-bold text-brand" data-no-transition>${T.common.explore}${icon('arrow', { size: 11, flip: true })}</a>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- PERSPECTIVES -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: I.perspectivesKicker, index: '۰۰۳', title: I.perspectivesTitle, dark: true })}
        <p class="lead-text mt-6">${I.perspectivesText}</p>
        <a href="${urlFor('videos', lang)}" class="btn-brand mt-8">${I.perspectivesCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
      <div class="lg:col-span-7">
        <div class="grid grid-cols-3 gap-4">
          ${videos.filter((v) => v.thumb).slice(1, 4).map((v, i) => `
          <a href="${urlFor('video', lang, v.slug)}" class="group relative overflow-hidden rounded-2xl ${i === 1 ? 'translate-y-6' : ''}" data-cursor="${T.videos.watchNow}">
            <figure class="media-frame aspect-[9/16]"><img src="${v.thumb}" alt="${v[lang].title}" loading="lazy" class="img-zoom"></figure>
            <span class="absolute inset-0 grid place-items-center bg-midnight/20 transition-colors group-hover:bg-midnight/40">
              <span class="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand">${icon('play', { size: 15 })}</span>
            </span>
          </a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- NEWSLETTER -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="card-dark on-dark relative overflow-hidden p-8 md:p-12" data-reveal="up">
        <div class="absolute inset-0 bg-noise-strong"></div>
        <div class="relative grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <p class="text-brand-tint">نامه خبری</p>
            <h2 class="statement mt-4 text-display-sm text-warmwhite">${I.newsletterTitle}</h2>
            <p class="mt-4 max-w-lg text-sm-body leading-loose text-warmwhite/70">${I.newsletterText}</p>
          </div>
          <div class="lg:col-span-5">
            <form class="newsletter-form" novalidate>
              <div class="flex items-center gap-2 rounded-full border border-warmwhite/15 bg-white/[0.05] p-1.5 transition-colors focus-within:border-brand-400">
                <input type="email" required placeholder="${T.footer.newsletterPlaceholder}" class="w-full bg-transparent px-4 py-2.5 text-sm text-warmwhite placeholder:text-warmwhite/40 focus:outline-none" aria-label="${T.footer.newsletterTitle}">
                <button type="submit" class="btn-brand btn-sm shrink-0">${I.newsletterBtn}</button>
              </div>
              <p class="newsletter-msg mt-2.5 hidden text-[0.72rem] font-semibold"></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  </main>`
}

function insightCard(a, T, lang) {
  return `<article class="insight-card card group flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-lg" data-kind="article" data-cat="${a.cat}" data-title="${a[lang].title.toLowerCase()}">
    <a href="${urlFor('article', lang, a.slug)}" data-curtain-label="${a[lang].title}">
      ${mediaCard(a.image, a[lang].title, { ratio: 'aspect-[16/10]' })}
    </a>
    <div class="flex flex-1 flex-col p-5">
      <div class="flex items-center gap-2 text-[0.7rem] font-bold text-inkfaint">
        <span class="status-badge status-off">${T.insights.typeArticle}</span>
        <span>${a.date[lang]}</span><span>·</span><span>${a.readMinutes} ${T.insights.minRead}</span>
      </div>
      <h2 class="mt-3 line-clamp-2 text-[0.95rem] font-extrabold leading-snug text-ink">
        <a href="${urlFor('article', lang, a.slug)}">${a[lang].title}</a>
      </h2>
      <p class="mt-2 line-clamp-2 text-[0.79rem] leading-relaxed text-inkfaint">${a[lang].excerpt}</p>
      <a href="${urlFor('article', lang, a.slug)}" class="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.78rem] font-bold text-brand">${T.common.readMore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 12, flip: true })}</span></a>
    </div>
  </article>`
}

function videoCard(v, T, lang) {
  return `<article class="insight-card card group flex flex-row overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-card-lg" data-kind="video" data-cat="${v.cat}" data-title="${v[lang].title.toLowerCase()}">
    <a href="${urlFor('video', lang, v.slug)}" class="w-2/5 shrink-0" data-curtain-label="${v[lang].title}">
      <figure class="media-frame h-full min-h-[11rem]"><img src="${v.thumb}" alt="${v[lang].title}" loading="lazy" class="img-zoom"></figure>
    </a>
    <div class="flex flex-1 flex-col p-5">
      <div class="flex items-center gap-2 text-[0.7rem] font-bold text-inkfaint">
        <span class="status-badge status-info">${T.insights.typeVideo}</span>
      </div>
      <h2 class="mt-3 line-clamp-3 text-[0.9rem] font-extrabold leading-snug text-ink">
        <a href="${urlFor('video', lang, v.slug)}">${v[lang].title}</a>
      </h2>
      <a href="${urlFor('video', lang, v.slug)}" class="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.78rem] font-bold text-brand">${T.videos.watchNow}<span>${icon('play', { size: 11 })}</span></a>
    </div>
  </article>`
}

export function init({ T, lang }) {
  const grid = document.getElementById('insight-grid')
  const search = document.getElementById('insight-search')
  const chips = document.querySelectorAll('[data-insight-filter]')
  const empty = document.getElementById('insight-empty')
  if (!grid) return
  let kind = 'all'
  let q = ''
  const apply = () => {
    let visible = 0
    grid.querySelectorAll('.insight-card').forEach((card) => {
      const ok = (kind === 'all' || card.dataset.kind === kind) && (!q || card.dataset.title.includes(q))
      card.classList.toggle('hidden', !ok)
      if (ok) visible++
    })
    empty.classList.toggle('hidden', visible > 0)
  }
  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)))
    kind = c.dataset.insightFilter
    apply()
  }))
  search?.addEventListener('input', () => { q = search.value.trim().toLowerCase(); apply() })
}
