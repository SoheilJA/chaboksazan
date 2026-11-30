/**
 * Academy data — courses, video library and bootcamps.
 * Course titles come from dorhi.ir/specialized_academy (verified); only the
 * accounting course has verified details. Video titles/MP4s are real;
 * three additional titles exist on the current site without direct files.
 */

export const courseCategories = [
  { id: 'management', fa: 'مدیریت و رهبری', en: 'Management & leadership' },
  { id: 'sales', fa: 'فروش و بازاریابی', en: 'Sales & marketing' },
  { id: 'finance', fa: 'مالی و حسابداری', en: 'Finance & accounting' },
  { id: 'skills', fa: 'مهارت‌های تکمیلی', en: 'Supporting skills' },
]

export const courses = [
  {
    slug: 'sales-management-supervision',
    category: 'sales',
    status: 'pending', // title verified; details awaiting confirmation
    featured: false,
    image: '/images/course-sales.webp',
    fa: {
      title: 'دوره مدیریت و سرپرستی فروش',
      tagline: 'ساختن تیمی که با نظام می‌فروشد',
      level: 'all',
    },
    en: {
      title: 'Sales Management & Supervision',
      tagline: 'Building a team that sells with a system',
      level: 'all',
    },
  },
  {
    slug: 'advanced-excel-dashboards',
    category: 'skills',
    status: 'pending',
    featured: false,
    image: '/images/course-excel.webp',
    fa: {
      title: 'دوره اکسل پیشرفته با محوریت داشبوردسازی',
      tagline: 'از داده‌های خام به تصمیم‌های روشن',
      level: 'intermediate',
    },
    en: {
      title: 'Advanced Excel with a Dashboard Focus',
      tagline: 'From raw data to clear decisions',
      level: 'intermediate',
    },
  },
  {
    slug: 'business-english',
    category: 'skills',
    status: 'pending',
    featured: false,
    image: '/images/course-english.webp',
    fa: {
      title: 'دوره زبان انگلیسی کسب‌وکار',
      tagline: 'زبان مشترک جهانِ کار',
      level: 'beginner',
    },
    en: {
      title: 'Business English',
      tagline: 'The shared language of the working world',
      level: 'beginner',
    },
  },
  {
    slug: 'applied-accounting',
    category: 'finance',
    status: 'detailed', // fully verified details from dorhi.ir
    featured: true,
    image: '/images/course-accounting.webp',
    fa: {
      title: 'دوره حسابداری کاربردی برای کسب‌وکارها',
      tagline: 'دوره‌ای جامع و مهارت‌محور برای فهم زبان پولِ کسب‌وکار',
      intro: 'دوره حسابداری کاربردی برای کسب‌وکارها یک دورهٔ آموزشی جامع و مهارت‌محور است که با هدف آشنایی اصولی با مبانی حسابداری، صورت‌های مالی، ثبت عملیات مالی و کاربرد حسابداری در محیط واقعی کسب‌وکار برگزار می‌شود.',
      audience: 'این دوره برای مدیران، کارشناسان حسابداری، دانشجویان و علاقه‌مندان به ورود به بازار کار حسابداری طراحی شده و با رویکردی کاملاً کاربردی، مفاهیم اصلی حسابداری را همراه با آموزش نرم‌افزاری ارائه می‌دهد.',
      outcomes: [
        'آشنایی کامل با مفاهیم پایه و محیط حسابداری',
        'توانایی تحلیل و درک صورت‌های مالی',
        'مهارت ثبت مبادلات واحد تجاری',
        'آشنایی با تراز آزمایشی و فرآیند تعدیل حساب‌ها',
        'درک مقدماتی از موجودی کالا',
        'آشنایی با حسابداری حقوق و دستمزد',
        'شناخت قوانین کار و بیمهٔ تأمین اجتماعی',
        'تسلط مقدماتی بر مفاهیم اسناد، عملیات مالی و آنالیز حساب‌ها در نرم‌افزارهای مالی',
      ],
      syllabus: [
        'حسابداری و محیط آن',
        'صورت‌های مالی',
        'ثبت مبادلات واحد تجاری',
        'تراز آزمایشی',
        'اندازه‌گیری سود تجاری و فرایند تعدیل حساب‌ها',
        'مباحث مقدماتی موجودی کالا',
        'حسابداری حقوق و دستمزد',
        'قوانین کار و بیمهٔ تأمین اجتماعی',
        'مفاهیم عمومی حساب‌ها و اسناد و عملیات مالی',
        'آنالیز حساب‌ها در سیستم‌های حسابداری و نرم‌افزارهای مالی',
      ],
      exercises: [
        'تمرین‌های کاربردی در طول دوره برای تثبیت مفاهیم',
        'حل مثال‌های عملی مرتبط با ثبت عملیات مالی',
        'تمرین کار با حساب‌ها، اسناد و آنالیز مالی',
        'فعالیت‌های آموزشی برای درک بهتر مباحث حسابداری در محیط واقعی کسب‌وکار',
      ],
      sessions: '۲۰',
      sessionHours: '۳',
      format: 'حضوری / آنلاین (آموزشی-کاربردی)',
      certificate: 'مدرک علمی-کاربردی یا فنی-حرفه‌ای',
      hasSupport: true,
      instructor: 'دوره با تدریس مهندس علی درحی و همکاری مدرسان حوزه برگزار می‌شود.', // instructor lineup to be confirmed
      instructorPending: true,
      prereqs: ['آشنایی مقدماتی با محیط کار اداری و رایانه', 'نیازی به پیش‌زمینهٔ تخصصی حسابداری نیست'],
    },
    en: {
      title: 'Applied Accounting for Businesses',
      tagline: 'A comprehensive, skill-driven course in the language of money',
      intro: 'Applied Accounting for Businesses is a comprehensive, skill-focused program designed to build a principled understanding of accounting fundamentals, financial statements, recording financial operations and applying accounting in a real business environment.',
      audience: 'It is designed for managers, accounting specialists, students and anyone entering the accounting job market — delivering core concepts with a fully applied approach, including software training.',
      outcomes: [
        'A complete grasp of accounting fundamentals and environment',
        'The ability to analyze and read financial statements',
        'Skill in recording an enterprise’s transactions',
        'Familiarity with the trial balance and account adjustment',
        'An introductory understanding of inventory',
        'Familiarity with payroll accounting',
        'Knowledge of labor law and social security rules',
        'Introductory command of documents, financial operations and account analysis in financial software',
      ],
      syllabus: [
        'Accounting and its environment',
        'Financial statements',
        'Recording enterprise transactions',
        'Trial balance',
        'Measuring business income and account adjustment',
        'Introductory inventory topics',
        'Payroll accounting',
        'Labor law and social security',
        'General concepts of accounts, documents and financial operations',
        'Account analysis in accounting systems and financial software',
      ],
      exercises: [
        'Applied exercises throughout the course to anchor concepts',
        'Practical examples of recording financial operations',
        'Practice with accounts, documents and financial analysis',
        'Learning activities for understanding accounting in a real business setting',
      ],
      sessions: '20',
      sessionHours: '3',
      format: 'In person / Online (applied training)',
      certificate: 'Applied-science or technical-vocational certificate',
      hasSupport: true,
      instructor: 'Delivered with Eng. Ali Dorahi together with instructors from the field.',
      instructorPending: true,
      prereqs: ['Basic familiarity with office and computer work', 'No specialized accounting background required'],
    },
  },
]

/** Video library — real videos (titles from dorhi.ir, MP4s hosted there). */
export const videos = [
  {
    slug: 'war-crisis-experience',
    cat: 'mindset',
    mp4: 'https://dorhi.ir/wp-content/uploads/2026/03/e62cecbbc97b068a7f506268655871-1080p.mp4',
    thumb: '/images/video-v1.webp',
    fa: { title: 'بحران جنگ؛ تجربیات شخصی مهندس درحی', desc: 'روایتی دست اول از تصمیم‌گیری و مدیریت در بحران — درس‌هایی که در شرایط عادی دشوار یافت می‌شوند.' },
    en: { title: 'War crisis: Eng. Dorahi’s personal experience', desc: 'A first-hand account of decision-making and management in crisis — lessons hard to find in calm times.' },
  },
  {
    slug: 'growth-narrative',
    cat: 'management',
    mp4: 'https://dorhi.ir/wp-content/uploads/2026/03/4f094cc9149ca00f84ebabc68071044-480p.mp4',
    thumb: '/images/video-v2.webp',
    fa: { title: 'روایت رشد', desc: 'چرا برخی کسب‌وکارها رشد می‌کنند و رشدشان می‌ماند؟ نگاهی ساختاری به داستان پشت رشد.' },
    en: { title: 'The growth narrative', desc: 'Why do some businesses grow — and stay grown? A structural look at the story behind growth.' },
  },
  {
    slug: 'receivables-control',
    cat: 'finance',
    mp4: 'https://dorhi.ir/wp-content/uploads/2026/03/cdb1278af7ccbb99433f1fa67767474-480p.mp4',
    thumb: '/images/video-v3.webp',
    fa: { title: 'کنترل مطالبات؛ ستون فقرات سلامت مالی در شرکت‌های پخش و توزیع', desc: 'مدیریت مطالبات، مرز میان نقدینگی سالم و فرسایش خاموش یک شرکت توزیع است.' },
    en: { title: 'Receivables control: the backbone of financial health in distribution companies', desc: 'Receivables management is the line between healthy liquidity and the quiet erosion of a distribution company.' },
  },
  {
    slug: 'dont-destroy-capital',
    cat: 'finance',
    mp4: 'https://dorhi.ir/wp-content/uploads/2026/03/7b4d0a414261a423aed41067576039-1080p.mp4',
    thumb: '/images/video-v4.webp',
    fa: { title: 'سرمایتان را نابود نکنید', desc: 'هشدارهایی دربارهٔ رفتارهایی که بی‌سروصدا سرمایهٔ کسب‌وکار را آب می‌کنند.' },
    en: { title: "Don't destroy your capital", desc: 'Warnings about behaviors that quietly drain a business’s capital.' },
  },
  {
    slug: 'career-mindset',
    cat: 'mindset',
    mp4: 'https://dorhi.ir/wp-content/uploads/2026/03/497dd315581925e3d3779e67739584-1080p.mp4',
    thumb: '/images/video-v5.webp',
    fa: { title: 'به شغلت به‌عنوان گذران وقت نگاه نکن؛ با دیدگاه وارد شو و مسیرت را عوض کن', desc: 'تفاوت شغل به‌مثابه هزینه و شغل به‌مثابه مسیر، در نگاه اول مشخص می‌شود — در نتیجه‌اش کاملاً.' },
    en: { title: "Don't treat your work as passing time — enter with perspective and change your path", desc: 'A job as a cost versus a job as a path — clear from the first look, and completely different in outcome.' },
  },
  {
    slug: 'seller-mindset',
    cat: 'sales',
    mp4: null, // exists on dorhi.ir, direct file not captured
    thumb: null,
    link: 'https://dorhi.ir/contents/',
    fa: { title: 'دیدگاه اشتباه فروشندگان', desc: 'باورهایی در فروش که نتیجهٔ معکوس می‌سازند.' },
    en: { title: 'The wrong mindset of sellers', desc: 'Beliefs in sales that backfire.' },
  },
  {
    slug: 'workforce-adjustment',
    cat: 'management',
    mp4: null,
    thumb: null,
    link: 'https://dorhi.ir/contents/',
    fa: { title: 'تعدیل نیرو در شرایط کنونی', desc: 'چگونه در شرایط سخت، دربارهٔ نیروی انسانی انسانی تصمیم بگیریم.' },
    en: { title: 'Workforce adjustment in the current climate', desc: 'Making humane decisions about people in hard times.' },
  },
  {
    slug: 'change-prerequisites',
    cat: 'management',
    mp4: null,
    thumb: null,
    link: 'https://dorhi.ir/contents/',
    fa: { title: 'پیش‌نیازهای تغییر در کسب‌وکار', desc: 'یکی از دغدغه‌های اصلی در جلسات با صاحبان سرمایه و بنگاه‌های اقتصادی، بررسی میزان تغییری است که کسب‌وکار می‌تواند تحمل کند.' },
    en: { title: 'Prerequisites for change in a business', desc: 'A main concern in sessions with owners and enterprises: how much change can the business absorb?' },
  },
]

/** Bootcamps & workshops — real programs with verified public records. */
export const bootcamps = [
  {
    slug: 'consultant-training',
    status: 'recurring',
    fa: {
      title: 'دورهٔ تربیت مشاور کسب‌وکار',
      tagline: 'از تجربه و تخصص تا حرفهٔ مشاوره',
      desc: 'برنامهٔ تخصصی آکادمی برای تربیت مشاوران کسب‌وکار؛ دوره‌ای که تا امروز در چند نوبت برگزار شده است.',
      cohort: 'آخرین دوره: ششم',
    },
    en: {
      title: 'The Business Consultant Training Course',
      tagline: 'From experience and expertise to the consulting profession',
      desc: 'The academy’s specialized program for training business consultants; delivered in multiple cohorts so far.',
      cohort: 'Latest cohort: the sixth',
    },
  },
  {
    slug: 'sales-capillary-workshop',
    status: 'past',
    date: { fa: 'مهر ۱۴۰۱', en: 'October 2022' },
    fa: {
      title: 'کارگاه مقدماتی فروش و پخش مویرگی',
      tagline: 'کارگاه عملی مسیر کالا تا فروشگاه',
      desc: 'کارگاهی کاربردی برای تیم‌های فروش و توزیع؛ از اصول فروش تا منطق پخش مویرگی.',
    },
    en: {
      title: 'Introductory Workshop: Sales & Capillary Distribution',
      tagline: 'A hands-on workshop from product to shelf',
      desc: 'An applied workshop for sales and distribution teams — from sales fundamentals to capillary distribution logic.',
    },
  },
  {
    slug: 'winner-mindset-webinar',
    status: 'past',
    fa: {
      title: 'وبینار «ذهن برنده در شرایط بازنده»',
      tagline: 'نگاهی مدیریتی به شرایط سخت',
      desc: 'وبیناری دربارهٔ تصمیم‌گیری در شرایط سخت، عدم قطعیت و مدیریت منابع محدود.',
    },
    en: {
      title: 'Webinar: “A Winner’s Mind in Losing Conditions”',
      tagline: 'A managerial lens on hard times',
      desc: 'A webinar on decision-making under hardship, uncertainty and managing scarce resources.',
    },
  },
  {
    slug: 'claims-management-mci',
    status: 'corporate',
    fa: {
      title: 'دورهٔ مدیریت ادعا در مجموعهٔ همراه اول',
      tagline: 'آموزش سازمانی برای صنعت مخابرات',
      desc: 'برنامهٔ آموزشی سازمانی برگزارشده برای مجموعهٔ همراه اول با محوریت مدیریت ادعا و اثرگذاری مدیریتی.',
      quote: '«مدیر بودن کافی نیست؛ مهم این است که حرفت چقدر اثرگذار باشد.»',
    },
    en: {
      title: 'Claims Management Course at Hamrah-e Aval (MCI)',
      tagline: 'Corporate training for the telecom industry',
      desc: 'A corporate program delivered for MCI focused on claims management and managerial impact.',
      quote: '“Being a manager is not enough — what matters is how much your words move people.”',
    },
  },
]
