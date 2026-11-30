/**
 * Coworking data — interface categories per the brief.
 * The coworking division is confirmed as a business pillar, but facilities,
 * capacities and availability are NOT verified yet → all items carry
 * `pending: true` and render with the pending-verification marker.
 */

export const workspaceTypes = [
  {
    id: 'shared-desk',
    image: '/images/coworking-gallery-2.webp',
    fa: { title: 'میز اشتراکی', short: 'میز اشتراکی', desc: 'میز کار در فضای باز و مشترک؛ انتخابی مناسب برای فریلنسرها و شروع‌کنندگانی که به محیط کاری زنده نیاز دارند.', for: 'فریلنسرها، دورکارها، شروع‌کنندگان' },
    en: { title: 'Shared desk', short: 'Shared desk', desc: 'A desk in an open, shared space — suited to freelancers and starters who want a lively work environment.', for: 'Freelancers, remote workers, starters' },
  },
  {
    id: 'dedicated-desk',
    image: '/images/coworking-gallery-4.webp',
    fa: { title: 'میز اختصاصی', short: 'میز اختصاصی', desc: 'میز ثابت و شخصی با امکان شخصی‌سازی و نگه‌داری تجهیزات؛ برای کارهایی که تداوم و نظم می‌خواهند.', for: 'کارمندان مستقل، بنیان‌گذاران' },
    en: { title: 'Dedicated desk', short: 'Dedicated desk', desc: 'A fixed, personal desk with room to personalize and keep your equipment — for work that needs continuity.', for: 'Independent professionals, founders' },
  },
  {
    id: 'meeting-room',
    image: '/images/coworking-meeting.webp',
    fa: { title: 'فضای جلسات', short: 'اتاق جلسات', desc: 'اتاق‌های جلسات مجهز برای جلسات تیمی، دیدار با مشتری و مصاحبه‌ها؛ با امکان رزرو ساعتی.', for: 'جلسات تیمی، جلسات با مشتری' },
    en: { title: 'Meeting spaces', short: 'Meeting rooms', desc: 'Equipped meeting rooms for team sessions, client meetings and interviews — bookable by the hour.', for: 'Team sessions, client meetings' },
  },
  {
    id: 'event-space',
    image: '/images/bootcamp-workshop.webp',
    fa: { title: 'فضای رویداد و آموزش', short: 'فضای رویداد', desc: 'سالن مناسب کارگاه‌ها، دوره‌ها و رویدادهای آموزشی؛ در همسایگی آکادمی آرکا و با پشتیبانی برگزاری.', for: 'کارگاه‌ها، دوره‌ها، رویدادها' },
    en: { title: 'Event & training space', short: 'Event space', desc: 'A hall for workshops, courses and educational events — next to the Arka academy, with delivery support.', for: 'Workshops, courses, events' },
  },
  {
    id: 'team-office',
    image: '/images/coworking-gallery-1.webp',
    fa: { title: 'استقرار تیمی', short: 'استقرار تیمی', desc: 'فضای نیمه‌خصوصی برای تیم‌های ۳ تا ۱۰ نفره؛ ترکیبی از تمرکز تیمی و دسترسی به امکانات مشترک.', for: 'تیم‌های کوچک و استارتاپ‌ها' },
    en: { title: 'Team setup', short: 'Team setup', desc: 'Semi-private space for teams of 3–10 — combining team focus with access to shared facilities.', for: 'Small teams and startups' },
  },
  {
    id: 'shared-facilities',
    image: '/images/coworking-community.webp',
    fa: { title: 'امکانات مشترک', short: 'امکانات مشترک', desc: 'آشپزخانه، لاند کاربران، فضای استراحت و چاپ‌وکپی؛ آن قسمت‌های فضا که کار را روان و روز را خوش می‌کنند.', for: 'همهٔ اعضای فضا' },
    en: { title: 'Shared facilities', short: 'Shared facilities', desc: 'Kitchen, members’ lounge, rest areas and printing — the parts of a space that keep the day flowing.', for: 'All members' },
  },
]

export const facilities = [
  {
    icon: 'wifi',
    fa: { title: 'اینترنت پرسرعت', desc: 'اتصال پایدار و پشتیبان‌گیری‌شده برای روزهای کاری بدون وقفه.' },
    en: { title: 'High-speed internet', desc: 'Stable, backed-up connectivity for uninterrupted workdays.' },
  },
  {
    icon: 'print',
    fa: { title: 'چاپ و کپی', desc: 'دسترسی به پرینتر و اسکنر در فضای اداری مشترک.' },
    en: { title: 'Print & copy', desc: 'Access to printers and scanners in the shared office area.' },
  },
  {
    icon: 'coffee',
    fa: { title: 'قهوه و پذیرایی', desc: 'ایستگاه نوشیدنی گرم؛ سوخت روزانهٔ کارهای بزرگ.' },
    en: { title: 'Coffee & refreshments', desc: 'A hot-drinks station — the daily fuel of big work.' },
  },
  {
    icon: 'meeting',
    fa: { title: 'اتاق جلسات مجهز', desc: 'فضای گفت‌وگو با نمایشگر و امکان برقراری جلسهٔ آنلاین.' },
    en: { title: 'Equipped meeting room', desc: 'A conversation space with display and online meeting capability.' },
  },
  {
    icon: 'lockers',
    fa: { title: 'لوکر و نگهداری وسایل', desc: 'جای امن برای نگهداری تجهیزات و مدارک کاری.' },
    en: { title: 'Lockers', desc: 'A secure place for your equipment and work documents.' },
  },
  {
    icon: 'clean',
    fa: { title: 'نظافت و آرامش', desc: 'محیطی تمیز و منظم؛ چون تمرکز، مهمان فضای مرتب است.' },
    en: { title: 'Cleanliness & calm', desc: 'A tidy, orderly environment — focus is a guest of order.' },
  },
  {
    icon: 'event',
    fa: { title: 'برگزاری رویداد', desc: 'امکان استفاده از فضا برای دورهم‌ها و برنامه‌های آموزشی.' },
    en: { title: 'Event hosting', desc: 'Use of the space for gatherings and educational programs.' },
  },
  {
    icon: 'support',
    fa: { title: 'پشتیبانی حاضر', desc: 'تیم فضا برای پاسخ‌گویی به نیازهای روزمرهٔ کاری شما.' },
    en: { title: 'On-site support', desc: 'The space team, answering your daily workday needs.' },
  },
]

export const equipment = [
  { icon: 'display', fa: { title: 'نمایشگر و اتصالات' }, en: { title: 'Displays & connectivity' } },
  { icon: 'whiteboard', fa: { title: 'وایت‌برد و لوازم جلسه' }, en: { title: 'Whiteboards & meeting kit' } },
  { icon: 'projector', fa: { title: 'پروژکتور و صدا' }, en: { title: 'Projector & sound' } },
  { icon: 'scanner', fa: { title: 'اسکنر و اسناد اداری' }, en: { title: 'Scanner & office documents' } },
  { icon: 'phone', fa: { title: 'فضای تماس تلفنی' }, en: { title: 'Phone-call booths' } },
  { icon: 'power', fa: { title: 'برق اضطراری' }, en: { title: 'Backup power' } },
]

export const galleryImages = [
  { src: '/images/coworking-hero.webp', alt: { fa: 'فضای کار مشترک با نور طبیعی', en: 'Shared workspace in natural light' } },
  { src: '/images/coworking-gallery-1.webp', alt: { fa: 'راهروی فضای کار با پودهای جلساتی', en: 'Workspace corridor with meeting pods' } },
  { src: '/images/coworking-gallery-2.webp', alt: { fa: 'میزهای کار اشتراکی', en: 'Shared work desks' } },
  { src: '/images/coworking-gallery-4.webp', alt: { fa: 'میز کار اختصاصی', en: 'Dedicated workstation' } },
  { src: '/images/coworking-gallery-5.webp', alt: { fa: 'گوشه‌ای آرام برای تمرکز', en: 'A quiet corner for focus' } },
  { src: '/images/coworking-gallery-3.webp', alt: { fa: 'فضای هم‌نشینی کاربران', en: 'Members’ gathering space' } },
  { src: '/images/coworking-community.webp', alt: { fa: 'کافه‌فضای داخلی', en: 'In-house café area' } },
  { src: '/images/coworking-meeting.webp', alt: { fa: 'اتاق جلسات', en: 'Meeting room' } },
]
