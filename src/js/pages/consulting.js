/**
 * Consulting — the strategic, authoritative pillar experience.
 */
import { icon, sectionHead, pageHero, mediaCard, tbd, archMark } from '../components/ui.js'
import { processMarkup, initProcessSystems } from '../components/process.js'
import { accordionMarkup } from '../components/accordion.js'
import { fieldMarkup } from '../components/forms.js'
import { urlFor } from '../data/routes.js'
import { consultingServices, consultingProcess, consultingFaqs } from '../data/consulting.js'
import { articles } from '../data/insights.js'
import { company } from '../data/company.js'

export function meta({ T }) {
  return { title: T.meta.consulting.title, desc: T.meta.consulting.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.consulting, href: urlFor('consulting', lang) },
  ]
}

export function render({ T, lang }) {
  const C = T.consulting
  const isFa = lang === 'fa'

  const orgFields = [
    fieldMarkup({ id: 'org-name', name: 'name', label: C.orgFields.name }),
    fieldMarkup({ id: 'org-field', name: 'field', label: C.orgFields.field }),
    fieldMarkup({ id: 'org-ceo', name: 'ceo', label: C.orgFields.ceo, required: false }),
    fieldMarkup({ id: 'org-founded', name: 'founded', label: C.orgFields.founded, required: false, placeholder: 'مثلاً ۱۳۹۵' }),
    fieldMarkup({ id: 'org-staff', name: 'staff', label: C.orgFields.staff, required: false, type: 'number', placeholder: 'مثلاً ۱۲' }),
    fieldMarkup({ id: 'org-market', name: 'market', label: C.orgFields.market, required: false }),
    fieldMarkup({ id: 'org-competitors', name: 'competitors', label: C.orgFields.competitors, required: false }),
    fieldMarkup({ id: 'org-geography', name: 'geography', label: C.orgFields.geography, required: false }),
    fieldMarkup({ id: 'org-phone', name: 'phone', label: C.orgFields.phone, type: 'tel', dir: 'ltr', placeholder: '09xx xxx xxxx' }),
    fieldMarkup({ id: 'org-address', name: 'address', label: C.orgFields.address, required: false }),
    fieldMarkup({ id: 'org-site', name: 'site', label: C.orgFields.site, required: false, dir: 'ltr', placeholder: 'https://' }),
    fieldMarkup({ id: 'org-instagram', name: 'instagram', label: C.orgFields.instagram, required: false, dir: 'ltr', placeholder: '@' }),
    fieldMarkup({ id: 'org-source', name: 'source', label: C.orgFields.source, required: false, placeholder: 'جست‌وجو / اینستاگرام / معرفی دوست / …' }),
    fieldMarkup({ id: 'org-services', name: 'services', label: C.orgFields.services, textarea: true, required: false }),
    fieldMarkup({ id: 'org-need', name: 'need', label: C.orgFields.need, textarea: true }),
  ]

  const personalFields = [
    fieldMarkup({ id: 'p-name', name: 'name', label: C.personalFields.name }),
    fieldMarkup({ id: 'p-company', name: 'company', label: C.personalFields.company, required: false }),
    fieldMarkup({ id: 'p-field', name: 'field', label: C.personalFields.field, required: false }),
    fieldMarkup({ id: 'p-history', name: 'history', label: C.personalFields.history, required: false, placeholder: 'مثلاً ۳ سال' }),
    fieldMarkup({ id: 'p-phone', name: 'phone', label: C.personalFields.phone, type: 'tel', dir: 'ltr', placeholder: '09xx xxx xxxx' }),
    fieldMarkup({ id: 'p-email', name: 'email', label: C.personalFields.email, type: 'email', dir: 'ltr' }),
    fieldMarkup({ id: 'p-need', name: 'need', label: C.personalFields.need, textarea: true }),
  ]

  return `<main id="page-main">
  ${pageHero({
    kicker: C.heroKicker,
    title: C.heroTitle,
    lead: C.heroLead,
    crumbs: crumbs({ T, lang }),
    image: '/images/consulting-hero.webp',
    imageAlt: C.heroImageAlt,
    ctas: `
      <a href="#request" class="btn-brand btn-lg" data-no-transition data-magnetic="0.2">${C.heroCta}<span class="btn-arrow">${icon('arrow', { size: 16, flip: true })}</span></a>
      <a href="#process" class="btn-outline-light btn-lg" data-no-transition>${C.heroCta2}</a>`,
    dark: true,
    badge: `<span class="chip !border-warmwhite/20 !bg-white/10 !text-warmwhite/90">${icon('award', { size: 14 })}${C.heroBadge}</span>`,
  })}

  <!-- 02 · PHILOSOPHY -->
  <section class="section bg-warmwhite">
    <div class="shell grid items-center gap-14 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: C.philosophyKicker, index: '۰۰۱', title: C.philosophyTitle })}
        <p class="mt-6 text-sm-body leading-loose text-inkmute md:text-[0.98rem]">${C.philosophyP1}</p>
        <p class="mt-4 text-sm-body leading-loose text-inkmute md:text-[0.98rem]">${C.philosophyP2}</p>
        <blockquote class="mt-8 border-s-2 border-brand bg-ivory/70 py-5 ps-6 pe-5">
          <p class="text-[1.02rem] font-extrabold text-navy">${C.philosophyQuote}</p>
        </blockquote>
      </div>
      <div class="lg:col-span-6">
        <div class="grid grid-cols-12 items-start gap-4">
          <figure class="col-span-12 media-frame aspect-[16/10]" data-reveal-clip>
            <img src="/images/consulting-philosophy.webp" alt="${C.philosophyImageAlt}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
          <div class="col-span-6 card p-6" data-reveal="up">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('structure', { size: 19 })}</span>
            <p class="mt-4 text-[0.9rem] font-extrabold text-ink">${C.performancePoints[0].title}</p>
            <p class="mt-2 text-[0.78rem] leading-relaxed text-inkmute">${C.performancePoints[0].desc}</p>
          </div>
          <div class="col-span-6 card p-6" data-reveal="up" data-reveal-delay="120">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('chart', { size: 19 })}</span>
            <p class="mt-4 text-[0.9rem] font-extrabold text-ink">${C.performancePoints[1].title}</p>
            <p class="mt-2 text-[0.78rem] leading-relaxed text-inkmute">${C.performancePoints[1].desc}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 03 · BUSINESS CHALLENGES -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: C.challengesKicker, index: '۰۰۲', title: C.challengesTitle, lead: C.challengesLead })}
      <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
        ${C.challenges.map((c, i) => `
        <article class="card group flex gap-5 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-lg">
          <span class="index-numeral shrink-0 text-[2.2rem]">${String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 class="text-[0.98rem] font-extrabold text-ink">${c.title}</h3>
            <p class="mt-2 text-[0.82rem] leading-relaxed text-inkmute">${c.desc}</p>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 04-06 · SERVICE AREAS (interactive navigator) -->
  <section class="section bg-stone/70" id="services">
    <div class="shell">
      ${sectionHead({ kicker: C.servicesKicker, index: '۰۰۳', title: C.servicesTitle, lead: C.servicesLead })}
      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <div class="flex gap-3 overflow-x-auto pb-2 scrollbar-none lg:col-span-4 lg:flex-col lg:gap-4 lg:overflow-visible lg:pb-0" role="tablist" aria-label="${C.servicesKicker}">
          ${consultingServices.map((s, i) => `
          <button type="button" role="tab" data-service-btn="${s.slug}" aria-selected="${i === 0}"
            class="service-tab group flex w-64 shrink-0 items-center gap-4 rounded-2xl border p-5 text-start transition-all duration-500 ease-out-expo lg:w-full ${i === 0 ? 'border-navy bg-navy text-warmwhite shadow-card-lg' : 'border-ink/10 bg-warmwhite/70 text-ink hover:border-ink/30'}">
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors ${i === 0 ? 'bg-brand text-white' : 'bg-brand-soft text-brand'}">${icon(s.icon, { size: 20 })}</span>
            <span class="min-w-0">
              <span class="block text-[0.98rem] font-extrabold">${s[lang].title}</span>
              <span class="mt-1 block truncate text-[0.74rem] ${i === 0 ? 'text-warmwhite/60' : 'text-inkfaint'}">${s[lang].lead}</span>
            </span>
          </button>`).join('')}
          <p class="hidden text-[0.72rem] text-inkfaint lg:block">${C.servicesHint}</p>
        </div>
        <div class="lg:col-span-8">
          <div class="relative min-h-[30rem]">
            ${consultingServices.map((s, i) => `
            <article class="service-panel absolute inset-0 ${i === 0 ? 'is-active' : 'invisible'}" data-service-panel="${s.slug}" ${i === 0 ? '' : 'aria-hidden="true"'}>
              <div class="card h-full overflow-hidden">
                ${mediaCard(s.image, s[lang].title, { ratio: 'aspect-[21/9]' })}
                <div class="p-7 md:p-9">
                  <h3 class="statement mt-2.5 text-[1.35rem] text-ink">${s[lang].lead}</h3>
                  <p class="mt-3.5 max-w-2xl text-sm-body leading-loose text-inkmute">${s[lang].intro}</p>
                  <ul class="mt-6 grid gap-2.5 sm:grid-cols-2">
                    ${s[lang].points.map((p) => `<li class="flex items-start gap-2.5 text-[0.83rem] font-semibold text-inkmute"><span class="mt-0.5 text-brand">${icon('check', { size: 13 })}</span>${p}</li>`).join('')}
                  </ul>
                  <div class="mt-7 flex flex-wrap items-center gap-4">
                    <a href="${urlFor('consulting-service', lang, s.slug)}" class="btn-primary">${C.servicesCta}<span class="btn-arrow">${icon('arrow', { size: 14, flip: true })}</span></a>
                    ${tbd(T.common.tbd)}
                  </div>
                </div>
              </div>
            </article>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 07 · PRODUCTIVITY & PERFORMANCE -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="shell relative grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: C.performanceKicker, index: '۰۰۴', title: C.performanceTitle, dark: true })}
        <p class="lead-text mt-6">${C.performanceText}</p>
        <ul class="mt-8 space-y-4" data-reveal-group>
          ${C.performancePoints.map((p) => `
          <li class="flex gap-4 rounded-2xl border border-warmwhite/10 bg-white/[0.04] p-5">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-white">${icon('growth', { size: 18 })}</span>
            <div>
              <h3 class="text-[0.95rem] font-extrabold text-warmwhite">${p.title}</h3>
              <p class="mt-1.5 text-[0.8rem] leading-relaxed text-warmwhite/65">${p.desc}</p>
            </div>
          </li>`).join('')}
        </ul>
        <a href="${urlFor('article', lang, 'productivity-in-management')}" class="btn-outline-light btn-sm mt-7">${icon('doc', { size: 13 })}${C.performanceSource}</a>
      </div>
      <div class="lg:col-span-6">
        <div class="card-dark on-dark p-8 md:p-10" data-reveal="up">
          <h3 class="mt-3 text-[1.2rem] font-extrabold">${C.systemsTitle}</h3>
          <p class="mt-3 text-sm-body leading-loose text-warmwhite/70">${C.systemsText}</p>
          <ul class="mt-7 space-y-3.5">
            ${C.systemsPoints.map((p, i) => `
            <li class="flex items-start gap-3.5 border-b border-warmwhite/10 pb-3.5">
              <span class="mt-0.5 text-brand-tint">0${i + 1}</span>
              <div><p class="text-[0.9rem] font-extrabold text-warmwhite">${p.title}</p><p class="mt-1 text-[0.78rem] text-warmwhite/60">${p.desc}</p></div>
            </li>`).join('')}
          </ul>
          <a href="${urlFor('article', lang, 'systems-thinking')}" class="mt-6 inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-brand-tint hover:text-white">${C.systemsSource}${icon('arrow', { size: 12, flip: true })}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 09 · METHODOLOGY (two modes) -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: C.methodKicker, index: '۰۰۵', title: C.methodTitle, lead: C.methodLead })}
      <div class="mt-12 grid gap-6 lg:grid-cols-2" data-reveal-group>
        ${C.methodModes.map((m, i) => `
        <article class="card group relative overflow-hidden p-8 md:p-10">
          <span class="pointer-events-none absolute -top-8 -end-4 text-[7rem] font-black text-ink/[0.04]">${i + 1}</span>
          <span class="chip">${m.tag}</span>
          <h3 class="statement mt-4 text-[1.3rem] text-ink">${m.title}</h3>
          <p class="mt-4 text-sm-body leading-loose text-inkmute">${m.desc}</p>
          <div class="mt-7 flex items-center gap-3">
            <span class="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">${icon(i === 0 ? 'users' : 'target', { size: 18 })}</span>
            <span class="text-[0.8rem] font-bold text-inkmute">انتخاب بر پایهٔ جلسهٔ شناخت</span>
          </div>
        </article>`).join('')}
      </div>
      <p class="mt-6 flex items-center gap-2 text-[0.76rem] text-inkfaint">${icon('spark', { size: 13, cls: 'text-brand' })}${C.methodNote}</p>
    </div>
  </section>

  <!-- 10 · INTERACTIVE PROCESS -->
  <section class="section relative overflow-hidden bg-ivory" id="process">
    <div class="absolute inset-0 bg-grid opacity-60"></div>
    <div class="shell relative">
      ${sectionHead({ kicker: C.processKicker, index: '۰۰۶', title: C.processTitle, lead: C.processLead })}
      <div class="mt-14">
        ${processMarkup(consultingProcess.map((s) => ({ ...s[lang] })), { id: 'consulting-process' })}
      </div>
    </div>
  </section>

  <!-- 11 · LEADERSHIP -->
  <section class="section bg-warmwhite">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <div class="arch-img frame-offset aspect-[4/5] border border-ink/10 bg-stone grid place-items-center" data-reveal-clip>
          <div class="text-center">
            <span class="text-brand">${archMark({ size: 56 })}</span>
            <p class="mt-4 text-[1.8rem] font-black text-ink">ع.د</p>
          </div>
        </div>
      </div>
      <div class="lg:col-span-8">
        ${sectionHead({ kicker: C.leadershipKicker, index: '۰۰۷', title: C.leadershipTitle })}
        <p class="lead-text mt-6">${C.leadershipText}</p>
        <ul class="mt-7 grid gap-3 sm:grid-cols-3" data-reveal-group>
          ${company.stats.map((s) => `<li class="card p-5"><p class="text-[1.6rem] font-extrabold text-navy">${s[lang]}</p><p class="mt-1 text-[0.72rem] font-semibold leading-relaxed text-inkfaint">${s.label}</p></li>`).join('')}
        </ul>
        <a href="${urlFor('about', lang)}#leadership" class="btn-outline mt-9">${C.leadershipCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
    </div>
  </section>

  <!-- 12 · PROFESSIONAL EXPERIENCE -->
  <section class="section bg-stone/60">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-7">
        ${sectionHead({ kicker: C.experienceKicker, index: '۰۰۸', title: C.experienceTitle, lead: C.experienceText })}
        <div class="mt-8 flex flex-wrap items-center gap-x-12 gap-y-6" data-reveal="up">
          <div>
            <p class="text-[3rem] font-black text-navy" data-counter="20">20</p>
            <p class="text-[0.74rem] font-bold text-inkfaint">سال تجربه اجرایی و عملیاتی در صنعت</p>
          </div>
          <div class="h-14 w-px bg-ink/15"></div>
          <div>
            <p class="text-[3rem] font-black text-navy">۱۳۹۸</p>
            <p class="text-[0.74rem] font-bold text-inkfaint">آغاز فعالیت رسمی مشاوره‌ای</p>
          </div>
          <div class="h-14 w-px bg-ink/15"></div>
          <div>
            <p class="text-[3rem] font-black text-navy">2</p>
            <p class="text-[0.74rem] font-bold text-inkfaint">شیوهٔ همکاری: اجرایی و مشاوره‌ای</p>
          </div>
        </div>
      </div>
      <div class="lg:col-span-5">
        <figure class="media-frame aspect-[4/3] shadow-card-lg" data-reveal-clip>
          <img src="/images/consulting-industrial.webp" alt="${C.experienceTitle}" loading="lazy" class="img-zoom" data-parallax="6">
        </figure>
        <a href="${urlFor('about', lang)}#collaborations" class="btn-soft mt-6 w-full justify-center">${C.experienceCta}<span class="btn-arrow">${icon('arrow', { size: 14, flip: true })}</span></a>
      </div>
    </div>
  </section>

  <!-- 13 · FAQ -->
  <section class="section bg-warmwhite" id="faq">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: C.faqKicker, index: '۰۰۹', title: C.faqTitle, lead: C.faqLead })}
        <a href="${urlFor('faq', lang)}" class="btn-outline btn-sm mt-7">${C.faqCta}</a>
      </div>
      <div class="lg:col-span-8" data-reveal="up">
        ${accordionMarkup(consultingFaqs.map((f) => f[lang]), { id: 'consulting-faq', firstOpen: true })}
      </div>
    </div>
  </section>

  <!-- 14 · CONSULTATION REQUEST -->
  <section class="section on-dark relative overflow-hidden bg-navy text-warmwhite" id="request">
    <div class="absolute inset-0 bg-noise-strong"></div>
    <div class="pointer-events-none absolute -bottom-24 -start-16 opacity-[0.06]">${archMark({ size: 380, stroke: 1 })}</div>
    <div class="shell relative">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          ${sectionHead({ kicker: C.requestKicker, index: '۰۱۰', title: C.requestTitle, dark: true })}
          <p class="lead-text mt-6">${C.requestLead}</p>
          <ul class="mt-8 space-y-3.5 text-[0.85rem] font-semibold text-warmwhite/80">
            <li class="flex items-center gap-2.5">${icon('mapPin', { size: 15, cls: 'text-brand-tint' })}جلسات حضوری: مشهد</li>
            <li class="flex items-center gap-2.5">${icon('globe', { size: 15, cls: 'text-brand-tint' })}جلسات آنلاین: سراسر کشور</li>
            <li class="flex items-center gap-2.5">${icon('users', { size: 15, cls: 'text-brand-tint' })}امکان جلسهٔ ترکیبی برای شرکا</li>
          </ul>
          <div class="mt-8 rounded-2xl border border-warmwhite/12 bg-white/[0.04] p-5">
            <p class="text-[0.8rem] font-bold">${T.contact.infoTitle}</p>
            <a href="tel:${company.contact.phoneRaw}" class="ltr-num mt-2 block text-[0.95rem] font-extrabold text-brand-tint hover:text-white" dir="ltr">${company.contact.phoneDisplay}</a>
            <a href="mailto:${company.contact.email}" class="ltr-num mt-1 block text-[0.8rem] text-warmwhite/70 hover:text-white" dir="ltr">${company.contact.email}</a>
          </div>
        </div>
        <div class="lg:col-span-8" data-reveal="up">
          <div class="card p-7 text-ink md:p-10" data-form-scope>
            <div class="mb-8 flex flex-wrap gap-2" role="tablist">
              <button type="button" class="filter-chip" data-req-tab="org" aria-pressed="true">${C.requestOrgTab}</button>
              <button type="button" class="filter-chip" data-req-tab="personal" aria-pressed="false">${C.requestPersonalTab}</button>
            </div>
            <form data-form class="req-form" id="consult-request-form">
              <div class="req-pane grid gap-5 md:grid-cols-2" data-req-pane="org">
                ${orgFields.map((f, i) => `<div class="${i >= 13 ? 'md:col-span-2' : ''}">${f}</div>`).join('')}
              </div>
              <div class="req-pane hidden gap-5 md:grid-cols-2" data-req-pane="personal" hidden>
                ${personalFields.map((f, i) => `<div class="${i === personalFields.length - 1 ? 'md:col-span-2' : ''}">${f}</div>`).join('')}
              </div>
              <fieldset class="mt-7 border-t border-ink/10 pt-7">
                <legend class="field-label">${C.sessionType}</legend>
                <div class="grid gap-3 sm:grid-cols-2">
                  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/15 bg-warmwhite px-5 py-4 transition-all has-[:checked]:border-brand has-[:checked]:bg-brand-soft/40">
                    <input type="radio" name="mode" value="in-person" class="accent-[#1E07A6]" checked>
                    <span><span class="block text-[0.88rem] font-bold text-ink">${C.modeInPerson}</span><span class="text-[0.72rem] text-inkfaint">Mashhad</span></span>
                  </label>
                  <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-ink/15 bg-warmwhite px-5 py-4 transition-all has-[:checked]:border-brand has-[:checked]:bg-brand-soft/40">
                    <input type="radio" name="mode" value="online" class="accent-[#1E07A6]">
                    <span><span class="block text-[0.88rem] font-bold text-ink">${C.modeOnline}</span><span class="text-[0.72rem] text-inkfaint">Online</span></span>
                  </label>
                </div>
              </fieldset>
              <div class="mt-8 flex flex-wrap items-center justify-between gap-5">
                <p class="max-w-xs text-[0.72rem] leading-relaxed text-inkfaint">${T.form.charter}</p>
                <button type="submit" class="btn-brand btn-lg">${C.requestSubmit}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 15 · RELATED INSIGHTS -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: C.relatedKicker, index: '۰۱۱', title: C.relatedTitle })}
      <div class="mt-10 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${articles.map((a) => `
        <a href="${urlFor('article', lang, a.slug)}" class="card group overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-card-lg">
          ${mediaCard(a.image, a[lang].title, { ratio: 'aspect-[16/10]' })}
          <div class="p-5">
            <p class="text-[0.7rem] font-bold text-inkfaint">${a.date[lang]} · ${T.insights.typeArticle}</p>
            <h3 class="mt-2 line-clamp-2 text-[0.92rem] font-extrabold text-ink">${a[lang].title}</h3>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>
  </main>`
}

export function init({ T, lang }) {
  initProcessSystems(document)

  /* Service navigator */
  const tabs = document.querySelectorAll('[data-service-btn]')
  const panels = document.querySelectorAll('[data-service-panel]')
  const setActive = (slug, animate = true) => {
    tabs.forEach((t) => {
      const on = t.dataset.serviceBtn === slug
      t.setAttribute('aria-selected', String(on))
      t.classList.toggle('border-navy', on)
      t.classList.toggle('bg-navy', on)
      t.classList.toggle('text-warmwhite', on)
      t.classList.toggle('shadow-card-lg', on)
      t.classList.toggle('border-ink/10', !on)
      t.classList.toggle('bg-warmwhite/70', !on)
      t.classList.toggle('text-ink', !on)
      const icon_ = t.querySelector('span span')
      if (icon_) {
        icon_.classList.toggle('bg-brand', on)
        icon_.classList.toggle('text-white', on)
        icon_.classList.toggle('bg-brand-soft', !on)
        icon_.classList.toggle('text-brand', !on)
      }
    })
    panels.forEach((p) => {
      const on = p.dataset.servicePanel === slug
      p.classList.toggle('invisible', !on)
      p.classList.toggle('is-active', on)
      p.setAttribute('aria-hidden', String(!on))
      if (on && animate) {
        gsapFrom(p)
      }
    })
  }
  function gsapFrom(el) {
    import('../core/motion.js').then(({ gsap }) => {
      gsap.fromTo(el, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' })
    })
  }
  tabs.forEach((t) => {
    t.addEventListener('click', () => setActive(t.dataset.serviceBtn))
  })
  if (tabs.length) setActive(consultingServices[0].slug, false)

  /* Request form tabs */
  const reqTabs = document.querySelectorAll('[data-req-tab]')
  const reqPanes = document.querySelectorAll('[data-req-pane]')
  reqTabs.forEach((t) => {
    t.addEventListener('click', () => {
      reqTabs.forEach((x) => x.setAttribute('aria-pressed', String(x === t)))
      reqPanes.forEach((p) => {
        const on = p.dataset.reqPane === t.dataset.reqTab
        p.classList.toggle('hidden', !on)
        p.classList.toggle('grid', on)
        p.toggleAttribute('hidden', !on)
      })
    })
  })
}
