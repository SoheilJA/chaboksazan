/**
 * Contact — complete contact experience with adaptive inquiry form.
 */
import { icon, sectionHead, pageHero } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { company } from '../data/company.js'

export function meta({ T }) {
  return { title: T.meta.contact.title, desc: T.meta.contact.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.contact, href: urlFor('contact', lang) },
  ]
}

export function render({ T, lang }) {
  const C = T.contact
  const isFa = lang === 'fa'
  const subjects = Object.entries(C.subjects).map(([v, t]) => ({ v, t }))

  return `<main id="page-main">
  ${pageHero({
    kicker: C.heroKicker,
    title: C.heroTitle,
    lead: C.heroLead,
    crumbs: crumbs({ T, lang }),
    dark: true,
    ctas: `<a href="#contact-form" class="btn-brand" data-no-transition>${C.heroCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>`,
  })}

  <!-- CONTACT INFO -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: C.infoKicker, index: '۰۰۱', title: C.infoTitle })}
      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
        <div class="card p-7">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('phone', { size: 19 })}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${C.phone}</h3>
          <a href="tel:${company.contact.phoneRaw}" class="ltr-num mt-2 block text-[1.05rem] font-extrabold text-brand" dir="ltr">${company.contact.phoneDisplay}</a>
          <p class="mt-2 text-[0.74rem] text-inkfaint">${company.contact.hours}</p>
        </div>
        <div class="card p-7">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('layers', { size: 19 })}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${C.phoneAcademy}</h3>
          <a href="tel:${company.contact.academyPhoneRaw}" class="ltr-num mt-2 block text-[1.05rem] font-extrabold text-brand" dir="ltr">${company.contact.academyPhoneDisplay}</a>
          <p class="mt-2 text-[0.74rem] text-inkfaint">${C.academyTitle}</p>
        </div>
        <div class="card p-7">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('mail', { size: 19 })}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${C.email}</h3>
          <a href="mailto:${company.contact.email}" class="ltr-num mt-2 block break-all text-[0.95rem] font-extrabold text-brand" dir="ltr">${company.contact.email}</a>
          <p class="mt-2 text-[0.74rem] text-inkfaint">${company.contact.hours}</p>
        </div>
        <div class="card p-7 sm:col-span-2">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('mapPin', { size: 19 })}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${C.address}</h3>
          <p class="mt-2 max-w-md text-[0.88rem] font-semibold leading-relaxed text-inkmute">${company.contact.address}</p>
        </div>
        <div class="card p-7">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('clock', { size: 19 })}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${C.hours}</h3>
          <p class="mt-2 text-[0.88rem] font-semibold text-inkmute">${C.hoursValue}</p>
          <p class="mt-2 text-[0.72rem] text-inkfaint">طبق اعلام برنامه‌های جاری</p>
        </div>
      </div>

      <div class="mt-8 flex flex-wrap items-center gap-3" data-reveal="up">
        <p class="text-inkfaint">${C.socialTitle}</p>
        ${company.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" class="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-inkmute transition-all hover:border-brand hover:text-brand" aria-label="${s.label}">${icon(s.icon, { size: 17 })}</a>`).join('')}
      </div>
    </div>
  </section>

  <!-- INQUIRY ROUTES -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: C.heroKicker, index: '۰۰۲', title: 'مستقیم به موضوعتان برسید' })}
      <div class="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${[
          { icon: 'target', title: C.consultTitle, text: C.consultText, cta: C.consultCta, href: urlFor('consulting', lang) + '#request' },
          { icon: 'layers', title: C.academyTitle, text: C.academyText, cta: T.courses.heroTitle, href: urlFor('courses', lang) },
          { icon: 'grid', title: C.coworkingTitle, text: C.coworkingText, cta: T.coworking.requestTitle, href: urlFor('coworking', lang) + '#reservation' },
        ].map((r) => `
        <article class="card group flex flex-col p-7">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-warmwhite">${icon(r.icon, { size: 19 })}</span>
          <h3 class="mt-5 text-[1.02rem] font-extrabold text-ink">${r.title}</h3>
          <p class="mt-3 flex-1 text-[0.84rem] leading-relaxed text-inkmute">${r.text}</p>
          <a href="${r.href}" class="btn-outline btn-sm mt-6 self-start">${r.cta}<span class="btn-arrow">${icon('arrow', { size: 13, flip: true })}</span></a>
        </article>`).join('')}
      </div>
      <div class="card mt-6 flex flex-wrap items-center justify-between gap-5 border-dashed p-6" data-reveal="up">
        <div class="flex items-center gap-4">
          <span class="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">${icon('support', { size: 17 })}</span>
          <div><p class="text-[0.92rem] font-extrabold text-ink">${C.fasterTitle}</p><p class="mt-0.5 text-[0.78rem] text-inkfaint">${C.fasterText}</p></div>
        </div>
        <a href="tel:${company.contact.phoneRaw}" class="btn-primary btn-sm">${icon('phone', { size: 13 })}<span class="ltr-num">${company.contact.phoneDisplay}</span></a>
      </div>
    </div>
  </section>

  <!-- ADAPTIVE CONTACT FORM -->
  <section class="section bg-warmwhite" id="contact-form">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: C.formKicker, index: '۰۰۳', title: C.formTitle, lead: C.formLead })}
        <ul class="mt-8 space-y-3 text-[0.82rem] font-semibold text-inkmute">
          <li class="flex items-center gap-2.5">${icon('check', { size: 14, cls: 'text-brand' })}پاسخ در روزهای کاری</li>
          <li class="flex items-center gap-2.5">${icon('check', { size: 14, cls: 'text-brand' })}حداکثر تا یک روز کاری</li>
          <li class="flex items-center gap-2.5">${icon('check', { size: 14, cls: 'text-brand' })}موضوع خود را انتخاب کنید تا سریع‌تر رسیدگی شود</li>
        </ul>
      </div>
      <div class="lg:col-span-8" data-reveal="up">
        <div class="card p-7 md:p-10" data-form-scope>
          <form data-form id="contact-page-form">
            <div class="grid gap-5 md:grid-cols-2">
              <div class="field" data-field>
                <label class="field-label" for="ct-name">${C.formFields.name} <span class="text-brand">*</span></label>
                <input class="input" id="ct-name" name="name" type="text" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="ct-email">${C.formFields.email} <span class="text-brand">*</span></label>
                <input class="input" id="ct-email" name="email" type="email" dir="ltr" required>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="ct-phone">${C.formFields.phone}</label>
                <input class="input" id="ct-phone" name="phone" type="tel" dir="ltr" placeholder="09xx xxx xxxx">
                <p class="field-hint" data-hint></p>
              </div>
              <div class="field" data-field>
                <label class="field-label" for="ct-subject">${C.formFields.subject} <span class="text-brand">*</span></label>
                <select class="input" id="ct-subject" name="subject" required>
                  <option value="" selected disabled>انتخاب کنید…</option>
                  ${subjects.map((s) => `<option value="${s.v}">${s.t}</option>`).join('')}
                </select>
                <p class="field-hint" data-hint></p>
              </div>
              <div class="md:col-span-2 field" data-field>
                <label class="field-label" for="ct-message">${C.formFields.message} <span class="text-brand">*</span></label>
                <textarea class="input" id="ct-message" name="message" rows="5" required></textarea>
                <p class="field-hint" data-hint></p>
              </div>
            </div>
            <!-- adaptive hint per subject -->
            <div class="mt-5 hidden rounded-xl bg-brand-soft/50 px-5 py-4 text-[0.78rem] font-bold leading-relaxed text-brand-deep" id="ct-subject-hint" data-reveal="fade">
              <span id="ct-subject-hint-text"></span>
            </div>
            <div class="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p class="max-w-xs text-[0.72rem] leading-relaxed text-inkfaint">${T.form.charter}</p>
              <button type="submit" class="btn-primary">${C.submit}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- LOCATION -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: C.locationKicker, title: C.locationTitle, dark: true })}
        <p class="lead-text mt-6">${C.locationText}</p>
        <div class="mt-8 flex flex-wrap gap-3.5">
          <a href="tel:${company.contact.phoneRaw}" class="btn-brand btn-sm">${icon('phone', { size: 13 })}<span class="ltr-num">${company.contact.phoneDisplay}</span></a>
          <a href="${urlFor('coworking', lang)}#location" class="btn-outline-light btn-sm">${T.coworking.locationTitle}</a>
        </div>
      </div>
      <div class="lg:col-span-7">
        <div class="relative aspect-[16/10] overflow-hidden rounded-2xl border border-warmwhite/12 bg-graphite bg-grid-dark" data-reveal-clip>
          <div class="absolute inset-0 grid place-items-center">
            <div class="text-center">
              <span class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-pop">${icon('mapPin', { size: 22 })}</span>
              <p class="mt-4 text-[0.9rem] font-extrabold text-warmwhite">بلوار فرهنگ، مشهد</p>
              <p class="mt-1.5 text-warmwhite/40">نقشه تعاملی — مرحله یکीابی</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ TEASER -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="card flex flex-wrap items-center justify-between gap-6 p-8 md:p-10" data-reveal="up">
        <div>
          <p class="text-brand">پرسش‌ها و پاسخ‌ها</p>
          <h2 class="statement mt-3 text-[1.25rem] text-ink">${C.faqTitle}</h2>
          <p class="mt-2 text-sm-body text-inkmute">${C.ctaText}</p>
        </div>
        <a href="${urlFor('faq', lang)}" class="btn-primary">${C.faqCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
    </div>
  </section>
  </main>`
}

export function init({ T, lang }) {
  /* adaptive subject hint */
  const select = document.getElementById('ct-subject')
  const hint = document.getElementById('ct-subject-hint')
  const hintText = document.getElementById('ct-subject-hint-text')
  if (!select || !hint) return
  const isFa = lang === 'fa'
  const hints = {
    consulting: 'برای رزرو سریع‌تر جلسهٔ مشاوره، می‌توانید مستقیماً فرم کامل «درخواست مشاوره» را نیز تکمیل کنید.',
    academy: 'برای پرسش‌های آموزشی، تماس با تلفن آکادمی (۰۵۱-۳۸۹۲۶۹۸۵) سریع‌ترین راه است.',
    coworking: 'برای هماهنگی بازدید از فضا، فرم استعلام رزرو را در صفحهٔ فضای کاری تکمیل کنید.',
    collaboration: 'برای برنامه‌های سازمانی، چند جمله دربارهٔ سازمان، تعداد نفرات و موضوع موردنظر بنویسید.',
    general: '',
  }
  select.addEventListener('change', () => {
    const h = hints[select.value] || ''
    hintText.textContent = h
    hint.classList.toggle('hidden', !h)
  })
}
