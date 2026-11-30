/**
 * Academy hub — the educational product experience (pillar 02).
 */
import { icon, sectionHead, pageHero, mediaCard, btn, tbd } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { courses, videos, courseCategories } from '../data/academy.js'
import { articles } from '../data/insights.js'

export function meta({ T }) {
  return { title: T.meta.academy.title, desc: T.meta.academy.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.academy, href: urlFor('academy', lang) },
  ]
}

export function render({ T, lang }) {
  const A = T.academy
  const isFa = lang === 'fa'
  const featured = courses.find((c) => c.status === 'detailed')

  return `<main id="page-main">
  ${pageHero({
    kicker: A.heroKicker,
    title: A.heroTitle,
    lead: A.heroLead,
    crumbs: crumbs({ T, lang }),
    image: '/images/academy-hero.webp',
    imageAlt: A.heroImageAlt,
    ctas: `
      <a href="${urlFor('courses', lang)}" class="btn-brand btn-lg" data-magnetic="0.2">${A.heroCta}<span class="btn-arrow">${icon('arrow', { size: 16, flip: true })}</span></a>
      <a href="${urlFor('videos', lang)}" class="btn-outline btn-lg">${icon('play', { size: 15 })}${A.heroCta2}</a>`,
  })}

  <!-- LEARNING PHILOSOPHY -->
  <section class="section bg-warmwhite">
    <div class="shell">
      ${sectionHead({ kicker: A.philosophyKicker, index: '۰۰۱', title: A.philosophyTitle })}
      <div class="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
        ${A.philosophyItems.map((it, i) => `
        <article class="card group p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-lg">
          <div class="flex items-center justify-between">
            <span class="index-numeral text-[2.4rem]">0${i + 1}</span>
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">${icon(['spark', 'video', 'support'][i], { size: 18 })}</span>
          </div>
          <h3 class="mt-5 text-[1rem] font-extrabold text-ink">${it.title}</h3>
          <p class="mt-2.5 text-[0.84rem] leading-relaxed text-inkmute">${it.desc}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- ACADEMY INTRO -->
  <section class="section on-dark relative overflow-hidden bg-midnight text-warmwhite">
    <div class="absolute inset-0 bg-grid-dark opacity-40"></div>
    <div class="shell relative grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-7">
        ${sectionHead({ kicker: A.introKicker, index: '۰۰۲', title: A.introTitle, dark: true })}
        <p class="lead-text mt-6">${A.introText}</p>
        <div class="mt-8 flex flex-wrap gap-3.5">
          <a href="${urlFor('about', lang)}" class="btn-outline-light">${A.introCta}<span class="btn-arrow">${icon('arrow', { size: 14, flip: true })}</span></a>
        </div>
        <dl class="mt-10 grid grid-cols-3 gap-6 border-t border-warmwhite/12 pt-8">
          <div><dt class="text-[1.9rem] font-extrabold text-warmwhite">۴+</dt><dd class="mt-1 text-[0.72rem] font-semibold text-warmwhite/50">دورهٔ تخصصی</dd></div>
          <div><dt class="text-[1.9rem] font-extrabold text-warmwhite">۵+</dt><dd class="mt-1 text-[0.72rem] font-semibold text-warmwhite/50">ویدئوی آموزشی</dd></div>
          <div><dt class="text-[1.9rem] font-extrabold text-warmwhite">۲۰</dt><dd class="mt-1 text-[0.72rem] font-semibold text-warmwhite/50">جلسهٔ دورهٔ محبوب</dd></div>
        </dl>
      </div>
      <div class="lg:col-span-5">
        <div class="frame-offset on-dark" data-reveal-clip>
          <figure class="arch-img aspect-[4/5] border border-warmwhite/15">
            <img src="/images/academy-recorded.webp" alt="${A.recordedTitle}" loading="lazy" class="img-zoom" data-parallax="6">
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- CATEGORIES -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: A.categoriesKicker, index: '۰۰۳', title: A.categoriesTitle, lead: A.categoriesLead })}
      <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
        ${courseCategories.map((cat, i) => `
        <a href="${urlFor('courses', lang)}?cat=${cat.id}" class="card group flex flex-col p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-lg" data-curtain-label="${cat[lang]}">
          <span class="text-brand">0${i + 1}</span>
          <h3 class="mt-4 text-[1.05rem] font-extrabold text-ink">${cat[lang]}</h3>
          <span class="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-brand">${T.common.explore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 13, flip: true })}</span></span>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- FEATURED COURSES -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="flex flex-wrap items-end justify-between gap-8">
        ${sectionHead({ kicker: A.featuredKicker, index: '۰۰۴', title: A.featuredTitle })}
        <a href="${urlFor('courses', lang)}" class="btn-primary">${T.common.viewAll}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
      <div class="mt-12 grid gap-5 lg:grid-cols-2" data-reveal-group>
        <!-- flagship course (verified details) -->
        <a href="${urlFor('course', lang, featured.slug)}" class="card group relative flex flex-col overflow-hidden lg:col-span-2 lg:flex-row" data-curtain-label="${featured[lang].title}">
          <div class="lg:w-1/2">${mediaCard(featured.image, featured[lang].title, { ratio: 'aspect-[16/10] lg:h-full lg:aspect-auto' })}</div>
          <div class="flex flex-1 flex-col p-7 md:p-9">
            <div class="flex flex-wrap items-center gap-2">
              <span class="status-badge status-ok">${T.courses.statusDetailed}</span>
              <span class="chip">۲۰ جلسه · ۳ ساعته</span>
              <span class="chip">${T.common.hybrid}</span>
            </div>
            <h3 class="statement mt-4 text-[1.25rem] text-ink">${featured[lang].title}</h3>
            <p class="mt-3 line-clamp-3 text-sm-body text-inkmute">${featured[lang].intro}</p>
            <div class="mt-5 flex flex-wrap gap-2">
              ${featured[lang].outcomes.slice(0, 3).map((o) => `<li class="chip">${icon('check', { size: 11 })}${o}</li>`).join('')}
            </div>
            <span class="mt-6 inline-flex items-center gap-1.5 text-[0.85rem] font-bold text-brand">${T.common.learnMore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 13, flip: true })}</span></span>
          </div>
        </a>
        ${courses.filter((c) => c.slug !== featured.slug).slice(0, 2).map((c) => `
        <a href="${urlFor('course', lang, c.slug)}" class="card group flex items-stretch overflow-hidden transition-all hover:-translate-y-1 hover:shadow-card-lg" data-curtain-label="${c[lang].title}">
          <div class="w-2/5">${mediaCard(c.image, c[lang].title, { ratio: 'h-full' })}</div>
          <div class="flex flex-1 flex-col p-6">
            <span class="status-badge status-wait self-start">${T.courses.statusPending}</span>
            <h3 class="mt-3 text-[1rem] font-extrabold leading-snug text-ink">${c[lang].title}</h3>
            <p class="mt-2 text-[0.8rem] text-inkfaint">${c[lang].tagline}</p>
            <span class="mt-auto pt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-brand">${T.common.learnMore}${icon('arrow', { size: 12, flip: true })}</span>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- RECORDED VIDEO LEARNING + OFFLINE -->
  <section class="section bg-stone/60">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: A.recordedKicker, index: '۰۰۵', title: A.recordedTitle, lead: A.recordedText })}
        <ul class="mt-8 grid gap-4 sm:grid-cols-3" data-reveal-group>
          ${A.recordedPoints.map((p) => `
          <li class="card p-5">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">${icon('play', { size: 16 })}</span>
            <h3 class="mt-3.5 text-[0.86rem] font-extrabold text-ink">${p.title}</h3>
            <p class="mt-1.5 text-[0.74rem] leading-relaxed text-inkmute">${p.desc}</p>
          </li>`).join('')}
        </ul>
        <a href="${urlFor('videos', lang)}" class="btn-primary mt-8">${T.videos.heroTitle}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
      <div class="lg:col-span-6">
        <div class="grid grid-cols-3 gap-4">
          ${videos.filter((v) => v.thumb).slice(0, 3).map((v, i) => `
          <a href="${urlFor('video', lang, v.slug)}" class="group relative overflow-hidden rounded-2xl ${i === 1 ? 'translate-y-6' : ''}" data-cursor="${T.videos.watchNow}" data-curtain-label="${v[lang].title}">
            <figure class="media-frame aspect-[9/16]"><img src="${v.thumb}" alt="${v[lang].title}" loading="lazy" class="img-zoom"></figure>
            <span class="absolute inset-0 grid place-items-center bg-midnight/25 transition-colors group-hover:bg-midnight/40">
              <span class="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-brand">${icon('play', { size: 16 })}</span>
            </span>
          </a>`).join('')}
        </div>
        <p class="mt-8 text-[0.76rem] text-inkfaint">${T.videos.heroLead}</p>
      </div>
    </div>
  </section>

  <!-- OFFLINE LEARNING -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="card-dark on-dark relative overflow-hidden p-8 md:p-12" data-reveal="up">
        <div class="absolute inset-0 bg-grid-dark opacity-30"></div>
        <div class="relative grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <p class="text-brand-tint">آفلاین لرنینگ</p>
            <h2 class="statement mt-4 text-display-sm text-warmwhite">${A.offlineTitle}</h2>
            <p class="mt-5 max-w-2xl text-sm-body leading-loose text-warmwhite/70">${A.offlineText}</p>
          </div>
          <div class="lg:col-span-4">
            <div class="grid grid-cols-3 gap-3 text-center">
              ${[['video', 'ضبط‌شده'], ['clock', 'بدون محدودیت'], ['download', 'همراه شما']].map(([ic, t]) => `
              <div class="rounded-2xl border border-warmwhite/12 bg-white/[0.04] p-4">
                <span class="mx-auto grid h-10 w-10 place-items-center rounded-full bg-brand text-white">${icon(ic, { size: 16 })}</span>
                <p class="mt-2.5 text-[0.7rem] font-bold text-warmwhite/80">${t}</p>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- BOOTCAMPS -->
  <section class="section bg-ivory">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <figure class="media-frame aspect-[4/3] shadow-card-lg" data-reveal-clip>
          <img src="/images/bootcamp-hero.webp" alt="${A.bootcampsTitle}" loading="lazy" class="img-zoom" data-parallax="5">
        </figure>
      </div>
      <div class="lg:col-span-6">
        ${sectionHead({ kicker: A.bootcampsKicker, index: '۰۰۶', title: A.bootcampsTitle, lead: A.bootcampsText })}
        <a href="${urlFor('bootcamps', lang)}" class="btn-primary mt-8">${A.bootcampsCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
      </div>
    </div>
  </section>

  <!-- TEACHING METHOD -->
  <section class="section relative overflow-hidden bg-warmwhite">
    <div class="absolute inset-0 bg-grid opacity-40"></div>
    <div class="shell relative">
      ${sectionHead({ kicker: A.methodKicker, index: '۰۰۷', title: A.methodTitle })}
      <ol class="mt-12 grid gap-0 overflow-hidden rounded-3xl border border-ink/10 bg-ivory md:grid-cols-4" data-reveal-group>
        ${A.methodSteps.map((s, i) => `
        <li class="relative flex flex-col gap-4 border-ink/10 p-7 ${i > 0 ? 'border-t md:border-t-0 md:border-s' : ''}">
          <span class="text-brand">${icon(['doc', 'users', 'target', 'support'][i], { size: 20 })}</span>
          <div>
            <p class="text-inkfaint">مرحله ${i + 1}</p>
            <h3 class="mt-1.5 text-[0.95rem] font-extrabold text-ink">${s.title}</h3>
            <p class="mt-2 text-[0.78rem] leading-relaxed text-inkmute">${s.desc}</p>
          </div>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <!-- LEARNER EXPERIENCE -->
  <section class="section bg-stone/60">
    <div class="shell grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        ${sectionHead({ kicker: A.studentKicker, index: '۰۰۸', title: A.studentTitle, lead: A.studentText })}
        <a href="${urlFor('videos', lang)}" class="btn-outline mt-7">${icon('play', { size: 14 })}${A.studentCta}</a>
        ${tbd(T.common.tbd)}
      </div>
      <div class="lg:col-span-7" data-reveal="up">
        <div class="grid grid-cols-2 gap-4">
          <figure class="media-frame aspect-square" data-reveal-clip><img src="/images/bootcamp-workshop.webp" alt="${A.studentTitle}" loading="lazy" class="img-zoom"></figure>
          <figure class="media-frame aspect-square translate-y-6" data-reveal-clip><img src="/images/course-english.webp" alt="${A.studentTitle}" loading="lazy" class="img-zoom"></figure>
        </div>
      </div>
    </div>
  </section>

  <!-- RESOURCES -->
  <section class="section bg-warmwhite">
    <div class="shell">
      <div class="card flex flex-wrap items-center justify-between gap-8 p-8 md:p-10" data-reveal="up">
        <div class="max-w-xl">
          <p class="text-brand">کیت ابزار</p>
          <h2 class="statement mt-3 text-[1.3rem] text-ink">${A.resourcesTitle}</h2>
          <p class="mt-3 text-sm-body text-inkmute">${A.resourcesText}</p>
        </div>
        <div class="flex flex-wrap gap-3.5">
          <a href="${urlFor('insights', lang)}" class="btn-primary">${A.resourcesCta}<span class="btn-arrow">${icon('arrow', { size: 15, flip: true })}</span></a>
          <a href="${urlFor('contact', lang)}" class="btn-outline">${T.common.contactUs}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section bg-ivory">
    <div class="shell">
      ${sectionHead({ kicker: A.faqKicker, index: '۰۰۹', title: A.faqTitle })}
      <div class="mt-10" data-reveal="up" id="academy-faq-mount"></div>
    </div>
  </section>
  </main>`
}

export function init({ T, lang }) {
  /* Academy FAQ is injected client-side from the shared faq data module. */
  import('../data/faqs.js').then(({ faqGroups }) => {
    const mount = document.getElementById('academy-faq-mount')
    if (!mount) return
    const group = faqGroups.find((g) => g.id === 'academy')
    import('../components/accordion.js').then(({ accordionMarkup, initAccordions }) => {
      mount.innerHTML = accordionMarkup(group.items.map((i) => i[lang]), { id: 'academy-faq', firstOpen: true })
      initAccordions(mount)
    })
  })
}
