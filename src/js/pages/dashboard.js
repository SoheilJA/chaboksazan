/**
 * Customer dashboard — a separate app-style experience inside the brand.
 * Frontend-only: demo login (no fake auth), all data is clearly-marked
 * sample data from dashboardData, structured for a future backend swap.
 */
import { icon, archMark, logoLockup, statusPill } from '../components/ui.js'
import { urlFor } from '../data/routes.js'
import { dashboardMock as mock } from '../data/dashboardData.js'
import { company } from '../data/company.js'
import { gsap } from '../core/motion.js'

export function meta({ T }) {
  return { title: T.meta.dashboard.title, desc: T.meta.dashboard.desc }
}

export function crumbs() { return null }

/* ------------------------------------------------------------------ */
export function render({ T, lang }) {
  const D = T.dashboard
  const isFa = lang === 'fa'
  const u = mock.demoUser[lang]

  const navItems = [
    { id: 'overview', label: D.navOverview, icon: 'grid' },
    { id: 'academy', label: D.navAcademy, icon: 'layers' },
    { id: 'consulting', label: D.navConsulting, icon: 'target' },
    { id: 'coworking', label: D.navCoworking, icon: 'home' },
    { id: 'profile', label: D.navProfile, icon: 'user' },
  ]

  return `<main id="page-main" class="min-h-screen bg-ivory">
  <!-- app topbar -->
  <header class="sticky top-0 z-50 border-b border-ink/10 bg-warmwhite/95 backdrop-blur-md">
    <div class="shell flex h-16 items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <a href="${urlFor('home', lang)}" aria-label="${T.brand.name}" class="text-ink transition-opacity hover:opacity-75">${logoLockup({ lang, size: 28 })}</a>
        <span class="status-badge status-wait">${icon('spark', { size: 11 })}${D.demoBadge}</span>
      </div>
      <div class="flex items-center gap-2.5">
        <a href="${urlFor('home', lang)}" class="btn-ghost btn-sm hidden sm:inline-flex">${icon('home', { size: 13 })}<span>${D.backToSite}</span></a>
        <button type="button" class="dash-logout btn-outline btn-sm hidden">${icon('logout', { size: 13 })}<span>${T.nav.logout}</span></button>
      </div>
    </div>
  </header>

  <!-- LOGIN VIEW -->
  <section class="login-view relative grid min-h-[calc(100vh-4rem)] place-items-center overflow-hidden px-5 py-16">
    <div class="absolute inset-0 bg-grid opacity-60"></div>
    <div class="pointer-events-none absolute -top-24 -start-24 h-96 w-96 rounded-full bg-brand/5 blur-3xl"></div>
    <div class="pointer-events-none absolute -bottom-32 -end-16 text-brand/10">${archMark({ size: 280, stroke: 0.9 })}</div>
    <div class="relative w-full max-w-md" data-reveal="up">
      <div class="card p-8 md:p-10">
        <span class="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-navy text-warmwhite">${archMark({ size: 30, cls: 'text-brand-tint' })}</span>
        <h1 class="mt-6 text-center text-[1.35rem] font-extrabold text-ink">${D.loginTitle}</h1>
        <p class="mx-auto mt-3 max-w-xs text-center text-[0.84rem] leading-relaxed text-inkmute">${D.loginLead}</p>
        <form class="mt-8 space-y-4" id="dash-login-form">
          <div class="field" data-field>
            <label class="field-label" for="dl-id">${D.loginEmail} <span class="text-brand">*</span></label>
            <input class="input" id="dl-id" type="text" dir="ltr" autocomplete="username" placeholder="demo@chaboksazanarka.ir">
            <p class="field-hint" data-hint>${T.form.required}</p>
          </div>
          <div class="field" data-field>
            <label class="field-label" for="dl-pass">
              ${D.loginPassword} <span class="text-brand">*</span>
              <button type="button" class="ms-auto text-[0.7rem] font-bold text-brand" onclick="this.closest('form').querySelector('input[type=password]').type='text'">${D.loginForgot}</button>
            </label>
            <input class="input" id="dl-pass" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••••">
            <p class="field-hint" data-hint>${T.form.required}</p>
          </div>
          <button type="submit" class="btn-primary w-full">${D.loginSubmit}</button>
          <div class="flex items-center gap-3 py-1"><span class="h-px flex-1 bg-ink/10"></span><span class="text-inkfaint">یا</span><span class="h-px flex-1 bg-ink/10"></span></div>
          <button type="button" class="btn-brand w-full" data-demo-login>${icon('play', { size: 13 })}<span>${D.loginDemo}</span></button>
        </form>
        <p class="mt-6 rounded-xl bg-brand-soft/60 px-4 py-3 text-center text-[0.72rem] font-semibold leading-relaxed text-brand-deep">${D.loginDemoNote}</p>
        <p class="mt-5 text-center text-[0.78rem] text-inkmute">${D.loginNoAccount} <a href="tel:${company.contact.phoneRaw}" class="link-underline">${D.loginContact}</a></p>
      </div>
    </div>
  </section>

  <!-- APP VIEW -->
  <div class="app-view hidden" id="dash-app">
    <div class="shell grid gap-8 py-8 lg:grid-cols-12 lg:py-12">
      <!-- sidebar -->
      <aside class="lg:col-span-3">
        <div class="card-dark on-dark overflow-hidden lg:sticky lg:top-24">
          <div class="border-b border-warmwhite/10 p-6">
            <div class="flex items-center gap-3.5">
              <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-[0.95rem] font-black text-white">ک.ن</span>
              <div class="min-w-0">
                <p class="truncate text-[0.9rem] font-extrabold text-warmwhite" data-dash-user>${u.name}</p>
                <p class="truncate text-[0.7rem] text-warmwhite/50">${u.company}</p>
              </div>
            </div>
          </div>
          <nav class="dash-nav p-3" aria-label="${T.nav.dashboard}">
            <ul class="flex gap-1 overflow-x-auto scrollbar-none lg:flex-col lg:overflow-visible">
              ${navItems.map((n, i) => `
              <li class="shrink-0 lg:shrink">
                <button type="button" class="dash-nav-btn flex w-full items-center gap-3 rounded-xl px-4 py-3 text-start text-[0.86rem] font-bold transition-all duration-300 ${i === 0 ? 'bg-brand text-white' : 'text-warmwhite/60 hover:bg-white/5 hover:text-warmwhite'}" data-module="${n.id}" aria-selected="${i === 0}">
                  <span class="shrink-0">${icon(n.icon, { size: 16 })}</span><span class="whitespace-nowrap">${n.label}</span>
                </button>
              </li>`).join('')}
            </ul>
          </nav>
          <div class="border-t border-warmwhite/10 p-3">
            <button type="button" class="dash-logout flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[0.86rem] font-bold text-warmwhite/60 transition-all hover:bg-white/5 hover:text-warmwhite">
              <span>${icon('logout', { size: 16 })}</span><span>${T.nav.logout}</span>
            </button>
          </div>
        </div>
      </aside>

      <!-- content -->
      <div class="lg:col-span-9">
        <!-- welcome -->
        <div class="card relative mb-6 overflow-hidden p-7 md:p-8" data-reveal="up">
          <div class="absolute inset-0 bg-grid opacity-50"></div>
          <div class="relative flex flex-wrap items-center justify-between gap-5">
            <div>
              <p class="text-brand">${D.brandLabel}</p>
              <h1 class="mt-2 text-[1.3rem] font-extrabold text-ink">${D.welcomeTitle}، <span data-dash-user>${u.name}</span></h1>
              <p class="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-inkmute">${D.welcomeText}</p>
            </div>
            <span class="status-badge status-wait">${icon('spark', { size: 11 })}${D.demoBadge}</span>
          </div>
        </div>

        <!-- module: OVERVIEW -->
        <section class="dash-module" data-module-panel="overview">
          <div class="grid gap-5 sm:grid-cols-3" data-reveal-group>
            <div class="card p-6">
              <div class="flex items-center justify-between"><span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('layers', { size: 17 })}</span><span class="status-badge status-wait">${D.inProgress}</span></div>
              <p class="mt-4 text-[2rem] font-black text-ink" data-counter="2">2</p>
              <p class="mt-1 text-[0.74rem] font-bold text-inkfaint">${D.academyTitle}</p>
            </div>
            <div class="card p-6">
              <div class="flex items-center justify-between"><span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('target', { size: 17 })}</span><span class="status-badge status-info">${D.statusScheduled}</span></div>
              <p class="mt-4 text-[2rem] font-black text-ink" data-counter="3">3</p>
              <p class="mt-1 text-[0.74rem] font-bold text-inkfaint">${D.consultingTitle}</p>
            </div>
            <div class="card p-6">
              <div class="flex items-center justify-between"><span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">${icon('home', { size: 17 })}</span><span class="status-badge status-ok">${D.statusConfirmed}</span></div>
              <p class="mt-4 text-[2rem] font-black text-ink" data-counter="2">2</p>
              <p class="mt-1 text-[0.74rem] font-bold text-inkfaint">${D.coworkingTitle}</p>
            </div>
          </div>

          <div class="mt-5 grid gap-5 lg:grid-cols-2">
            <!-- notifications -->
            <div class="card p-6" data-reveal="up">
              <div class="flex items-center justify-between">
                <h2 class="text-[0.95rem] font-extrabold text-ink">${D.overviewNotifications}</h2>
                <span class="text-brand">دریافتی</span>
              </div>
              <ul class="mt-4 space-y-3">
                ${mock.notifications.map((n) => `
                <li class="flex gap-3.5 rounded-xl border border-ink/8 bg-ivory/60 p-4">
                  <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-warmwhite">${icon({ consulting: 'target', academy: 'layers', coworking: 'home' }[n.kind], { size: 14 })}</span>
                  <div>
                    <p class="text-[0.84rem] font-extrabold text-ink">${n[lang].title}</p>
                    <p class="mt-1 text-[0.76rem] leading-relaxed text-inkmute">${n[lang].text}</p>
                    <p class="mt-1.5 text-[0.68rem] font-bold text-inkfaint">${n[lang].time}</p>
                  </div>
                </li>`).join('')}
              </ul>
            </div>
            <!-- activity + quick -->
            <div class="space-y-5">
              <div class="card p-6" data-reveal="up">
                <h2 class="text-[0.95rem] font-extrabold text-ink">${D.overviewActivity}</h2>
                <ul class="mt-4 space-y-3">
                  ${mock.activity.map((a) => `
                  <li class="flex items-center gap-3 text-[0.8rem] text-inkmute">
                    <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>
                    <span class="flex-1">${a[lang].text}</span>
                    <span class="text-[0.68rem] font-bold text-inkfaint">${a[lang].time}</span>
                  </li>`).join('')}
                </ul>
              </div>
              <div class="card p-6" data-reveal="up">
                <h2 class="text-[0.95rem] font-extrabold text-ink">${D.overviewQuick}</h2>
                <div class="mt-4 flex flex-wrap gap-2.5">
                  <button type="button" class="btn-primary btn-sm" data-module-jump="academy">${icon('play', { size: 12 })}${D.academyContinue}</button>
                  <a href="${urlFor('videos', lang)}" class="btn-outline btn-sm">${T.videos.heroTitle}</a>
                  <a href="tel:${company.contact.phoneRaw}" class="btn-ghost btn-sm">${T.common.contactUs}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- module: ACADEMY -->
        <section class="dash-module hidden" data-module-panel="academy">
          ${mock.enrolledCourses.map((c) => `
          <div class="card mb-5 overflow-hidden" data-reveal="up">
            <div class="grid gap-0 md:grid-cols-12">
              <div class="p-6 md:col-span-7 md:p-7">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="status-badge ${statusPill[c.status]}">${D[c.status]}</span>
                  <span class="text-[0.7rem] font-bold text-inkfaint">${D.lastActivity}: ${c.lastActivity[lang]}</span>
                </div>
                <h2 class="mt-3 text-[1.05rem] font-extrabold text-ink">${c[lang].title}</h2>
                <p class="mt-1 text-[0.76rem] text-inkfaint">${D.lesson} ${c.lessonsDone} / ${c.lessonsTotal || '—'}</p>
                <p class="mt-4 text-[0.8rem] font-semibold text-inkmute">${c.nextLesson[lang]}</p>
                <div class="mt-5 flex flex-wrap gap-3">
                  <a href="${urlFor('course', lang, c.course)}" class="btn-primary btn-sm">${icon('play', { size: 12 })}${D.academyContinue}</a>
                </div>
              </div>
              <div class="border-t border-ink/10 bg-ivory/60 p-6 md:col-span-5 md:border-t-0 md:border-s md:p-7">
                <p class="text-inkfaint">${D.academyProgress}</p>
                <div class="mt-5 flex items-end justify-between">
                  <span class="text-[2.4rem] font-black leading-none text-navy"><span data-progress-num>${faPct(c.progress)}</span><span class="text-[1rem]">٪</span></span>
                  <span class="text-[0.72rem] font-bold text-inkfaint">${c.lessonsDone}/${c.lessonsTotal || '—'} ${D.lessons}</span>
                </div>
                <div class="mt-3 h-2.5 overflow-hidden rounded-full bg-stone">
                  <div class="h-full rounded-full bg-brand transition-[width] duration-1000 ease-out-expo" data-progress-bar data-progress="${c.progress}" style="width:0%"></div>
                </div>
              </div>
            </div>
          </div>`).join('')}

          <div class="card p-6" data-reveal="up">
            <h2 class="text-[0.95rem] font-extrabold text-ink">${D.academySaved}</h2>
            <ul class="mt-4 grid gap-3 sm:grid-cols-2">
              ${mock.savedVideos.map((v) => `
              <li><a href="${urlFor('videos', lang)}" class="flex items-center gap-3 rounded-xl border border-ink/10 p-3.5 transition-colors hover:border-brand">
                <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">${icon('bookmark', { size: 14 })}</span>
                <span class="line-clamp-1 text-[0.82rem] font-bold text-inkmute">${v[lang].title}</span>
              </a></li>`).join('')}
            </ul>
          </div>
        </section>

        <!-- module: CONSULTING -->
        <section class="dash-module hidden" data-module-panel="consulting">
          <div class="card overflow-hidden" data-reveal="up">
            <div class="overflow-x-auto">
              <table class="table-shell min-w-[38rem]">
                <thead><tr>
                  <th>${D.requestNo}</th><th>${D.requestTopic}</th><th>${D.requestDate}</th><th>${D.sessionDate}</th><th>${D.requestStatus}</th>
                </tr></thead>
                <tbody>
                  ${mock.consultingRequests.map((r) => `
                  <tr>
                    <td class="ltr-num font-bold text-ink" dir="ltr">${r.no}</td>
                    <td class="font-bold text-ink">${r[lang].topic}</td>
                    <td>${r[lang].date}</td>
                    <td>${r[lang].session}</td>
                    <td><span class="status-badge ${statusPill[r[lang].status]}">${D[r[lang].status]}</span></td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card mt-5 p-6" data-reveal="up">
            <h2 class="text-[0.95rem] font-extrabold text-ink">${D.consultingDocs}</h2>
            <ul class="mt-4 grid gap-3 sm:grid-cols-2">
              ${mock.consultingDocs.map((d) => `
              <li class="flex items-center justify-between gap-3 rounded-xl border border-ink/10 p-4">
                <span class="flex items-center gap-3">
                  <span class="grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-brand">${icon('doc', { size: 14 })}</span>
                  <span><span class="block text-[0.82rem] font-bold text-ink">${d[lang].title}</span><span class="text-[0.68rem] text-inkfaint">${d[lang].size}</span></span>
                </span>
                <button type="button" class="text-inkfaint transition-colors hover:text-brand" aria-label="${T.common.download}" title="${T.common.download}">${icon('download', { size: 15 })}</button>
              </li>`).join('')}
            </ul>
            <p class="mt-4 text-[0.7rem] text-inkfaint">${T.common.demoNote}</p>
          </div>
        </section>

        <!-- module: COWORKING -->
        <section class="dash-module hidden" data-module-panel="coworking">
          <div class="grid gap-5 sm:grid-cols-2">
            ${mock.coworkingReservations.map((r) => `
            <div class="card p-6" data-reveal="up">
              <div class="flex items-start justify-between">
                <span class="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-warmwhite">${icon('home', { size: 17 })}</span>
                <span class="status-badge ${statusPill[r[lang].status]}">${D[r[lang].status]}</span>
              </div>
              <h2 class="mt-4 text-[1.02rem] font-extrabold text-ink">${r[lang].type}</h2>
              <dl class="mt-4 space-y-2 text-[0.8rem]">
                <div class="flex justify-between"><dt class="text-inkfaint">${D.reservationDate}</dt><dd class="font-bold text-ink">${r[lang].date}</dd></div>
                <div class="flex justify-between"><dt class="text-inkfaint">${D.peopleCount}</dt><dd class="font-bold text-ink">${r[lang].people}</dd></div>
                <div class="flex justify-between"><dt class="text-inkfaint">${D.reservationNo}</dt><dd class="ltr-num font-bold text-ink" dir="ltr">${r.no}</dd></div>
              </dl>
              <p class="mt-4 rounded-lg bg-ivory px-3.5 py-2.5 text-[0.74rem] font-semibold text-inkmute">${r[lang].note}</p>
            </div>`).join('')}
          </div>
          <a href="${urlFor('coworking', lang)}#reservation" class="btn-primary btn-sm mt-6" data-reveal="up">${icon('plus', { size: 13 })}<span>${T.coworking.requestTitle}</span></a>
        </section>

        <!-- module: PROFILE -->
        <section class="dash-module hidden" data-module-panel="profile">
          <div class="grid gap-5 lg:grid-cols-2">
            <div class="card p-7" data-reveal="up">
              <h2 class="text-[0.95rem] font-extrabold text-ink">${D.profilePersonal}</h2>
              <div class="mt-5 grid gap-4">
                <div class="field" data-field>
                  <label class="field-label" for="pf-name">${D.profileName}</label>
                  <input class="input" id="pf-name" value="${u.name}">
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="pf-company">${D.profileCompany}</label>
                  <input class="input" id="pf-company" value="${u.company}">
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="pf-role">${D.profileRole}</label>
                  <input class="input" id="pf-role" value="${u.role}">
                </div>
                <div class="field" data-field>
                  <label class="field-label" for="pf-city">${D.profileCity}</label>
                  <input class="input" id="pf-city" value="${u.city}">
                </div>
              </div>
            </div>
            <div class="space-y-5">
              <div class="card p-7" data-reveal="up">
                <h2 class="text-[0.95rem] font-extrabold text-ink">${D.profileContact}</h2>
                <div class="mt-5 grid gap-4">
                  <div class="field" data-field>
                    <label class="field-label" for="pf-email">${D.profileEmail}</label>
                    <input class="input" id="pf-email" type="email" dir="ltr" value="${mock.demoUser.email}">
                  </div>
                  <div class="field" data-field>
                    <label class="field-label" for="pf-phone">${D.profilePhone}</label>
                    <input class="input" id="pf-phone" type="tel" dir="ltr" value="${mock.demoUser.phone}">
                  </div>
                </div>
              </div>
              <div class="card p-7" data-reveal="up">
                <h2 class="text-[0.95rem] font-extrabold text-ink">${D.profileSettings}</h2>
                <label class="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-ink/10 p-4">
                  <span class="text-[0.84rem] font-bold text-inkmute">${D.profileNotif}</span>
                  <input type="checkbox" checked class="h-5 w-5 accent-[#1E07A6]">
                </label>
                <p class="mt-5 rounded-xl bg-brand-soft/50 px-4 py-3 text-[0.72rem] font-semibold leading-relaxed text-brand-deep">${D.welcomeText}</p>
              </div>
              <button type="button" class="btn-primary w-full" data-profile-save>${icon('check', { size: 14 })}<span>${D.save}</span></button>
              <p class="hidden text-center text-[0.76rem] font-bold text-emerald-700" data-profile-saved>${D.saved}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
  </main>`
}

function faPct(v) {
  const d = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(v).replace(/\d/g, (x) => d[+x])
}

/* ------------------------------------------------------------------ */
export function init({ T, lang }) {
  const D = T.dashboard
  const loginView = document.querySelector('.login-view')
  const appView = document.getElementById('dash-app')

  const enterApp = () => {
    loginView.classList.add('hidden')
    appView.classList.remove('hidden')
    document.querySelector('.dash-logout')?.classList.remove('hidden')
    window.scrollTo({ top: 0 })
    // animate progress bars + entrance
    appView.querySelectorAll('[data-progress-bar]').forEach((bar) => {
      requestAnimationFrame(() => { bar.style.width = bar.dataset.progress + '%' })
    })
    import('../core/motion.js').then(({ gsap }) => {
      gsap.fromTo(appView.querySelectorAll('.dash-module:not(.hidden) > *, .dash-module:not(.hidden)'), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.06 })
    })
  }

  const exitApp = () => {
    appView.classList.add('hidden')
    loginView.classList.remove('hidden')
    document.querySelector('.dash-logout')?.classList.add('hidden')
    window.scrollTo({ top: 0 })
  }

  document.querySelector('[data-demo-login]')?.addEventListener('click', enterApp)

  document.getElementById('dash-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    // Demo credentials are not checked — any input enters the demo app.
    enterApp()
  })

  document.querySelectorAll('.dash-logout').forEach((b) => b.addEventListener('click', exitApp))

  /* module navigation */
  const navBtns = document.querySelectorAll('.dash-nav-btn')
  const panels = document.querySelectorAll('[data-module-panel]')
  const showModule = (id, animate = true) => {
    navBtns.forEach((b) => {
      const on = b.dataset.module === id
      b.setAttribute('aria-selected', String(on))
      b.classList.toggle('bg-brand', on)
      b.classList.toggle('text-white', on)
      b.classList.toggle('text-warmwhite/60', !on)
    })
    panels.forEach((p) => p.classList.toggle('hidden', p.dataset.modulePanel !== id))
    if (animate) {
      import('../core/motion.js').then(({ gsap }) => {
        const active = document.querySelector(`[data-module-panel="${id}"]`)
        if (active) gsap.fromTo(active.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.05 })
      })
    }
    import('../core/motion.js').then(({ ScrollTrigger }) => ScrollTrigger.refresh())
  }
  navBtns.forEach((b) => b.addEventListener('click', () => showModule(b.dataset.module)))
  document.querySelectorAll('[data-module-jump]').forEach((b) => {
    b.addEventListener('click', () => { showModule(b.dataset.moduleJump); window.scrollTo({ top: appView.offsetTop - 80, behavior: 'smooth' }) })
  })

  /* profile save (demo) */
  document.querySelector('[data-profile-save]')?.addEventListener('click', () => {
    const msg = document.querySelector('[data-profile-saved]')
    msg?.classList.remove('hidden')
    setTimeout(() => msg?.classList.add('hidden'), 2200)
  })
}
