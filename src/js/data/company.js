/**
 * Company data — verified facts from dorhi.ir and public sources.
 * Anything not verified is explicitly marked with `pending: true`.
 */

export const company = {
  name: 'چابک‌سازان آرکا',
  legalForm: 'شرکت مشاوره سازمانی و آکادمی کسب‌وکار',
  founded: 'شروع فعالیت رسمی از سال ۱۳۹۸',
  city: 'مشهد',

  contact: {
    phone: '+98 939 538 9820',
    phoneDisplay: '۰۹۳۹ ۵۳۸ ۹۸۲۰',
    phoneRaw: '+989395389820',
    academyPhone: '+98 51 3892 6985',
    academyPhoneDisplay: '۰۵۱ ۳۸۹۲ ۶۹۸۵',
    academyPhoneRaw: '+985138926985',
    email: 'ali.dorhi@gmail.com',
    address: 'خراسان رضوی، مشهد، بلوار فرهنگ، بین فرهنگ ۲۹ و دانشجو، پلاک ۷۱، طبقه اول',
    hours: 'شنبه تا چهارشنبه، ۱۰ تا ۱۸',
  },

  socials: [
    { id: 'instagram', label: 'اینستاگرام', href: 'https://www.instagram.com/chaboksazanarka', icon: 'instagram', verified: true },
    { id: 'youtube', label: 'یوتیوب', href: 'https://www.youtube.com/@chaboksazanarka', icon: 'youtube', verified: false, pending: true },
    { id: 'email', label: 'ایمیل', href: 'mailto:ali.dorhi@gmail.com', icon: 'mail', verified: true },
  ],

  /** Real logos from the current website’s “organizations that accompanied us” section. */
  partners: [
    { logo: '/logos/partner-01.png', name: null },
    { logo: '/logos/partner-02.png', name: null },
    { logo: '/logos/partner-03.png', name: null },
    { logo: '/logos/partner-04.png', name: null },
    { logo: '/logos/partner-05.png', name: null },
    { logo: '/logos/partner-06.png', name: null },
    { logo: '/logos/partner-07.png', name: null },
    { logo: '/logos/partner-08.png', name: null },
    { logo: '/logos/partner-09.png', name: null },
    { logo: '/logos/partner-10.png', name: null },
    { logo: '/logos/partner-11.png', name: null },
    { logo: '/logos/partner-12.png', name: null },
  ],

  stats: [
    { fa: '۲۰', label: 'سال تجربه اجرایی و عملیاتی' },
    { fa: '۱۳۹۸', label: 'آغاز فعالیت رسمی مشاوره‌ای' },
    { fa: '۳', label: 'پیلار تخصصی در یک اکوسیستم' },
  ],

  leader: {
    name: 'مهندس علی درحی',
    role: 'بنیان‌گذار و مدیرعامل',
    born: 'متولد بهار ۱۳۵۷',
    portrait: null,
  },
}
