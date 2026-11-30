/**
 * Insights data — real articles from dorhi.ir (full text, bilingual),
 * structured for the article detail template.
 */

export const articleCategories = [
  { id: 'org-dev', fa: 'توسعه سازمانی', en: 'Organizational development' },
  { id: 'productivity', fa: 'بهره‌وری و تفکر سیستمی', en: 'Productivity & systems thinking' },
  { id: 'management', fa: 'مدیریت کسب‌وکار', en: 'Business management' },
  { id: 'general', fa: 'مقالات عمومی', en: 'General articles' },
]

export const articles = [
  {
    slug: 'productivity-in-management',
    cat: 'productivity',
    image: '/images/article-productivity.webp',
    date: { fa: 'مهر ۱۴۰۲', en: 'October 2023' },
    readMinutes: 6,
    fa: {
      title: 'بهره‌وری و مفهوم آن در مدیریت',
      excerpt: 'بهره‌وری سازمانی یک دیدگاه فکری است که سعی دارد وضعیت موجود را به بهترین شکل ممکن بهبود بخشد؛ اما رابطهٔ آن با کارایی و اثربخشی چیست؟',
      intro: 'بهره‌وری سازمانی (Organization Productivity) یک دیدگاه فکری است که سعی بر آن دارد که وضعیت موجود را به بهترین شکل ممکن بهبود ببخشد. با توجه به دیدگاه‌های موجود در مورد این مفهوم، انسان‌ها می‌توانند با تلاش مضاعف، وظایفشان را بهتر از قبل انجام دهند؛ در واقع بهره‌وری یک نگرش عقلایی نسبت به کار و زندگی است که با هدف هوشمندسازی فعالیت‌ها برای رسیدن به زندگی متعالی انجام می‌شود.',
      intro2: 'در سازمان‌ها، منظور از افزایش بهره‌وری کارکنان این است که استفاده از منابع، نیروی انسانی و سایر موارد به حداکثر برسد؛ هدف از این کار، کاهش هزینه‌ها و افزایش رضایت کارمندان، مدیران و مصرف‌کنندگان است.',
      sections: [
        { h: 'مفهوم کارایی و اثربخشی و رابطهٔ آنها با بهره‌وری', p: [
          'اثربخشی (Effectiveness) میزان فعالیت‌های برنامه‌ریزی‌شده و تحقق‌یافته است که با کیفیت انجام کار رابطهٔ مستقیم دارد. یک اثربخشی خوب، انجام امور به بهترین نحو ممکن و رسیدن سازمان به اهداف از پیش تعیین‌شده را به همراه دارد. اثربخشی با توجه به میزان همسو بودن فعالیت‌ها با هدف‌های از پیش تعیین‌شده سنجیده می‌شود؛ بنابراین افزایش اثربخشی به این معناست که فعالیت‌های ما، بیش از گذشته با هدف‌هایمان همسو شده است.',
          'کارایی (Efficiency) در تعریف بهره‌وری دربارهٔ کمیت کارها صحبت می‌کند. کارایی بالا یعنی کار درست را با صرف کم‌ترین میزان منابع در دسترس انجام دهیم؛ البته این صرفه‌جویی در منابع و هزینه‌ها باید به‌گونه‌ای باشد که بر کیفیت و اثرگذاری عملکرد سازمان آسیبی وارد نشود.',
        ] },
        { h: 'تفاوت کارایی و اثربخشی چیست؟', p: [
          'یک سؤال تکراری و کلیشه‌ای که همیشه در مباحث مدیریت مطرح می‌شود، این است: تفاوت کارایی و اثربخشی چیست؟ اکثراً جوابی که افراد به این سؤال می‌دهند این است: کارایی یعنی انجام‌دادن درستِ کار و اثربخشی یعنی انجام دادن کارِ درست. اما اگر به توضیحات مطرح‌شده توجه کرده باشید، حتماً به این نتیجه خواهید رسید که اصل این سؤال، چندان معنا و مفهومی ندارد؛ به‌طور کلی کارایی و اثربخشی دو مفهوم جدا از هم هستند و نمی‌توان آن‌ها را با هم سنجید.',
          'کارایی به مفاهیمی که در مهندسی وجود دارد نزدیک‌تر است و در موارد بسیاری می‌توان آن را به شکل کمی سنجید؛ اما اثربخشی، نیازمند تعیین جهت است و بسیار بنیادی‌تر می‌باشد.',
        ] },
        { h: 'انواع شاخص‌های سنجش بهره‌وری', p: [
          'روش‌های مختلفی برای محاسبهٔ میزان بهره‌وری در سازمان وجود دارد؛ این روش‌ها بهره‌وری را در قسمت‌های مختلف سازمان بررسی می‌کنند.',
        ], list: [
          'بازگشت سرمایه: گاهی نرخ بازگشت سرمایه نشان می‌دهد بهره‌وری کنونی سازمان روند نزولی داشته، اما بررسی بلندمدت این نرخ نشان می‌دهد بهره‌وری روند صعودی داشته است.',
          'بهره‌وری فرایندها: برای سنجش این مفهوم باید میزان کارایی و اثربخشی هر فرایند موجود در کسب‌وکار بررسی شود.',
          'بهره‌وری در عملکرد: معمولاً اکثر منابع و هزینه‌های سازمان برای عملکرد آن صرف می‌شود؛ به همین دلیل باید بهینه باشد تا بهره‌وری سازمان افزایش پیدا کند.',
          'بهره‌وری منابع انسانی: مدیران باید بسنجند کارایی و اثربخشی کارکنان در طول یک روز کاری یا حتی یک ساعت چقدر است و عوامل اثرگذار بر آن را بررسی کنند.',
          'بهره‌وری مالی: مدیران باید بررسی کنند چه مقدار از درآمد شرکت برای هزینه‌ها صرف می‌شود و نسبت هزینه به خروجی چقدر است.',
        ] },
      ],
      author: { name: 'مهندس علی درحی', role: 'بنیان‌گذار و مدیرعامل چابک‌سازان آرکا' },
      tags: ['بهره‌وری', 'مدیریت', 'کارایی', 'اثربخشی'],
    },
    en: {
      title: 'Productivity and Its Meaning in Management',
      excerpt: 'Organizational productivity is a way of thinking that seeks to improve the current state in the best possible way — but what is its relationship with efficiency and effectiveness?',
      intro: 'Organizational productivity is a mindset that strives to improve the current state in the best possible way. Given the existing views on the concept, people can perform their tasks better than before through redoubled effort; productivity is, in fact, a rational attitude toward work and life — aimed at making activities smarter in pursuit of a fulfilled life.',
      intro2: 'In organizations, raising employee productivity means maximizing the use of resources, human power and everything else — with the goals of cutting costs and increasing the satisfaction of employees, managers and consumers.',
      sections: [
        { h: 'Efficiency, effectiveness and their relation to productivity', p: [
          'Effectiveness is the degree to which planned activities are realized; it relates directly to the quality of execution. Good effectiveness means things are done in the best possible manner and the organization reaches its predefined goals. Effectiveness is measured by how aligned activities are with predefined objectives — so higher effectiveness means our activities are more aligned with our goals than before.',
          'Efficiency, in defining productivity, concerns the quantity side of work. High efficiency means doing the right work with the fewest available resources — provided that this economy of resources and cost does not damage the quality and impact of the organization’s performance.',
        ] },
        { h: 'What is the difference between efficiency and effectiveness?', p: [
          'A recurring, clichéd question in management discussions: what is the difference between efficiency and effectiveness? Most people answer: efficiency is doing the work right; effectiveness is doing the right work. But if you paid attention to the explanations above, you will conclude that the question itself hardly makes sense: efficiency and effectiveness are two separate concepts and cannot be weighed against each other.',
          'Efficiency is closer to engineering notions and can often be measured quantitatively; effectiveness, however, requires setting a direction and is far more fundamental.',
        ] },
        { h: 'Types of productivity measurement indicators', p: [
          'There are various methods for calculating productivity in an organization; these methods examine productivity in different parts of the organization.',
        ], list: [
          'Return on investment: sometimes ROI suggests current productivity is declining, while a long-term view of the same rate shows productivity on an upward path.',
          'Process productivity: to measure this, the efficiency and effectiveness of every process in the business must be examined.',
          'Performance productivity: most of an organization’s resources and costs go into its operations, so they must be optimized for productivity to rise.',
          'Human-resource productivity: managers must measure employees’ efficiency and effectiveness over a workday — or even an hour — and examine the factors that influence them.',
          'Financial productivity: managers must examine how much of the company’s revenue goes to expenses, and what the cost-to-output ratio is.',
        ] },
      ],
      author: { name: 'Eng. Ali Dorahi', role: 'Founder & CEO, Chabok Sazan Arka' },
      tags: ['Productivity', 'Management', 'Efficiency', 'Effectiveness'],
    },
  },
  {
    slug: 'organizational-motivation',
    cat: 'org-dev',
    image: '/images/article-motivation.webp',
    date: { fa: 'مهر ۱۴۰۲', en: 'October 2023' },
    readMinutes: 6,
    fa: {
      title: 'راه‌کارهای افزایش انگیزهٔ سازمانی',
      excerpt: 'ایجاد انگیزه و افزایش عملکرد به شما کمک می‌کند از حداکثر پتانسیلی که هزینه آن را پرداخت کرده‌اید استفاده کنید؛ منظور، توانایی منابع انسانی مجموعه است.',
      intro: 'ایجاد انگیزه و افزایش عملکرد به شما کمک می‌کند از حداکثر پتانسیلی که هزینه آن را پرداخت کرده‌اید، استفاده کنید. منظور از این پتانسیل، توانایی منابع انسانی مجموعه است. به یاد داشته باشید که برای عملکرد بهتر نیروی انسانی، آن‌ها علاوه بر شرایط کاری خوب، باید از نظر روانی نیز تغذیه شوند.',
      intro2: 'در این مقاله اصول و روش‌های ایجاد انگیزه در کارکنان را بررسی کرده‌ایم.',
      sections: [
        { h: 'نشانه‌های انگیزهٔ بالا در کارکنان', p: [], list: [
          'تعهد به نتایج و مسئولیت کارها',
          'شایعه‌پراکنی در سازمان خیلی کم است',
          'جابه‌جایی و ترک کار کارکنان بسیار پایین است',
          'خلاقیت و قوهٔ ابتکار در حل مسائل و محیطی پویا وجود دارد',
          'همکاری بین افراد در سطح عالی وجود دارد',
          'کارکنان بهترین خدمات را عرضه می‌کنند',
        ] },
        { h: 'اصول ایجاد انگیزه در کارکنان', p: [
          'اصول ایجاد انگیزه در کارکنان یکی از مهم‌ترین مفاهیمی است که مدیران برای رشد سازمان خود باید با آن آشنا شده و از نحوهٔ استفاده از این عوامل در سازمان خود آگاه باشند. مدیران با به‌کارگیری اصول ایجاد انگیزه می‌توانند کارایی کارکنان خود را افزایش داده و علاقه به انجام وظایف شغلی و در نهایت رشد سازمان را ایجاد کنند.',
        ], items: [
          { title: '۱. ایجاد امنیت شغلی', desc: 'زمانی‌که کارمندان یک سازمان هیچ نگرانی برای از دست دادن شغل خود نداشته باشند، با علاقه و اشتیاق بیشتری تلاش می‌کنند تا وظایف و مسئولیت‌های خود را انجام دهند.' },
          { title: '۲. تعامل و ارتباط درست بین مدیر و کارمند', desc: 'دوست داشتن مدیر و سازمان یکی از مهم‌ترین اصول ایجاد انگیزه است. رفع نیاز ارتباطات اجتماعی می‌تواند به صورت فردی و جمعی انگیزه ایجاد کند؛ زمانی که کار گروهی انجام شود و مدیر در فرآیند پروژه در کنار کارکنان باشد، کارکنان انگیزهٔ بیشتری پیدا می‌کنند و با کارایی بالاتری کار می‌کنند.' },
          { title: '۳. ایجاد بستری برای پیشرفت', desc: 'هر سازمانی که بستری برای ارتقاء و پیشرفت شغلی داشته باشد، انگیزهٔ کارکنان برای دستیابی به موفقیت شغلی افزایش می‌یابد.' },
          { title: '۴. صداقت و جلب اعتماد کارکنان', desc: 'صداقت در رفتار و گفتار مدیران و اجتناب از دروغ باعث جلب اعتماد کارکنان سازمان خواهد شد؛ این مسئله برای کارمندان لذت‌بخش‌تر است و تأثیر بسزایی بر انگیزهٔ آنان می‌گذارد.' },
        ],
        note: 'نکته: ارتباط دوستانه و همراهی اعضای مختلف یک سازمان با یکدیگر، مهم‌ترین علت ایجاد وفاداری در کارمندان است.' },
        { h: 'نتایج مثبت ایجاد انگیزه در کارمندان', p: [
          'از جمله مزایایی که مدیران می‌توانند با به‌کارگیری راهکارهای افزایش انگیزه ایجاد کنند، موارد زیر است:',
        ], list: [
          'علاقهٔ کارمندان و توجه آن‌ها به کارهایی که در شرکت انجام می‌دهند بیشتر می‌شود و بازدهی سازمان افزایش می‌یابد.',
          'با فراهم‌شدن بستر آموزشی برای کارمندان، یادگیری مهارت‌های شغلی به‌نحو احسن انجام می‌شود و سطح کیفی خدمات افزایش می‌یابد.',
          'داشتن انگیزه باعث به‌وجودآمدن خلاقیت در کارکنان می‌شود؛ در نتیجه می‌توانند از ابتکارات خود در دستیابی سریع‌تر به اهداف شرکت استفاده کنند.',
          'هرگونه حاشیه و سنگ‌اندازی از جانب افراد مختلف از مجموعه دور می‌شود و کارکنان تنها به افزایش راندمان کارشان فکر می‌کنند؛ رفتار و برخورد کارمندان در ارتباط با یکدیگر و مدیر بهبود می‌یابد.',
        ] },
      ],
      author: { name: 'مهندس علی درحی', role: 'بنیان‌گذار و مدیرعامل چابک‌سازان آرکا' },
      tags: ['انگیزه', 'توسعه سازمانی', 'منابع انسانی'],
    },
    en: {
      title: 'Ways to Increase Organizational Motivation',
      excerpt: 'Creating motivation and improving performance helps you use the full potential you have already paid for — the capability of your human resources.',
      intro: 'Creating motivation and raising performance helps you make the most of the potential you have already paid for — the capability of your organization’s human resources. Remember that for better performance, people need more than good working conditions; they must also be nourished psychologically.',
      intro2: 'In this article we examine the principles and methods of creating motivation in employees.',
      sections: [
        { h: 'Signs of high employee motivation', p: [], list: [
          'Commitment to results and to responsibility for the work',
          'Very little rumor-mongering in the organization',
          'Very low employee turnover and resignation',
          'Creativity and initiative in problem-solving, in a dynamic environment',
          'Collaboration among people at a high level',
          'Employees delivering their best service',
        ] },
        { h: 'Principles of creating motivation', p: [
          'The principles of creating motivation are among the most important concepts managers must understand in order to grow their organization. By applying these principles, managers can raise employees’ efficiency and their enthusiasm for their duties — and ultimately grow the organization.',
        ], items: [
          { title: '1. Job security', desc: 'When employees have no fear of losing their job, they try with far more interest and enthusiasm to fulfill their duties and responsibilities.' },
          { title: '2. Healthy manager–employee interaction', desc: 'Liking the manager and the organization is one of the most important motivational principles. Meeting the need for social connection motivates both individually and collectively; when work is done as a team and the manager stands beside employees in the project, motivation — and efficiency — rise together.' },
          { title: '3. A path to advancement', desc: 'An organization that provides a platform for professional growth increases employees’ motivation to reach career success.' },
          { title: '4. Honesty and earning trust', desc: 'Honesty in managers’ words and behavior, and avoiding lies, wins employees’ trust; it makes work more satisfying for them and strongly affects their motivation.' },
        ],
        note: 'Note: friendly relations and mutual support among the members of an organization are the single most important cause of employee loyalty.' },
        { h: 'Positive results of motivated employees', p: [
          'Among the benefits managers can create by applying motivational solutions:',
        ], list: [
          'Employees’ interest in and attention to their company work grows, and organizational output rises.',
          'With an educational foundation in place, job skills are learned properly and the quality of services improves.',
          'Motivation breeds creativity in employees, who can then use their initiative to reach company goals faster.',
          'Factionalism and sabotage by individuals disappears; employees focus purely on raising their work rate, and mutual behavior — with each other and with managers — improves.',
        ] },
      ],
      author: { name: 'Eng. Ali Dorahi', role: 'Founder & CEO, Chabok Sazan Arka' },
      tags: ['Motivation', 'Organizational development', 'Human resources'],
    },
  },
  {
    slug: 'systems-thinking',
    cat: 'productivity',
    image: '/images/article-systems.webp',
    date: { fa: 'مهر ۱۴۰۲', en: 'October 2023' },
    readMinutes: 6,
    fa: {
      title: 'تفکر سیستمی و اهمیت آن',
      excerpt: 'امروزه یکی از مشکلات اساسی جامعهٔ ما، دید کوتاه‌مدت و جزئی‌نگر به مسائل است؛ تفکر سیستمی می‌تواند این مشکل را حل کند.',
      intro: 'امروزه یکی از مشکلات اساسی جامعهٔ ما، دید کوتاه‌مدت و جزئی‌نگر به مسائل اطراف است؛ اما تفکر سیستمی می‌تواند این مشکل را حل کرده و باعث نگاه جامع‌تر ما به برخی مسائل گردد. این مبحث نه‌تنها در سازمان‌های بزرگ می‌تواند به ما کمک کند، بلکه در بسیاری از کسب‌وکارهای کوچک و حتی محیط خانواده هم حرف‌هایی مهم و کاربردی برای گفتن دارد.',
      intro2: 'در تفکر سیستمی (Systematic Thinking) مهم است که شما به جزئیات حساس باشید و تفاوت دیدگاه‌ها و نگرش‌ها را مد نظر قرار دهید؛ اما از سوی دیگر، بسیار اهمیت دارد که در دام بحث‌های غیرسازنده گرفتار نشده و قادر باشید با عبور از آن‌ها، به یادگیری بخش‌های کاربردی و مهم نگرش سیستمی مشغول شوید.',
      sections: [
        { h: 'تفکر سیستمی چیست؟', p: [
          'تفکر سیستمی یک ابزار تشخیصی است که به افراد قبل از اقدام به هر کاری، در ارزیابی مشکلات کمک می‌کند. در حقیقت این ابزار، یاری‌دهندهٔ شما پیش از گرفتن تصمیم نهایی برای هر عمل است و کمک می‌کند تا از سطح پایین دانش خود دور بمانید.',
        ] },
        { h: 'سیستم چیست؟', p: [
          'در یک سطح اساسی، سیستم مجموعه‌ای از قطعات به‌هم‌وابسته یا وابسته به یکدیگر است که یک کل واحد را تشکیل می‌دهد. این قسمت‌های متقابل باید تعامل داشته باشند؛ در غیر این صورت بخشی از یک سیستم نخواهند بود.',
        ] },
        { h: 'چرا باید تفکر سیستمی داشته باشیم؟', p: [
          'تفکر سیستمی دامنهٔ انتخاب‌های موجود برای حل مسئله را با توسعه و بهبود تفکر گسترش می‌دهد و به ما برای حل مشکلات به روش‌های جدید و متفاوت کمک می‌کند. در عین حال، اصول تفکر سیستمی ما را آگاه می‌کند که هر راه‌حلی که انتخاب می‌کنیم چه تأثیری بر بخش‌های دیگر سیستم می‌گذارد. با پیش‌بینی تأثیر هر رفتار و تصمیم، می‌توانیم تبعات منفی آن را به حداقل ممکن برسانیم.',
        ] },
        { h: 'اهمیت و نقش تفکر سیستمی در سازمان', p: [], items: [
          { title: 'مبدل‌سازی شکست به ابزاری کارآمد', desc: 'گسترده‌ترین شعارهای تفکر سیستمی در سازمان در حوزهٔ شکست است. شکست در این رویکرد زمینهٔ موفقیت، تجربه و تصمیم‌گیری مناسب را به وجود می‌آورد. با تفکر سیستمی درک می‌کنیم که شکست مختص سازمان نیست؛ بلکه سیستم حاکم بر سازمان به‌صورت موقت از فعالیت خارج شده است.' },
          { title: 'شناسایی تعاملات میان اعضای سازمان', desc: 'در بعضی از سازمان‌ها کارکنان در خصوص رفع مشکل به بن‌بست می‌رسند. رویکرد سیستمی کمک می‌کند تا منابع انسانی سازمان، پویا بودن و وابستگی مسائل مختلف را متوجه شوند. در سبک تفکر سیستمی، ابزارهای مناسب برای خلاقیت، بهره‌وری و ادغام در محیط کار ارائه می‌گردد.' },
          { title: 'بهینه‌سازی سازمان', desc: 'بهینه‌سازی فرایندهای کارکردی سازمان مستلزم آگاهی از تعامل کارمندان و نحوهٔ فعالیت سیستم کسب‌وکار است. تفکر سیستمی در سازمان باعث می‌شود گام‌های غیرضروری حذف گردیده و از مسیر مستقیم به سمت موفقیت گام برداریم؛ در طی این فرایند نوعی بهینه‌سازی در زمان و سرمایهٔ سازمان شکل می‌گیرد.' },
        ] },
      ],
      author: { name: 'مهندس علی درحی', role: 'بنیان‌گذار و مدیرعامل چابک‌سازان آرکا' },
      tags: ['تفکر سیستمی', 'مدیریت', 'بهینه‌سازی'],
    },
    en: {
      title: 'Systems Thinking and Why It Matters',
      excerpt: 'One of our society’s essential problems today is a short-term, fragmentary view of issues; systems thinking can solve it.',
      intro: 'One of the fundamental problems of our society today is a short-term, fragmentary view of the issues around us; systems thinking can solve this problem and bring a more holistic view to certain matters. This discipline helps not only in large organizations but also in many small businesses — and even in family life — with important, practical things to say.',
      intro2: 'In systems thinking it matters that you stay sensitive to detail and consider differences of viewpoint; yet it is equally important not to get trapped in unconstructive debates — to move past them and learn the practical, essential parts of the systemic mindset.',
      sections: [
        { h: 'What is systems thinking?', p: [
          'Systems thinking is a diagnostic tool that helps people assess problems before taking any action. It is, in truth, an aid before you make any final decision — and it helps you stay away from the lower levels of your own knowledge.',
        ] },
        { h: 'What is a system?', p: [
          'At a basic level, a system is a set of interrelated or interdependent parts forming a unified whole. These interacting parts must interact — otherwise they are not part of a system.',
        ] },
        { h: 'Why should we think in systems?', p: [
          'Systems thinking expands the range of options for problem-solving by developing and improving our thinking, helping us approach problems in new and different ways. At the same time, its principles make us aware of the impact every chosen solution has on the other parts of the system. By predicting the effect of each behavior and decision, we can minimize its negative consequences.',
        ] },
        { h: 'The role of systems thinking in the organization', p: [], items: [
          { title: 'Turning failure into a working tool', desc: 'The widest-spread mottoes of systems thinking concern failure. In this approach, failure creates the ground for success, experience and better decisions. With systems thinking we understand that failure does not belong to the organization; rather, the system governing it has temporarily gone out of operation.' },
          { title: 'Recognizing interactions among members', desc: 'In some organizations employees hit dead ends in solving problems. The systemic approach helps human resources realize how dynamic and interdependent different issues are. Systems thinking provides suitable tools for creativity, productivity and integration at work.' },
          { title: 'Organizational optimization', desc: 'Optimizing an organization’s working processes requires awareness of employee interactions and how the business system operates. Systems thinking removes unnecessary steps so we can walk the direct path to success — and in the process, a kind of optimization of the organization’s time and capital takes shape.' },
        ] },
      ],
      author: { name: 'Eng. Ali Dorahi', role: 'Founder & CEO, Chabok Sazan Arka' },
      tags: ['Systems thinking', 'Management', 'Optimization'],
    },
  },
]
