/**
 * Courses catalog — discovery interface with category filter + search.
 */
import { icon, sectionHead, pageHero, mediaCard } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { courses, courseCategories } from '../data/academy.js'

export function meta({ T }) {
  return { title: T.meta.courses.title, desc: T.meta.courses.desc }
}

export function crumbs({ T, lang }) {
  return [
    { label: T.common.home, href: urlFor('home', lang) },
    { label: T.nav.academy, href: urlFor('academy', lang) },
    { label: T.courses.heroTitle, href: urlFor('courses', lang) },
  ]
}

function courseCard(c, T, lang) {
  return `<article class="course-card card group flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-lg" data-cat="${c.category}" data-title="${c[lang].title.toLowerCase()}" data-curtain-label="${c[lang].title}">
    <a href="${urlFor('course', lang, c.slug)}" class="block">
      ${mediaCard(c.image, c[lang].title, { ratio: 'aspect-[16/10]' })}
    </a>
    <div class="flex flex-1 flex-col p-6">
      <div class="flex flex-wrap items-center gap-2">
        <span class="chip">${courseCategories.find((x) => x.id === c.category)?.[lang] || ''}</span>
        ${c.status === 'detailed'
          ? `<span class="status-badge status-ok">${T.courses.statusDetailed}</span>`
          : `<span class="status-badge status-wait">${T.courses.statusPending}</span>`}
      </div>
      <h2 class="mt-3.5 text-[1.02rem] font-extrabold leading-snug text-ink">
        <a href="${urlFor('course', lang, c.slug)}">${c[lang].title}</a>
      </h2>
      <p class="mt-2 text-[0.83rem] leading-relaxed text-inkfaint">${c[lang].tagline}</p>
      ${c.status === 'detailed' ? `
      <dl class="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-[0.74rem] font-bold text-inkmute">
        <div class="flex items-center gap-1.5">${icon('calendar', { size: 13, cls: 'text-brand' })}<span>${c[lang].sessions} ${T.common.sessions}</span></div>
        <div class="flex items-center gap-1.5">${icon('clock', { size: 13, cls: 'text-brand' })}<span>${c[lang].sessionHours} ${T.common.hour}</span></div>
        <div class="flex items-center gap-1.5">${icon('users', { size: 13, cls: 'text-brand' })}<span>${T.common.hybrid}</span></div>
      </dl>` : ''}
      <a href="${urlFor('course', lang, c.slug)}" class="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-brand">${T.common.learnMore}<span class="transition-transform duration-300 group-hover:translate-x-0.5">${icon('arrow', { size: 13, flip: true })}</span></a>
    </div>
  </article>`
}

export function render({ T, lang }) {
  return `<main id="page-main">
  ${pageHero({
    kicker: T.courses.heroKicker,
    title: T.courses.heroTitle,
    lead: T.courses.heroLead,
    crumbs: crumbs({ T, lang }),
    ctas: `<a href="${urlFor('bootcamps', lang)}" class="btn-outline">${T.bootcamps.heroTitle}</a>`,
  })}

  <section class="section bg-warmwhite" id="catalog">
    <div class="shell">
      <!-- discovery bar -->
      <div class="card sticky top-24 z-30 flex flex-wrap items-center gap-3 p-4 md:p-5" data-reveal="up">
        <div class="relative min-w-52 flex-1">
          <span class="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-inkfaint">${icon('search', { size: 16 })}</span>
          <input type="search" id="course-search" class="input !ps-11" placeholder="${T.common.searchPlaceholder}" aria-label="${T.common.search}">
        </div>
        <div class="flex flex-wrap gap-2" role="group" aria-label="${T.common.filter}">
          <button type="button" class="filter-chip" data-course-filter="all" aria-pressed="true">${T.courses.filterAll}</button>
          ${courseCategories.map((c) => `<button type="button" class="filter-chip" data-course-filter="${c.id}" aria-pressed="false">${c[lang]}</button>`).join('')}
        </div>
      </div>

      <p class="mt-6 text-[0.78rem] font-bold text-inkfaint" id="course-count" aria-live="polite">${courses.length} ${T.courses.countLabel}</p>

      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" id="course-grid" data-reveal-group>
        ${courses.map((c) => courseCard(c, T, lang)).join('')}
      </div>

      <div id="course-empty" class="hidden py-20 text-center">
        <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ivory text-inkfaint">${icon('search', { size: 26 })}</span>
        <p class="mt-5 text-[1.05rem] font-extrabold text-ink">${T.courses.noCourses}</p>
        <p class="mt-2 text-[0.84rem] text-inkfaint">${T.common.noResultsHint}</p>
      </div>

      <p class="mt-10 flex items-center gap-2 text-[0.74rem] text-inkfaint">
        ${icon('spark', { size: 13, cls: 'text-brand' })}
        زمان‌بندی و هزینهٔ دوره‌ها پس از اعلام رسمی به‌روزرسانی می‌شود؛ برای اطلاع فوری با پشتیبانی آکادمی در ارتباط باشید.
      </p>
    </div>
  </section>
  </main>`
}

export function init({ T, lang }) {
  const grid = document.getElementById('course-grid')
  const search = document.getElementById('course-search')
  const chips = document.querySelectorAll('[data-course-filter]')
  const empty = document.getElementById('course-empty')
  const count = document.getElementById('course-count')
  if (!grid) return
  let cat = 'all'
  let q = ''

  const apply = () => {
    let visible = 0
    grid.querySelectorAll('.course-card').forEach((card) => {
      const okCat = cat === 'all' || card.dataset.cat === cat
      const okQ = !q || card.dataset.title.includes(q)
      const show = okCat && okQ
      card.classList.toggle('hidden', !show)
      if (show) visible++
    })
    empty.classList.toggle('hidden', visible > 0)
    count.textContent = `${visible} ${T.courses.countLabel}`
    import('../core/motion.js').then(({ gsap }) => {
      gsap.fromTo(grid.querySelectorAll('.course-card:not(.hidden)'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.04, clearProps: 'opacity,transform' })
    })
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)))
      cat = chip.dataset.courseFilter
      apply()
    })
  })
  search?.addEventListener('input', () => {
    q = search.value.trim().toLowerCase()
    apply()
  })
}
