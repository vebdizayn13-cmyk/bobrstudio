import { Locale } from "@/lib/i18n";

export interface ServiceRow {
  code: string;
  title: string;
  desc: string;
  price: string;
  timeline: string;
  categoryHash: string;
}

export interface TranslationDict {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    portfolio: string;
    pricing: string;
    blog: string;
    cta: string;
    backHome: string;
    backToCases: string;
  };
  hero: {
    eyebrow: string;
    lineMuted: string;
    lineBrightBefore: string;
    lineAccent: string;
    lineBrightAfter: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustLine: string;
    scrollHint: string;
  };
  facts: {
    items: { num: string; text: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    rows: ServiceRow[];
  };
  portfolioPreview: {
    eyebrow: string;
    title: string;
    lead: string;
    allWorksCta: string;
  };
  portfolioPage: {
    eyebrowCount: string;
    eyebrowRest: string;
    title: string;
    subtitle: string;
    aiLabel: string;
    filters: {
      all: string;
      landing: string;
      ecommerce: string;
      ai: string;
      crm: string;
    };
    ctaTitle: string;
    ctaButton: string;
    disclaimer: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    items: { name: string; role: string; text: string; initials: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    fromYouLabel: string;
    steps: { num: string; title: string; desc: string; fromYou: string }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    boxTitle: string;
    footnote: string;
  };
  guarantees: {
    eyebrow: string;
    title: string;
    items: string[];
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { q: string; a: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    bullets: string;
    formTitle: string;
    chips: string[];
    namePlaceholder: string;
    contactPlaceholder: string;
    projectPlaceholder: string;
    submitCta: string;
    submitting: string;
    successTitle: string;
    successText: string;
    errorText: string;
    privacyNote: string;
  };
  casePage: {
    eyebrow: string;
    beforeAfterTitle: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    taskSolutionTitle: string;
    taskHeading: string;
    solutionHeading: string;
    resultsTitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    discussCta: string;
  };
  footer: {
    tagline: string;
    location: string;
    colServices: string;
    colStudio: string;
    colContacts: string;
    rights: string;
  };
  aiWidget: {
    launcherLabel: string;
    title: string;
    status: string;
    welcome: string;
    quickPrompts: string[];
    inputPlaceholder: string;
    send: string;
  };
}

const uk: TranslationDict = {
  meta: {
    title: "BOBR STUDIO — Сайти, інтернет-магазини, AI-асистенти та CRM",
    description:
      "Висококонверсійні лендінги, інтернет-магазини, AI-асистенти та CRM-автоматизації для лідогенерації з реклами. Запуск від 3–7 днів, ціни від €380.",
  },
  nav: {
    services: "Послуги",
    portfolio: "Роботи",
    pricing: "Тарифи",
    blog: "Блог",
    cta: "Безкоштовний аудит",
    backHome: "На головну",
    backToCases: "Усі роботи",
  },
  hero: {
    eyebrow: "Надшвидкі сайти на Next.js",
    lineMuted: "Надшвидкі сайти на Next.js",
    lineBrightBefore: "Google Ads і SEO за 14 днів — ",
    lineAccent: "від $600.",
    lineBrightAfter: "",
    subtitle:
      "Готова зв’язка сайту, SEO та реклами в Google, яка приносить заявки — без конструкторів, повільного WordPress і прихованих доплат.",
    primaryCta: "Отримати безкоштовний експрес-аудит ніші",
    secondaryCta: "Дивитися всі роботи →",
    trustLine:
      "Завантаження < 1 сек · Прозорі пакети від $600 · Фіксована ціна й термін · Оплата 50/50",
    scrollHint: "ГОРТАЙТЕ",
  },
  facts: {
    items: [
      { num: "01", text: "Запуск за 3–7 днів — без місяців очікування" },
      { num: "02", text: "Ціна й термін — письмово до початку" },
      { num: "03", text: "Відповімо протягом години в робочий час" },
      { num: "04", text: "Працюємо з Україною та ЄС, онлайн по всьому світу" },
      { num: "05", text: "Код, домен і доступи — ваші" },
    ],
  },
  services: {
    eyebrow: "02 ПОСЛУГИ",
    title: "Продукти, що окупають рекламу",
    lead: "Запускаємо сайти, магазини, AI-асистенти та CRM без зайвої бюрократії — швидко, прозоро й під ключ.",
    rows: [
      {
        code: "S01",
        title: "Сайти та лендинги",
        desc: "Лендинги під рекламу, що приносять заявки, та швидкі сайти компаній.",
        price: "від €380",
        timeline: "3–7 днів",
        categoryHash: "landing",
      },
      {
        code: "S02",
        title: "Інтернет-магазини",
        desc: "Каталог, фільтри, замовлення в 1 клік, оплата й синхронізація з CRM.",
        price: "від €580",
        timeline: "7–14 днів",
        categoryHash: "ecommerce",
      },
      {
        code: "S03",
        title: "AI-асистенти",
        desc: "Консультують клієнтів на сайті 24/7 кількома мовами та кваліфікують лідів.",
        price: "від €480",
        timeline: "5–10 днів",
        categoryHash: "ai",
      },
      {
        code: "S04",
        title: "CRM з AI",
        desc: "Заявки з сайту, Telegram і Viber в одній воронці без втрачених звернень.",
        price: "від €480",
        timeline: "5–10 днів",
        categoryHash: "crm",
      },
      {
        code: "S05",
        title: "Автоматизації на сайті",
        desc: "Калькулятори, квізи, автосповіщення в Telegram/Viber та webhook-інтеграції.",
        price: "від €190",
        timeline: "2–5 днів",
        categoryHash: "crm",
      },
      {
        code: "S06",
        title: "Дашборди та аналітика",
        desc: "Зрозумілі звіти по заявках, ціні ліда та окупності реклами в реальному часі.",
        price: "від €380",
        timeline: "5–7 днів",
        categoryHash: "crm",
      },
    ],
  },
  portfolioPreview: {
    eyebrow: "03 РОБОТИ",
    title: "Приклади рішень для бізнесу",
    lead: "Кожен кейс побудований навколо конкретного сценарію: від першого кліку з реклами до заявки в Telegram або CRM.",
    allWorksCta: "Дивитися всі роботи →",
  },
  portfolioPage: {
    eyebrowCount: "11 РОБІТ",
    eyebrowRest: "· 4 НАПРЯМКИ",
    title: "Відкрийте будь-яку роботу: усе продумано під конверсію",
    subtitle:
      "Лендінги, інтернет-магазини, AI-асистенти та CRM для компаній в Україні та ЄС. Порівнюйте «Було / Стало» та дивіться результати в цифрах.",
    aiLabel: "РОБИМО З",
    filters: {
      all: "Усі",
      landing: "Сайти та лендинги",
      ecommerce: "Магазини",
      ai: "AI-асистенти",
      crm: "CRM і автоматизація",
    },
    ctaTitle: "Хочете такий самий продукт — під свій бізнес?",
    ctaButton: "Обговорити завдання →",
    disclaimer:
      "Демонстраційні кейси показують архітектуру, швидкість та конверсійні сценарії Bobr Studio. Кожен проєкт адаптуємо під вашу нішу та ринок.",
  },
  reviews: {
    eyebrow: "04 ВІДГУКИ",
    title: "Що кажуть клієнти",
    items: [
      {
        name: "Михайло Волков",
        role: "CEO, Eco-Sphere · Варшава",
        initials: "МВ",
        text: "Зробили не просто гарний лендінг, а робочий інструмент під Google Ads. Конверсія зросла на 45% вже в перший місяць, а ціна ліда впала на 38%.",
      },
      {
        name: "Анна Ковальчук",
        role: "Маркетинг-директорка, Nordic Wood",
        initials: "АК",
        text: "Новий інтернет-магазин вантажиться за секунду, замовлення в 1 клік одразу падають у CRM та Telegram. Усе зробили за 7 днів без жодних затримок.",
      },
      {
        name: "Олександр Мельник",
        role: "Власник, BuildPro · Бровари",
        initials: "ОМ",
        text: "Квіз-калькулятор на сайті подвоїв кількість заявок із реклами. Клієнти приходять уже з розумінням бюджету — менеджерам стало в рази простіше продавати.",
      },
    ],
  },
  process: {
    eyebrow: "05 ЯК ПРАЦЮЄМО",
    title: "Чотири кроки від завдання до запуску",
    fromYouLabel: "ВІД ВАС",
    steps: [
      {
        num: "КРОК 01",
        title: "Розбір",
        desc: "Вивчаємо ваш продукт, рекламу й мету. Пропонуємо оптимальне рішення без зайвих витрат.",
        fromYou: "15 хвилин на розмову або короткий опис у формі.",
      },
      {
        num: "КРОК 02",
        title: "Фіксуємо письмово",
        desc: "Закріплюємо точну суму в €, список блоків, інтеграцій та дату здачі. Оплата 50/50.",
        fromYou: "Підтвердження кошторису та 50% передоплати.",
      },
      {
        num: "КРОК 03",
        title: "Робимо й показуємо",
        desc: "Проєктуємо дизайн, пишемо швидкий код, підключаємо AI, CRM та аналітику. Показуємо проміжний результат.",
        fromYou: "Коментарі та правки — вносимо безкоштовно до приймання.",
      },
      {
        num: "КРОК 04",
        title: "Запускаємо й передаємо",
        desc: "Тестуємо кожну форму на мобільних, підключаємо домен і передаємо всі доступи та вихідний код.",
        fromYou: "Фінальна перевірка та друга частина оплати (50%).",
      },
    ],
  },
  pricing: {
    eyebrow: "06 ВАРТІСТЬ",
    title: "Ціни називаємо одразу й не змінюємо",
    lead: "Нижче — з чого вони починаються. Точну суму й термін назвемо до початку та запишемо в документ.",
    boxTitle: "З чого починаються ціни",
    footnote: "Ціни вказані в € EUR · Оплата 50/50 · Працюємо з компаніями та підприємцями в Україні та ЄС",
  },
  guarantees: {
    eyebrow: "07 ГАРАНТІЇ",
    title: "Без ризиків і прихованих доплат",
    items: [
      "Фіксована ціна й дата запуску письмово до старту",
      "Оплата 50/50: друга половина — лише після приймання",
      "Правки в рамках завдання безкоштовно до фінального затвердження",
      "Код, домен, хостинг і доступи на 100% належать вам",
      "Гарантія на технічні помилки: 3 місяці на лендинг, 6 місяців на решту",
    ],
  },
  faq: {
    eyebrow: "08 ПИТАННЯ",
    title: "Часті запитання",
    lead: "Не знайшли відповідь? Напишіть у Telegram або Viber — відповідаємо протягом години.",
    items: [
      {
        q: "З чого почати, якщо я не знаю, що саме мені потрібно?",
        a: "Просто опишіть вашу нішу й звідки зараз приходять клієнти. За 15 хвилин ми підкажемо, що дасть найшвидший приріст заявок: лендінг, квіз, AI-асистент чи CRM.",
      },
      {
        q: "Чому запуск такий швидкий і вигідний?",
        a: "Ми використовуємо сучасні AI-інструменти на етапах прототипування, верстки та тестів, а інженери контролюють якість, швидкість і конверсію. Ви не переплачуєте за роздутий штат агентства.",
      },
      {
        q: "Як працює оплата 50/50?",
        a: "50% ви вносите перед стартом після узгодження фіксованої вартості та термінів. Решту 50% — коли готовий сайт, AI-асистент або CRM пройдуть вашу перевірку.",
      },
      {
        q: "Як заявки з сайту потраплятимуть до мене?",
        a: "Налаштовуємо миттєві сповіщення в Telegram, Viber, на пошту та прямо у вашу CRM разом із UTM-мітками рекламних кампаній.",
      },
      {
        q: "Чи можу я потім самостійно редагувати сайт або змінити підрядника?",
        a: "Так, 100%. Ви отримуєте чистий код (Next.js / React), усі доступи до домену, хостингу та сервісів — жодної прив’язки до нас.",
      },
    ],
  },
  contact: {
    eyebrow: "09 БЕЗКОШТОВНИЙ АУДИТ",
    title: "Отримайте безкоштовний експрес-аудит ніші та попиту в Google",
    bullets: "Аналіз попиту в Google · Розбір 3 конкурентів · Чіткий кошторис у $ і термін запуску",
    formTitle: "Замовити експрес-аудит",
    chips: ["Лендінг ($600)", "Бізнес-сайт ($1 200)", "Сайт + Google Ads ($2 000)", "Щомісячне ведення", "AI / CRM"],
    namePlaceholder: "Як до вас звертатися",
    contactPlaceholder: "Телефон / Telegram / Viber",
    projectPlaceholder: "Вкажіть вашу нішу, місто або сайт (якщо є) — зробимо аудит попиту в Google",
    submitCta: "Отримати безкоштовний аудит",
    submitting: "Надсилаємо...",
    successTitle: "Запит на аудит отримано!",
    successText: "Дякуємо! Підготуємо експрес-аудит вашої ніші та надішлемо в Telegram / Viber.",
    errorText: "Будь ласка, вкажіть ім’я та контакт для зв’язку.",
    privacyNote: "Натискаючи кнопку, ви погоджуєтеся на зворотний зв’язок щодо вашого проєкту.",
  },
  casePage: {
    eyebrow: "КЕЙС BOBR STUDIO",
    beforeAfterTitle: "Порівняння: було / стало",
    beforeLabel: "БУЛО",
    afterLabel: "СТАЛО · BOBR STUDIO",
    dragHint: "Потягніть повзунок вліво або вправо",
    taskSolutionTitle: "Завдання та рішення",
    taskHeading: "ЗАВДАННЯ",
    solutionHeading: "РІШЕННЯ",
    resultsTitle: "Результати в цифрах",
    ctaTitle: "Хочете такий самий результат для свого бізнесу?",
    ctaSubtitle: "Напишіть нам — за годину назвемо рішення, точну ціну в € та термін запуску.",
    discussCta: "Обговорити завдання →",
  },
  footer: {
    tagline: "Робимо з AI: швидше, точніше й вигідніше для вашої реклами.",
    location: "Бровари, Україна · Працюємо з ЄС онлайн",
    colServices: "Послуги",
    colStudio: "Студія",
    colContacts: "Контакти",
    rights: "Усі права захищено.",
  },
  aiWidget: {
    launcherLabel: "Запитати AI",
    title: "Bobr AI-Консультант",
    status: "Онлайн · відповідає за 3 сек",
    welcome:
      "Привіт! Я AI-асистент Bobr Studio — живий приклад того, як наш чат працює на сайтах клієнтів. Запитайте про ціни в €, терміни або рішення під вашу рекламу.",
    quickPrompts: ["Скільки коштує лендінг?", "Як працює AI-асистент?", "Потрібна CRM + сайт"],
    inputPlaceholder: "Запитайте про ціни, терміни або послуги...",
    send: "Надіслати",
  },
};

const en: TranslationDict = {
  ...uk,
  meta: {
    title: "BOBR STUDIO — Websites, E-commerce, AI Assistants & CRM",
    description:
      "High-conversion landing pages, online stores, 24/7 AI assistants, and CRM automations for ad lead generation. Launch in 3–7 days, from €380.",
  },
  nav: {
    services: "Services",
    portfolio: "Works",
    pricing: "Pricing",
    blog: "Blog",
    cta: "Free Audit",
    backHome: "Back to site",
    backToCases: "All works",
  },
  hero: {
    eyebrow: "Ultra-fast Next.js websites",
    lineMuted: "Ultra-fast Next.js websites",
    lineBrightBefore: "Google Ads & SEO in 14 days — ",
    lineAccent: "from $600.",
    lineBrightAfter: "",
    subtitle:
      "Turnkey website, SEO, and Google Ads setup engineered to bring qualified leads — no slow page builders or hidden fees.",
    primaryCta: "Get free express niche & Google demand audit",
    secondaryCta: "Explore all works →",
    trustLine:
      "Sub-second load < 1s · Clear packages from $600 · Fixed price & deadline · 50/50 payment",
    scrollHint: "SCROLL",
  },
  facts: {
    items: [
      { num: "01", text: "Launch in 3–7 days — no months of waiting" },
      { num: "02", text: "Price & deadline confirmed in writing" },
      { num: "03", text: "We reply within 1 hour during working hours" },
      { num: "04", text: "Working with Ukraine & EU, online worldwide" },
      { num: "05", text: "Code, domain, and all accounts are yours" },
    ],
  },
  services: {
    eyebrow: "02 SERVICES",
    title: "Products that make ads profitable",
    lead: "We ship websites, stores, AI assistants, and CRM pipelines with zero agency fluff — fast, fixed-price, turnkey.",
    rows: [
      {
        code: "S01",
        title: "Websites & Landing Pages",
        desc: "High-converting landing pages for paid ads and fast company websites.",
        price: "from €380",
        timeline: "3–7 days",
        categoryHash: "landing",
      },
      {
        code: "S02",
        title: "Online Stores",
        desc: "Fast catalog, filters, 1-click checkout, payments, and CRM sync.",
        price: "from €580",
        timeline: "7–14 days",
        categoryHash: "ecommerce",
      },
      {
        code: "S03",
        title: "AI Assistants",
        desc: "24/7 multilingual website consultants qualifying leads automatically.",
        price: "from €480",
        timeline: "5–10 days",
        categoryHash: "ai",
      },
      {
        code: "S04",
        title: "CRM with AI",
        desc: "Website, Telegram & Viber leads unified in one pipeline with zero loss.",
        price: "from €480",
        timeline: "5–10 days",
        categoryHash: "crm",
      },
      {
        code: "S05",
        title: "Website Automations",
        desc: "Interactive calculators, quizzes, instant Telegram/Viber alerts & webhooks.",
        price: "from €190",
        timeline: "2–5 days",
        categoryHash: "crm",
      },
      {
        code: "S06",
        title: "Dashboards & Analytics",
        desc: "Clear live reports on leads, CPL, and ad campaign profitability.",
        price: "from €380",
        timeline: "5–7 days",
        categoryHash: "crm",
      },
    ],
  },
  portfolioPreview: {
    eyebrow: "03 WORKS",
    title: "Real business workflows",
    lead: "Every project is built around a concrete conversion path: from ad click to qualified lead in Telegram or CRM.",
    allWorksCta: "View all works →",
  },
  portfolioPage: {
    eyebrowCount: "11 PROJECTS",
    eyebrowRest: "· 4 DIRECTIONS",
    title: "Open any project: built to convert ad traffic",
    subtitle:
      "Landing pages, e-commerce stores, AI assistants, and CRM systems for Ukrainian and EU businesses. Compare Before/After and inspect real metrics.",
    aiLabel: "BUILT WITH",
    filters: {
      all: "All",
      landing: "Websites & Landings",
      ecommerce: "Stores",
      ai: "AI Assistants",
      crm: "CRM & Automation",
    },
    ctaTitle: "Want a similar product for your business?",
    ctaButton: "Discuss your task →",
    disclaimer:
      "Showcase cases demonstrate Bobr Studio's architecture, speed, and conversion flows. Every project is tailored to your niche and market.",
  },
  reviews: {
    eyebrow: "04 REVIEWS",
    title: "What clients say",
    items: [
      {
        name: "Mykhailo Volkov",
        role: "CEO, Eco-Sphere · Warsaw",
        initials: "MV",
        text: "More than a nice landing page — it's a working Google Ads engine. Conversion grew 45% in month one while CPL dropped 38%.",
      },
      {
        name: "Anna Kovalchuk",
        role: "Marketing Director, Nordic Wood",
        initials: "AK",
        text: "Our new store loads in 1.1s and 1-click orders go straight into CRM and Telegram. Delivered in 7 days right on schedule.",
      },
      {
        name: "Oleksandr Melnyk",
        role: "Founder, BuildPro · Brovary",
        initials: "OM",
        text: "The interactive quiz calculator doubled our ad leads. Prospects arrive already knowing the price range.",
      },
    ],
  },
  process: {
    eyebrow: "05 HOW WE WORK",
    title: "Four steps from task to launch",
    fromYouLabel: "FROM YOU",
    steps: [
      {
        num: "STEP 01",
        title: "Discovery",
        desc: "We review your product, ad channels, and goal, proposing the leanest high-ROI setup.",
        fromYou: "15-minute call or a short brief in the form.",
      },
      {
        num: "STEP 02",
        title: "Fixed in writing",
        desc: "Exact € price, scope, integrations, and launch date locked before work starts. 50/50 split.",
        fromYou: "Confirm scope and 50% upfront payment.",
      },
      {
        num: "STEP 03",
        title: "Build & preview",
        desc: "We design, build fast Next.js code, wire AI/CRM & pixels, and share live progress.",
        fromYou: "Feedback — revisions are free until sign-off.",
      },
      {
        num: "STEP 04",
        title: "Launch & handover",
        desc: "Full mobile QA, domain setup, and 100% ownership transfer of code and accounts.",
        fromYou: "Final check and remaining 50% payment.",
      },
    ],
  },
  pricing: {
    eyebrow: "06 PRICING",
    title: "Clear pricing upfront — never changed mid-way",
    lead: "Starting prices below. We confirm the exact € quote and timeline in writing before kickoff.",
    boxTitle: "Where prices start",
    footnote: "Prices in € EUR · 50/50 payment · Working with companies & founders across Ukraine and EU",
  },
  guarantees: {
    eyebrow: "07 GUARANTEES",
    title: "Zero guesswork, zero hidden fees",
    items: [
      "Fixed € price and launch date confirmed in writing",
      "50/50 payment: second half only after your approval",
      "Free revisions within scope until final sign-off",
      "100% ownership of source code, domain & accounts",
      "Bug warranty: 3 months on landings, 6 months on full builds",
    ],
  },
  faq: {
    eyebrow: "08 FAQ",
    title: "Frequently asked questions",
    lead: "Didn't find your answer? Message us on Telegram or Viber — we reply within 1 hour.",
    items: [
      {
        q: "Where do we start if I'm not sure what I need?",
        a: "Tell us your niche and where leads come from today. In 15 minutes we'll recommend the fastest ROI step: landing page, quiz, AI assistant, or CRM.",
      },
      {
        q: "Why is it so fast and affordable?",
        a: "We use modern AI workflows for prototyping, coding, and QA while senior engineers control UX, speed, and conversion — no bloated agency overhead.",
      },
      {
        q: "How does 50/50 payment work?",
        a: "50% upfront once scope and € pricing are fixed in writing, and 50% after you test and approve the finished product.",
      },
      {
        q: "Where do website leads go?",
        a: "Instant delivery to Telegram, Viber, Email, and your CRM with full UTM ad tracking attached.",
      },
      {
        q: "Do I own the source code and accounts?",
        a: "Yes, 100%. Clean Next.js code, domain, hosting, and integrations belong completely to you.",
      },
    ],
  },
  contact: {
    eyebrow: "09 REQUEST",
    title: "Tell us about your task — we'll share the plan, timeline & price",
    bullets: "Fixed price & deadline · Free revisions until approval · 50/50 payment",
    formTitle: "Leave your contact",
    chips: ["Landing Page", "Online Store", "AI Assistant", "CRM", "Automation"],
    namePlaceholder: "Your name",
    contactPlaceholder: "Phone / Telegram / Viber",
    projectPlaceholder: "Briefly about your task (niche, ads, what you want to launch...)",
    submitCta: "Send request",
    submitting: "Sending...",
    successTitle: "Request received!",
    successText: "Thank you! We will reply within 1 hour during working hours.",
    errorText: "Please enter your name and contact details.",
    privacyNote: "By clicking the button, you agree to be contacted regarding your project.",
  },
  casePage: {
    eyebrow: "BOBR STUDIO CASE STUDY",
    beforeAfterTitle: "Comparison: before / after",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER · BOBR STUDIO",
    dragHint: "Drag the handle left or right",
    taskSolutionTitle: "Challenge & solution",
    taskHeading: "CHALLENGE",
    solutionHeading: "SOLUTION",
    resultsTitle: "Results in numbers",
    ctaTitle: "Want similar results for your business?",
    ctaSubtitle: "Message us — within 1 hour we'll outline the solution, fixed € quote, and timeline.",
    discussCta: "Discuss your task →",
  },
  footer: {
    tagline: "Built with AI: faster, sharper, and built to convert paid traffic.",
    location: "Brovary, Ukraine · Serving EU clients online",
    colServices: "Services",
    colStudio: "Studio",
    colContacts: "Contacts",
    rights: "All rights reserved.",
  },
  aiWidget: {
    launcherLabel: "Ask AI",
    title: "Bobr AI Consultant",
    status: "Online · replies in ~3s",
    welcome:
      "Hi! I'm the Bobr Studio AI assistant — a live demo of what we embed on client websites. Ask me about € pricing, timelines, or the right setup for your ads.",
    quickPrompts: ["Landing page pricing?", "How does the AI assistant work?", "I need CRM + website"],
    inputPlaceholder: "Ask about pricing, timelines, or services...",
    send: "Send",
  },
};

const de: TranslationDict = {
  ...en,
  nav: {
    services: "Leistungen",
    portfolio: "Arbeiten",
    pricing: "Preise",
    blog: "Blog",
    cta: "Gratis-Audit",
    backHome: "Zur Website",
    backToCases: "Alle Arbeiten",
  },
  hero: {
    ...en.hero,
    eyebrow: "Webentwicklung für Unternehmen",
    lineMuted: "Zahlen Sie für Ergebnisse, nicht für Wochen voller Routine.",
    lineBrightBefore: "Schneller und ",
    lineAccent: "70%",
    lineBrightAfter: " günstiger.",
    subtitle:
      "Wir entwickeln und starten Websites, die Anfragen bringen — in Tagen statt Monaten.",
    primaryCta: "Projekt besprechen",
    secondaryCta: "Alle Arbeiten ansehen →",
    trustLine: "Konversionsstarke Produkte für Werbung · Landingpage ab €380 · Festpreis · 50/50",
    scrollHint: "SCROLLEN",
  },
  contact: {
    ...en.contact,
    eyebrow: "09 ANFRAGE",
    title: "Erzählen Sie von Ihrer Aufgabe — wir nennen Lösung, Zeit und Preis",
    formTitle: "Kontakt hinterlassen",
    submitCta: "Anfrage senden",
  },
  aiWidget: {
    ...en.aiWidget,
    launcherLabel: "KI fragen",
    title: "Bobr KI-Berater",
  },
};

const pl: TranslationDict = {
  ...en,
  nav: {
    services: "Usługi",
    portfolio: "Realizacje",
    pricing: "Ceny",
    blog: "Blog",
    cta: "Darmowy audyt",
    backHome: "Na stronę",
    backToCases: "Wszystkie prace",
  },
  hero: {
    ...en.hero,
    eyebrow: "Tworzenie stron dla biznesu",
    lineMuted: "Płać za efekt, nie za tygodnie rutyny.",
    lineBrightBefore: "Szybciej i o ",
    lineAccent: "70%",
    lineBrightAfter: " korzystniej.",
    subtitle:
      "Projektujemy i uruchamiamy strony, które generują zapytania — w dni, nie miesiące.",
    primaryCta: "Omów projekt",
    secondaryCta: "Zobacz wszystkie realizacje →",
    trustLine: "Produkty pod reklamy · Landing od €380 · Stała cena i termin · Płatność 50/50",
    scrollHint: "PRZEWIŃ",
  },
  contact: {
    ...en.contact,
    eyebrow: "09 ZGŁOSZENIE",
    title: "Opowiedz o zadaniu — podamy rozwiązanie, termin i cenę",
    formTitle: "Zostaw kontakt",
    submitCta: "Wyślij zgłoszenie",
  },
  aiWidget: {
    ...en.aiWidget,
    launcherLabel: "Zapytaj AI",
    title: "Bobr Konsultant AI",
  },
};

const es: TranslationDict = {
  ...en,
  nav: { ...en.nav, services: "Servicios", portfolio: "Trabajos", pricing: "Precios", cta: "Hablemos" },
  hero: {
    ...en.hero,
    eyebrow: "Desarrollo web para empresas",
    lineMuted: "Paga por resultados, no por semanas de rutina.",
    lineBrightBefore: "Más rápido y ",
    lineAccent: "70%",
    lineBrightAfter: " más rentable.",
    subtitle:
      "Diseñamos y lanzamos webs que generan clientes — en días, no en meses.",
    primaryCta: "Hablar del proyecto",
    secondaryCta: "Ver todos los trabajos →",
  },
};

const fr: TranslationDict = {
  ...en,
  nav: { ...en.nav, services: "Services", portfolio: "Réalisations", pricing: "Tarifs", cta: "Discutons" },
  hero: {
    ...en.hero,
    eyebrow: "Création de sites pour entreprises",
    lineMuted: "Payez pour des résultats, pas pour des semaines de routine.",
    lineBrightBefore: "Plus vite et ",
    lineAccent: "70%",
    lineBrightAfter: " plus avantageux.",
    subtitle:
      "Nous concevons et lançons des sites qui génèrent des demandes — en quelques jours, pas en mois.",
    primaryCta: "Discuter du projet",
    secondaryCta: "Voir toutes les réalisations →",
  },
};

const it: TranslationDict = {
  ...en,
  nav: { ...en.nav, services: "Servizi", portfolio: "Lavori", pricing: "Prezzi", cta: "Parliamone" },
  hero: {
    ...en.hero,
    eyebrow: "Sviluppo siti web per aziende",
    lineMuted: "Paga per i risultati, non per settimane di routine.",
    lineBrightBefore: "Più veloce e ",
    lineAccent: "70%",
    lineBrightAfter: " più conveniente.",
    subtitle:
      "Progettiamo e lanciamo siti che portano richieste — in giorni, non in mesi.",
    primaryCta: "Parla del progetto",
    secondaryCta: "Vedi tutti i lavori →",
  },
};

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  uk,
  en,
  de,
  pl,
  es,
  fr,
  it,
};

export function getTranslations(locale: Locale): TranslationDict {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.uk;
}
