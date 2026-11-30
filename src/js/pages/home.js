/**
 * Homepage — the main Chabok Sazan Arka brand experience.
 * Art direction: warm light editorial × architectural corporate × cinematic.
 */
import { icon, archMark, sectionHead, btn, mediaCard, tbd } from '../components/ui.js'
import { processMarkup, initProcessSystems } from '../components/process.js'
import { urlFor } from '../data/routes.js'
import { company } from '../data/company.js'
import { courses, videos } from '../data/academy.js'
import { articles } from '../data/insights.js'
import { consultingProcess } from '../data/consulting.js'
import { gsap } from '../core/motion.js'

export function meta({ T }) {
  return { title: T.meta.home.title, desc: T.meta.home.desc }
}

export function crumbs() { return null }

/* ------------------------------------------------------------------ */
export function render({ T, lang }) {
  const H = T.home
  const isFa = lang === 'fa'

  return `<main id="page-main">
  <!-- 02 · CINEMATIC HERO -->
  <section class="hero relative overflow-hidden bg-ivory pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pb-24" data-hero>
    <div class="absolute inset-0 bg-grid"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="pointer-events-none absolute -top-32 start-[-10%] h-[30rem] w-[30rem] rounded-full bg-brand/5 blur-3xl"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-7">
        <div class="kicker-row mb-6" data-reveal="up">
          <span class="kicker-rule"></span>
          <span class="text-[0.8rem] font-bold">${H.heroKicker}</span>
        </div>
        <h1 class="statement text-display-xl text-ink" data-reveal-lines>
          ${H.heroTitleA}<br>
          <span class="tone-mute">${H.heroTitleB}</span> <em>${H.heroTitleBEm}</em>${H.heroTitleBTail}
        </h1>
        <p class="lead-text mt-7 max-w-xl" data-reveal="up" data-reveal-delay="160">${H.heroLead}</p>
        <div class="mt-9 flex flex-wrap items-center gap-4" data-reveal="up" data-reveal-delay="280">
          <a href="${urlFor('contact', lang)}#consult" class="btn-primary btn-lg" data-magnetic="0.22" data-curtain-label="${H.heroCtaPrimary}">${H.heroCtaPrimary}<span class="btn-arrow">${icon('arrow', { size: 16, flip: true })}</span></a>
          <a href="#pillars" class="btn-outline btn-lg" data-no-transition>${H.heroCtaSecondary}<span class="btn-arrow">${icon('arrow', { size: 16, flip: true })}</span></a>
        </div>
        <dl class="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-ink/10 pt-8" data-reveal="up" data-reveal-delay="360">
          ${company.stats.map((s) => `<div>
            <dt class="text-[2rem] font-extrabold text-ink"><span data-counter="${s.fa}">${s.fa}</span></dt>
            <dd class="mt-1 text-[0.74rem] font-semibold leading-relaxed text-inkfaint">${s.label}</dd>
          </div>`).join('')}
        </dl>
      </div>

      <div class="relative lg:col-span-5">
        <div class="pointer-events-none absolute -top-10 -end-6 text-brand/25 hidden md:block" data-hero-arch>${archMark({ size: 300, stroke: 1 })}</div>
        <div class="hero-media frame-offset relative ms-auto max-w-md lg:max-w-none">
          <figure class="arch-img relative aspect-[4/5] shadow-card-lg" data-reveal-clip>
            <div class="absolute inset-x-0 -inset-y-[10%]" data-parallax="7">
              <img src="/images/home-hero.webp" alt="${H.heroImageAlt}" class="img-zoom" fetchpriority="high">
            </div>
          </figure>
          <div class="hero-panel absolute -bottom-8 -start-4 w-[15.5rem] rounded-2xl border border-warmwhite/10 bg-midnight/95 p-5 shadow-pop backdrop-blur-md md:-start-10">
            <ul class="mt-3 space-y-2.5 text-[0.86rem] font-bold text-warmwhite">
              <li class="flex items-center gap-2.5"><span class="h-1.5 w-1.5 rounded-full bg-brand"></span>${T.nav.consulting}</li>
              <li class="flex items-center gap-2.5"><span class="h-1.5 w-1.5 rounded-full bg-brand-400"></span>${T.nav.academy}</li>
              <li class="flex items-center gap-2.5"><span class="h-1.5 w-1.5 rounded-full bg-brand-tint"></span>${T.nav.coworking}</li>
            </ul>
            <a href="#ecosystem" class="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-bold text-brand-tint transition-colors hover:text-white" data-no-transition>
              ${H.ecosystemHint}
              ${icon('arrow', { size: 12, flip: true })}
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="shell relative mt-16 hidden items-center gap-x-3 text-inkfaint md:flex" data-reveal="fade" data-reveal-delay="500">
      <span class="grid h-9 w-9 place-items-center rounded-full border border-ink/15">${icon('arrowUp', { size: 14, cls: 'rotate-180' })}</span>
      <span class="text-[0.72rem] font-bold">${H.scrollHint}</span>
    </div>
  </section>

  <!-- ecosystem strip marquee -->
  <div class="border-y border-ink/10 bg-stone/70 py-4 on-dark:bg-transparent" aria-hidden="true">
    <div class="marquee marquee-mask" dir="ltr">
      <div class="marquee-track min-w-[200%] justify-around px-7" style="--marquee-dur:42s">
        ${Array(2).fill(0).map(() => `
          ${['مشاوره کسب‌وکار', 'آکادمی آموزشی', 'فضای کاری اشتراکی', 'مشهد، ایران', 'از سال ۱۳۹۸'].map((fa) => {
            return `<span class="flex shrink-0 items-center gap-3 whitespace-nowrap" dir="${isFa ? 'rtl' : 'ltr'}"><span class="text-brand">${fa}</span></span>`
        }).join('')}`).join('')}
      </div>
    </div>
  </div>

  <!-- 03 · BRAND INTRODUCTION -->
  <section class="section bg-warmwhite">
    <div class="shell grid items-center gap-14 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: H.brandKicker, index: '۰۰۱', title: H.brandTitle })}
        <div class="mt-7 space-y-5 text-sm-body leading-loose text-inkmute md:text-[0.98rem]" data-reveal="up">
          <p>${H.brandP1}</p>
          <p>${H.brandP2}</p>
        </div>
        <div class="mt-8 flex flex-wrap gap-2.5" data-reveal="up" data-reveal-delay="120">
          ${[H.brandPill1, H.brandPill2, H.brandPill3].map((p) => `<span class="chip">${icon('check', { size: 13 })}${p}</span>`).join('')}
        </div>
        <a href="${urlFor('about', lang)}" class="link-underline mt-9 text-[0.9rem]" data-curtain-label="${T.nav.about}">${T.common.learnMore} ${T.nav.about}${icon('arrow', { size: 14, flip: true })}</a>
      </div>
      <div class="lg:col-span-6">
        <div class="grid grid-cols-12 items-end gap-4">
          <figure class="col-span-7 media-frame aspect-[3/4]" data-reveal-clip>
            <img src="/images/brand-texture.webp" alt="${H.brandQuoteBy}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
          <div class="col-span-5 space-y-4">
            <figure class="media-frame aspect-square" data-reveal-clip>
              <img src="/images/home-hero-side.webp" alt="${H.heroImageAlt}" loading="lazy" class="img-zoom">
            </figure>
            <blockquote class="card-dark on-dark p-6" data-reveal="up" data-reveal-delay="150">
              ${icon('quote', { size: 22, cls: 'text-brand-tint' })}
              <p class="mt-3 text-[0.95rem] font-bold leading-relaxed text-warmwhite">${H.brandQuote}</p>
              <footer class="mt-3 text-[0.7rem] font-semibold text-warmwhite/50">${H.brandQuoteBy}</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 04 · THREE PILLARS (interactive selector) -->
  <section class="section bg-ivory" id="pillars">
    <div class="shell">
      ${sectionHead({ kicker: H.pillarsKicker, index: '۰۰۲', title: H.pillarsTitle, lead: H.pillarsLead })}
      <div class="mt-14 grid gap-10 lg:grid-cols-12" data-pillars>
        <div class="lg:col-span-5">
          <div class="pillar-selector border-t border-ink/10" role="tablist">
            ${[
              { key: 'consulting', num: '01', image: '/images/pillar-consulting.webp', alt: T.mega.consulting.imageAlt },
              { key: 'academy', num: '02', image: '/images/pillar-academy.webp', alt: T.mega.academy.imageAlt },
              { key: 'coworking', num: '03', image: '/images/pillar-coworking.webp', alt: T.mega.coworking.imageAlt },
            ].map((p, i) => `
            <button type="button" role="tab" data-pillar-btn="${p.key}" aria-selected="${i === 0}"
              class="group/pillar flex w-full items-center justify-between gap-6 border-b border-ink/10 py-6 text-start transition-colors md:py-7">
              <span class="flex items-baseline gap-4 md:gap-6">
                <span class="text-brand transition-opacity" data-pillar-num>${p.num}</span>
                <span>
                  <span class="block text-[1.45rem] font-extrabold leading-tight text-ink transition-colors md:text-[1.7rem]">${T.nav[p.key]}</span>
                </span>
              </span>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 ease-out-expo" data-pillar-arrow>${icon('arrow', { size: 15, flip: true })}</span>
            </button>`).join('')}
          </div>
          <p class="mt-5 text-[0.72rem] text-inkfaint">${H.pillarsNote}</p>
        </div>
        <div class="lg:col-span-7">
          <div class="pillar-stage relative min-h-[26rem] overflow-hidden rounded-arch border border-ink/10 bg-stone shadow-card-lg md:min-h-[30rem]">
            ${[
              { key: 'consulting', image: '/images/pillar-consulting.webp', alt: T.mega.consulting.imageAlt },
              { key: 'academy', image: '/images/pillar-academy.webp', alt: T.mega.academy.imageAlt },
              { key: 'coworking', image: '/images/pillar-coworking.webp', alt: T.mega.coworking.imageAlt },
            ].map((p, i) => {
              const data = {
                consulting: { title: H.consultingTitle, text: H.consultingText, points: H.consultingPoints, cta: H.consultingCta },
                academy: { title: H.academyTitle, text: H.academyText, points: H.academyPoints, cta: H.academyCta },
                coworking: { title: H.coworkingTitle, text: H.coworkingText, points: H.coworkingPoints, cta: H.coworkingCta },
              }[p.key]
              return `<div class="pillar-slide absolute inset-0 ${i === 0 ? 'is-active' : 'invisible'}" data-pillar-slide="${p.key}" ${i === 0 ? '' : 'aria-hidden="true"'}>
                <figure class="absolute inset-0"><img src="${p.image}" alt="${p.alt}" loading="lazy" class="h-full w-full object-cover"></figure>
                <div class="absolute inset-0" style="background-image:linear-gradient(to top, rgba(16,29,42,.92), rgba(16,29,42,.45), rgba(16,29,42,.1))"></div>
                <div class="relative flex h-full flex-col justify-end p-7 md:p-10">
                  <p class="kicker-index">${T.mega[p.key].label}</p>
                  <h3 class="statement mt-3 max-w-md text-[1.4rem] font-extrabold text-warmwhite md:text-[1.65rem]">${data.title}</h3>
                  <p class="mt-3.5 max-w-lg text-[0.86rem] leading-relaxed text-warmwhite/75">${data.text}</p>
                  <ul class="mt-5 flex flex-wrap gap-2">
                    ${data.points.map((pt) => `<li class="chip !border-warmwhite/20 !bg-white/10 !text-warmwhite/85">${icon('check', { size: 12 })}${pt}</li>`).join('')}
                  </ul>
                  <a href="${urlFor(p.key === 'consulting' ? 'consulting' : p.key === 'academy' ? 'academy' : 'coworking', lang)}" class="btn-brand btn-sm mt-6 self-start">${data.cta}<span class="btn-arrow">${icon('arrow', { size: 14, flip: true })}</span></a>
                </div>
              </div>`
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05 · CONSULTING OVERVIEW (dark contrast) -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-50"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <div class="frame-offset on-dark" data-reveal-clip>
          <figure class="arch-img aspect-[4/5] border border-warmwhite/15">
            <img src="/images/consulting-hero.webp" alt="${T.mega.consulting.imageAlt}" loading="lazy" class="img-zoom" data-parallax="6">
          </figure>
        </div>
      </div>
      <div class="lg:col-span-7">
        ${sectionHead({ kicker: H.consultingKicker, dark: true, title: H.consultingTitle })}
        <p class="lead-text mt-6 max-w-xl">${H.consultingText}</p>
        <ul class="mt-7 space-y-3.5" data-reveal-group>
          ${H.consultingPoints.map((p) => `<li class="flex items-start gap-3 text-[0.92rem] font-semibold text-warmwhite/85">
            <span class="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">${icon('check', { size: 11 })}</span>${p}</li>`).join('')}
        </ul>
        <div class="mt-9 flex flex-wrap gap-3.5">
          <a href="${urlFor('consulting', lang)}" class="btn-brand">${H.consultingCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
          <a href="${urlFor('contact', lang)}#consult" class="btn-outline-light">${T.nav.cta}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 06 · ACADEMY OVERVIEW -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="flex flex-wrap items-end justify-between gap-8">
        ${sectionHead({ kicker: H.academyKicker, index: '004', title: H.academyTitle, lead: H.academyText })}
        <a href="${urlFor('courses', lang)}" class="btn-primary" data-curtain-label="${H.featuredEduCta}">${H.featuredEduCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
      <div class="mt-12 grid gap-5 lg:grid-cols-3" data-reveal-group>
        ${courses.slice(0, 3).map((c) => `
        <a href="${urlFor('course', lang, c.slug)}" class="card group flex flex-col overflow-hidden transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-card-lg" data-curtain-label="${c[lang].title}">
          ${mediaCard(c.image, c[lang].title, { ratio: 'aspect-[16/10]' })}
          <div class="flex flex-1 flex-col p-6">
            <div class="flex items-center gap-2">
              <span class="chip">${c.category === 'finance' ? T.course.levelAll : c.category === 'sales' ? T.course.levelAll : T.course.levelAll}</span>
              ${c.status === 'detailed' ? `<span class="status-badge status-ok">${T.courses.statusDetailed}</span>` : `<span class="status-badge status-wait">${T.courses.statusPending}</span>`}
            </div>
            <h3 class="mt-3.5 text-[1.05rem] font-extrabold leading-snug text-ink">${c[lang].title}</h3>
            <p class="mt-2 text-[0.83rem] text-inkfaint">${c[lang].tagline}</p>
            <span class="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-brand">${T.common.learnMore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 13, flip: true })}</span></span>
          </div>
        </a>`).join('')}
      </div>
      <div class="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-ink/10 bg-ivory p-6 md:p-7" data-reveal="up">
        <figure class="arch-img hidden h-20 w-16 shrink-0 sm:block"><img src="${videos[0].thumb}" alt="${videos[0][lang].title}" loading="lazy"></figure>
        <div class="flex-1">
          <p class="text-[0.95rem] font-extrabold text-ink">${T.videos.heroTitle} — ${videos[0][lang].title}</p>
          <p class="mt-1 text-[0.8rem] text-inkfaint">${videos[0][lang].desc}</p>
        </div>
        <a href="${urlFor('videos', lang)}" class="btn-outline btn-sm">${icon('play', { size: 13 })}${T.common.watchVideo}</a>
      </div>
    </div>
  </section>

  <!-- 07 · COWORKING OVERVIEW -->
  <section class="section relative overflow-hidden bg-stone">
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="order-2 lg:order-1 lg:col-span-6">
        <div class="grid grid-cols-2 gap-4">
          <figure class="media-frame col-span-1 aspect-[3/4] translate-y-6" data-reveal-clip><img src="/images/coworking-concept.webp" alt="${T.coworking.conceptImageAlt}" loading="lazy" class="img-zoom" data-parallax="4"></figure>
          <figure class="media-frame col-span-1 aspect-[3/4]" data-reveal-clip><img src="/images/coworking-gallery-1.webp" alt="${T.coworking.heroImageAlt}" loading="lazy" class="img-zoom" data-parallax="-4"></figure>
        </div>
      </div>
      <div class="order-1 lg:order-2 lg:col-span-6">
        ${sectionHead({ kicker: H.coworkingKicker, index: '006', title: H.coworkingTitle, lead: H.coworkingText })}
        <ul class="mt-7 grid gap-3.5 sm:grid-cols-2" data-reveal-group>
          ${H.coworkingPoints.map((p) => `<li class="flex items-start gap-3 rounded-xl border border-ink/10 bg-warmwhite/70 p-4 text-[0.85rem] font-semibold text-inkmute backdrop-blur-sm">
            <span class="mt-0.5 text-brand">${icon('spark', { size: 15 })}</span>${p}</li>`).join('')}
        </ul>
        <div class="mt-8 flex flex-wrap items-center gap-3.5">
          <a href="${urlFor('coworking', lang)}" class="btn-primary">${H.coworkingCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
          <a href="${urlFor('coworking', lang)}#reservation" class="btn-outline">${T.coworking.heroCta}</a>
        </div>
        ${tbd(T.common.tbdNote)}
      </div>
    </div>
  </section>

  <!-- 08 · INTERACTIVE ECOSYSTEM -->
  <section class="section on-dark relative overflow-hidden bg-navy text-warmwhite" id="ecosystem">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-warmwhite/10"></div>
    <div class="shell relative">
      ${sectionHead({ kicker: H.ecosystemKicker, index: '۰۰۷', title: H.ecosystemTitle, lead: H.ecosystemLead, dark: true })}
      <div class="mt-14 grid items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="eco-diagram relative mx-auto max-w-[560px]" data-eco-diagram>
            <svg viewBox="0 0 560 460" class="h-auto w-full" fill="none" aria-hidden="true">
              <!-- connectors -->
              <path data-eco-path="consulting-academy" d="M280 118 C 400 118, 460 200, 470 246" stroke="#DDD6F7" stroke-width="1.6" stroke-dasharray="5 7" opacity=".5"/>
              <path data-eco-path="academy-coworking" d="M470 286 C 440 350, 380 392, 316 404" stroke="#DDD6F7" stroke-width="1.6" stroke-dasharray="5 7" opacity=".5"/>
              <path data-eco-path="coworking-consulting" d="M244 404 C 180 392, 110 350, 88 286" stroke="#DDD6F7" stroke-width="1.6" stroke-dasharray="5 7" opacity=".5"/>
              <path data-eco-path="center" d="M280 150 L280 236 M280 310 L280 368 M132 266 L216 266 M348 266 L428 266" stroke="#8E7CE8" stroke-width="1.2" opacity=".35"/>
            </svg>
            <!-- center -->
            <button type="button" class="eco-node eco-center absolute left-1/2 top-[57.8%] z-10 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brand-400/40 bg-midnight text-brand-tint shadow-pop transition-all duration-500" data-eco-node="center" aria-pressed="true">
              ${archMark({ size: 40, cls: 'text-brand-tint' })}
            </button>
            <!-- pillar nodes -->
            ${[
              { key: 'consulting', style: 'left:50%; top:25.5%;', num: '01' },
              { key: 'academy', style: 'left:84%; top:58%;', num: '02' },
              { key: 'coworking', style: 'left:16%; top:58%;', num: '03' },
            ].map((n) => `
            <button type="button" class="eco-node absolute z-10 flex h-[5.4rem] w-[5.4rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-3xl border border-warmwhite/15 bg-graphite text-warmwhite transition-all duration-500 ease-out-expo hover:border-brand-400 hover:bg-navy hover:shadow-pop md:h-28 md:w-28" style="${n.style}" data-eco-node="${n.key}" aria-pressed="false">
              <span class="text-[0.52rem] text-brand-tint">${n.num}</span>
              <span class="px-1 text-[0.72rem] font-extrabold leading-tight md:text-[0.83rem]">${T.nav[n.key]}</span>
            </button>`).join('')}
          </div>
          <p class="mt-6 text-center text-[0.74rem] text-warmwhite/45">${H.ecosystemHint}</p>
        </div>
        <div class="lg:col-span-5">
          <div class="card-dark on-dark relative min-h-[17rem] overflow-hidden p-7 md:p-9" data-eco-panel>
            <!-- panels injected by init -->
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 09 · APPROACH -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: H.approachKicker, index: '۰۰۸', title: H.approachTitle, lead: H.approachLead })}
      <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
        ${H.approachItems.map((it, i) => `
        <article class="card group p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-card-lg">
          <div class="flex items-start justify-between">
            <span class="index-numeral text-[2.6rem]">${String(i + 1).padStart(2, '0')}</span>
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">${icon(['structure', 'management', 'target', 'layers', 'chart', 'growth'][i], { size: 19 })}</span>
          </div>
          <h3 class="mt-5 text-[1.02rem] font-extrabold text-ink">${it.title}</h3>
          <p class="mt-2.5 text-[0.84rem] leading-relaxed text-inkmute">${it.desc}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 10 · ORGANIZATIONAL DEVELOPMENT PROCESS -->
  <section class="section relative overflow-hidden bg-ivory" id="process">
    <div class="absolute inset-0 bg-grid opacity-60"></div>
    <div class="shell relative">
      ${sectionHead({ kicker: H.processKicker, index: '۰۰۹', title: H.processTitle, lead: H.processLead })}
      <div class="mt-14">
        ${processMarkup(consultingProcess.map((s) => ({ ...s[lang] })), { id: 'home-process' })}
      </div>
      <p class="mt-6 flex items-center gap-2 text-[0.74rem] text-inkfaint">${icon('spark', { size: 13, cls: 'text-brand' })}${H.processNote}</p>
    </div>
  </section>

  <!-- 11 · FEATURED EDUCATIONAL CONTENT -->
  <section class="section bg-stone/60">
    <div class="shell">
      <div class="flex flex-wrap items-end justify-between gap-8">
        ${sectionHead({ kicker: H.featuredEduKicker, index: '۰۱۰', title: H.featuredEduTitle, lead: H.featuredEduLead })}
        <div class="flex gap-3">
          <a href="${urlFor('courses', lang)}" class="btn-primary btn-sm">${H.featuredEduCta}</a>
          <a href="${urlFor('videos', lang)}" class="btn-outline btn-sm">${icon('play', { size: 12 })}${T.videos.heroTitle}</a>
        </div>
      </div>
      <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4" data-reveal-group>
        ${courses.map((c) => `
        <a href="${urlFor('course', lang, c.slug)}" class="card group overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-lg" data-curtain-label="${c[lang].title}">
          ${mediaCard(c.image, c[lang].title, { ratio: 'aspect-[16/11]' })}
          <div class="p-5">
            <h3 class="text-[0.92rem] font-extrabold leading-snug text-ink">${c[lang].title}</h3>
            <p class="mt-1.5 line-clamp-2 text-[0.78rem] text-inkfaint">${c[lang].tagline}</p>
            ${c.status === 'detailed' ? `<span class="status-badge status-ok mt-3">${T.courses.statusDetailed}</span>` : `<span class="status-badge status-wait mt-3">${T.courses.statusPending}</span>`}
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- 12 · FEATURED INSIGHTS -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: H.insightsKicker, index: '۰۱۱', title: H.insightsTitle, lead: H.insightsLead })}
      <div class="mt-12 grid gap-6 lg:grid-cols-12">
        <a href="${urlFor('article', lang, articles[0].slug)}" class="card group relative flex flex-col overflow-hidden lg:col-span-7" data-curtain-label="${articles[0][lang].title}">
          ${mediaCard(articles[0].image, articles[0][lang].title, { ratio: 'aspect-[16/10] lg:aspect-[16/9]' })}
          <div class="flex flex-1 flex-col p-7">
            <div class="flex items-center gap-2.5 text-[0.72rem] font-bold text-brand">${T.insights.featuredLabel}<span class="divider-dot text-inkfaint"></span><span class="text-inkfaint">${articles[0].date[lang]}</span></div>
            <h3 class="statement mt-3 text-[1.3rem] text-ink">${articles[0][lang].title}</h3>
            <p class="mt-3 line-clamp-2 text-sm-body text-inkmute">${articles[0][lang].excerpt}</p>
            <span class="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-brand">${T.common.readMore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 13, flip: true })}</span></span>
          </div>
        </a>
        <div class="grid gap-6 lg:col-span-5">
          ${articles.slice(1, 3).map((a) => `
          <a href="${urlFor('article', lang, a.slug)}" class="card group flex items-center gap-5 p-5 transition-all hover:shadow-card-lg" data-curtain-label="${a[lang].title}">
            <figure class="media-frame h-24 w-28 shrink-0 !rounded-xl"><img src="${a.image}" alt="${a[lang].title}" loading="lazy" class="img-zoom"></figure>
            <div class="min-w-0">
              <p class="text-[0.7rem] font-bold text-inkfaint">${a.date[lang]} · ${T.insights.typeArticle}</p>
              <h3 class="mt-1.5 line-clamp-2 text-[0.95rem] font-extrabold leading-snug text-ink">${a[lang].title}</h3>
              <p class="mt-1.5 line-clamp-2 text-[0.76rem] text-inkfaint">${a[lang].excerpt}</p>
            </div>
          </a>`).join('')}
          <a href="${urlFor('insights', lang)}" class="group flex items-center justify-between rounded-2xl border border-dashed border-ink/20 p-5 transition-colors hover:border-brand">
            <span class="text-[0.9rem] font-extrabold text-ink">${T.insights.heroTitle}</span>
            <span class="text-brand">${icon('arrow', { size: 16, flip: true })}</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 13 · LEADERSHIP -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-noise-strong"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <div class="relative mx-auto max-w-[19rem]" data-reveal-clip>
          <div class="arch-img frame-offset on-dark aspect-[4/5] border border-warmwhite/15 bg-graphite grid place-items-center">
            <div class="text-center">
              <span class="text-brand-tint">${archMark({ size: 64 })}</span>
              <p class="mt-5 text-[2rem] font-black tracking-tight text-warmwhite">ع.د</p>
            </div>
          </div>
          <span class="absolute -bottom-3 start-6">${tbd(T.common.tbd)}</span>
        </div>
      </div>
      <div class="lg:col-span-8">
        <div class="kicker-row mb-5" data-reveal="up">
          <span class="kicker-rule"></span>
          <span class="text-[0.78rem] font-bold">${H.leadershipKicker}</span>
        </div>
        <h2 class="statement text-display-lg text-warmwhite" data-reveal-lines>${H.leadershipTitle}</h2>
        <p class="mt-3 text-[0.95rem] font-bold text-brand-tint">${H.leadershipRole}</p>
        <p class="lead-text mt-5 max-w-2xl">${H.leadershipText}</p>
        <ul class="mt-7 grid gap-3 sm:grid-cols-3" data-reveal-group>
          ${H.leadershipPoints.map((p) => `<li class="rounded-xl border border-warmwhite/10 bg-white/[0.04] p-4 text-[0.8rem] font-semibold leading-relaxed text-warmwhite/80">${p}</li>`).join('')}
        </ul>
        <a href="${urlFor('about', lang)}#leadership" class="btn-outline-light mt-9">${H.leadershipCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
    </div>
  </section>

  <!-- 14 · EXPERIENCE & COLLABORATIONS -->
  <section class="section bg-ivory">
    <div class="shell">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          ${sectionHead({ kicker: H.collabKicker, index: '۰۱۳', title: H.collabTitle, lead: H.collabText })}
          <div class="mt-8 grid gap-4 sm:grid-cols-2" data-reveal-group>
            ${H.collabModes.map((m) => `
            <div class="card p-6">
              <span class="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">${icon('users', { size: 17 })}</span>
              <h3 class="mt-4 text-[0.92rem] font-extrabold text-ink">${m.title}</h3>
              <p class="mt-2 text-[0.78rem] leading-relaxed text-inkmute">${m.desc}</p>
            </div>`).join('')}
          </div>
        </div>
        <div class="lg:col-span-7">
          <div class="card p-7 md:p-9" data-reveal="up">
            <div class="mt-6 grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4" data-reveal="fade" data-reveal-delay="150">
              ${company.partners.slice(0, 12).map((p) => `<img src="${p.logo}" alt="" loading="lazy" class="mx-auto h-11 w-auto max-w-[6.5rem] object-contain opacity-35 grayscale transition-all duration-500 hover:opacity-90 hover:grayscale-0">`).join('')}
            </div>
            <p class="mt-7 border-t border-ink/10 pt-5 text-[0.74rem] leading-relaxed text-inkfaint">${H.collabText}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 15 · VISUAL BRAND STATEMENT -->
  <section class="relative overflow-hidden bg-abyss py-28 text-warmwhite on-dark md:py-40">
    <div class="absolute inset-0 bg-grid-dark opacity-30"></div>
    <div class="pointer-events-none absolute -bottom-40 start-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"></div>
    <div class="pointer-events-none absolute end-[6%] top-1/2 hidden -translate-y-1/2 opacity-[0.06] lg:block" data-parallax="14">${archMark({ size: 560, stroke: 0.8 })}</div>
    <div class="shell relative text-center">
      <p class="text-brand-tint" data-reveal="up">${H.statementKicker}</p>
      <h2 class="statement mx-auto mt-6 max-w-4xl text-display-lg text-warmwhite" data-reveal-lines>${H.statementTitle}</h2>
      <p class="mx-auto mt-7 max-w-2xl text-sm-body leading-loose text-warmwhite/60" data-reveal="up" data-reveal-delay="160">${H.statementText}</p>
    </div>
  </section>

  <!-- 16 · CUSTOMER EXPERIENCE INTRO -->
  <section class="section bg-warmwhite">
    <div class="shell grid items-center gap-14 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: H.cxKicker, index: '۰۱۵', title: H.cxTitle, lead: H.cxText })}
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a href="${urlFor('dashboard', lang)}" class="btn-primary" data-magnetic="0.2">${H.cxCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
          <span class="chip">${icon('spark', { size: 12 })}${H.cxNote}</span>
        </div>
      </div>
      <div class="lg:col-span-6" data-reveal="up" data-reveal-delay="120">
        <div class="dashboard-mock relative mx-auto max-w-lg">
          <div class="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand/15 via-transparent to-brand-soft/40 blur-2xl"></div>
          <div class="card relative overflow-hidden shadow-card-lg">
            <div class="flex items-center justify-between border-b border-ink/10 bg-ivory px-5 py-3.5">
              <div class="flex items-center gap-2">${archMark({ size: 20, cls: 'text-brand' })}<span class="text-[0.8rem] font-extrabold">${T.dashboard.brandLabel}</span><span class="status-badge status-wait">${T.dashboard.demoBadge}</span></div>
              <span class="w-8 h-8 rounded-full bg-navy"></span>
            </div>
            <div class="grid grid-cols-5">
              <div class="col-span-1 hidden flex-col gap-2.5 border-e border-ink/10 bg-midnight p-3.5 sm:flex">
                ${['grid', 'layers', 'target', 'grid', 'user'].map((ic, i) => `<span class="grid h-8 w-8 place-items-center rounded-lg ${i === 0 ? 'bg-brand text-white' : 'text-warmwhite/50'}">${icon(ic, { size: 14 })}</span>`).join('')}
              </div>
              <div class="col-span-5 p-5 sm:col-span-4">
                <p class="text-[0.85rem] font-extrabold">${T.dashboard.academyProgress}</p>
                <div class="mt-4 space-y-4">
                  ${[[62, courses[3][lang].title], [34, T.videos.heroTitle], [85, T.dashboard.consultingTitle]].map(([pct, label]) => `
                  <div>
                    <div class="flex items-center justify-between text-[0.7rem] font-bold"><span class="line-clamp-1">${label}</span><span class="ltr-num text-brand">${faPct(pct)}</span></div>
                    <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-stone"><div class="h-full rounded-full bg-brand" style="width:${pct}%"></div></div>
                  </div>`).join('')}
                </div>
                <div class="mt-5 flex gap-3">
                  <span class="status-badge status-info">${T.dashboard.statusScheduled}</span>
                  <span class="status-badge status-ok">${T.dashboard.statusConfirmed}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  </main>`
}

function faPct(v) {
  const d = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(v).replace(/\d/g, (x) => d[+x]) + '٪'
}

/* ------------------------------------------------------------------ */
/* Interactive systems                                                  */
/* ------------------------------------------------------------------ */
export function init({ T, lang }) {
  const H = T.home

  initProcessSystems(document)

  /* Pillar selector (04) */
  const pillarBtns = document.querySelectorAll('[data-pillar-btn]')
  const pillarSlides = document.querySelectorAll('[data-pillar-slide]')
  const setActivePillar = (key, animate = true) => {
    pillarBtns.forEach((b) => {
      const on = b.dataset.pillarBtn === key
      b.setAttribute('aria-selected', String(on))
      b.querySelector('[data-pillar-num]').classList.toggle('opacity-0', !on)
      b.classList.toggle('text-brand', on)
      const arrow = b.querySelector('[data-pillar-arrow]')
      arrow.classList.toggle('border-brand', on)
      arrow.classList.toggle('bg-brand', on)
      arrow.classList.toggle('!text-white', on)
      arrow.classList.toggle('-translate-x-1', on)
    })
    pillarSlides.forEach((s) => {
      const on = s.dataset.pillarSlide === key
      if (on) {
        s.classList.remove('invisible')
        s.setAttribute('aria-hidden', 'false')
        if (animate) {
          gsap.fromTo(s, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' })
        } else {
          gsap.set(s, { opacity: 1 })
        }
      } else {
        s.classList.add('invisible')
        s.setAttribute('aria-hidden', 'true')
        gsap.set(s, { opacity: 0 })
      }
    })
  }
  pillarBtns.forEach((b) => {
    b.addEventListener('click', () => setActivePillar(b.dataset.pillarBtn))
    b.addEventListener('pointerenter', () => {
      if (matchMedia('(hover:hover)').matches) setActivePillar(b.dataset.pillarBtn)
    })
  })
  if (pillarBtns.length) setActivePillar('consulting', false)

  /* Ecosystem diagram (08) */
  const ecoData = {
    center: { title: 'اکوسیستم آرکا', desc: 'مشاوره، آموزش و فضای کاری سه ضلع یک نظام واحدند. روی هر پیلار بایستید تا پیوندهایش را ببینید.', points: ['مشاوره → ساختار', 'آکادمی → توانمندی', 'فضا → اجرا'] },
    consulting: { title: 'مشاوره در اکوسیستم', desc: 'مشاوره، موتور تحلیل و طراحی اکوسیستم است: چالش‌های واقعی کسب‌وکارها این‌جا تحلیل و راهکارها طراحی می‌شود.', points: ['تجربه‌های پروژه به دوره‌های آکادمی تبدیل می‌شود', 'مشتریان مشاوره تیم‌هایشان را در فضای کاری گرد می‌آورند', 'بینش‌های مشاوره در دانش‌نامه منتشر می‌شود'] },
    academy: { title: 'آکادمی در اکوسیستم', desc: 'آکادمی، دانش اکوسیستم را همه‌گیر می‌کند: تجربه‌های مشاوره به دوره، ویدئو و بوت‌کمپ تبدیل می‌شود.', points: ['دوره‌ها و بوت‌کمپ‌ها در فضای کاری آرکا برگزار می‌شود', 'آموزش سازمانی در قالب مشاوره به تیم‌ها منتقل می‌شود', 'محتوای آموزشی در دانش‌نامه تکمیل می‌شود'] },
    coworking: { title: 'فضای کاری در اکوسیستم', desc: 'فضای کاری، محل اجرای اکوسیستم است: این‌جا تیم‌ها می‌سازند، می‌آموزند و شبکه می‌سازند.', points: ['رویدادهای آموزشی آکادمی این‌جا برگزار می‌شود', 'تیم‌های مشاوره در کنار کسب‌وکارهای در حال رشد کار می‌کنند', 'جامعهٔ فضا، حلقهٔ اتصال اکوسیستم است'] },
  }

  const ecoNodes = document.querySelectorAll('[data-eco-node]')
  const ecoPanel = document.querySelector('[data-eco-panel]')
  const ecoPaths = document.querySelectorAll('[data-eco-path]')
  const pathMap = {
    consulting: ['consulting-academy', 'coworking-consulting'],
    academy: ['consulting-academy', 'academy-coworking'],
    coworking: ['academy-coworking', 'coworking-consulting'],
  }

  const renderEcoPanel = (key) => {
    const d = ecoData[key][lang]
    ecoPanel.innerHTML = `
      <p class="text-brand-tint">${key === 'center' ? 'اکوسیستم' : 'پیلار'}</p>
      <h3 class="mt-3 text-[1.25rem] font-extrabold text-warmwhite">${d.title}</h3>
      <p class="mt-3 text-sm-body leading-loose text-warmwhite/70">${d.desc}</p>
      <ul class="mt-5 space-y-2.5">
        ${d.points.map((p) => `<li class="flex items-start gap-2.5 text-[0.82rem] font-semibold text-warmwhite/80"><span class="mt-0.5 text-brand-tint">${icon('arrow', { size: 12, flip: true })}</span>${p}</li>`).join('')}
      </ul>`
    gsap.fromTo(ecoPanel.children, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.05 })
  }

  const setEcoActive = (key) => {
    ecoNodes.forEach((n) => {
      const on = n.dataset.ecoNode === key
      n.setAttribute('aria-pressed', String(on))
      if (on) n.classList.add('!border-brand', 'shadow-pop')
      else n.classList.remove('!border-brand', 'shadow-pop')
    })
    ecoPaths.forEach((p) => {
      const on = pathMap[key]?.includes(p.dataset.ecoPath)
      gsap.to(p, { opacity: on ? 0.95 : 0.35, stroke: on ? '#8E7CE8' : '#DDD6F7', duration: 0.5 })
    })
    renderEcoPanel(key)
  }

  ecoNodes.forEach((n) => {
    n.addEventListener('click', () => setEcoActive(n.dataset.ecoNode))
    n.addEventListener('pointerenter', () => { if (matchMedia('(hover:hover)').matches) setEcoActive(n.dataset.ecoNode) })
  })
  if (ecoNodes.length) setEcoActive('center')
}
