/**
 * Bootcamps & workshops — intensive programs presentation.
 */
import { icon, sectionHead, pageHero, mediaCard, tbd } from '../components/ui.js'
import { fieldMarkup } from '../components/forms.js'
import { urlFor } from '../data/routes.js'
import { bootcamps } from '../data/academy.js'
import { company } from '../data/company.js'

export function meta({ T }) {
  return { title: T.meta.bootcamps.title, desc: T.meta.bootcamps.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.academy, href: urlFor('academy', lang) },
    { label: T.bootcamps.heroTitle, href: urlFor('bootcamps', lang) },
  ]
}

export function render({ T, lang }) {
  const B = T.bootcamps
  const isFa = lang === 'fa'

  return `<main id="page-main">
  ${pageHero({
    kicker: B.heroKicker,
    title: B.heroTitle,
    lead: B.heroLead,
    crumbs: crumbs({ T, lang }),
    image: '/images/bootcamp-hero.webp',
    imageAlt: B.heroTitle,
    ctas: `<a href="#inquiry" class="btn-brand" data-no-transition>${B.requestCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>`,
  })}

  <!-- WHY + STRUCTURE -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: B.introKicker, index: '۰۰۱', title: B.introTitle, lead: B.introText })}
        <figure class="media-frame mt-8 aspect-[4/3]" data-reveal-clip>
          <img src="/images/bootcamp-workshop.webp" alt="${B.heroTitle}" loading="lazy" class="img-zoom" data-parallax="5">
        </figure>
      </div>
      <div class="lg:col-span-7">
        ${sectionHead({ kicker: B.structureKicker, index: '۰۰۲', title: B.structureTitle })}
        <ol class="mt-8 grid gap-4 sm:grid-cols-2" data-reveal-group>
          ${B.structureSteps.map((s, i) => `
          <li class="card relative overflow-hidden p-6">
            <span class="absolute -top-3 -start-2 text-[4rem] font-black text-ink/[0.05]">${String(i + 1).padStart(2, '0')}</span>
            <span class="relative grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon(['target', 'doc', 'users', 'support'][i], { size: 18 })}</span>
            <h3 class="relative mt-4 text-[0.95rem] font-extrabold text-ink">${s.title}</h3>
            <p class="relative mt-2 text-[0.8rem] leading-relaxed text-inkmute">${s.desc}</p>
          </li>`).join('')}
        </ol>
      </div>
    </div>
  </section>

  <!-- PROGRAMS -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: B.pastKicker, index: '۰۰۳', title: B.pastTitle, lead: B.pastText })}
      <div class="mt-12 space-y-4" data-reveal-group>
        ${bootcamps.map((b, i) => `
        <article class="card group grid gap-6 p-6 transition-all hover:shadow-card-lg md:grid-cols-12 md:items-center md:p-7">
          <div class="flex items-center gap-5 md:col-span-4">
            <span class="index-numeral text-[2.6rem]">${String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 class="text-[1.02rem] font-extrabold text-ink">${b[lang].title}</h3>
              <p class="mt-1 text-[0.76rem] text-inkfaint">${b[lang].tagline}</p>
            </div>
          </div>
          <p class="text-[0.84rem] leading-relaxed text-inkmute md:col-span-6">${b[lang].desc}</p>
          <div class="flex flex-wrap items-center gap-2 md:col-span-2 md:justify-end">
            ${b.date ? `<span class="chip">${icon('calendar', { size: 12 })}${b.date[lang]}</span>` : ''}
            ${b[lang].cohort ? `<span class="chip">${icon('layers', { size: 12 })}${b[lang].cohort}</span>` : ''}
            ${b.status === 'corporate' ? `<span class="status-badge status-info">سازمانی</span>` : b.status === 'past' ? `<span class="status-badge status-off">برگزارشده</span>` : `<span class="status-badge status-wait">استمراری</span>`}
          </div>
          ${b[lang].quote ? `<blockquote class="border-s-2 border-brand ps-4 text-[0.86rem] font-bold italic text-navy md:col-span-12">${b[lang].quote}</blockquote>` : ''}
        </article>`).join('')}
      </div>
      <p class="mt-8 flex items-center gap-2 text-[0.74rem] text-inkfaint">${icon('spark', { size: 13, cls: 'text-brand' })}${B.upcomingNote}</p>
    </div>
  </section>

  <!-- CORPORATE -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: B.customKicker, index: '۰۰۴', title: B.customTitle, dark: true })}
        <p class="lead-text mt-6">${B.customText}</p>
        <a href="${urlFor('contact', lang)}" class="btn-brand mt-8">${T.contact.businessTitle}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
      <div class="lg:col-span-6">
        <div class="frame-offset on-dark" data-reveal-clip>
          <figure class="arch-img aspect-[4/5] border border-warmwhite/15">
            <img src="/images/course-english.webp" alt="${B.customTitle}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- INQUIRY -->
  <section class="section bg-warmwhite" id="inquiry">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: B.requestKicker, index: '۰۰۵', title: B.requestTitle, lead: B.requestText })}
        <div class="mt-8 space-y-3 text-[0.82rem] font-semibold text-inkmute">
          <p class="flex items-center gap-2.5">${icon('phone', { size: 14, cls: 'text-brand' })}<a class="ltr-num" href="tel:${company.contact.academyPhoneRaw}" dir="ltr">${company.contact.academyPhoneDisplay}</a></p>
          <p class="flex items-center gap-2.5">${icon('mail', { size: 14, cls: 'text-brand' })}<a class="ltr-num" href="mailto:${company.contact.email}" dir="ltr">${company.contact.email}</a></p>
        </div>
      </div>
      <div class="lg:col-span-8" data-reveal="up">
        <div class="card p-7 md:p-9" data-form-scope>
          <form data-form id="bootcamp-inquiry-form">
            <div class="grid gap-5 md:grid-cols-2">
              <div class="field" data-field>
                <label class="field-label" for="bc-name">نام و نام خانوادگی <span class="text-brand">*</span></label>
                <input class="input" id="bc-name" name="name" type="text" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="bc-phone">شماره تماس <span class="text-brand">*</span></label>
                <input class="input" id="bc-phone" name="phone" type="tel" dir="ltr" placeholder="09xx xxx xxxx" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="bc-email">ایمیل</label>
                <input class="input" id="bc-email" name="email" type="email" dir="ltr">
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="bc-program">${B.requestType} <span class="text-brand">*</span></label>
                <select class="input" id="bc-program" name="program" required>
                  <option value="" selected disabled>انتخاب کنید…</option>
                  ${bootcamps.map((b) => `<option value="${b[lang].title}">${b[lang].title}</option>`).join('')}
                  <option value="برنامه سازمانی اختصاصی">برنامه سازمانی اختصاصی</option>
                </select>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="md:col-span-2 field" data-field>
                <label class="field-label" for="bc-notes">توضیحات (اختیاری)</label>
                <textarea class="input" id="bc-notes" name="notes" rows="3"></textarea>
                <p class="field-hint" data-hint></p>
              </div>
            </div>
            <div class="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p class="max-w-xs text-[0.72rem] leading-relaxed text-inkfaint">${T.form.charter}</p>
              <button type="submit" class="btn-primary">${B.requestCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
  </main>`
}

export function init() { /* global systems cover forms */ }
