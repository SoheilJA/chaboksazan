/**
 * Course detail — reusable template; shows verified details when available
 * and a clearly-marked pending state otherwise.
 */
import { icon, sectionHead, pageHero, mediaCard, tbd } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { courses, courseCategories } from '../data/academy.js'
import { company } from '../data/company.js'

function course(slug) {
  return courses.find((c) => c.slug === slug)
}

export function meta({ T, lang, slug }) {
  const c = course(slug)
  return { title: `${c[lang].title} | ${T.brand.name}`, desc: c[lang].tagline }
}

export function crumbs({ T, lang, slug }) {
  const c = course(slug)
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.academy, href: urlFor('academy', lang) },
    { label: T.courses.heroTitle, href: urlFor('courses', lang) },
    { label: c[lang].title, href: urlFor('course', lang, slug) },
  ]
}

export function jsonld({ T, lang, slug }) {
  const c = course(slug)
  const d = c[lang]
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: d.title,
    description: d.tagline,
    provider: { '@type': 'Organization', name: T.brand.name, sameAs: 'https://dorhi.ir' },
    inLanguage: 'fa-IR',
  }
  if (c.status === 'detailed') {
    data.coursePrerequisites = d.prereqs?.join(' ') || ''
  }
  return [data]
}

export function render({ T, lang, slug }) {
  const c = course(slug)
  const D = c[lang]
  const C = T.course
  const isFa = lang === 'fa'
  const detailed = c.status === 'detailed'
  const related = courses.filter((x) => x.slug !== slug).slice(0, 3)

  return `<main id="page-main">
  ${pageHero({
    kicker: T.courses.heroKicker,
    title: D.title,
    lead: D.tagline,
    crumbs: crumbs({ T, lang, slug }),
    image: c.image,
    imageAlt: D.title,
    ctas: `
      <a href="#enroll" class="btn-brand" data-no-transition>${detailed ? C.enrollCta : T.common.inquireEnroll}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      <a href="tel:${company.contact.academyPhoneRaw}" class="btn-outline">${icon('phone', { size: 14 })}<span class="ltr-num">${company.contact.academyPhoneDisplay}</span></a>`,
    badge: `<div class="flex flex-wrap items-center gap-2">
      <span class="chip">${courseCategories.find((x) => x.id === c.category)?.[lang] || ''}</span>
      <span class="chip">${C['level' + (detailed ? (D.level === 'intermediate' ? 'Intermediate' : D.level === 'beginner' ? 'Beginner' : 'All') : 'All')]}</span>
      ${detailed ? `<span class="status-badge status-ok">${T.courses.statusDetailed}</span>` : `<span class="status-badge status-wait">${T.courses.statusPending}</span>`}
    </div>`,
  })}

  ${detailed ? detailedBody() : pendingBody()}

  <!-- ENROLLMENT -->
  <section class="section on-dark relative overflow-hidden bg-navy text-warmwhite" id="enroll">
    <div class="absolute inset-0 bg-noise-strong"></div>
    <div class="shell relative grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: C.enrollKicker, title: C.enrollTitle, dark: true })}
        <p class="lead-text mt-6">${C.enrollText}</p>
        <div class="mt-8 rounded-2xl border border-warmwhite/12 bg-white/[0.04] p-6">
          <p class="text-[0.8rem] font-bold">${T.contact.academyTitle}</p>
          <a href="tel:${company.contact.academyPhoneRaw}" class="ltr-num mt-2 block text-[1.05rem] font-extrabold text-brand-tint hover:text-white" dir="ltr">${company.contact.academyPhoneDisplay}</a>
          <p class="mt-2 text-[0.72rem] text-warmwhite/50">${company.contact.hours}</p>
        </div>
      </div>
      <div class="lg:col-span-7" data-reveal="up">
        <div class="card p-7 text-ink md:p-9" data-form-scope>
          <form data-form id="enroll-form">
            <div class="grid gap-5 md:grid-cols-2">
              <div class="field" data-field>
                <label class="field-label" for="enroll-name">نام و نام خانوادگی <span class="text-brand">*</span></label>
                <input class="input" id="enroll-name" name="name" type="text" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="enroll-phone">شماره موبایل <span class="text-brand">*</span></label>
                <input class="input" id="enroll-phone" name="phone" type="tel" dir="ltr" placeholder="09xx xxx xxxx" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="enroll-email">ایمیل <span class="text-brand">*</span></label>
                <input class="input" id="enroll-email" name="email" type="email" dir="ltr" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="enroll-course">دورهٔ موردنظر <span class="text-brand">*</span></label>
                <select class="input" id="enroll-course" name="course" required>
                  <option value="${D.title}" selected>${D.title}</option>
                </select>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="md:col-span-2 field" data-field>
                <label class="field-label" for="enroll-notes">توضیحات (اختیاری)</label>
                <textarea class="input" id="enroll-notes" name="notes" rows="3"></textarea>
                <p class="field-hint" data-hint></p>
              </div>
            </div>
            <div class="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p class="max-w-xs text-[0.72rem] leading-relaxed text-inkfaint">${T.form.charter}</p>
              <button type="submit" class="btn-brand">${C.enrollCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- RELATED -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: C.relatedKicker, title: T.courses.heroTitle })}
      <div class="mt-10 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${related.map((r) => `
        <a href="${urlFor('course', lang, r.slug)}" class="card group overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-card-lg">
          ${mediaCard(r.image, r[lang].title, { ratio: 'aspect-[16/10]' })}
          <div class="p-5">
            <h3 class="line-clamp-2 text-[0.92rem] font-extrabold text-ink">${r[lang].title}</h3>
            <p class="mt-1.5 text-[0.78rem] text-inkfaint">${r[lang].tagline}</p>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>
  </main>`

  function detailedBody() {
    return `
    <!-- ABOUT + OBJECTIVES -->
    <section class="section bg-warmwhite">
      <div class="shell grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          ${sectionHead({ kicker: C.aboutKicker, index: '۰۰۱', title: D.tagline })}
          <p class="mt-6 text-sm-body leading-loose text-inkmute md:text-[0.98rem]">${D.intro}</p>
          <p class="mt-4 text-sm-body leading-loose text-inkmute md:text-[0.98rem]">${D.audience}</p>
        </div>
        <div class="lg:col-span-5">
          <div class="card-dark on-dark p-7">
            <dl class="mt-5 space-y-4 text-[0.86rem]">
              ${[
                [C.sessionsLabel, D.sessions],
                [C.hoursLabel, D.sessionHours],
                [T.common.format, D.format],
                [C.certificate, D.certificate],
              ].map(([k, v]) => `
              <div class="flex items-start justify-between gap-4 border-b border-warmwhite/10 pb-3.5">
                <dt class="shrink-0 font-semibold text-warmwhite/55">${k}</dt>
                <dd class="text-end font-extrabold text-warmwhite">${v}</dd>
              </div>`).join('')}
            </dl>
            <div class="mt-5 flex items-center gap-2.5">
              <span class="grid h-9 w-9 place-items-center rounded-full bg-brand text-white">${icon('support', { size: 15 })}</span>
              <div><p class="text-[0.8rem] font-extrabold text-warmwhite">${C.support}</p><p class="text-[0.72rem] text-warmwhite/55">${C.supportValue}</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- OBJECTIVES + SYLLABUS -->
    <section class="section bg-ivory">
      <div class="shell grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          ${sectionHead({ kicker: C.objectivesKicker, index: '۰۰۲', title: C.objectivesTitle })}
          <ul class="mt-8 space-y-3" data-reveal-group>
            ${D.outcomes.map((o, i) => `
            <li class="flex items-start gap-3.5 rounded-xl border border-ink/10 bg-warmwhite p-4">
              <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-white"><span class="ltr-num text-[0.68rem] font-extrabold">${faN(i + 1)}</span></span>
              <span class="text-[0.85rem] font-semibold leading-relaxed text-inkmute">${o}</span>
            </li>`).join('')}
          </ul>
        </div>
        <div class="lg:col-span-7">
          ${sectionHead({ kicker: C.contentKicker, index: '۰۰۳', title: C.contentTitle })}
          <ol class="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-warmwhite" data-reveal-group>
            ${D.syllabus.map((s, i) => `
            <li class="flex items-center gap-4 border-b border-ink/10 px-5 py-4 last:border-0">
              <span class="index-numeral w-10 shrink-0 text-[1.6rem]">${String(i + 1).padStart(2, '0')}</span>
              <span class="text-[0.88rem] font-bold text-ink">${s}</span>
            </li>`).join('')}
          </ol>
        </div>
      </div>
    </section>

    <!-- FORMAT + EXERCISES -->
    <section class="section bg-warmwhite">
      <div class="shell">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="lg:col-span-6">
            ${sectionHead({ kicker: C.formatKicker, index: '۰۰۴', title: C.formatTitle })}
            <div class="mt-8 grid gap-4 sm:grid-cols-3" data-reveal-group>
              ${[
                [T.common.sessions, D.sessions, 'calendar'],
                [C.hoursLabel, D.sessionHours, 'clock'],
                [T.common.format, T.common.hybrid, 'users'],
              ].map(([k, v, ic]) => `
              <div class="card p-5 text-center">
                <span class="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon(ic, { size: 18 })}</span>
                <p class="mt-3 text-[1.3rem] font-extrabold text-navy">${v}</p>
                <p class="mt-1 text-[0.72rem] font-bold text-inkfaint">${k}</p>
              </div>`).join('')}
            </div>
            <div class="mt-8 card p-6 md:p-7" data-reveal="up">
              <div class="mt-4 flex flex-wrap items-center gap-4">
                <span class="chip">${icon('award', { size: 14 })}${D.certificate}</span>
                <span class="chip">${icon('support', { size: 14 })}${C.supportValue}</span>
              </div>
            </div>
          </div>
          <div class="lg:col-span-6">
            ${sectionHead({ kicker: C.contentKicker, index: '۰۰۵', title: 'تمرین‌های کاربردی دوره' })}
            <ul class="mt-8 space-y-3.5" data-reveal-group>
              ${D.exercises.map((x) => `
              <li class="flex items-start gap-3 text-[0.86rem] font-semibold leading-relaxed text-inkmute">
                <span class="mt-0.5 text-brand">${icon('check', { size: 15 })}</span>${x}
              </li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- INSTRUCTOR + PREREQS -->
    <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
      <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
      <div class="shell relative grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6">
          ${sectionHead({ kicker: C.instructorKicker, index: '۰۰۶', title: C.instructorTitle, dark: true })}
          <div class="mt-8 flex items-start gap-5 rounded-2xl border border-warmwhite/10 bg-white/[0.04] p-6" data-reveal="up">
            <span class="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand text-[1.3rem] font-black text-white">ع.د</span>
            <div>
              <p class="text-[1rem] font-extrabold text-warmwhite">${company.leader.name}</p>
              <p class="mt-0.5 text-[0.76rem] text-brand-tint">${company.leader.role}</p>
              <p class="mt-3 text-[0.82rem] leading-relaxed text-warmwhite/65">${D.instructor}</p>
              ${D.instructorPending ? `<span class="status-badge status-wait mt-3">${T.common.tbd}</span>` : ''}
            </div>
          </div>
          <a href="${urlFor('about', lang)}#leadership" class="btn-outline-light btn-sm mt-6">${T.home.leadershipCta}</a>
        </div>
        <div class="lg:col-span-6">
          ${sectionHead({ kicker: C.prereqKicker, index: '۰۰۷', title: C.prereqTitle, dark: true })}
          <ul class="mt-8 space-y-3.5" data-reveal-group>
            ${D.prereqs.map((p) => `
            <li class="flex items-start gap-3 rounded-xl border border-warmwhite/10 bg-white/[0.04] p-4 text-[0.85rem] font-semibold text-warmwhite/80">
              <span class="mt-0.5 text-brand-tint">${icon('check', { size: 15 })}</span>${p}
            </li>`).join('')}
          </ul>
          <p class="mt-5 text-[0.76rem] text-warmwhite/45">${C.prereqNone}</p>
        </div>
      </div>
    </section>`
  }

  function pendingBody() {
    return `
    <section class="section bg-warmwhite">
      <div class="shell grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          ${sectionHead({ kicker: C.aboutKicker, index: '۰۰۱', title: D.tagline })}
          <div class="mt-8 rounded-2xl border border-brand/20 bg-brand-soft/50 p-7" data-reveal="up">
            <div class="flex items-start gap-4">
              <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-white">${icon('clock', { size: 20 })}</span>
              <div>
                <p class="font-extrabold text-brand-deep">${T.courses.statusPending}</p>
                <p class="mt-2 text-[0.86rem] leading-loose text-inkmute">${C.pendingDetails}</p>
              </div>
            </div>
            <div class="mt-6 flex flex-wrap gap-3">
              <a href="tel:${company.contact.academyPhoneRaw}" class="btn-primary btn-sm">${icon('phone', { size: 13 })}<span class="ltr-num">${company.contact.academyPhoneDisplay}</span></a>
              <a href="#enroll" class="btn-outline btn-sm" data-no-transition>${T.common.inquireEnroll}</a>
            </div>
          </div>
        </div>
        <div class="lg:col-span-5">
          <figure class="media-frame aspect-[4/3] shadow-card-lg" data-reveal-clip>
            <img src="${c.image}" alt="${D.title}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
        </div>
      </div>
    </section>`
  }
}

function faN(n) {
  const d = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(n).replace(/\d/g, (x) => d[+x])
}

export function init() { /* forms & reveals handled globally */ }
