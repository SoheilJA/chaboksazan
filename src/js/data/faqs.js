/**
 * FAQ data — grouped by topic. Consulting Q&A verified from dorhi.ir;
 * academy/coworking/general answers are written for this project and
 * clearly marked where they describe pending processes.
 */

export const faqGroups = [
  {
    id: 'consulting',
    fa: { title: 'مشاوره', desc: 'پرسش‌های رایج دربارهٔ جلسات، شیوهٔ برگزاری و روند همکاری' },
    en: { title: 'Consulting', desc: 'Common questions about sessions, formats and the collaboration process' },
    items: [
      {
        fa: { q: 'جلسات مشاوره کجا برگزار می‌شود؟', a: 'جلسات حضوری در شهر مشهد برگزار می‌شود؛ اگر از شهر دیگری هستید و می‌خواهید حضوری بیایید، با همکاران ما در ارتباط باشید تا راهنمایی لازم انجام شود. جلسات آنلاین نیز برای هر نقطه از کشور ممکن است.' },
        en: { q: 'Where are consulting sessions held?', a: 'In-person sessions are held in Mashhad; if you are traveling in from another city, our team will help with guidance. Online sessions are available anywhere in the country.' },
      },
      {
        fa: { q: 'امکان برگزاری جلسه در دفتر ما وجود دارد؟', a: 'بله؛ جلسات مشاورهٔ حضوری می‌تواند در محل دفتر ما یا در صورت نیاز، با هماهنگی قبلی، در محل دفتر شما برگزار شود.' },
        en: { q: 'Can the session be held at our office?', a: 'Yes — in-person sessions can be held at our office or, arranged in advance, at yours.' },
      },
      {
        fa: { q: 'کسب‌وکار من خاص است؛ آیا مشاورهٔ شما مناسب من است؟', a: 'اگر کسب‌وکارتان حوزه‌ای بسیار خاص دارد، پیش از جلسه با ما در ارتباط باشید تا اطلاعات شما دریافت شود و در صورت تأیید، زمان جلسه هماهنگ شود.' },
        en: { q: 'My business is very niche — is your consulting right for me?', a: 'If your field is highly specialized, get in touch before booking so we can review the details and confirm the right fit.' },
      },
      {
        fa: { q: 'امکان برگزاری هم‌زمان جلسات آنلاین و حضوری هست؟', a: 'بله. اگر شرکای شما در شهرهای مختلف باشند، می‌توانید هم‌زمان به‌صورت حضوری و آنلاین در جلسه حضور پیدا کنید.' },
        en: { q: 'Can a session combine in-person and online attendance?', a: 'Yes. If your partners are in different cities, they can join online while others attend in person.' },
      },
      {
        fa: { q: 'بعد از جلسه، ارتباط با شما چگونه ادامه پیدا می‌کند؟', a: 'در طول جلسه ایده‌ها و راهکارهای اجرایی به شما ارائه می‌شود که ممکن است هنگام اجرا پرسش‌هایی بیافریند. تیم پشتیبانی مشاوره پاسخ‌گوی شماست و راهنمایی‌های لازم را ارائه می‌دهد.' },
        en: { q: 'How does the relationship continue after a session?', a: 'Sessions produce actionable ideas that may raise questions during execution. The consulting support team stays with you for answers and guidance.' },
      },
      {
        fa: { q: 'چه کسانی باید در جلسهٔ مشاوره حضور داشته باشند؟', a: 'از آن‌جا که در جلسات ایده‌ها و تصمیم‌های کلیدی مطرح می‌شود، حضور تصمیم‌سازان سازمان در جلسه توصیه می‌شود تا پرسش‌ها همان‌جا پاسخ بگیرند.' },
        en: { q: 'Who should attend the consulting session?', a: 'Since key ideas and decisions are discussed, the organization’s decision-makers should attend so questions are answered on the spot.' },
      },
    ],
  },
  {
    id: 'academy',
    fa: { title: 'آکادمی و دوره‌ها', desc: 'پرسش‌های رایج دربارهٔ ثبت‌نام، مدرک و شیوهٔ برگزاری دوره‌ها' },
    en: { title: 'Academy & courses', desc: 'Common questions about enrollment, certificates and course formats' },
    items: [
      {
        fa: { q: 'دوره‌ها به چه شکلی برگزار می‌شود؟', a: 'دوره‌های آکادمی به‌صورت حضوری، آنلاین یا ترکیبی برگزار می‌شود؛ شیوهٔ هر دوره در صفحهٔ همان دوره اعلام شده است. برای نمونه، دورهٔ حسابداری کاربردی در ۲۰ جلسهٔ سه‌ساعته برگزار می‌شود.' },
        en: { q: 'In what format are courses delivered?', a: 'Academy courses run in person, online or in a blended format; each course’s page states its format. For example, the Applied Accounting course runs as twenty 3-hour sessions.' },
      },
      {
        fa: { q: 'آیا دوره‌ها مدرک دارند؟', a: 'بله؛ دورهٔ حسابداری کاربردی با ارائهٔ مدرک علمی-کاربردی یا فنی-حرفه‌ای همراه است. جزئیات مدرک سایر دوره‌ها هم‌زمان با اعلام برنامهٔ آن‌ها منتشر می‌شود.' },
        en: { q: 'Do the courses grant certificates?', a: 'Yes — the Applied Accounting course grants an applied-science or technical-vocational certificate. Certificate details for other courses are published alongside their schedules.' },
      },
      {
        fa: { q: 'ثبت‌نام دوره‌ها چگونه انجام می‌شود؟', a: 'از طریق فرم استعلام ثبت‌نام در صفحهٔ هر دوره یا تماس با تلفن آکادمی (۰۵۱-۳۸۹۲۶۹۸۵) می‌توانید در جریان زمان‌بندی و شرایط ثبت‌نام قرار بگیرید.' },
        en: { q: 'How do I enroll in a course?', a: 'Through the enrollment inquiry form on each course’s page, or by calling the academy line (+98 51 3892 6985) to hear about schedules and terms.' },
      },
      {
        fa: { q: 'ویدئوهای آموزشی رایگان است؟', a: 'کتابخانهٔ ویدئوهای «سینما تجربه» در دسترس عمومی قرار دارد و به‌صورت رایگان قابل تماشاست.' },
        en: { q: 'Are the training videos free?', a: 'Yes — the “Experience Cinema” video library is publicly accessible and free to watch.' },
      },
      {
        fa: { q: 'پشتیبانی آموزشی دوره‌ها چیست؟', a: 'در دوره‌های دارای پشتیبانی، پرسش‌های شما در طول دوره پاسخ داده می‌شود تا یادگیری به نتیجه برسد؛ این مورد در جزئیات هر دوره مشخص شده است.' },
        en: { q: 'What is course support?', a: 'In supported courses, your questions are answered throughout the program so the learning lands — stated in each course’s details.' },
      },
    ],
  },
  {
    id: 'coworking',
    fa: { title: 'فضای کاری', desc: 'پرسش‌های رایج دربارهٔ فضای اشتراکی و فرایند رزرو' },
    en: { title: 'Coworking', desc: 'Common questions about the shared workspace and reservation process' },
    items: [
      {
        fa: { q: 'فضای کاری آرکا کجاست؟', a: 'دفتر و آموزشگاه چابک‌سازان آرکا در بلوار فرهنگ مشهد قرار دارد. ورودی مستقل فضای کاری هم‌زمان با آماده‌سازی نهایی اعلام می‌شود؛ برای هماهنگی بازدید با ما در ارتباط باشید.' },
        en: { q: 'Where is the Arka workspace?', a: 'The Chabok Sazan Arka office and academy are on Farhang Boulevard in Mashhad. The dedicated workspace entrance will be announced as preparations complete; contact us to arrange a visit.' },
      },
      {
        fa: { q: 'چه نوع فضاهایی برای کار در دسترس است؟', a: 'چارچوب پیشنهادی ما شامل میز اشتراکی، میز اختصاصی، اتاق جلسات، فضای رویداد و استقرار تیمی است. فهرست نهایی و وضعیت هر فضا پس از بازدید و تأیید اعلام می‌شود.' },
        en: { q: 'What types of workspace are available?', a: 'Our proposed framework includes shared desks, dedicated desks, meeting rooms, event space and team setups. The final list and availability will be announced after confirmation.' },
      },
      {
        fa: { q: 'چگونه فضای مناسب را رزرو کنم؟', a: 'فرم استعلام رزرو را در صفحهٔ فضای کاری تکمیل کنید تا برای هماهنگی بازدید و بررسی شرایط با شما تماس بگیریم. ثبت فرم به معنای رزرو قطعی نیست؛ پس از بازدید و توافق، رزرو شما نهایی می‌شود.' },
        en: { q: 'How do I reserve a space?', a: 'Complete the reservation inquiry form on the coworking page and we will contact you to arrange a visit and review terms. Submitting the form is not a final booking — it is confirmed after the visit and agreement.' },
      },
      {
        fa: { q: 'امکانات فضا شامل چه مواردی است؟', a: 'اینترنت پرسرعت، چاپ و کپی، پذیرایی، اتاق جلسات مجهز و لوکر از جمله امکانات پیشنهادی فضا است. فهرست کامل پس از تأیید نهایی منتشر می‌شود.' },
        en: { q: 'What does the space include?', a: 'High-speed internet, printing, refreshments, an equipped meeting room and lockers are among the proposed amenities. The complete list will be published after final confirmation.' },
      },
      {
        fa: { q: 'آیا می‌توانم فضا را برای برگزاری کارگاه استفاده کنم؟', a: 'بله؛ فضای رویداد و آموزش برای کارگاه‌ها و برنامه‌های آموزشی در نظر گرفته شده و می‌تواند با هماهنگی رزرو شود.' },
        en: { q: 'Can I use the space to run a workshop?', a: 'Yes — the event and training space is intended for workshops and educational programs and can be booked with prior arrangement.' },
      },
    ],
  },
  {
    id: 'general',
    fa: { title: 'عمومی', desc: 'پرسش‌های عمومی دربارهٔ چابک‌سازان آرکا و ارتباط با ما' },
    en: { title: 'General', desc: 'General questions about Chabok Sazan Arka and getting in touch' },
    items: [
      {
        fa: { q: 'چابک‌سازان آرکا دقیقاً چه می‌کند؟', a: 'چابک‌سازان آرکا یک اکوسیستم سه‌پیلاری است: مشاورهٔ کسب‌وکار (بازاریابی، فروش و مدیریت)، آکادمی آموزشی (دوره، ویدئو و بوت‌کمپ) و فضای کاری اشتراکی. فعالیت رسمی از سال ۱۳۹۸ آغاز شده است.' },
        en: { q: 'What exactly does Chabok Sazan Arka do?', a: 'Chabok Sazan Arka is a three-pillar ecosystem: business consulting (marketing, sales, management), an academy (courses, videos, bootcamps) and a coworking space. Formal activity began in 2019.' },
      },
      {
        fa: { q: 'چگونه با شما در تماس باشم؟', a: 'از طریق تلفن پشتیبانی ۰۹۳۹۵۳۸۹۸۲۰، ایمیل ali.dorhi@gmail.com یا فرم تماس در وب‌سایت. ساعت پاسخ‌گویی شنبه تا چهارشنبه، ۱۰ تا ۱۸ است.' },
        en: { q: 'How can I reach you?', a: 'Via the support line +98 939 538 9820, email ali.dorhi@gmail.com, or the website contact form. Office hours: Saturday–Wednesday, 10:00–18:00.' },
      },
      {
        fa: { q: 'داشبورد مشتریان چیست؟', a: 'داشبورد، ناحیهٔ شخصی مشتریان آرکا است: دسترسی به دوره‌ها، پیگیری درخواست‌های مشاوره و رزروهای فضای کاری. نسخهٔ فعلی با داده‌های نمونه کار می‌کند و به‌زودی به حساب‌های واقعی متصل می‌شود.' },
        en: { q: 'What is the customer dashboard?', a: 'The dashboard is the Arka customer area: access to courses, consulting requests and workspace reservations. The current version runs on sample data and will connect to real accounts soon.' },
      },
      {
        fa: { q: 'آیا خدمات شما فقط در مشهد ارائه می‌شود؟', a: 'جلسات حضوری در مشهد برگزار می‌شود؛ اما مشاورهٔ آنلاین، دوره‌های آنلاین و محتوای آموزشی در کل کشور در دسترس است.' },
        en: { q: 'Are your services only in Mashhad?', a: 'In-person sessions take place in Mashhad; but online consulting, online courses and learning content are available nationwide.' },
      },
    ],
  },
]
