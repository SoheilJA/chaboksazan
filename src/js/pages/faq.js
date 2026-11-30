/**
 * FAQ page — grouped questions with group filter + accordion.
 */
import { icon, sectionHead, pageHero } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { faqGroups } from '../data/faqs.js'
import { company } from '../data/company.js'

export function meta({ T }) {
  return { title: T.meta.faq.title, desc: T.meta.faq.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.faqPage.heroTitle, href: urlFor('faq', lang) },
  ]
}

export function jsonld({ T, lang }) {
  const all = faqGroups.flatMap((g) => g.items.map((i) => i[lang]))
  return [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: all.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }]
}

export function render({ T, lang }) {
  const F = T.faqPage
  const isFa = lang === 'fa'

  return `<main id="page-main">
  ${pageHero({
    kicker: F.heroKicker,
    title: F.heroTitle,
    lead: F.heroLead,
    crumbs: crumbs({ T, lang }),
  })}

  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="flex flex-wrap gap-2" role="tablist" aria-label="${T.common.filter}" data-reveal="up">
        <button type="button" class="filter-chip" data-faq-group="all" aria-pressed="true">${T.common.all}</button>
        ${faqGroups.map((g) => `<button type="button" class="filter-chip" data-faq-group="${g.id}" aria-pressed="false">${g[lang].title}</button>`).join('')}
      </div>

      <div class="mt-12 grid gap-12 lg:grid-cols-12">
        ${faqGroups.map((g) => `
        <div class="faq-group lg:col-span-12" data-faq-section="${g.id}" data-reveal="up">
          <div class="mb-6 flex items-center gap-4">
            <span class="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-warmwhite">${icon({ consulting: 'target', academy: 'layers', coworking: 'grid', general: 'support' }[g.id], { size: 19 })}</span>
            <div>
              <h2 class="text-[1.15rem] font-extrabold text-ink">${g[lang].title}</h2>
              <p class="mt-0.5 text-[0.78rem] text-inkfaint">${g[lang].desc}</p>
            </div>
          </div>
          <div class="accordion space-y-3.5" data-accordion data-single="true">
            ${g.items.map((item, i) => `
            <div class="accordion-item" data-open="false">
              <h3>
                <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="faq-${g.id}-${i}">
                  <span class="text-[0.95rem] font-extrabold leading-relaxed">${item[lang].q}</span>
                  <span class="accordion-icon">${icon('plus', { size: 14 })}</span>
                </button>
              </h3>
              <div class="accordion-panel" id="faq-${g.id}-${i}" role="region">
                <div><p class="px-5 pb-5 text-sm-body leading-loose text-inkmute md:px-6">${item[lang].a}</p></div>
              </div>
            </div>`).join('')}
          </div>
        </div>`).join('')}
      </div>

      <!-- CTA -->
      <div class="card mt-16 flex flex-wrap items-center justify-between gap-6 p-8 md:p-10" data-reveal="up">
        <div>
          <h2 class="statement text-[1.25rem] text-ink">${F.moreTitle}</h2>
          <p class="mt-2 text-sm-body text-inkmute">${F.moreText}</p>
        </div>
        <div class="flex flex-wrap gap-3.5">
          <a href="${urlFor('contact', lang)}" class="btn-primary">${F.moreCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
          <a href="tel:${company.contact.phoneRaw}" class="btn-outline">${icon('phone', { size: 14 })}<span class="ltr-num">${company.contact.phoneDisplay}</span></a>
        </div>
      </div>
    </div>
  </section>
  </main>`
}

export function init({ T }) {
  /* group filtering */
  const chips = document.querySelectorAll('[data-faq-group]')
  const sections = document.querySelectorAll('[data-faq-section]')
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)))
      const id = chip.dataset.faqGroup
      sections.forEach((s) => s.classList.toggle('hidden', id !== 'all' && s.dataset.faqSection !== id))
    })
  })
}
