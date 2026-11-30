/**
 * Consulting service detail — data-driven template reused by the three
 * service areas (organizational development, management, marketing & sales).
 */
import { icon, sectionHead, pageHero, btn, tbd, archMark } from '../components/ui.js'
import { processMarkup, initProcessSystems } from '../components/process.js'
import { accordionMarkup } from '../components/accordion.js'
import { urlFor } from '../data/routes.js'
import { consultingServices, consultingProcess, consultingFaqs } from '../data/consulting.js'

function service(slug) {
  return consultingServices.find((s) => s.slug === slug)
}

export function meta({ T, lang, slug }) {
  const s = service(slug)
  return {
    title: `${s[lang].title} | ${T.brand.name}`,
    desc: s[lang].intro,
  }
}

export function crumbs({ T, lang, slug }) {
  const s = service(slug)
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.consulting, href: urlFor('consulting', lang) },
    { label: s[lang].title, href: urlFor('consulting-service', lang, slug) },
  ]
}

export function jsonld({ T, lang, slug }) {
  const s = service(slug)
  return [{
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s[lang].title,
    description: s[lang].intro,
    provider: { '@type': 'Organization', name: T.brand.name },
    areaServed: 'IR',
  }]
}

export function render({ T, lang, slug }) {
  const s = service(slug)
  const C = T.consulting
  const D = s[lang]
  const i = consultingServices.indexOf(s)

  return `<main id="page-main">
  ${pageHero({
    kicker: C.servicesKicker,
    title: D.lead,
    lead: D.intro,
    crumbs: crumbs({ T, lang, slug }),
    image: s.image,
    imageAlt: D.title,
    ctas: `
      <a href="${urlFor('contact', lang)}#consult" class="btn-brand">${T.nav.cta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      <a href="${urlFor('consulting', lang)}" class="btn-outline">${T.nav.consulting}</a>`,
    badge: `<div class="flex flex-wrap items-center gap-2">
      <span class="chip">${icon(s.icon, { size: 14 })}${D.title}</span>${tbd(T.common.tbd)}
    </div>`,
  })}

  <!-- service narrative -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <div class="lg:sticky lg:top-28">
          ${sectionHead({ kicker: D.title, index: '۰' + (i + 1), title: D.sections[0].title })}
          <ul class="mt-8 space-y-3" data-reveal-group>
            ${D.points.map((p) => `<li class="flex items-start gap-3 rounded-xl border border-ink/10 bg-ivory/60 p-4 text-[0.85rem] font-semibold text-inkmute">
              <span class="mt-0.5 text-brand">${icon('check', { size: 14 })}</span>${p}</li>`).join('')}
          </ul>
          ${tbd(T.common.tbdNote)}
        </div>
      </div>
      <div class="lg:col-span-7">
        <div class="space-y-6">
          ${D.sections.slice(1).map((sec, k) => `
          <article class="card p-7 md:p-9" data-reveal="up" data-reveal-delay="${k * 90}">
            <div class="flex items-start justify-between gap-6">
              <h2 class="statement text-[1.2rem] text-ink">${sec.title}</h2>
              <span class="index-numeral shrink-0 text-[2.8rem]">${String(k + 2).padStart(2, '0')}</span>
            </div>
            <p class="mt-4 text-sm-body leading-loose text-inkmute">${sec.body}</p>
          </article>`).join('')}
          <figure class="media-frame aspect-[16/9]" data-reveal-clip>
            <img src="${s.image}" alt="${D.title}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- other services -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: T.common.related, title: T.consulting.servicesTitle })}
      <div class="mt-10 grid gap-5 md:grid-cols-2" data-reveal-group>
        ${consultingServices.filter((x) => x.slug !== slug).map((x) => `
        <a href="${urlFor('consulting-service', lang, x.slug)}" class="card group flex items-center gap-6 p-6 transition-all hover:-translate-y-1 hover:shadow-card-lg">
          <span class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">${icon(x.icon, { size: 22 })}</span>
          <span class="min-w-0">
            <span class="block text-[1.02rem] font-extrabold text-ink">${x[lang].title}</span>
            <span class="mt-1 block text-[0.8rem] text-inkfaint">${x[lang].lead}</span>
          </span>
          <span class="ms-auto text-brand">${icon('arrow', { size: 16, flip: true })}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- process refresher -->
  <section class="section relative overflow-hidden bg-stone/60">
    <div class="absolute inset-0 bg-grid opacity-50"></div>
    <div class="shell relative">
      ${sectionHead({ kicker: C.processKicker, title: C.processTitle, lead: C.processLead })}
      <div class="mt-12">
        ${processMarkup(consultingProcess.map((s2) => ({ ...s2[lang] })), { id: `svc-process-${slug}` })}
      </div>
    </div>
  </section>

  <!-- FAQ + CTA -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: C.faqKicker, title: C.faqTitle, lead: C.faqLead })}
        <a href="${urlFor('consulting', lang)}#request" class="btn-primary mt-7">${C.heroCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
      <div class="lg:col-span-8" data-reveal="up">
        ${accordionMarkup(consultingFaqs.slice(0, 4).map((f) => f[lang]), { id: `svc-faq-${slug}` })}
      </div>
    </div>
  </section>
  </main>`
}

export function init() {
  initProcessSystems(document)
}
