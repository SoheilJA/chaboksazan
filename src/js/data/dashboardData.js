/**
 * Dashboard mock data — DEMO ONLY. Every item is sample data, clearly
 * separated from real customer data. When the backend is connected, this
 * module is replaced by API responses (see README → Backend integration).
 */

export const dashboardMock = {
  demoUser: {
    fa: { name: 'کاربر نمونه', company: 'شرکت نمونه پارس', role: 'مدیرعامل', city: 'مشهد' },
    en: { name: 'Sample User', company: 'Sample Pars Co.', role: 'CEO', city: 'Mashhad' },
    email: 'demo@chaboksazanarka.ir',
    phone: '0912 000 0000',
  },

  notifications: [
    {
      fa: { title: 'جلسهٔ مشاورهٔ شما هماهنگ شد', text: 'جلسهٔ شناخت و ارزیابی برای هفتهٔ آینده هماهنگ شد؛ جزئیات از طریق تماس اعلام می‌شود.', time: 'امروز' },
      en: { title: 'Your consulting session is scheduled', text: 'The discovery session has been arranged for next week; details will be shared by phone.', time: 'Today' },
      kind: 'consulting',
    },
    {
      fa: { title: 'درس تازه در دورهٔ حسابداری', text: 'فصل «صورت‌های مالی» به دورهٔ شما اضافه شد.', time: '۲ روز پیش' },
      en: { title: 'New lesson in the accounting course', text: 'The “Financial statements” chapter has been added to your course.', time: '2 days ago' },
      kind: 'academy',
    },
    {
      fa: { title: 'استعلام رزرو فضای کاری ثبت شد', text: 'درخواست بازدید شما ثبت شد و به‌زودی برای هماهنگی با شما تماس می‌گیریم.', time: '۴ روز پیش' },
      en: { title: 'Workspace inquiry received', text: 'Your visit request has been logged; we will call you shortly to arrange it.', time: '4 days ago' },
      kind: 'coworking',
    },
  ],

  enrolledCourses: [
    {
      course: 'applied-accounting',
      fa: { title: 'دوره حسابداری کاربردی برای کسب‌وکارها', instructor: 'مهندس علی درحی' },
      en: { title: 'Applied Accounting for Businesses', instructor: 'Eng. Ali Dorahi' },
      progress: 62,
      lessonsDone: 12,
      lessonsTotal: 20,
      lastActivity: { fa: '۳ روز پیش', en: '3 days ago' },
      nextLesson: { fa: 'فصل ۱۳: مباحث مقدماتی موجودی کالا', en: 'Ch. 13: Introductory inventory topics' },
      status: 'inProgress',
    },
    {
      course: 'sales-management-supervision',
      fa: { title: 'دوره مدیریت و سرپرستی فروش', instructor: '—' },
      en: { title: 'Sales Management & Supervision', instructor: '—' },
      progress: 0,
      lessonsDone: 0,
      lessonsTotal: 0,
      lastActivity: { fa: '—', en: '—' },
      nextLesson: { fa: 'در انتظار شروع دوره', en: 'Awaiting course start' },
      status: 'notStarted',
    },
  ],

  savedVideos: [
    { slug: 'receivables-control', fa: { title: 'کنترل مطالبات؛ ستون فقرات سلامت مالی' }, en: { title: 'Receivables control: the backbone of financial health' } },
    { slug: 'growth-narrative', fa: { title: 'روایت رشد' }, en: { title: 'The growth narrative' } },
  ],

  consultingRequests: [
    {
      no: 'CSA-1404-0812',
      fa: { topic: 'طراحی ساختار سازمانی', date: '۱۲ آبان ۱۴۰۴', status: 'scheduled', session: 'شنبه ۲ آبان، ساعت ۱۷ — آنلاین', mode: 'آنلاین' },
      en: { topic: 'Organizational structure design', date: 'Nov 2, 2025', status: 'scheduled', session: 'Saturday 17:00 — online', mode: 'Online' },
    },
    {
      no: 'CSA-1404-0751',
      fa: { topic: 'بهبود فرایند فروش', date: '۲ مهر ۱۴۰۴', status: 'done', session: '۱۴ مهر، ساعت ۱۸ — حضوری', mode: 'حضوری' },
      en: { topic: 'Sales process improvement', date: 'Sep 24, 2025', status: 'done', session: 'Oct 6, 18:00 — in person', mode: 'In person' },
    },
    {
      no: 'CSA-1404-0803',
      fa: { topic: 'مشاورهٔ نخست — شناخت و ارزیابی', date: '۸ آبان ۱۴۰۴', status: 'review', session: 'در انتظار هماهنگی', mode: 'آنلاین' },
      en: { topic: 'First consultation — discovery', date: 'Oct 30, 2025', status: 'review', session: 'Awaiting scheduling', mode: 'Online' },
    },
  ],

  consultingDocs: [
    { fa: { title: 'چک‌لیست آماده‌سازی جلسهٔ شناخت', size: 'PDF · ۲ صفحه' }, en: { title: 'Discovery session preparation checklist', size: 'PDF · 2 pages' } },
    { fa: { title: 'خلاصهٔ جلسهٔ ۱۴ مهر', size: 'PDF · ۱ صفحه' }, en: { title: 'Session summary — Oct 6', size: 'PDF · 1 page' } },
  ],

  coworkingReservations: [
    {
      no: 'CWR-1404-115',
      fa: { type: 'اتاق جلسات', date: '۲۰ آبان ۱۴۰۴', people: 6, status: 'confirmed', note: 'جلسهٔ ماهانهٔ تیم' },
      en: { type: 'Meeting room', date: 'Nov 10, 2025', people: 6, status: 'confirmed', note: 'Monthly team meeting' },
    },
    {
      no: 'CWR-1404-089',
      fa: { type: 'میز اشتراکی — روزانه', date: '۲۸ آبان ۱۴۰۴', people: 2, status: 'pending', note: 'در انتظار تماس هماهنگی' },
      en: { type: 'Shared desk — daily', date: 'Nov 18, 2025', people: 2, status: 'pending', note: 'Awaiting coordination call' },
    },
  ],

  activity: [
    { fa: { text: 'درس «تراز آزمایشی» را به پایان رساندید', time: '۳ روز پیش' }, en: { text: 'Finished the “Trial balance” lesson', time: '3 days ago' } },
    { fa: { text: 'استعلام رزرو اتاق جلسات ثبت شد', time: '۵ روز پیش' }, en: { text: 'Meeting-room reservation inquiry submitted', time: '5 days ago' } },
    { fa: { text: 'ویدئوی «روایت رشد» را ذخیره کردید', time: '۱ هفته پیش' }, en: { text: 'Saved the “Growth narrative” video', time: '1 week ago' } },
  ],
}
