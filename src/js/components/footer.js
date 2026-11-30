/**
 * Pre-footer & footer — the branded closing chapter of every page.
 */
import { icon, archMark, logoLockup } from './ui.js'
import { urlFor } from '../data/routes.js'
import { company } from '../data/company.js'

export function renderPreFooter({ T, lang, page, slug }) {
  const links = [
    { text: T.prefooter.consultingCta, desc: T.prefooter.consultingCtaDesc, href: urlFor('consulting', lang) + '#request', icon: 'target' },
    { text: T.prefooter.academyCta, desc: T.prefooter.academyCtaDesc, href: urlFor('academy', lang), icon: 'layers' },
    { text: T.prefooter.coworkingCta, desc: T.prefooter.coworkingCtaDesc, href: urlFor('coworking', lang) + '#reservation', icon: 'grid' },
  ]
  return `<section class="pre-footer relative overflow-hidden bg-midnight text-warmwhite on-dark" data-prefooter>
    <div class="absolute inset-0 bg-grid-dark opacity-60"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="pointer-events-none absolute -top-24 end-[8%] hidden opacity-[0.07] lg:block" data-parallax="10">${archMark({ size: 420, stroke: 1.1 })}</div>
    <div class="shell relative py-20 md:py-28">
      <div class="kicker-row mb-6" data-reveal="up">
        <span class="kicker-rule"></span>
        <span class="text-[0.78rem] font-bold">${T.prefooter.kicker}</span>
      </div>
      <div class="grid items-end gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <h2 class="statement text-display-lg text-warmwhite" data-reveal-lines>${T.prefooter.headline}</h2>
          <p class="lead-text mt-6 max-w-2xl" data-reveal="up" data-reveal-delay="140">${T.prefooter.sub}</p>
          <div class="mt-8 flex flex-wrap gap-3.5" data-reveal="up" data-reveal-delay="220">
            <a href="${urlFor('contact', lang)}" class="btn-brand">${T.prefooter.contactCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
          </div>
        </div>
        <div class="lg:col-span-5" data-reveal-group>
          ${links.map((l, i) => `
          <a href="${l.href}" class="group/pf group flex items-center justify-between gap-4 border-b border-warmwhite/12 py-5 transition-colors duration-300 hover:border-brand" data-curtain-label="${l.text}">
            <span class="flex items-center gap-4">
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-warmwhite/15 text-brand-tint transition-all duration-300 group-hover/pf:border-brand group-hover/pf:bg-brand group-hover/pf:text-white">${icon(l.icon, { size: 18 })}</span>
              <span>
                <span class="block font-extrabold text-warmwhite">${l.text}</span>
                <span class="mt-0.5 block text-xs text-warmwhite/55">${l.desc}</span>
              </span>
            </span>
            <span class="text-warmwhite/40 transition-all duration-300 group-hover/pf:translate-x-[-4px] group-hover/pf:text-brand-tint rtl:group-hover/pf:translate-x-[4px]">${icon('arrow', { size: 17, flip: true })}</span>
          </a>`).join('')}
        </div>
      </div>
    </div>
  </section>`
}

export function renderFooter({ T, lang }) {
  const c = company
  const cols = [
    {
      title: T.footer.consultingTitle,
      links: [
        { t: T.mega.consulting.links[0].title, h: urlFor('consulting', lang) },
        { t: T.mega.consulting.links[1].title, h: urlFor('consulting-service', lang, 'organizational-development') },
        { t: T.mega.consulting.links[2].title, h: urlFor('consulting-service', lang, 'business-management') },
        { t: T.mega.consulting.links[3].title, h: urlFor('consulting-service', lang, 'marketing-sales') },
      ],
    },
    {
      title: T.footer.academyTitle,
      links: [
        { t: T.mega.academy.links[1].title, h: urlFor('courses', lang) },
        { t: T.mega.academy.links[2].title, h: urlFor('videos', lang) },
        { t: T.mega.academy.links[3].title, h: urlFor('bootcamps', lang) },
        { t: T.insights.perspectivesTitle, h: urlFor('insights', lang) },
      ],
    },
    {
      title: T.footer.coworkingTitle,
      links: [
        { t: T.mega.coworking.links[0].title, h: urlFor('coworking', lang) },
        { t: T.mega.coworking.links[1].title, h: urlFor('coworking', lang) + '#types' },
        { t: T.mega.coworking.links[2].title, h: urlFor('coworking', lang) + '#facilities' },
        { t: T.mega.coworking.links[4].title, h: urlFor('coworking', lang) + '#reservation' },
      ],
    },
    {
      title: T.footer.navTitle,
      links: [
        { t: T.nav.about, h: urlFor('about', lang) },
        { t: T.nav.insights, h: urlFor('insights', lang) },
        { t: T.nav.contact, h: urlFor('contact', lang) },
        { t: T.faqPage.heroTitle, h: urlFor('faq', lang) },
        { t: T.nav.dashboard, h: urlFor('dashboard', lang) },
      ],
    },
  ]
  return `<footer class="site-footer relative overflow-hidden bg-abyss text-warmwhite on-dark">
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative pt-16 md:pt-20">
      <div class="grid gap-12 pb-14 lg:grid-cols-12">
        <!-- brand + intro + newsletter -->
        <div class="lg:col-span-4">
          <a href="${urlFor('home', lang)}" aria-label="${T.brand.name}">${logoLockup({ lang, size: 36, dark: true })}</a>
          <p class="mt-5 max-w-sm text-sm-body text-warmwhite/65">${T.footer.aboutText}</p>
          <form class="newsletter-form mt-7 max-w-sm" novalidate>
            <label for="footer-newsletter-email" class="block text-warmwhite/60">${T.footer.newsletterTitle}</label>
            <div class="mt-3 flex items-center gap-2 rounded-full border border-warmwhite/15 bg-white/[0.04] p-1.5 transition-colors focus-within:border-brand-400">
              <input id="footer-newsletter-email" name="email" type="email" required placeholder="${T.footer.newsletterPlaceholder}"
                class="w-full bg-transparent px-4 py-2 text-sm text-warmwhite placeholder:text-warmwhite/40 focus:outline-none" autocomplete="email">
              <button type="submit" class="btn-brand btn-sm shrink-0">${T.footer.newsletterBtn}</button>
            </div>
            <p class="newsletter-msg mt-2.5 hidden text-[0.72rem] font-semibold"></p>
            <p class="mt-2.5 text-[0.7rem] leading-relaxed text-warmwhite/40">${T.footer.newsletterNote}</p>
          </form>
        </div>
        <!-- link columns -->
        ${cols.map((col) => `
        <nav class="lg:col-span-2" aria-label="${col.title}">
          <h3 class="mb-5 text-warmwhite/50">${col.title}</h3>
          <ul class="space-y-3">
            ${col.links.map((l) => `<li><a href="${l.h}" class="link-line-light text-[0.86rem]" data-curtain-label="${l.t}">${l.t}</a></li>`).join('')}
          </ul>
        </nav>`).join('')}
        <!-- contact -->
        <div class="lg:col-span-2">
          <h3 class="mb-5 text-warmwhite/50">${T.footer.contactTitle}</h3>
          <ul class="space-y-3.5 text-[0.86rem] text-warmwhite/70">
            <li class="flex items-center gap-2.5" dir="ltr">${icon('phone', { size: 15 })}<a href="tel:${c.contact.phoneRaw}" class="ltr-num hover:text-warmwhite">${c.contact.phoneDisplay}</a></li>
            <li class="flex items-center gap-2.5">${icon('mail', { size: 15 })}<a href="mailto:${c.contact.email}" class="ltr-num hover:text-warmwhite">${c.contact.email}</a></li>
            <li class="flex items-start gap-2.5">${icon('mapPin', { size: 15 })}<span class="leading-relaxed">${c.contact.address}</span></li>
            <li class="flex items-center gap-2.5">${icon('clock', { size: 15 })}<span>${c.contact.hours}</span></li>
          </ul>
          <div class="mt-6 flex items-center gap-2.5">
            ${c.socials.map((s) => `<a href="${s.href}" ${s.pending ? 'title="' + T.common.tbd + '"' : ''} target="_blank" rel="noopener" class="grid h-10 w-10 place-items-center rounded-full border border-warmwhite/15 text-warmwhite/70 transition-all hover:border-brand hover:text-white" aria-label="${s.label}">${icon(s.icon, { size: 16 })}</a>`).join('')}
          </div>
        </div>
      </div>

      <!-- partner strip -->
      <div class="border-t border-warmwhite/10 py-8">
        <div class="flex items-center gap-4">
          <span class="shrink-0 text-warmwhite/40">${T.home.collabKicker.split('—')[1] || 'همراهان'}</span>
          <div class="marquee marquee-mask min-w-0 flex-1">
            <div class="marquee-track" style="--marquee-dur:46s">
              ${[...c.partners, ...c.partners].map((p) => `<img src="${p.logo}" alt="" class="h-9 w-auto max-w-[7rem] object-contain opacity-45 grayscale transition-all duration-300 hover:opacity-90 hover:grayscale-0" loading="lazy">`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- legal -->
      <div class="flex flex-col items-center justify-between gap-4 border-t border-warmwhite/10 py-6 text-[0.74rem] text-warmwhite/45 md:flex-row">
        <p>${T.footer.rights} <span class="opacity-60">(${T.footer.version})</span></p>
        <div class="flex items-center gap-5">
          <a href="${urlFor('faq', lang)}" class="link-line-light">${T.faqPage.heroKicker}</a>
          <span class="opacity-30">·</span>
          <span class="!tracking-[0.16em] opacity-70">۱۴۰۴ — چابک‌سازان آرکا</span>
        </div>
      </div>
    </div>
  </footer>`
}

export function initFooter({ T, lang }) {
  // newsletter (demo) — validation without fake delivery
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const input = form.querySelector('input[type="email"]')
      const msg = form.querySelector('.newsletter-msg')
      msg.classList.remove('hidden')
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())
      if (!ok) {
        msg.textContent = T.form.invalidEmail
        msg.className = 'newsletter-msg mt-2.5 text-[0.72rem] font-semibold text-[#FF9A8B]'
        return
      }
      input.value = ''
      msg.textContent = T.footer.newsletterDone
      msg.className = 'newsletter-msg mt-2.5 text-[0.72rem] font-semibold text-[#8CE0B0]'
    })
  })
}
