/**
 * Route manifest — the single source of truth for the multi-page architecture.
 * Used by the SSG generator (scripts/build-pages.mjs), the header/footer
 * navigation, hreflang alternates and the sitemap.
 */

export const langs = ['fa']
export const defaultLang = 'fa'
export const siteOrigin = 'https://chaboksazanarka.ir' // provisional domain — update on launch

/**
 * Static routes. `file` is the output HTML path (relative, no extension =
 * directory index). Dynamic routes (courses, articles, videos) are generated
 * from the data modules in build-pages.mjs.
 */
export const staticRoutes = [
  { page: 'home', file: 'index', inNav: false },
  { page: 'about', file: 'about/index', inNav: true },
  { page: 'consulting', file: 'consulting/index', inNav: true, mega: 'consulting' },
  { page: 'consulting-service', file: 'consulting/organizational-development/index', slug: 'organizational-development', parent: 'consulting' },
  { page: 'consulting-service', file: 'consulting/business-management/index', slug: 'business-management', parent: 'consulting' },
  { page: 'consulting-service', file: 'consulting/marketing-sales/index', slug: 'marketing-sales', parent: 'consulting' },
  { page: 'academy', file: 'academy/index', inNav: true, mega: 'academy' },
  { page: 'courses', file: 'academy/courses/index', parent: 'academy' },
  { page: 'videos', file: 'academy/videos/index', parent: 'academy' },
  { page: 'bootcamps', file: 'academy/bootcamps/index', parent: 'academy' },
  { page: 'coworking', file: 'coworking/index', inNav: true, mega: 'coworking' },
  { page: 'insights', file: 'insights/index', inNav: true },
  { page: 'dashboard', file: 'dashboard/index', inNav: true, chrome: 'app' },
  { page: 'contact', file: 'contact/index', inNav: true },
  { page: 'faq', file: 'faq/index', inNav: false },
  { page: 'notFound', file: '404', inNav: false, standalone: true },
]

/** URL path for a generated file route (clean URL, trailing slash for indexes). */
export function fileToUrl(file) {
  if (file === 'index') return '/' // replaced per-lang in build
  if (file.endsWith('/index')) return '/' + file.slice(0, -'/index'.length)
  return '/' + file + '/'
}

/** Build the public URL for a route in a given language. */
export function urlFor(page, lang, slug) {
  const L = ''
  switch (page) {
    case 'home': return '/'
    case 'about': return `${L}/about`
    case 'consulting': return `${L}/consulting`
    case 'consulting-service': return `${L}/consulting/${slug}`
    case 'academy': return `${L}/academy`
    case 'courses': return `${L}/academy/courses`
    case 'course': return `${L}/academy/courses/${slug}`
    case 'videos': return `${L}/academy/videos`
    case 'video': return `${L}/academy/videos/${slug}`
    case 'bootcamps': return `${L}/academy/bootcamps`
    case 'coworking': return `${L}/coworking`
    case 'insights': return `${L}/insights`
    case 'article': return `${L}/insights/${slug}`
    case 'dashboard': return `${L}/dashboard`
    case 'contact': return `${L}/contact`
    case 'faq': return `${L}/faq`
    default: return '/'
  }
}

/** Find the equivalent route in the other language (for the switcher + hreflang). */
export function altUrl(page, lang, slug) {
  return urlFor(page, 'fa', slug)
}
