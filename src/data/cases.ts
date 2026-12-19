import { Locale } from "@/lib/i18n";

export type CaseCategory = "landing" | "ecommerce" | "ai" | "crm";

export interface LocalizedCase {
  title: string;
  shortTitle: string;
  companyCity: string;
  subtitle: string;
  categoryLabel: string;
  metricBadge: string;
  duration: string;
  tags: string[];
  flowSummary: string;
  beforeBullets: string[];
  afterBullets: string[];
  task: string;
  solutionBullets: string[];
  stats: { value: string; label: string }[];
}

export interface CaseStudy {
  slug: string;
  number: string;
  marketCode: string;
  category: CaseCategory;
  liveUrl: string;
  featuredOnHome?: boolean;
  accentHex: string;
  translations: Record<Locale, LocalizedCase>;
}

interface ProjectSeed {
  slug: string;
  number: string;
  marketCode: string;
  category: CaseCategory;
  liveUrl: string;
  featuredOnHome?: boolean;
  accentHex: string;
  uk: LocalizedCase;
  en: LocalizedCase;
}

const SEEDS: ProjectSeed[] = [
  {
    slug: "v2-solutions",
    number: "01",
    marketCode: "EU",
    category: "landing",
    liveUrl: "https://v2solushions.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "V2 Solutions — корпоративний сайт і лендінг для B2B",
      shortTitle: "B2B-рішення",
      companyCity: "V2 SOLUTIONS · B2B",
      subtitle: "Висококонверсійний вебпродукт із чіткою презентацією послуг та збором заявок",
      categoryLabel: "САЙТ / ЛЕНДІНГ",
      metricBadge: "Живий сайт ↗",
      duration: "5 днів",
      tags: ["Лендінг", "B2B", "5 днів", "Vercel"],
      flowSummary: "Сильний перший екран → структура послуг і кейсів → миттєва заявка з реклами.",
      beforeBullets: [
        "Немає єдиної точки входу для рекламного трафіку",
        "Складно швидко зрозуміти перелік рішень і цінність",
        "Відсутня швидка форма лідогенерації на мобільних",
      ],
      afterBullets: [
        "Чітке позиціонування та акцентна візуальна ієрархія",
        "Миттєве завантаження на Next.js / Vercel",
        "Оптимізовані точки захоплення лідів по всій сторінці",
      ],
      task: "Створити сучасний B2B-сайт для V2 Solutions, готовий до запуску платної реклами та швидкої обробки звернень.",
      solutionBullets: [
        "Проєктування структури під конверсію рекламного трафіку",
        "Адаптивна верстка під десктоп і смартфони",
        "Деплой на Vercel із максимальною швидкістю відгуку",
      ],
      stats: [
        { value: "1.0 с", label: "швидкість завантаження" },
        { value: "5 днів", label: "термін запуску" },
        { value: "100%", label: "мобільна адаптація" },
      ],
    },
    en: {
      title: "V2 Solutions — High-Conversion B2B Website",
      shortTitle: "B2B Solutions",
      companyCity: "V2 SOLUTIONS · B2B",
      subtitle: "Clean B2B web presence built for paid traffic conversion and fast lead capture",
      categoryLabel: "WEBSITE / LANDING",
      metricBadge: "Live site ↗",
      duration: "5 days",
      tags: ["Landing Page", "B2B", "5 days", "Vercel"],
      flowSummary: "Focused hero offer → structured services → instant ad lead capture.",
      beforeBullets: [
        "No dedicated landing destination for paid campaigns",
        "Unclear service positioning for cold visitors",
        "Missing mobile-first lead capture flow",
      ],
      afterBullets: [
        "Sharp value proposition and visual hierarchy",
        "Instant page loads deployed on Vercel",
        "Conversion-focused CTAs across every screen",
      ],
      task: "Build a fast, credible B2B website for V2 Solutions engineered to convert ad traffic.",
      solutionBullets: [
        "Conversion-first information architecture",
        "Responsive UI across desktop and mobile",
        "Production deployment on Vercel edge network",
      ],
      stats: [
        { value: "1.0 s", label: "load speed" },
        { value: "5 days", label: "turnaround" },
        { value: "100%", label: "mobile ready" },
      ],
    },
  },
  {
    slug: "kvartal-finansiv",
    number: "02",
    marketCode: "UA",
    category: "landing",
    liveUrl: "https://financekvartalbuhgalter-v3.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "Квартал Фінансів — сайт бухгалтерських послуг",
      shortTitle: "Бухгалтерія",
      companyCity: "КВАРТАЛ ФІНАНСІВ · БУХГАЛТЕРІЯ",
      subtitle: "Конверсійний сайт для бухгалтерського супроводу ФОП і ТОВ із прозорими тарифами",
      categoryLabel: "ЛЕНДІНГ ПОСЛУГ",
      metricBadge: "Живий сайт ↗",
      duration: "5 днів",
      tags: ["Лендінг", "Фінанси", "Тарифи", "Лідогенерація"],
      flowSummary: "Вибір тарифу для ФОП/ТОВ → швидкий запит на консультацію бухгалтера.",
      beforeBullets: [
        "Клієнтам складно порівняти пакети бухгалтерського обслуговування",
        "Багато однотипних запитань у телефонному режимі",
        "Низька довіра з холодного рекламного трафіку",
      ],
      afterBullets: [
        "Зрозуміла тарифна сітка для ФОП та компаній",
        "Довірлива подача, FAQ та швидка заявка на аудит",
        "Адаптований під Google Ads та пошуковий трафік",
      ],
      task: "Створити зрозумілий сайт для бухгалтерської компанії, який викликає довіру та стабільно конвертує підприємців у заявки.",
      solutionBullets: [
        "Чітке структурування послуг і тарифів для бізнесу",
        "Зручні CTA-форми на ключових екранах",
        "Швидка мобільна версія для реклами в Google і соцмережах",
      ],
      stats: [
        { value: "5 днів", label: "запуск проєкту" },
        { value: "1.1 с", label: "відкриття сторінки" },
        { value: "24/7", label: "прийом заявок" },
      ],
    },
    en: {
      title: "Kvartal Finansiv — Accounting Services Website",
      shortTitle: "Accounting",
      companyCity: "KVARTAL FINANSIV · FINANCE",
      subtitle: "Conversion website for accounting & tax support with clear business plans",
      categoryLabel: "SERVICE LANDING",
      metricBadge: "Live site ↗",
      duration: "5 days",
      tags: ["Landing Page", "Finance", "Pricing", "Lead Gen"],
      flowSummary: "Transparent accounting plans → instant consultation request.",
      beforeBullets: [
        "Hard for prospects to compare accounting packages",
        "Repetitive pricing questions over the phone",
        "Low trust from cold ad clicks",
      ],
      afterBullets: [
        "Clear pricing tiers for entrepreneurs & companies",
        "Trust-focused copy, FAQ, and fast audit form",
        "Optimized for Google Ads and mobile traffic",
      ],
      task: "Design a trustworthy accounting website turning business owners from ads into booked consultations.",
      solutionBullets: [
        "Clear service breakdown and transparent pricing",
        "Frictionless consultation forms",
        "Fast mobile-first performance on Vercel",
      ],
      stats: [
        { value: "5 days", label: "launch time" },
        { value: "1.1 s", label: "load speed" },
        { value: "24/7", label: "lead capture" },
      ],
    },
  },
  {
    slug: "master-in-brovary",
    number: "03",
    marketCode: "UA",
    category: "landing",
    liveUrl: "https://masterinbrovary.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "Master in Brovary — локальний сервіс майстрів",
      shortTitle: "Майстер на годину",
      companyCity: "MASTER IN BROVARY · БРОВАРИ",
      subtitle: "Швидкий локальний лендінг під пошукову рекламу для виклику майстра в Броварах",
      categoryLabel: "ЛОКАЛЬНИЙ ЛЕНДІНГ",
      metricBadge: "Живий сайт ↗",
      duration: "4 дні",
      tags: ["Лендінг", "Локальний бізнес", "Бровари", "Google Ads"],
      flowSummary: "Пошук послуги з телефону → миттєвий дзвінок або заявка майстру в 1 клік.",
      beforeBullets: [
        "Клієнти з мобільного пошуку не могли швидко знайти ціну й телефон",
        "Повільне завантаження на мобільному інтернеті",
        "Відсутність чіткого переліку робіт",
      ],
      afterBullets: [
        "Миттєвий доступ до послуг, цін та кнопок дзвінка/месенджерів",
        "Максимальна швидкість на смартфонах",
        "Ідеальна структура під локальний Google Ads",
      ],
      task: "Запустити висококонверсійний локальний лендінг для швидкого отримання дзвінків і заявок у Броварах.",
      solutionBullets: [
        "Mobile-first дизайн під термінові запити зі смартфонів",
        "Зрозумілі блоки послуг, переваг і швидкого зв’язку",
        "Оптимізована швидкість та чистий код на Vercel",
      ],
      stats: [
        { value: "4 дні", label: "термін розробки" },
        { value: "1 клік", label: "до дзвінка / заявки" },
        { value: "99/100", label: "швидкість на мобільних" },
      ],
    },
    en: {
      title: "Master in Brovary — Local Handyman Service",
      shortTitle: "Handyman Service",
      companyCity: "MASTER IN BROVARY · LOCAL",
      subtitle: "Fast local landing page built for mobile Google Ads and instant call-outs",
      categoryLabel: "LOCAL LANDING",
      metricBadge: "Live site ↗",
      duration: "4 days",
      tags: ["Landing Page", "Local Service", "Brovary", "Google Ads"],
      flowSummary: "Mobile search visitor → clear service list → 1-click call or request.",
      beforeBullets: [
        "Mobile visitors struggled to find prices and contact fast",
        "Slow loading over cellular networks",
        "Unstructured list of services",
      ],
      afterBullets: [
        "Instant access to services, pricing, and 1-tap contact",
        "Blazing mobile performance",
        "Tailored for local Google Ads campaigns",
      ],
      task: "Launch a fast local service landing page maximizing calls and bookings in Brovary.",
      solutionBullets: [
        "Mobile-first layout for urgent home service queries",
        "Clear service blocks and direct messenger/phone CTAs",
        "Edge-hosted on Vercel for instant loads",
      ],
      stats: [
        { value: "4 days", label: "turnaround" },
        { value: "1 click", label: "to call or book" },
        { value: "99/100", label: "mobile speed" },
      ],
    },
  },
  {
    slug: "outreach-crm",
    number: "04",
    marketCode: "EU",
    category: "crm",
    liveUrl: "https://outreach-crm-zeta-murex.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "Outreach CRM — система керування продажами та аутричем",
      shortTitle: "CRM для аутричу",
      companyCity: "OUTREACH CRM · SAAS / CRM",
      subtitle: "Кастомна веб-CRM для ведення лідів, воронки аутричу та контролю статусів угод",
      categoryLabel: "CRM & АВТОМАТИЗАЦІЯ",
      metricBadge: "Жива CRM ↗",
      duration: "10 днів",
      tags: ["CRM-система", "Воронка", "Автоматизація", "Вебдодаток"],
      flowSummary: "База лідів і статусів в одному вікні → контроль аутричу та аналітика конверсій.",
      beforeBullets: [
        "Контакти й історія переписок розкидані по таблицях",
        "Втрата фолоу-апів і затримки у відповідях",
        "Немає єдиного дашборду по ефективності аутричу",
      ],
      afterBullets: [
        "Швидкий веб-інтерфейс CRM для всієї команди продажів",
        "Прозорі етапи воронки та миттєва фільтрація лідів",
        "Готова база для автоматизацій і AI-аналітики",
      ],
      task: "Створити зручну спеціалізовану CRM-систему для систематизації аутричу та росту закритих угод.",
      solutionBullets: [
        "Проєктування робочого простору продажів без перевантаження",
        "Швидкий реактивний інтерфейс на Next.js",
        "Структуроване керування лідами, етапами та статистикою",
      ],
      stats: [
        { value: "100%", label: "лідів під контролем" },
        { value: "10 днів", label: "створення MVP" },
        { value: "0", label: "втрачених фолоу-апів" },
      ],
    },
    en: {
      title: "Outreach CRM — Sales & Outreach Pipeline App",
      shortTitle: "Outreach CRM",
      companyCity: "OUTREACH CRM · SAAS / CRM",
      subtitle: "Custom web CRM for tracking outreach prospects, deal stages, and conversion metrics",
      categoryLabel: "CRM & AUTOMATION",
      metricBadge: "Live CRM ↗",
      duration: "10 days",
      tags: ["CRM System", "Pipeline", "Automation", "Web App"],
      flowSummary: "Unified prospect pipeline → follow-up tracking → real-time outreach analytics.",
      beforeBullets: [
        "Prospects and outreach notes scattered across spreadsheets",
        "Missed follow-ups and slow responses",
        "No live visibility into conversion stages",
      ],
      afterBullets: [
        "Fast, focused web CRM workspace for sales teams",
        "Clear pipeline stages and instant filtering",
        "Built for automation and AI workflow extensions",
      ],
      task: "Build a clean, dedicated outreach CRM to organize sales workflows and eliminate lost leads.",
      solutionBullets: [
        "Streamlined sales workspace UX",
        "Fast Next.js web application",
        "Structured lead stages and activity tracking",
      ],
      stats: [
        { value: "100%", label: "pipeline visibility" },
        { value: "10 days", label: "MVP delivery" },
        { value: "0", label: "missed follow-ups" },
      ],
    },
  },
  {
    slug: "olvia-fortuna",
    number: "05",
    marketCode: "UA",
    category: "ecommerce",
    liveUrl: "https://v2-rho-six-84.vercel.app",
    featuredOnHome: false,
    accentHex: "#F85B38",
    uk: {
      title: "Ольвія Фортуна — сайт компанії та каталог пропозицій",
      shortTitle: "Каталог продукції",
      companyCity: "ОЛЬВІЯ ФОРТУНА · КОМЕРЦІЯ",
      subtitle: "Оновлена версія сайту з акцентом на презентацію продукції та швидке замовлення",
      categoryLabel: "САЙТ / КАТАЛОГ",
      metricBadge: "Живий сайт ↗",
      duration: "7 днів",
      tags: ["Каталог", "Редизайн", "7 днів", "Конверсія"],
      flowSummary: "Зручний каталог позицій → швидкий запит на розрахунок або замовлення.",
      beforeBullets: [
        "Застаріла подача товарів та незручна навігація",
        "Складний шлях до оформлення заявки з телефону",
        "Повільна робота на мобільних пристроях",
      ],
      afterBullets: [
        "Сучасний візуальний стиль та чітка структура каталогу",
        "Зручна форма замовлення на кожному етапі",
        "Швидке завантаження та адаптивність",
      ],
      task: "Оновити сайт Ольвія Фортуна, зробивши каталог зрозумілим і конверсійним для клієнтів із реклами.",
      solutionBullets: [
        "Редизайн ключових секцій та карток пропозицій",
        "Адаптивна верстка з фокусом на мобільний трафік",
        "Швидкий деплой на Vercel",
      ],
      stats: [
        { value: "7 днів", label: "термін оновлення" },
        { value: "1.1 с", label: "час відкриття" },
        { value: "100%", label: "адаптивність" },
      ],
    },
    en: {
      title: "Olvia Fortuna — Company Site & Product Catalog",
      shortTitle: "Product Catalog",
      companyCity: "OLVIA FORTUNA · COMMERCE",
      subtitle: "Modernized catalog website focused on clear presentation and quick orders",
      categoryLabel: "SITE / CATALOG",
      metricBadge: "Live site ↗",
      duration: "7 days",
      tags: ["Catalog", "Redesign", "7 days", "Conversion"],
      flowSummary: "Structured product showcase → fast quote or order submission.",
      beforeBullets: [
        "Outdated presentation and clunky navigation",
        "High friction to submit an order on mobile",
        "Slow loading speeds",
      ],
      afterBullets: [
        "Clean visual hierarchy and readable catalog",
        "Frictionless inquiry forms across screens",
        "Fast, mobile-optimized performance",
      ],
      task: "Refresh Olvia Fortuna's web presence to turn visitors into qualified product inquiries.",
      solutionBullets: [
        "Redesigned showcase sections and cards",
        "Mobile-first responsive layout",
        "Production hosting on Vercel",
      ],
      stats: [
        { value: "7 days", label: "turnaround" },
        { value: "1.1 s", label: "load speed" },
        { value: "100%", label: "responsive" },
      ],
    },
  },
  {
    slug: "sto-ucar-obsidian",
    number: "06",
    marketCode: "UA",
    category: "landing",
    liveUrl: "https://ctoucar-obsidian.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "СТО U.CAR.ZT — Obsidian (преміальний автосервіс)",
      shortTitle: "Автосервіс (Obsidian)",
      companyCity: "U.CAR.ZT · АВТОСЕРВІС",
      subtitle: "Темна преміальна концепція сайту автосервісу зі швидким записом на діагностику",
      categoryLabel: "ЛЕНДІНГ ПІД РЕКЛАМУ",
      metricBadge: "Живий сайт ↗",
      duration: "5 днів",
      tags: ["Автосервіс", "Темна тема", "Лендінг", "Запис"],
      flowSummary: "Преміальна подача послуг СТО → онлайн-запис на сервіс за 30 секунд.",
      beforeBullets: [
        "Однотипні шаблонні сайти конкурентів у ніші СТО",
        "Немає зручного онлайн-запису з телефону",
        "Слабка візуальна довіра до якості робіт",
      ],
      afterBullets: [
        "Контрастна преміальна темна естетика Obsidian",
        "Чіткий перелік послуг СТО та швидка форма запису",
        "Оптимізовано під локальну рекламу Google / Meta",
      ],
      task: "Створити сильний іміджевий та конверсійний сайт автосервісу U.CAR.ZT, що виділяється серед конкурентів.",
      solutionBullets: [
        "Преміальна темна дизайн-концепція Obsidian",
        "Простий запис на діагностику й ремонт із мобільного",
        "Швидке завантаження та чиста структура під рекламу",
      ],
      stats: [
        { value: "5 днів", label: "запуск версії" },
        { value: "30 с", label: "запис на СТО" },
        { value: "1.0 с", label: "швидкість сайту" },
      ],
    },
    en: {
      title: "STO U.CAR.ZT — Obsidian (Auto Service)",
      shortTitle: "Auto Service (Obsidian)",
      companyCity: "U.CAR.ZT · AUTO SERVICE",
      subtitle: "Dark premium auto-service landing page with 30-second diagnostic booking",
      categoryLabel: "AD LANDING PAGE",
      metricBadge: "Live site ↗",
      duration: "5 days",
      tags: ["Auto Service", "Dark Theme", "Landing", "Booking"],
      flowSummary: "Premium auto-service presentation → 30-second online diagnostic booking.",
      beforeBullets: [
        "Generic template sites across local auto repair competitors",
        "No convenient mobile booking flow",
        "Low visual trust",
      ],
      afterBullets: [
        "Distinctive dark Obsidian aesthetic",
        "Clear service breakdown and instant booking CTA",
        "Ready for local Google & Meta Ads",
      ],
      task: "Craft a high-trust, high-conversion landing page for U.CAR.ZT auto service.",
      solutionBullets: [
        "Bespoke dark Obsidian visual direction",
        "Fast mobile booking flow",
        "Instant load speed on Vercel",
      ],
      stats: [
        { value: "5 days", label: "delivery" },
        { value: "30 s", label: "to book" },
        { value: "1.0 s", label: "load speed" },
      ],
    },
  },
  {
    slug: "sto-ucar-craft",
    number: "07",
    marketCode: "UA",
    category: "landing",
    liveUrl: "https://ctoucar-craft.vercel.app",
    featuredOnHome: false,
    accentHex: "#F85B38",
    uk: {
      title: "СТО U.CAR.ZT — Craft (альтернативна дизайн-концепція)",
      shortTitle: "Автосервіс (Craft)",
      companyCity: "U.CAR.ZT · CRAFT EDITION",
      subtitle: "Інженерно-крафтова версія сайту автосервісу з фокусом на прозорість робіт",
      categoryLabel: "ЛЕНДІНГ / A/B КОНЦЕПТ",
      metricBadge: "Живий сайт ↗",
      duration: "5 днів",
      tags: ["Автосервіс", "Craft UI", "A/B тест", "Лендінг"],
      flowSummary: "Прозора структура послуг і гарантій → заявка на розрахунок ремонту.",
      beforeBullets: [
        "Потрібно протестувати іншу візуальну подачу для рекламного трафіку",
        "Важливо показати інженерний підхід і чесні умови",
        "Необхідна швидка мобільна версія",
      ],
      afterBullets: [
        "Виразна крафтова естетика з акцентом на деталі",
        "Зручний вибір послуг і швидкий зв’язок із майстром",
        "Готовий варіант для A/B тестування реклами",
      ],
      task: "Розробити альтернативну Craft-концепцію сайту U.CAR.ZT для порівняння конверсії в рекламних кампаніях.",
      solutionBullets: [
        "Індивідуальна крафтова типографіка та сітка",
        "Логічна воронка від вибору послуги до запису",
        "Оптимізований білд на Vercel",
      ],
      stats: [
        { value: "5 днів", label: "розробка концепту" },
        { value: "A/B", label: "готовий до тесту" },
        { value: "100%", label: "мобільний UX" },
      ],
    },
    en: {
      title: "STO U.CAR.ZT — Craft Edition",
      shortTitle: "Auto Service (Craft)",
      companyCity: "U.CAR.ZT · CRAFT EDITION",
      subtitle: "Engineering-inspired craft edition auto service website for A/B ad testing",
      categoryLabel: "LANDING / A/B CONCEPT",
      metricBadge: "Live site ↗",
      duration: "5 days",
      tags: ["Auto Service", "Craft UI", "A/B Test", "Landing"],
      flowSummary: "Transparent repair breakdown → instant estimate request.",
      beforeBullets: [
        "Needed a distinct visual angle to split-test paid traffic",
        "Required emphasis on engineering craft and transparency",
        "Needed fast mobile booking",
      ],
      afterBullets: [
        "Crisp craft-inspired visual identity",
        "Clear service selection and rapid contact flow",
        "Ready for ad conversion A/B testing",
      ],
      task: "Create an alternative Craft design concept for U.CAR.ZT to maximize ad conversion.",
      solutionBullets: [
        "Distinctive craft layout & typography",
        "Direct service-to-booking funnel",
        "Deployed fast on Vercel",
      ],
      stats: [
        { value: "5 days", label: "delivery" },
        { value: "A/B", label: "ad-test ready" },
        { value: "100%", label: "mobile UX" },
      ],
    },
  },
  {
    slug: "bravis-just",
    number: "08",
    marketCode: "UA",
    category: "landing",
    liveUrl: "https://bravis-just.vercel.app",
    featuredOnHome: false,
    accentHex: "#F85B38",
    uk: {
      title: "Bravis Just — сайт юридичних послуг",
      shortTitle: "Юридичні послуги",
      companyCity: "BRAVIS JUST · ЮРИСПРУДЕНЦІЯ",
      subtitle: "Стриманий авторитетний сайт юридичної практики з фокусом на консультації",
      categoryLabel: "КОРПОРАТИВНИЙ САЙТ",
      metricBadge: "Живий сайт ↗",
      duration: "6 днів",
      tags: ["Юриспруденція", "Послуги", "Консультація", "6 днів"],
      flowSummary: "Презентація практик і експертизи → запис на первинну юридичну консультацію.",
      beforeBullets: [
        "Складні юридичні тексти без чіткої структури для клієнта",
        "Немає простого способу швидко залишити запит",
        "Застаріле візуальне оформлення",
      ],
      afterBullets: [
        "Авторитетний, чистий дизайн, що підсилює довіру",
        "Зрозумілий перелік юридичних напрямків",
        "Зручна форма запису на консультацію",
      ],
      task: "Створити сучасний сайт для юридичної компанії Bravis Just із фокусом на довіру та лідогенерацію.",
      solutionBullets: [
        "Стримана ділова типографіка та чітка структура практик",
        "Адаптивні блоки для десктопу та мобільних",
        "Швидкий запис на консультацію",
      ],
      stats: [
        { value: "6 днів", label: "термін запуску" },
        { value: "1.0 с", label: "завантаження" },
        { value: "100%", label: "адаптив" },
      ],
    },
    en: {
      title: "Bravis Just — Legal Practice Website",
      shortTitle: "Legal Services",
      companyCity: "BRAVIS JUST · LEGAL",
      subtitle: "Authoritative, calm legal services website focused on consultation bookings",
      categoryLabel: "CORPORATE SITE",
      metricBadge: "Live site ↗",
      duration: "6 days",
      tags: ["Legal", "Services", "Consultations", "6 days"],
      flowSummary: "Structured legal practices → direct consultation booking.",
      beforeBullets: [
        "Dense legal text with unclear next steps",
        "No streamlined consultation request flow",
        "Outdated visual trust signals",
      ],
      afterBullets: [
        "Refined, high-trust editorial layout",
        "Clear practice areas and value proposition",
        "Direct consultation booking forms",
      ],
      task: "Build a trustworthy, modern web presence for Bravis Just legal practice.",
      solutionBullets: [
        "Clean editorial layout tailored to legal clients",
        "Responsive design across all screens",
        "Fast consultation lead capture",
      ],
      stats: [
        { value: "6 days", label: "launch time" },
        { value: "1.0 s", label: "load speed" },
        { value: "100%", label: "responsive" },
      ],
    },
  },
  {
    slug: "lighthouse-realtor",
    number: "09",
    marketCode: "UA",
    category: "landing",
    liveUrl: "https://lighthouse-realtor.vercel.app",
    featuredOnHome: false,
    accentHex: "#F85B38",
    uk: {
      title: "LightHouse — сайт агентства нерухомості та рієлтора",
      shortTitle: "Нерухомість",
      companyCity: "LIGHTHOUSE · НЕРУХОМІСТЬ",
      subtitle: "Презентаційний сайт із добірками об’єктів та заявкою на підбір нерухомості",
      categoryLabel: "НЕРУХОМІСТЬ / ЛЕНДІНГ",
      metricBadge: "Живий сайт ↗",
      duration: "6 днів",
      tags: ["Нерухомість", "Рієлтор", "Підбір об'єктів", "6 днів"],
      flowSummary: "Ознайомлення з послугами й об’єктами → заявка на індивідуальний підбір.",
      beforeBullets: [
        "Клієнти з реклами переходили лише у соцмережі без структури",
        "Складно презентувати підхід і переваги рієлтора",
        "Немає єдиної форми підбору під бюджет клієнта",
      ],
      afterBullets: [
        "Стильна візуальна подача ринку нерухомості",
        "Зрозумілі сценарії для покупців і власників",
        "Швидка форма заявки на підбір або оцінку об’єкта",
      ],
      task: "Створити сучасний сайт для LightHouse, який перетворює рекламний трафік на цільові запити на купівлю та продаж нерухомості.",
      solutionBullets: [
        "Естетична презентація об’єктів та послуг",
        "Окремі сценарії для купівлі та продажу",
        "Мобільна оптимізація під трафік з Instagram / Facebook",
      ],
      stats: [
        { value: "6 днів", label: "запуск проєкту" },
        { value: "1.1 с", label: "швидкість відкриття" },
        { value: "24/7", label: "збір запитів" },
      ],
    },
    en: {
      title: "LightHouse — Real Estate & Realtor Website",
      shortTitle: "Real Estate",
      companyCity: "LIGHTHOUSE · REAL ESTATE",
      subtitle: "Refined real estate presentation site built to capture buyer & seller leads",
      categoryLabel: "REAL ESTATE LANDING",
      metricBadge: "Live site ↗",
      duration: "6 days",
      tags: ["Real Estate", "Realtor", "Lead Gen", "6 days"],
      flowSummary: "Curated real estate offer → custom property search request.",
      beforeBullets: [
        "Social ad traffic lacked a structured destination",
        "Hard to showcase realtor expertise clearly",
        "No unified property request form",
      ],
      afterBullets: [
        "High-trust real estate visual design",
        "Clear flows for buyers and property owners",
        "Fast mobile lead capture",
      ],
      task: "Create a conversion-oriented real estate site for LightHouse turning social ads into client inquiries.",
      solutionBullets: [
        "Clean property & service presentation",
        "Tailored buyer/seller CTAs",
        "Optimized for Instagram/Meta mobile traffic",
      ],
      stats: [
        { value: "6 days", label: "launch time" },
        { value: "1.1 s", label: "load speed" },
        { value: "24/7", label: "lead capture" },
      ],
    },
  },
  {
    slug: "soul-space-design",
    number: "10",
    marketCode: "EU",
    category: "landing",
    liveUrl: "https://soul-space-design-delta.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "Soul-Space-Design — студія дизайну інтер’єрів",
      shortTitle: "Дизайн інтер’єрів",
      companyCity: "SOUL-SPACE · ДИЗАЙН ІНТЕР'ЄРІВ",
      subtitle: "Естетичний сайт-портфоліо студії інтер’єрів із фокусом на проєкти під ключ",
      categoryLabel: "ПОРТФОЛІО / СТУДІЯ",
      metricBadge: "Живий сайт ↗",
      duration: "7 днів",
      tags: ["Дизайн інтер'єрів", "Портфоліо", "Естетика", "7 днів"],
      flowSummary: "Атмосферна галерея інтер’єрів → розрахунок дизайн-проєкту та заявка.",
      beforeBullets: [
        "Роботи студії губилися в стрічці соцмереж",
        "Не вистачало преміальної подачі для клієнтів із високим чеком",
        "Не було структурованого брифу на проєкт",
      ],
      afterBullets: [
        "Витончена editorial-подача інтер’єрних проєктів",
        "Чіткі етапи роботи та прозорий процес замовлення",
        "Зручна заявка на консультацію прямо з портфоліо",
      ],
      task: "Створити атмосферний сайт для студії Soul-Space-Design, що підкреслює рівень робіт і приводить цільових клієнтів.",
      solutionBullets: [
        "Акцент на візуальній естетиці та чистому просторі",
        "Зручна навігація по послугах і проєктах",
        "Адаптивна верстка з плавною роботою на всіх екранах",
      ],
      stats: [
        { value: "7 днів", label: "термін запуску" },
        { value: "1.1 с", label: "швидкість" },
        { value: "100%", label: "адаптивність" },
      ],
    },
    en: {
      title: "Soul-Space-Design — Interior Design Studio",
      shortTitle: "Interior Design",
      companyCity: "SOUL-SPACE · INTERIORS",
      subtitle: "Atmospheric interior design portfolio built to attract turnkey residential clients",
      categoryLabel: "STUDIO / PORTFOLIO",
      metricBadge: "Live site ↗",
      duration: "7 days",
      tags: ["Interior Design", "Portfolio", "Editorial", "7 days"],
      flowSummary: "Curated interior gallery → project inquiry & consultation request.",
      beforeBullets: [
        "Portfolio scattered across social feeds",
        "Lacked high-end framing for premium clients",
        "No structured project inquiry flow",
      ],
      afterBullets: [
        "Refined editorial showcase for interior spaces",
        "Clear process steps and transparent workflow",
        "Seamless consultation booking from portfolio",
      ],
      task: "Design a refined portfolio website for Soul-Space-Design that elevates brand perception and converts leads.",
      solutionBullets: [
        "Editorial visual layout with generous breathing room",
        "Clear services & gallery navigation",
        "Responsive build deployed on Vercel",
      ],
      stats: [
        { value: "7 days", label: "turnaround" },
        { value: "1.1 s", label: "load speed" },
        { value: "100%", label: "responsive" },
      ],
    },
  },
  {
    slug: "dobrodent",
    number: "11",
    marketCode: "UA",
    category: "ai",
    liveUrl: "https://dobrodent.vercel.app",
    featuredOnHome: true,
    accentHex: "#F85B38",
    uk: {
      title: "Dobrodent — сайт стоматологічної клініки",
      shortTitle: "Стоматологія",
      companyCity: "DOBRODENT · СТОМАТОЛОГІЯ",
      subtitle: "Сучасний сайт стоматології зі зрозумілими послугами та швидким онлайн-записом",
      categoryLabel: "КЛІНІКА / ЗАПИС",
      metricBadge: "Живий сайт ↗",
      duration: "6 днів",
      tags: ["Стоматологія", "Онлайн-запис", "Лідогенерація", "6 днів"],
      flowSummary: "Вибір напрямку лікування → прозорий підхід і швидкий запис на прийом.",
      beforeBullets: [
        "Пацієнтам складно швидко зорієнтуватися в послугах клініки",
        "Запис лише телефоном у робочі години",
        "Низька конверсія з мобільної реклами",
      ],
      afterBullets: [
        "Чистий, спокійний медичний дизайн, що знімає страх пацієнта",
        "Зрозуміла структура напрямків лікування",
        "Швидкий онлайн-запис 24/7 з мобільних та десктопу",
      ],
      task: "Створити довірливий, швидкий сайт стоматологічної клініки Dobrodent для стабільного потоку записів із реклами.",
      solutionBullets: [
        "Продуманий UX для пацієнтів із мобільного пошуку",
        "Чітка структура послуг, переваг та контактів",
        "Готовність до підключення AI-асистента та CRM клініки",
      ],
      stats: [
        { value: "6 днів", label: "запуск сайту" },
        { value: "24/7", label: "онлайн-запис" },
        { value: "1.0 с", label: "швидкість" },
      ],
    },
    en: {
      title: "Dobrodent — Dental Clinic Website",
      shortTitle: "Dental Clinic",
      companyCity: "DOBRODENT · DENTAL CLINIC",
      subtitle: "Calm, trustworthy dental clinic site with clear treatments and 24/7 booking",
      categoryLabel: "CLINIC / BOOKING",
      metricBadge: "Live site ↗",
      duration: "6 days",
      tags: ["Dentistry", "Online Booking", "Lead Gen", "6 days"],
      flowSummary: "Clear dental treatments → calm trust signals → instant appointment booking.",
      beforeBullets: [
        "Hard for patients to navigate treatments quickly",
        "Bookings limited to phone calls during business hours",
        "Low conversion from mobile search ads",
      ],
      afterBullets: [
        "Clean, reassuring healthcare design",
        "Structured treatment overview",
        "24/7 online booking ready for AI assistant & CRM",
      ],
      task: "Build a fast, reassuring dental clinic website for Dobrodent optimized for ad-driven patient bookings.",
      solutionBullets: [
        "Patient-friendly mobile-first UX",
        "Clear services and instant appointment CTA",
        "Ready for 24/7 AI receptionist and CRM integration",
      ],
      stats: [
        { value: "6 days", label: "launch time" },
        { value: "24/7", label: "online booking" },
        { value: "1.0 s", label: "load speed" },
      ],
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = SEEDS.map((s) => ({
  slug: s.slug,
  number: s.number,
  marketCode: s.marketCode,
  category: s.category,
  liveUrl: s.liveUrl,
  featuredOnHome: s.featuredOnHome,
  accentHex: s.accentHex,
  translations: {
    uk: s.uk,
    en: s.en,
    de: s.en,
    pl: s.en,
    es: s.en,
    fr: s.en,
    it: s.en,
  },
}));

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
