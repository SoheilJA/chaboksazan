/**
 * Article detail — editorial reading experience with TOC, author, sharing
 * and prev/next navigation. Content comes from the real dorhi.ir articles.
 */
import { icon, breadcrumbs, sectionHead } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { articles } from '../data/insights.js'

function article(slug) {
  return articles.find((a) => a.slug === slug)
}

export function meta({ T, lang, slug }) {
  const a = article(slug)
  return { title: `${a[lang].title} | ${T.insights.heroKicker} ${T.brand.shortName}`, desc: a[lang].excerpt }
}

export function crumbs({ T, lang, slug }) {
  const a = article(slug)
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.insights, href: urlFor('insights', lang) },
    { label: a[lang].title, href: urlFor('article', lang, slug) },
  ]
}

export function jsonld({ T, lang, slug }) {
  const a = article(slug)
  const d = a[lang]
  return [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: d.title,
    description: d.excerpt,
    image: a.image,
    author: { '@type': 'Person', name: d.author.name },
    publisher: { '@type': 'Organization', name: T.brand.name },
    inLanguage: 'fa-IR',
  }]
}

export function render({ T, lang, slug }) {
  const a = article(slug)
  const D = a[lang]
  const I = T.insights
  const idx = articles.findIndex((x) => x.slug === slug)
  const prev = articles[idx - 1]
  const next = articles[idx + 1]
  const tocId = (i) => `sec-${i}`

  return `<main id="page-main">
  <!-- EDITORIAL HERO -->
  <section class="relative overflow-hidden bg-midnight text-warmwhite on-dark">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative pt-4 pb-14 md:pb-20">
      ${breadcrumbs(crumbs({ T, lang, slug }), { dark: true })}
      <div class="max-w-3xl">
        <div class="flex flex-wrap items-center gap-2.5" data-reveal="up">
          <span class="status-badge status-info">${I.typeArticle}</span>
          <span class="text-[0.74rem] font-bold text-warmwhite/60">${a.date[lang]}</span>
          <span class="divider-dot text-warmwhite/60"></span>
          <span class="text-[0.74rem] font-bold text-warmwhite/60">${a.readMinutes} ${I.minRead}</span>
        </div>
        <h1 class="statement mt-6 text-display-md text-warmwhite" data-reveal-lines>${D.title}</h1>
        <p class="lead-text mt-6">${D.excerpt}</p>
      </div>
      <figure class="media-frame mt-10 aspect-[21/9] shadow-pop" data-reveal-clip>
        <img src="${a.image}" alt="${D.title}" class="img-zoom" data-parallax="5">
      </figure>
    </div>
  </section>

  <!-- ARTICLE BODY -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <!-- sidebar: TOC + share -->
      <aside class="lg:col-span-3">
        <div class="lg:sticky lg:top-28 space-y-8">
          <nav class="card p-6" aria-label="${I.toc}">
            <p class="text-brand">${I.toc}</p>
            <ol class="mt-4 space-y-2.5 text-[0.82rem] font-bold">
              ${D.sections.map((s, i) => `<li><a href="#${tocId(i)}" class="text-inkmute transition-colors hover:text-brand" data-no-transition>${s.h}</a></li>`).join('')}
            </ol>
          </nav>
          <div class="card p-6">
            <p class="text-brand">${I.shareTitle}</p>
            <div class="mt-4 flex items-center gap-2.5" data-share>
              <button type="button" class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-inkmute transition-all hover:border-brand hover:text-brand" data-share-copy title="${T.common.copyLink}" aria-label="${T.common.copyLink}">${icon('doc', { size: 15 })}</button>
              <a href="mailto:?subject=${encodeURIComponent(D.title)}&body=${encodeURIComponent(a.image)}" class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-inkmute transition-all hover:border-brand hover:text-brand" title="Email" aria-label="Email">${icon('mail', { size: 15 })}</a>
              <a href="https://wa.me/?text=${encodeURIComponent(D.title)}" target="_blank" rel="noopener" class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-inkmute transition-all hover:border-brand hover:text-brand" title="WhatsApp" aria-label="WhatsApp">${icon('external', { size: 15 })}</a>
            </div>
            <p class="mt-3 hidden text-[0.7rem] font-bold text-emerald-700" data-share-done>${T.common.copied}</p>
          </div>
        </div>
      </aside>

      <!-- prose -->
      <article class="lg:col-span-7 prose-arka max-w-none">
        <p class="lead-text" data-reveal="up">${D.intro}</p>
        ${D.intro2 ? `<p class="lead-text mt-5" data-reveal="up">${D.intro2}</p>` : ''}

        ${D.sections.map((s, i) => `
        <section id="${tocId(i)}" class="mt-12 scroll-mt-28">
          <h2 class="statement text-[1.3rem] text-ink" data-reveal="up">
            <span class="text-brand me-3 align-middle">${String(i + 1).padStart(2, '0')}</span>${s.h}
          </h2>
          ${s.p?.map((p) => `<p class="mt-5 text-[0.98rem] leading-[2.1] text-inkmute" data-reveal="up">${p}</p>`).join('') || ''}
          ${s.items ? `<div class="mt-6 space-y-4" data-reveal="up">
            ${s.items.map((it, k) => `
            <div class="card flex gap-5 p-6">
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white"><span class="text-[0.8rem] font-extrabold">${num(k + 1, lang)}</span></span>
              <div>
                <h3 class="text-[0.95rem] font-extrabold text-ink">${it.title}</h3>
                <p class="mt-2 text-[0.85rem] leading-loose text-inkmute">${it.desc}</p>
              </div>
            </div>`).join('')}
          </div>` : ''}
          ${s.list ? `<ul class="mt-6 space-y-3" data-reveal="up">
            ${s.list.map((li) => `<li class="flex items-start gap-3 text-[0.92rem] leading-loose text-inkmute"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>${li}</li>`).join('')}
          </ul>` : ''}
          ${s.note ? `<p class="mt-6 rounded-xl border-s-2 border-brand bg-brand-soft/40 px-5 py-4 text-[0.85rem] font-bold leading-loose text-brand-deep" data-reveal="up">${s.note}</p>` : ''}
        </section>`).join('')}

        <!-- tags -->
        <div class="mt-12 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-7">
          <span class="text-inkfaint">${I.tagsLabel}</span>
          ${D.tags.map((t) => `<span class="chip">#${t}</span>`).join('')}
        </div>

        <!-- author -->
        <div class="card mt-10 flex items-start gap-5 p-7" data-reveal="up">
          <span class="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-navy text-[1.2rem] font-black text-warmwhite">${lang === 'fa' ? 'ع.د' : 'AD'}</span>
          <div>
            <p class="text-brand">${I.aboutAuthorTitle}</p>
            <p class="mt-2 text-[1rem] font-extrabold text-ink">${D.author.name}</p>
            <p class="mt-0.5 text-[0.78rem] font-bold text-inkfaint">${D.author.role}</p>
            <p class="mt-3 text-[0.84rem] leading-relaxed text-inkmute">نوشته‌های او از دل جلسات مشاوره و مدیریت واقعی بیرون می‌آید و در دانش‌نامهٔ آرکا منتشر می‌شود.</p>
          </div>
        </div>
      </article>
    </div>
  </section>

  <!-- PREV / NEXT -->
  <section class="section-tight border-t border-ink/10 bg-ivory">
    <div class="shell grid gap-4 sm:grid-cols-2">
      ${prev ? prevNextCard(prev, T, lang, 'prev') : `<span></span>`}
      ${next ? prevNextCard(next, T, lang, 'next') : `<span></span>`}
    </div>
  </section>

  <!-- RELATED -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: T.common.related, title: I.heroTitle })}
      <div class="mt-10 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${articles.filter((x) => x.slug !== slug).map((x) => `
        <a href="${urlFor('article', lang, x.slug)}" class="card group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-card-lg">
          <figure class="media-frame aspect-[16/9]"><img src="${x.image}" alt="${x[lang].title}" loading="lazy" class="img-zoom"></figure>
          <div class="p-5">
            <p class="text-[0.7rem] font-bold text-inkfaint">${x.date[lang]}</p>
            <h3 class="mt-2 line-clamp-2 text-[0.92rem] font-extrabold text-ink">${x[lang].title}</h3>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>
  </main>`
}

function prevNextCard(a, T, lang, dir) {
  const isPrev = dir === 'prev'
  return `<a href="${urlFor('article', lang, a.slug)}" class="card group flex items-center gap-5 p-6 transition-all hover:shadow-card-lg ${isPrev ? '' : 'sm:justify-end sm:text-end'}">
    ${isPrev ? `<span class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-inkmute transition-all group-hover:border-brand group-hover:text-brand">${icon('arrow', { size: 15 })}</span>` : ''}
    <span class="min-w-0">
      <span class="text-inkfaint block">${isPrev ? T.insights.prevArticle : T.insights.nextArticle}</span>
      <span class="mt-1.5 line-clamp-1 block text-[0.92rem] font-extrabold text-ink">${a[lang].title}</span>
    </span>
    ${!isPrev ? `<span class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-inkmute transition-all group-hover:border-brand group-hover:text-brand">${icon('arrow', { size: 15, flip: true })}</span>` : ''}
  </a>`
}

function num(n, lang) {
  if (lang !== 'fa') return n
  const d = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(n).replace(/\d/g, (x) => d[+x])
}

export function init({ T }) {
  /* copy-link sharing */
  const copyBtn = document.querySelector('[data-share-copy]')
  const done = document.querySelector('[data-share-done]')
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = location.href
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    done?.classList.remove('hidden')
    setTimeout(() => done?.classList.add('hidden'), 1800)
  })
}
