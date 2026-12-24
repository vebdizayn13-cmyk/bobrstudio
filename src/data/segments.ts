import { Locale } from "@/lib/i18n";

export type ServiceSegmentSlug = "business" | "redesign" | "landing" | "ecommerce";

export interface LocalizedSegment {
  shortTitle: string;
  audienceTag: string;
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  headlineBright: string;
  headlineAccent: string;
  subheadline: string;
  priceBadge: string;
  timelineBadge: string;
  ctaLabel: string;
  painTitle: string;
  pains: string[];
  solutionTitle: string;
  solutions: string[];
  deliverables: { title: string; desc: string }[];
  relatedCaseSlugs: string[];
}

export interface ServiceSegment {
  slug: ServiceSegmentSlug;
  number: string;
  uk: LocalizedSegment;
  en: LocalizedSegment;
}

export const SERVICE_SEGMENTS: ServiceSegment[] = [
  {
    slug: "business",
    number: "01",
    uk: {
      shortTitle: "Сайт для локального бізнесу",
      audienceTag: "Салони · Клініки · СТО · Ремонти · Послуги",
      eyebrow: "ДЛЯ ЛОКАЛЬНОГО БІЗНЕСУ",
      headline: "Втомилися залежати від Instagram? Клієнти з Google за 14 днів.",
      headlineMuted: "Втомилися залежати від Instagram?",
      headlineBright: "Клієнти з Google за ",
      headlineAccent: "14 днів.",
      subheadline:
        "Коли людині терміново потрібен майстер, клініка, СТО чи салон — вона йде в Google. Запустимо надшвидкий сайт на Next.js + зв’язку під Google Ads, яка щодня приводить готових до замовлення клієнтів.",
      priceBadge: "від $1 200",
      timelineBadge: "10–14 днів",
      ctaLabel: "Отримати безкоштовний аудит попиту в Google",
      painTitle: "Чому одного Instagram вже недостатньо",
      pains: [
        "Охоплення падають, а клієнти в діректі часто просто «запитують ціну» і зникають",
        "Гарячі клієнти з Google Пошуку та Google Maps ідуть прямо до ваших конкурентів",
        "Без сайту неможливо запустити ефективний Google Ads та збирати системну базу в CRM",
      ],
      solutionTitle: "Що ви отримаєте за 14 днів",
      solutions: [
        "Надшвидкий сайт на Next.js (< 1 сек), оптимізований під мобільний пошук Google",
        "Чіткий прайс, кейси, відгуки та миттєвий запис у Telegram / Viber в 1 клік",
        "Готова технічна база під Google Ads, Google Maps та локальне SEO по вашому місту",
      ],
      deliverables: [
        { title: "Аналіз попиту й конкурентів", desc: "Показуємо, скільки людей у вашому місті шукають вашу послугу щомісяця." },
        { title: "Дизайн і тексти під конверсію", desc: "Без води: сильний офер, зрозумілі ціни, довіра та швидкий запис." },
        { title: "Заявки в Telegram / Viber", desc: "Кожне звернення миттєво прилітає менеджеру з назвою послуги та UTM-міткою." },
        { title: "Підготовка до Google Ads і SEO", desc: "Чистий код, sitemap.xml, OpenGraph та підключена аналітика GA4." },
      ],
      relatedCaseSlugs: ["dobrodent", "sto-ucar-obsidian", "master-in-brovary"],
    },
    en: {
      shortTitle: "Local Business Website",
      audienceTag: "Clinics · Salons · Auto Service · Local Services",
      eyebrow: "FOR LOCAL BUSINESSES",
      headline: "Tired of relying on Instagram? Get Google clients in 14 days.",
      headlineMuted: "Tired of relying on Instagram?",
      headlineBright: "Google clients in ",
      headlineAccent: "14 days.",
      subheadline:
        "When people urgently need a clinic, repair, or local service, they search Google. We launch a sub-second Next.js site wired for Google Ads and local SEO.",
      priceBadge: "from $1,200",
      timelineBadge: "10–14 days",
      ctaLabel: "Get free Google demand audit",
      painTitle: "Why Instagram alone caps your growth",
      pains: [
        "Organic reach drops while DM inquiries mostly browse without booking",
        "High-intent Google Search & Maps customers go straight to competitors",
        "Without a fast website you cannot run profitable Google Search Ads",
      ],
      solutionTitle: "What you launch in 14 days",
      solutions: [
        "Sub-second Next.js website (< 1s load) engineered for mobile Google searches",
        "Transparent pricing, trust proof, and 1-tap Telegram / Viber booking",
        "Ready-to-scale structure for Google Ads and local city SEO",
      ],
      deliverables: [
        { title: "Local demand & competitor audit", desc: "Clear breakdown of monthly Google search volume in your city." },
        { title: "Conversion copy & UI", desc: "Clear offer, pricing transparency, and frictionless mobile booking." },
        { title: "Instant Telegram / Viber leads", desc: "Every lead lands instantly with service details and UTM tracking." },
        { title: "Google Ads & SEO foundation", desc: "Clean Next.js code, sitemap.xml, OpenGraph, and GA4 events." },
      ],
      relatedCaseSlugs: ["dobrodent", "sto-ucar-obsidian", "master-in-brovary"],
    },
  },
  {
    slug: "redesign",
    number: "02",
    uk: {
      shortTitle: "Редизайн старого сайту",
      audienceTag: "Повільний WordPress · Tilda · Застарілий сайт без заявок",
      eyebrow: "РЕДИЗАЙН ТА ПЕРЕЇЗД НА NEXT.JS",
      headline: "Старий сайт не продає? Переїзд на Next.js без втрати SEO.",
      headlineMuted: "Старий сайт не продає?",
      headlineBright: "Переїзд на Next.js ",
      headlineAccent: "без втрати SEO.",
      subheadline:
        "Бізнес щомісяця втрачає до 40% рекламного бюджету через повільний WordPress/Elementor та незручну мобільну версію. Оновимо дизайн, прискоримо сайт до < 1 сек і збережемо всі позиції в Google.",
      priceBadge: "від $1 200",
      timelineBadge: "10–14 днів",
      ctaLabel: "Замовити безкоштовний аудит втрат сайту",
      painTitle: "Скільки грошей «з’їдає» старий сайт",
      pains: [
        "Завантаження 4–6 секунд на телефоні — половина кліків із Google Ads закривають вкладку",
        "Постійні конфлікти плагінів WordPress, зламані форми й витрати на програмістів",
        "Застарілий дизайн знижує довіру та змушує клієнта обирати дорожчих конкурентів",
      ],
      solutionTitle: "Як проходить безпечний переїзд",
      solutions: [
        "Безкоштовний аудит поточного сайту: показуємо точні точки втрати заявок",
        "Зберігаємо всі URL, мета-теги й налаштовуємо 301-редиректи — без просідання SEO",
        "Новий сучасний дизайн на Next.js, завантаження < 1 сек і ріст конверсії на 30–60%",
      ],
      deliverables: [
        { title: "Аудит швидкості та UX-втрат", desc: "Розбираємо ваш старий сайт і фіксуємо, чому відвідувачі не залишають заявку." },
        { title: "Збереження SEO-структури", desc: "Переносимо контент, заголовки, мета-теги та налаштовуємо коректні редиректи." },
        { title: "Нова конверсійна архітектура", desc: "Оновлений перший екран, зрозумілі тарифи, сильний лід-магніт і швидкі форми." },
        { title: "100% ваш код на GitHub + Vercel", desc: "Ніяких важких плагінів і щомісячних платформ — стабільна робота 24/7." },
      ],
      relatedCaseSlugs: ["kvartal-finansiv", "olvia-fortuna", "bravis-just"],
    },
    en: {
      shortTitle: "Website Redesign",
      audienceTag: "Slow WordPress · Tilda · Outdated site with low leads",
      eyebrow: "REDESIGN & NEXT.JS MIGRATION",
      headline: "Old website not converting? Migrate to Next.js without losing SEO.",
      headlineMuted: "Old website not converting?",
      headlineBright: "Fast Next.js ",
      headlineAccent: "without losing SEO.",
      subheadline:
        "Slow WordPress/Elementor pages silently waste up to 40% of ad spend. We modernize your UX, accelerate loads under 1 second, and protect your Google rankings.",
      priceBadge: "from $1,200",
      timelineBadge: "10–14 days",
      ctaLabel: "Get free conversion leak audit",
      painTitle: "What an outdated site costs you every month",
      pains: [
        "4–6 second mobile loads cause half of paid clicks to bounce immediately",
        "Fragile WordPress plugin updates break forms and burn support budgets",
        "Dated visuals undermine trust compared to sharper competitors",
      ],
      solutionTitle: "Zero-risk migration process",
      solutions: [
        "Free audit pinpointing exactly where your current site loses leads",
        "Full URL & metadata preservation with clean 301 redirects for SEO safety",
        "Modern Next.js build loading < 1s with 30–60% higher conversion potential",
      ],
      deliverables: [
        { title: "UX & speed leak audit", desc: "Clear report showing why current visitors leave without inquiring." },
        { title: "SEO-safe migration", desc: "Preserved URLs, meta tags, sitemap.xml, and clean redirects." },
        { title: "Modern conversion UX", desc: "Refreshed hero, transparent packages, and instant messenger CTAs." },
        { title: "Clean GitHub + Vercel ownership", desc: "Zero bloated plugins — fast, secure 24/7 hosting." },
      ],
      relatedCaseSlugs: ["kvartal-finansiv", "olvia-fortuna", "bravis-just"],
    },
  },
  {
    slug: "landing",
    number: "03",
    uk: {
      shortTitle: "Швидкий лендінг на старті",
      audienceTag: "Експерти · Нові проєкти · Тест нової ніші",
      eyebrow: "ЛЕНДІНГ ПІД РЕКЛАМУ ЗА 7–10 ДНІВ",
      headline: "Швидкий лендінг під рекламу. Запуск за 7–10 днів — від $600.",
      headlineMuted: "Швидкий лендінг під рекламу.",
      headlineBright: "Запуск за 7–10 днів — ",
      headlineAccent: "від $600.",
      subheadline:
        "Не витрачайте місяці на складний сайт, поки не протестували попит. Зробимо сфокусований, надшвидкий лендінг на Next.js від $600, готовий приймати трафік із Google і Meta Ads.",
      priceBadge: "від $600",
      timelineBadge: "7–10 днів",
      ctaLabel: "Отримати план запуску лендінгу",
      painTitle: "Типові помилки при запуску нової ніші",
      pains: [
        "Запуск реклами на сирий конструктор без нормального оферу «зливає» бюджет за тиждень",
        "Розробка тягнеться 2 місяці, поки конкуренти вже забирають клієнтів",
        "Незрозуміло, чи окупляться вкладення — немає аналітики та UTM-міток",
      ],
      solutionTitle: "Швидкий і прозорий старт від $600",
      solutions: [
        "Вивчаємо вашу нішу й конкурентів та пишемо конкретні продаючі тексти",
        "Швидкий лендінг на Next.js (< 1 сек) з ідеальною мобільною версією",
        "Підключаємо GA4, Meta Pixel і миттєву відправку заявок у Telegram / Viber",
      ],
      deliverables: [
        { title: "Дослідження ніші та офер", desc: "Формуємо сильну пропозицію, яка виділяє вас серед конкурентів." },
        { title: "Адаптивний лендінг на Next.js", desc: "Чистий сучасний дизайн без важких шаблонів і конструкторів." },
        { title: "Аналітика й пікселі", desc: "Налаштовані цілі конверсії для швидкої оптимізації реклами." },
        { title: "Фіксована ціна й оплата 50/50", desc: "Точна вартість до старту — жодних несподіваних доплат." },
      ],
      relatedCaseSlugs: ["v2-solutions", "lighthouse-realtor", "soul-space-design"],
    },
    en: {
      shortTitle: "Fast Launch Landing Page",
      audienceTag: "Experts · New Projects · Testing a Niche",
      eyebrow: "AD-READY LANDING IN 7–10 DAYS",
      headline: "Fast landing page for ads. Launch in 7–10 days — from $600.",
      headlineMuted: "Fast landing page for ads.",
      headlineBright: "Launch in 7–10 days — ",
      headlineAccent: "from $600.",
      subheadline:
        "Don't spend months building a massive site before validating demand. Launch a sub-second Next.js landing page from $600 ready for Google & Meta Ads.",
      priceBadge: "from $600",
      timelineBadge: "7–10 days",
      ctaLabel: "Get landing launch plan",
      painTitle: "Common traps when launching a new offer",
      pains: [
        "Sending paid ads to a slow template burns budget in days",
        "Projects drag on for months while demand shifts",
        "No conversion tracking or UTM attribution",
      ],
      solutionTitle: "Lean, fixed-price launch from $600",
      solutions: [
        "Niche & competitor research plus sharp conversion copywriting",
        "Sub-second Next.js landing page built mobile-first",
        "GA4, Meta Pixel, and instant Telegram/Viber lead delivery",
      ],
      deliverables: [
        { title: "Niche research & offer", desc: "Clear positioning that stands out in ad auctions." },
        { title: "Fast Next.js landing", desc: "Custom editorial design with < 1s load speed." },
        { title: "Tracking & pixels", desc: "Conversion events wired for Google & Meta Ads." },
        { title: "Fixed quote & 50/50 split", desc: "Locked price and deadline before work begins." },
      ],
      relatedCaseSlugs: ["v2-solutions", "lighthouse-realtor", "soul-space-design"],
    },
  },
  {
    slug: "ecommerce",
    number: "04",
    uk: {
      shortTitle: "Інтернет-магазин під ключ",
      audienceTag: "Магазини товарів · B2B/B2C каталоги · Високий чек",
      eyebrow: "ІНТЕРНЕТ-МАГАЗИН ПІД SEO ТА GOOGLE SHOPPING",
      headline: "Швидкий інтернет-магазин. Під SEO та Google Shopping.",
      headlineMuted: "Швидкий інтернет-магазин.",
      headlineBright: "Під SEO та ",
      headlineAccent: "Google Shopping.",
      subheadline:
        "Проєктуємо швидкі магазини й B2B-каталоги з фільтрами, калькуляторами ціни, кошиком в 1 клік та синхронізацією з CRM — щоб кожен клік із Google Shopping ставав замовленням.",
      priceBadge: "$1 500 – $2 500",
      timelineBadge: "14 днів",
      ctaLabel: "Розрахувати інтернет-магазин",
      painTitle: "Чому стандартні магазини втрачають продажі",
      pains: [
        "Важкі каталоги гальмують при фільтрації товарів на смартфоні",
        "Довгий кошик із 8 обов’язковими полями обриває покупку на фінальному кроці",
        "Погана SEO-структура категорій не дає безкоштовного трафіку з Google",
      ],
      solutionTitle: "Швидкий e-commerce, який продає",
      solutions: [
        "Миттєві фільтри, зручні картки товарів, калькулятори (опт/роздріб) і кошик в 1 клік",
        "Продумана SEO-архітектура категорій і готовність до Google Shopping",
        "Інтеграція замовлень у Telegram, CRM та онлайн-оплата",
      ],
      deliverables: [
        { title: "Архітектура каталогу й фільтрів", desc: "Зручний пошук товарів і прозора структура під SEO." },
        { title: "Кошик та замовлення в 1 клік", desc: "Мінімум полів на мобільному — максимум завершених покупок." },
        { title: "Калькулятори й оптові знижки", desc: "Автоматичний розрахунок вартості та знижок прямо на сайті." },
        { title: "CRM + аналітика e-commerce", desc: "Усі замовлення та джерела трафіку в єдиній системі." },
      ],
      relatedCaseSlugs: ["favoritbud-industrial", "favoritbud-navy", "olvia-fortuna"],
    },
    en: {
      shortTitle: "Turnkey E-commerce Store",
      audienceTag: "Online Stores · B2B/B2C Catalogs · High-Ticket",
      eyebrow: "E-COMMERCE FOR SEO & GOOGLE SHOPPING",
      headline: "Fast online store. Built for SEO & Google Shopping.",
      headlineMuted: "Fast online store.",
      headlineBright: "Built for SEO & ",
      headlineAccent: "Google Shopping.",
      subheadline:
        "We build sub-second e-commerce stores and B2B catalogs with instant filters, price calculators, 1-click checkout, and CRM sync.",
      priceBadge: "$1,500 – $2,500",
      timelineBadge: "14 days",
      ctaLabel: "Estimate your online store",
      painTitle: "Why standard stores leak checkout revenue",
      pains: [
        "Heavy catalogs lag when filtering products on mobile",
        "Long 8-field checkouts kill conversions at the finish line",
        "Weak category SEO misses free organic buyer traffic",
      ],
      solutionTitle: "Fast e-commerce built to convert",
      solutions: [
        "Instant filters, clean product cards, wholesale calculators & 1-click cart",
        "SEO-friendly category hierarchy ready for Google Shopping",
        "Direct order sync to Telegram, CRM, and payment gateways",
      ],
      deliverables: [
        { title: "Catalog & filter architecture", desc: "Fast mobile browsing structured for organic SEO." },
        { title: "1-click checkout flow", desc: "Zero friction from product card to confirmed order." },
        { title: "Calculators & tiered pricing", desc: "Interactive pricing and automatic volume discounts." },
        { title: "CRM & e-commerce tracking", desc: "Full visibility into orders and ad ROAS." },
      ],
      relatedCaseSlugs: ["favoritbud-industrial", "favoritbud-navy", "olvia-fortuna"],
    },
  },
];

export function getSegmentBySlug(slug: string): ServiceSegment | undefined {
  return SERVICE_SEGMENTS.find((s) => s.slug === slug);
}

export function getLocalizedSegment(seg: ServiceSegment, locale: Locale): LocalizedSegment {
  return locale === "uk" ? seg.uk : seg.en;
}
