/**
 * Coworking — the welcoming, architectural, community-oriented pillar.
 */
import { icon, sectionHead, pageHero, tbd, archMark } from '../components/ui.js'
import { accordionMarkup } from '../components/accordion.js'
import { faqGroups } from '../data/faqs.js'
import { urlFor } from '../data/routes.js'
import { workspaceTypes, facilities, equipment, galleryImages } from '../data/coworking.js'
import { company } from '../data/company.js'

export function meta({ T }) {
  return { title: T.meta.coworking.title, desc: T.meta.coworking.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.coworking, href: urlFor('coworking', lang) },
  ]
}

export function render({ T, lang }) {
  const W = T.coworking
  const isFa = lang === 'fa'

  return `<main id="page-main">
  ${pageHero({
    kicker: W.heroKicker,
    title: W.heroTitle,
    lead: W.heroLead,
    crumbs: crumbs({ T, lang }),
    image: '/images/coworking-hero.webp',
    imageAlt: W.heroImageAlt,
    dark: true,
    ctas: `
      <a href="#reservation" class="btn-brand btn-lg" data-no-transition data-magnetic="0.2">${W.heroCta}<span class="btn-arrow">${icon('arrow', { size: 16, flip: true })}</span></a>
      <a href="#types" class="btn-outline-light btn-lg" data-no-transition>${W.heroCta2}</a>`,
    badge: `<div class="flex flex-wrap items-center gap-2">
      <span class="chip !border-warmwhite/20 !bg-white/10 !text-warmwhite/90">${icon('mapPin', { size: 13 })}مشهد، بلوار فرهنگ</span>
      ${tbd(T.common.tbd)}
    </div>`,
  })}

  <!-- INTRO -->
  <section class="section bg-warmwhite">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: W.introKicker, index: '۰۰۱', title: W.introTitle, lead: W.introText })}
        <ul class="mt-8 grid gap-4 sm:grid-cols-3">
          ${W.introPoints.map((p, i) => `
          <li class="card p-5">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">${icon(['growth', 'users', 'grid'][i], { size: 16 })}</span>
            <h3 class="mt-3.5 text-[0.86rem] font-extrabold text-ink">${p.title}</h3>
            <p class="mt-1.5 text-[0.74rem] leading-relaxed text-inkmute">${p.desc}</p>
          </li>`).join('')}
        </ul>
        <p class="mt-6 flex items-start gap-2 text-[0.74rem] leading-relaxed text-inkfaint">
          ${icon('spark', { size: 13, cls: 'mt-0.5 shrink-0 text-brand' })}${W.introNote}
        </p>
      </div>
      <div class="lg:col-span-6">
        <div class="grid grid-cols-12 items-end gap-4">
          <figure class="col-span-7 media-frame aspect-[3/4]" data-reveal-clip>
            <img src="/images/coworking-concept.webp" alt="${W.conceptImageAlt}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
          <figure class="col-span-5 media-frame aspect-[3/4] translate-y-8" data-reveal-clip>
            <img src="/images/coworking-gallery-5.webp" alt="${W.heroImageAlt}" loading="lazy" class="img-zoom" data-parallax="-4">
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- CONCEPT -->
  <section class="section relative overflow-hidden bg-stone/70">
    <div class="absolute inset-0 bg-noise"></div>
    <div class="pointer-events-none absolute -bottom-24 -start-16 text-ink/10">${archMark({ size: 320, stroke: 0.9 })}</div>
    <div class="shell relative">
      ${sectionHead({ kicker: W.conceptKicker, index: '۰۰۲', title: W.conceptTitle, lead: W.conceptText })}
      <div class="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        ${[
          ['منابع', 'wifi', 'اینترنت، چاپ، تجهیزات اداری'],
          ['تمرکز', 'eye', 'محیط آرام و طراحی‌شده برای کار عمیق'],
          ['جامعه', 'users', 'فعالان کسب‌وکار و یادگیرندگان'],
          ['انعطاف', 'clock', 'از ساعتی تا استقرار بلندمدت'],
        ].map(([t, ic, d]) => `
        <div class="rounded-2xl border border-ink/10 bg-warmwhite/80 p-6 backdrop-blur-sm">
          <span class="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-warmwhite">${icon(ic, { size: 18 })}</span>
          <h3 class="mt-4 text-[0.92rem] font-extrabold text-ink">${t}</h3>
          <p class="mt-2 text-[0.76rem] leading-relaxed text-inkmute">${d}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- WORKSPACE TYPES (interactive explorer) -->
  <section class="section bg-warmwhite" id="types">
    <div class="shell">
      ${sectionHead({ kicker: W.typesKicker, index: '۰۰۳', title: W.typesTitle, lead: W.typesLead })}
      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <div class="min-w-0 space-y-3 lg:col-span-5" role="tablist" aria-label="${W.typesTitle}" aria-orientation="vertical">
          ${workspaceTypes.map((t, i) => `
          <button type="button" role="tab" id="space-tab-${t.id}" aria-controls="space-${t.id}" tabindex="${i ? -1 : 0}" data-space-btn="${t.id}" aria-selected="${i === 0}"
            class="ws-tab group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border p-4 text-start transition-all duration-500 ease-out-expo ${i === 0 ? 'border-navy bg-navy text-warmwhite shadow-card-lg' : 'border-ink/10 bg-ivory/60 hover:border-ink/30'}">
            <span class="text-brand group-aria-selected:text-brand-tint">0${i + 1}</span>
            <span class="min-w-0">
              <span class="block text-[0.98rem] font-extrabold">${t[lang].title}</span>
              <span class="mt-0.5 block text-[0.72rem] text-inkfaint group-aria-selected:text-warmwhite/80">${t[lang].for}</span>
            </span>
            <span class="grid h-9 w-9 place-items-center rounded-full border border-ink/15 group-aria-selected:border-brand group-aria-selected:bg-brand group-aria-selected:text-white">${icon('arrow', { size: 14, flip: true })}</span>
          </button>`).join('')}
          <p class="pt-1 text-[0.72rem] text-inkfaint">${W.typesHint}</p>
        </div>
        <div class="lg:col-span-7">
          <div class="ws-stage card grid min-h-[24rem] overflow-hidden md:min-h-[26rem] lg:h-full">
            ${workspaceTypes.map((t, i) => `
            <div id="space-${t.id}" role="tabpanel" aria-labelledby="space-tab-${t.id}" class="ws-panel relative col-start-1 row-start-1 min-w-0 ${i === 0 ? 'is-active' : 'invisible'}" data-space-panel="${t.id}" ${i === 0 ? '' : 'aria-hidden="true"'}>
              <figure class="absolute inset-0"><img src="${t.image}" alt="${t[lang].title}" loading="lazy" class="h-full w-full object-cover"></figure>
              <div class="absolute inset-0" style="background-image:linear-gradient(to top, rgba(16,29,42,.92), rgba(16,29,42,.4), transparent)"></div>
              <div class="relative flex h-full flex-col justify-end p-7 md:p-9">
                <h3 class="statement text-[1.35rem] text-warmwhite">${t[lang].title}</h3>
                <p class="mt-3 max-w-lg text-[0.88rem] leading-relaxed text-warmwhite/80">${t[lang].desc}</p>
                <div class="mt-4 flex flex-wrap items-center gap-2.5">
                  <span class="chip !border-warmwhite/20 !bg-white/10 !text-warmwhite/90">${icon('users', { size: 12 })}${t[lang].for}</span>
                  ${tbd(T.common.tbd)}
                </div>
                <a href="#reservation" class="btn-brand btn-sm mt-5 self-start" data-no-transition>${W.heroCta}</a>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>
      <p class="mt-6 flex items-start gap-2 text-[0.74rem] leading-relaxed text-inkfaint">
        ${icon('spark', { size: 13, cls: 'mt-0.5 shrink-0 text-brand' })}${W.typesNote}
      </p>
    </div>
  </section>

  <!-- GALLERY -->
  <section class="section bg-ivory" id="gallery">
    <div class="shell">
      ${sectionHead({ kicker: W.galleryKicker, index: '۰۰۴', title: W.galleryTitle })}
      <div class="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        ${galleryImages.map((g, i) => `
        <figure class="media-frame group relative ${i === 0 ? 'col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto md:h-full' : i === galleryImages.length - 1 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}">
          <img src="${g.src}" alt="${g.alt[lang]}" loading="lazy" class="img-zoom">
        </figure>`).join('')}
      </div>
      <p class="mt-6 flex items-start gap-2 text-[0.74rem] leading-relaxed text-inkfaint">
        ${icon('eye', { size: 13, cls: 'mt-0.5 shrink-0 text-brand' })}${W.galleryNote}
      </p>
    </div>
  </section>

  <!-- FACILITIES -->
  <section class="section bg-warmwhite" id="facilities">
    <div class="shell">
      ${sectionHead({ kicker: W.facilitiesKicker, index: '۰۰۵', title: W.facilitiesTitle, lead: W.facilitiesLead })}
      <div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        ${facilities.map((f) => `
        <div class="card grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 p-5 sm:block sm:p-6">
          <span class="row-span-2 grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon(f.icon, { size: 19 })}</span>
          <h3 class="text-[0.95rem] font-extrabold text-ink sm:mt-4">${f[lang].title}</h3>
          <p class="text-[0.83rem] leading-relaxed text-inkmute sm:mt-2">${f[lang].desc}</p>
        </div>`).join('')}
      </div>

      <!-- EQUIPMENT -->
      <div class="mt-14 grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          ${sectionHead({ kicker: W.equipmentKicker, title: W.equipmentTitle, lead: W.equipmentText })}
          <p class="mt-6 flex items-start gap-2 text-[0.74rem] leading-relaxed text-inkfaint">
            ${icon('spark', { size: 13, cls: 'mt-0.5 shrink-0 text-brand' })}${W.equipmentNote}
          </p>
        </div>
        <div class="lg:col-span-7">
          <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
            ${equipment.map((e) => `
            <div class="flex items-center gap-x-3 rounded-xl border border-ink/10 bg-ivory/60 px-3 py-4 sm:px-4">
              <span class="shrink-0 text-brand">${icon(e.icon, { size: 16 })}</span>
              <span class="text-[0.8rem] font-bold text-inkmute">${e[lang].title}</span>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- MEETING + COMMUNITY -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: W.meetingKicker, index: '۰۰۶', title: W.meetingTitle, dark: true })}
        <p class="lead-text mt-6">${W.meetingText}</p>
        <div class="mt-8 overflow-hidden rounded-2xl border border-warmwhite/12" data-reveal-clip>
          <figure class="media-frame aspect-[16/10]"><img src="/images/coworking-meeting.webp" alt="${W.meetingTitle}" loading="lazy" class="img-zoom" data-parallax="5"></figure>
        </div>
      </div>
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: W.communityKicker, index: '۰۰۷', title: W.communityTitle, dark: true })}
        <p class="lead-text mt-6">${W.communityText}</p>
        <div class="mt-8 overflow-hidden rounded-2xl border border-warmwhite/12" data-reveal-clip>
          <figure class="media-frame aspect-[16/10]"><img src="/images/coworking-community.webp" alt="${W.communityTitle}" loading="lazy" class="img-zoom" data-parallax="5"></figure>
        </div>
      </div>
    </div>
  </section>

  <!-- PROCESS -->
  <section class="section bg-warmwhite" id="process">
    <div class="shell">
      ${sectionHead({ kicker: W.processKicker, index: '۰۰۸', title: W.processTitle, lead: W.processLead })}
      <ol class="mt-12 grid gap-4 md:grid-cols-4">
        ${W.processSteps.map((s, i) => `
        <li class="card p-6">
          <span class="index-numeral block text-end text-[2.6rem]">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${s.title}</h3>
          <p class="mt-2 text-[0.79rem] leading-relaxed text-inkmute">${s.desc}</p>
        </li>`).join('')}
      </ol>
      <p class="mt-6 flex items-center gap-2 text-[0.74rem] text-inkfaint">${icon('spark', { size: 13, cls: 'text-brand' })}${W.processNote}</p>
    </div>
  </section>

  <!-- LOCATION -->
  <section class="section bg-ivory" id="location">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: W.locationKicker, index: '۰۰۹', title: W.locationTitle })}
        <div class="mt-7 space-y-4">
          <p class="flex items-start gap-3 text-[0.92rem] font-semibold text-inkmute">
            <span class="mt-0.5 text-brand">${icon('mapPin', { size: 17 })}</span>
            ${W.locationAddress}
          </p>
          <p class="flex items-start gap-2 text-[0.74rem] leading-relaxed text-inkfaint">
            <span class="mt-0.5 shrink-0">${icon('spark', { size: 13, cls: 'text-brand' })}</span>${W.locationNote}
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="tel:${company.contact.phoneRaw}" class="btn-primary btn-sm">${icon('phone', { size: 13 })}<span class="ltr-num">${company.contact.phoneDisplay}</span></a>
            <a href="#reservation" class="btn-outline btn-sm" data-no-transition>${W.visitCta}</a>
          </div>
        </div>
      </div>
      <div class="lg:col-span-6">
        <!-- stylized map placeholder (real map integration is a documented backend step) -->
        <div class="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 bg-stone bg-grid" data-reveal-clip>
          <div class="absolute inset-0 grid place-items-center">
            <div class="text-center">
              <span class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy text-warmwhite shadow-pop">${icon('mapPin', { size: 22 })}</span>
              <p class="mt-4 text-[0.9rem] font-extrabold text-ink">بلوار فرهنگ، مشهد</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section bg-warmwhite" id="faq">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: W.faqKicker, index: '۰۱۰', title: W.faqTitle })}
        <a href="${urlFor('faq', lang)}" class="btn-outline btn-sm mt-6">${T.faqPage.moreCta}</a>
      </div>
      <div class="lg:col-span-8">
        ${accordionMarkup(faqGroups.find(g => g.id === 'coworking').items.slice(0, 4).map(item => item[lang]), { id: 'coworking-faq', firstOpen: true })}
      </div>
    </div>
  </section>

  <!-- RESERVATION -->
  <section class="section on-dark relative overflow-hidden bg-navy text-warmwhite" id="reservation">
    <div class="absolute inset-0 bg-noise-strong"></div>
    <div class="pointer-events-none absolute -top-24 -end-16 opacity-[0.06]">${archMark({ size: 360, stroke: 1 })}</div>
    <div class="shell relative">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          ${sectionHead({ kicker: W.requestKicker, index: '۰۱۱', title: W.requestTitle, dark: true })}
          <p class="lead-text mt-6">${W.requestLead}</p>
          <a href="tel:${company.contact.phoneRaw}" class="btn-outline-light mt-5">${icon('phone', { size: 16 })}<span class="ltr-num">${company.contact.phoneDisplay}</span></a>
        </div>
        <div class="min-w-0 lg:col-span-8">
          <div class="card p-7 text-ink md:p-9" data-form-scope>
            <form data-form id="coworking-reservation-form">
              <div class="grid gap-5 md:grid-cols-2">
                <div class="field" data-field>
                  <label class="field-label" for="cw-type">${W.fields.type} <span class="text-brand">*</span></label>
                  <select class="input" id="cw-type" name="type" required>
                    <option value="" selected disabled>${isFa ? 'انتخاب کنید…' : 'Select…'}</option>
                    ${W.typeOptions.map((o) => `<option value="${o}">${o}</option>`).join('')}
                  </select>
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-people">${W.fields.people} <span class="text-brand">*</span></label>
                  <input class="input" id="cw-people" name="people" type="number" min="1" placeholder="${W.peopleHint}" required>
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-date">${W.fields.date}</label>
                  <input class="input" id="cw-date" name="date" type="date">
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-duration">${W.fields.duration}</label>
                  <select class="input" id="cw-duration" name="duration">
                    <option value="" selected disabled>${isFa ? 'انتخاب کنید…' : 'Select…'}</option>
                    ${W.durationOptions.map((o) => `<option value="${o}">${o}</option>`).join('')}
                  </select>
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-name">${W.fields.name} <span class="text-brand">*</span></label>
                  <input class="input" id="cw-name" name="name" type="text" required>
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-company">${W.fields.company}</label>
                  <input class="input" id="cw-company" name="company" type="text">
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-phone">${W.fields.phone} <span class="text-brand">*</span></label>
                  <input class="input" id="cw-phone" name="phone" type="tel" dir="ltr" placeholder="09xx xxx xxxx" required>
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="cw-email">${W.fields.email}</label>
                  <input class="input" id="cw-email" name="email" type="email" dir="ltr">
                  <p class="field-hint" data-hint></p>
                </div>
                <div class="md:col-span-2 field" data-field>
                  <label class="field-label" for="cw-notes">${W.fields.notes}</label>
                  <textarea class="input" id="cw-notes" name="notes" rows="3"></textarea>
                  <p class="field-hint" data-hint></p>
                </div>
              </div>
              <div class="mt-8 flex flex-wrap items-center justify-between gap-5">
                <p class="max-w-xs text-[0.72rem] leading-relaxed text-inkfaint">${T.form.charter}</p>
                <button type="submit" class="btn-brand btn-lg">${W.requestSubmit}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  </main>`
}

export function init() {
  /* Workspace explorer */
  const tabs = document.querySelectorAll('[data-space-btn]')
  const panels = document.querySelectorAll('[data-space-panel]')
  const setActive = (id) => {
    tabs.forEach((t) => {
      const on = t.dataset.spaceBtn === id
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      t.classList.toggle('border-navy', on)
      t.classList.toggle('bg-navy', on)
      t.classList.toggle('text-warmwhite', on)
      t.classList.toggle('shadow-card-lg', on)
      t.classList.toggle('border-ink/10', !on)
      t.classList.toggle('bg-ivory/60', !on)
    })
    panels.forEach((p) => {
      const on = p.dataset.spacePanel === id
      p.classList.toggle('invisible', !on)
      p.classList.toggle('is-active', on)
      p.setAttribute('aria-hidden', String(!on))
    })
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => setActive(tab.dataset.spaceBtn))
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[event.key]
      if (next === undefined) return
      event.preventDefault()
      const target = tabs[(next + tabs.length) % tabs.length]
      setActive(target.dataset.spaceBtn)
      target.focus()
    })
  })
}
