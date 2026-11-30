/**
 * About — the company story, philosophy, leadership and values.
 */
import { icon, sectionHead, pageHero, tbd, archMark } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { company } from '../data/company.js'
import { articles } from '../data/insights.js'

export function meta({ T }) {
  return { title: T.meta.about.title, desc: T.meta.about.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.about, href: urlFor('about', lang) },
  ]
}

export function render({ T, lang }) {
  const A = T.about
  const isFa = lang === 'fa'

  const pillarCards = [
    { key: 'consulting', icon: 'target', href: urlFor('consulting', lang), desc: T.mega.consulting.desc },
    { key: 'academy', icon: 'layers', href: urlFor('academy', lang), desc: T.mega.academy.desc },
    { key: 'coworking', icon: 'grid', href: urlFor('coworking', lang), desc: T.mega.coworking.desc },
  ]

  return `<main id="page-main">
  ${pageHero({
    kicker: A.heroKicker,
    title: A.heroTitle,
    lead: A.heroLead,
    crumbs: crumbs({ T, lang }),
    image: '/images/about-hero.webp',
    imageAlt: A.heroImageAlt,
    ctas: `
      <a href="${urlFor('consulting', lang)}" class="btn-primary">${A.heroCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      <a href="${urlFor('contact', lang)}" class="btn-outline">${A.heroCta2}</a>`,
  })}

  <!-- INTRO -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-14 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: A.introKicker, index: '۰۰۱', title: A.introTitle })}
        <p class="mt-6 text-sm-body leading-loose text-inkmute md:text-[0.98rem]">${A.introP1}</p>
        <p class="mt-4 text-sm-body leading-loose text-inkmute md:text-[0.98rem]">${A.introP2}</p>
        <a href="${urlFor('home', lang)}#ecosystem" class="btn-outline mt-8">${A.introCta}<span class="btn-arrow">${icon('arrow', { size: 14, flip: true })}</span></a>
      </div>
      <div class="lg:col-span-6">
        <div class="grid grid-cols-12 gap-4">
          <figure class="col-span-8 media-frame aspect-[4/3]" data-reveal-clip>
            <img src="/images/about-story.webp" alt="${A.storyTitle}" loading="lazy" class="img-zoom" data-parallax="5">
          </figure>
          <div class="col-span-4 flex flex-col gap-4">
            <div class="card-dark on-dark flex-1 p-6" data-reveal="up">
              <p class="text-[2.2rem] font-black text-warmwhite">۱۳۹۸</p>
              <p class="mt-1 text-[0.7rem] font-bold leading-relaxed text-warmwhite/55">آغاز فعالیت رسمی</p>
            </div>
            <div class="card flex-1 p-6" data-reveal="up" data-reveal-delay="100">
              <p class="text-[2.2rem] font-black text-navy">۳</p>
              <p class="mt-1 text-[0.7rem] font-bold leading-relaxed text-inkfaint">پیلار تخصصی</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- STORY -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: A.storyKicker, index: '۰۰۲', title: A.storyTitle, dark: true })}
      </div>
      <div class="lg:col-span-8">
        <div class="space-y-6">
          ${[A.storyP1, A.storyP2, A.storyP3].map((p, i) => `
          <div class="flex gap-6" data-reveal="up" data-reveal-delay="${i * 100}">
            <span class="shrink-0 pt-1.5 text-brand-tint">0${i + 1}</span>
            <p class="text-sm-body leading-loose text-warmwhite/80">${p}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- MISSION & VISION -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-6 lg:grid-cols-2" data-reveal-group>
      <article class="card relative overflow-hidden p-8 md:p-10">
        <span class="pointer-events-none absolute -bottom-10 -end-6 text-brand/10">${archMark({ size: 200, stroke: 1.2 })}</span>
        <h2 class="statement mt-4 text-[1.3rem] text-ink">مأموریت ما</h2>
        <p class="mt-4 max-w-md text-sm-body leading-loose text-inkmute">${A.missionText}</p>
      </article>
      <article class="card-dark on-dark relative overflow-hidden p-8 md:p-10">
        <span class="pointer-events-none absolute -bottom-10 -end-6 text-brand-tint/20">${archMark({ size: 200, stroke: 1.2 })}</span>
        <h2 class="statement mt-4 text-[1.3rem] text-warmwhite">چشم‌انداز ما</h2>
        <p class="mt-4 max-w-md text-sm-body leading-loose text-warmwhite/75">${A.visionText}</p>
      </article>
    </div>
  </section>

  <!-- PHILOSOPHY -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: A.philosophyKicker, index: '۰۰۳', title: A.philosophyTitle })}
      <div class="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${A.philosophyItems.map((p, i) => `
        <article class="card p-7">
          <span class="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-warmwhite">${icon(['doc', 'growth', 'spark'][i], { size: 19 })}</span>
          <h3 class="mt-5 text-[1.05rem] font-extrabold text-ink">${p.title}</h3>
          <p class="mt-2.5 text-[0.85rem] leading-relaxed text-inkmute">${p.desc}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- APPROACH -->
  <section class="section bg-warmwhite">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: A.approachKicker, index: '۰۰۴', title: A.approachTitle })}
        <p class="lead-text mt-6">${A.approachText}</p>
        <a href="${urlFor('consulting', lang)}#process" class="btn-outline mt-8">${A.approachCta}<span class="btn-arrow">${icon('arrow', { size: 14, flip: true })}</span></a>
      </div>
      <div class="lg:col-span-7">
        <div class="grid grid-cols-2 gap-4" data-reveal-group>
          ${A.capabilities.slice(0, 4).map((c, i) => `
          <div class="card p-6 ${i % 2 ? 'translate-y-5' : ''}">
            <span class="index-numeral text-[1.9rem]">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="mt-3 text-[0.92rem] font-extrabold text-ink">${c.title}</h3>
            <p class="mt-2 text-[0.77rem] leading-relaxed text-inkmute">${c.desc}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- PILLARS -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: A.pillarsKicker, index: '۰۰۵', title: A.pillarsTitle, lead: A.pillarsLead })}
      <div class="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${pillarCards.map((p, i) => `
        <a href="${p.href}" class="card group relative overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-lg" data-curtain-label="${T.nav[p.key]}">
          <h3 class="mt-4 text-[1.15rem] font-extrabold text-ink">${T.nav[p.key]}</h3>
          <p class="mt-3 text-[0.83rem] leading-relaxed text-inkmute">${p.desc}</p>
          <span class="mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-brand">${T.common.explore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 13, flip: true })}</span></span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- CAPABILITIES -->
  <section class="section relative overflow-hidden bg-stone/60">
    <div class="absolute inset-0 bg-noise"></div>
    <div class="shell relative">
      ${sectionHead({ kicker: A.capabilitiesKicker, index: '۰۰۶', title: A.capabilitiesTitle, lead: A.capabilitiesText })}
      <ul class="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
        ${A.capabilities.map((c, i) => `
        <li class="flex items-start gap-3 rounded-xl border border-ink/10 bg-warmwhite/80 p-5">
          <span class="mt-0.5 shrink-0 text-brand">${String(i + 1).padStart(2, '0')}</span>
          <div>
            <p class="text-[0.88rem] font-extrabold text-ink">${c.title}</p>
            <p class="mt-1 text-[0.74rem] leading-relaxed text-inkmute">${c.desc}</p>
          </div>
        </li>`).join('')}
      </ul>
    </div>
  </section>

  <!-- LEADERSHIP -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite" id="leadership">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <div class="arch-img frame-offset on-dark relative aspect-[4/5] border border-warmwhite/15 bg-graphite grid place-items-center" data-reveal-clip>
          <div class="text-center">
            <span class="text-brand-tint">${archMark({ size: 64 })}</span>
            <p class="mt-5 text-[2rem] font-black text-warmwhite">ع.د</p>
          </div>
          <span class="absolute -bottom-3 start-8">${tbd(T.common.tbd)}</span>
        </div>
      </div>
      <div class="lg:col-span-8">
        <div class="kicker-row mb-5">
          <span class="kicker-rule"></span>
          <span class="text-[0.78rem] font-bold">${A.leadershipKicker}</span>
        </div>
        <h2 class="statement text-display-md text-warmwhite" data-reveal-lines>${A.leadershipTitle}</h2>
        <p class="mt-3 text-[0.95rem] font-bold text-brand-tint">${A.leadershipRole}</p>
        <p class="lead-text mt-5 max-w-2xl">${A.leadershipBio}</p>
        <p class="mt-5 max-w-2xl text-sm-body leading-loose text-warmwhite/70">${A.leadershipMission}</p>
        <ul class="mt-7 flex flex-wrap gap-2.5" data-reveal="up">
          ${A.leadershipTraits.map((t) => `<li class="chip !border-warmwhite/20 !bg-white/10 !text-warmwhite/85">${icon('check', { size: 12 })}${t}</li>`).join('')}
        </ul>
        <div class="mt-9 flex flex-wrap gap-3.5">
          <a href="${urlFor('contact', lang)}#consult" class="btn-brand">${A.leadershipCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
        </div>
        <p class="mt-6 text-[0.74rem] text-warmwhite/45">${A.leadershipNote}</p>
      </div>
    </div>
  </section>

  <!-- EXPERIENCE & COLLABORATIONS -->
  <section class="section bg-warmwhite" id="collaborations">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: A.experienceKicker, index: '۰۰۷', title: A.experienceTitle, lead: A.experienceText })}
        <dl class="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-8">
          <div><dt class="text-[2.4rem] font-black text-navy" data-counter="20">20</dt><dd class="mt-1 text-[0.72rem] font-bold text-inkfaint">سال تجربه اجرایی</dd></div>
          <div><dt class="text-[2.4rem] font-black text-navy">۱۳۹۸</dt><dd class="mt-1 text-[0.72rem] font-bold text-inkfaint">سال شروع رسمی</dd></div>
        </dl>
      </div>
      <div class="lg:col-span-7">
        ${sectionHead({ kicker: A.collabKicker, title: A.collabTitle, lead: A.collabText })}
        <div class="mt-8 card p-7 md:p-8" data-reveal="up">
          <div class="grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4">
            ${company.partners.map((p) => `<img src="${p.logo}" alt="" loading="lazy" class="mx-auto h-11 w-auto max-w-[6.5rem] object-contain opacity-40 grayscale transition-all duration-500 hover:opacity-90 hover:grayscale-0">`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- VALUES -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: A.valuesKicker, index: '۰۰۸', title: A.valuesTitle })}
      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
        ${A.valuesItems.map((v, i) => `
        <article class="card p-6">
          <span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon(['check', 'growth', 'users', 'spark'][i], { size: 17 })}</span>
          <h3 class="mt-4 text-[0.95rem] font-extrabold text-ink">${v.title}</h3>
          <p class="mt-2 text-[0.78rem] leading-relaxed text-inkmute">${v.desc}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- PRINCIPLES -->
  <section class="section bg-warmwhite">
    <div class="shell grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        ${sectionHead({ kicker: A.principlesKicker, index: '۰۰۹', title: A.principlesTitle })}
      </div>
      <div class="lg:col-span-8">
        <ol class="space-y-0 overflow-hidden rounded-2xl border border-ink/10" data-reveal-group>
          ${A.principlesItems.map((p, i) => `
          <li class="flex items-start gap-6 border-b border-ink/10 bg-ivory/50 p-6 last:border-0 ${i % 2 ? 'bg-warmwhite' : ''}">
            <span class="index-numeral shrink-0 text-[2rem]">${String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 class="text-[0.98rem] font-extrabold text-ink">${p.title}</h3>
              <p class="mt-2 text-[0.82rem] leading-relaxed text-inkmute">${p.desc}</p>
            </div>
          </li>`).join('')}
        </ol>
      </div>
    </div>
  </section>

  <!-- STATEMENT -->
  <section class="relative overflow-hidden bg-abyss py-28 text-warmwhite on-dark md:py-36">
    <div class="absolute inset-0 bg-grid-dark opacity-30"></div>
    <div class="pointer-events-none absolute start-[4%] top-1/2 hidden -translate-y-1/2 opacity-[0.06] lg:block" data-parallax="12">${archMark({ size: 460, stroke: 0.9 })}</div>
    <div class="shell relative">
      <p class="text-brand-tint" data-reveal="up">${A.statementKicker}</p>
      <h2 class="statement mt-6 max-w-3xl text-display-md text-warmwhite" data-reveal-lines>${A.statementTitle}</h2>
      <p class="mt-6 max-w-xl text-sm-body leading-loose text-warmwhite/60" data-reveal="up" data-reveal-delay="140">${A.statementText}</p>
      <a href="${urlFor('contact', lang)}" class="btn-brand mt-10" data-magnetic="0.2">${A.statementCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
    </div>
  </section>
  </main>`
}

export function init() { /* global systems */ }
