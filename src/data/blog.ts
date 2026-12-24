import { Locale } from "@/lib/i18n";

export interface BlogArticle {
  slug: string;
  date: string;
  readTimeUk: string;
  readTimeEn: string;
  categoryUk: string;
  categoryEn: string;
  uk: {
    title: string;
    excerpt: string;
    sections: { heading: string; body: string; bullets?: string[] }[];
  };
  en: {
    title: string;
    excerpt: string;
    sections: { heading: string; body: string; bullets?: string[] }[];
  };
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "skilky-koshtuye-sait-v-ukraini",
    date: "2026-12-24",
    readTimeUk: "4 хв читання",
    readTimeEn: "4 min read",
    categoryUk: "Ціни та бюджет",
    categoryEn: "Pricing & Budget",
    uk: {
      title: "Скільки коштує розробка сайту в Україні у 2026 році: чесний розбір цін",
      excerpt:
        "Чому в одних студіях сайт коштує $300, а в інших — €4 000? Розбираємо, за що ви реально платите і як не переплатити.",
      sections: [
        {
          heading: "Чому на ринку такий розкид цін",
          body: "На ринку веб-розробки є три сегменти: шаблони на конструкторах (де ви платите за дешевий старт, але втрачаєте на повільному завантаженні й рекламі), класичні агенції з великим штатом менеджерів (де 60% бюджету йде на накладні витрати) та сучасні інженерні студії, які використовують Next.js і AI-процеси.",
        },
        {
          heading: "Орієнтири прозорих цін у 2026 році",
          body: "Якщо ви запускаєте сайт для залучення клієнтів із Google Ads та SEO, адекватний бюджет виглядає так:",
          bullets: [
            "Старт / Лендінг під рекламу — від $600 (5–7 днів): фокус на одній послузі, швидкість < 1 сек, аналітика й заявки в Telegram.",
            "Бізнес-сайт або інтернет-магазин — від $1 200 (10–14 днів): кілька послуг або каталог, SEO-структура, CRM.",
            "Сайт + запуск реклами під ключ — від $2 000 (14 днів): готова зв’язка сайту, Google Ads, аналітики та перших лідів.",
          ],
        },
        {
          heading: "Як захиститися від прихованих доплат",
          body: "Завжди фіксуйте точний обсяг робіт, кінцеву ціну та дату запуску письмово до старту і працюйте за схемою 50/50 — друга половина оплачується лише після того, як ви перевірили готовий сайт на телефоні й десктопі.",
        },
      ],
    },
    en: {
      title: "How Much Does a Business Website Cost in 2026: An Honest Breakdown",
      excerpt:
        "Why do quotes range from $300 to €4,000+? Here is what you actually pay for and how to invest without overpaying.",
      sections: [
        {
          heading: "Why quotes vary so wildly",
          body: "Web development splits into three tiers: slow page-builder templates that burn paid ad budgets, bloated agencies where overhead consumes half the invoice, and lean engineering studios using Next.js + AI workflows to ship fast.",
        },
        {
          heading: "Transparent 2026 benchmarks",
          body: "For a business website engineered to convert Google Ads & SEO traffic:",
          bullets: [
            "Start / Ad-Ready Landing Page — from $600 (5–7 days): sub-second load, conversion copy, analytics, Telegram leads.",
            "Business Website / E-commerce — from $1,200 (10–14 days): multi-page SEO architecture, catalog, CRM integration.",
            "Website + Turnkey Ads Launch — from $2,000 (14 days): complete website + Google Ads setup + conversion tracking.",
          ],
        },
        {
          heading: "How to avoid hidden fees",
          body: "Lock scope, fixed price, and launch date in writing before kickoff, and split payment 50/50 so the final half is paid only after you test and approve the live build.",
        },
      ],
    },
  },
  {
    slug: "chomu-sait-ne-daye-zayavok",
    date: "2026-12-23",
    readTimeUk: "5 хв читання",
    readTimeEn: "5 min read",
    categoryUk: "Конверсія",
    categoryEn: "Conversion",
    uk: {
      title: "Чому сайт не дає заявок із реклами: 7 причин і як це виправити",
      excerpt:
        "Реклама в Google працює, кліки йдуть, а дзвінків і заявок майже немає? Перевірте ці 7 вузьких місць на вашому сайті.",
      sections: [
        {
          heading: "1. Повільне завантаження на смартфоні",
          body: "Понад 75% рекламного трафіку — мобільний. Якщо сайт на WordPress/Elementor відкривається 4–6 секунд, половина людей закриває вкладку ще до появи першого екрана, а ви вже заплатили за клік.",
        },
        {
          heading: "2. Загальні фрази замість конкретного оферу",
          body: "Заголовок «Якісні послуги для вас» нічого не продає. Перший екран має за 3 секунди відповідати на три питання: що саме ви робите, за який термін і скільки це орієнтовно коштує.",
        },
        {
          heading: "3. Немає прозорих цін, доказів і швидкого зв’язку",
          body: "Коли на сайті немає хоча б стартових цін, кейсів із цифрами та кнопок переходу в Telegram / Viber, клієнт іде до конкурента, у якого все зрозуміло одразу.",
          bullets: [
            "Прискорте сайт до < 1 сек (перехід на Next.js).",
            "Додайте конкретний лід-магніт замість сухої кнопки «Відправити».",
            "Налаштуйте миттєву передачу заявок із UTM-мітками в Telegram і CRM.",
          ],
        },
      ],
    },
    en: {
      title: "Why Your Website Isn't Converting Paid Ads: 7 Fixes That Work",
      excerpt:
        "Clicks are coming in from Google Ads, but leads aren't? Audit these 7 conversion leaks immediately.",
      sections: [
        {
          heading: "1. Slow mobile load speed",
          body: "Over 75% of ad traffic is mobile. If a bloated WordPress/Elementor page takes 4–6 seconds to load, half your visitors bounce before seeing the headline — while you still pay for the click.",
        },
        {
          heading: "2. Vague hero copy",
          body: "Within 3 seconds, visitors must see what you deliver, how fast, and starting pricing — plus a concrete next step like a free niche audit.",
        },
        {
          heading: "3. Missing pricing transparency & instant messenger CTAs",
          body: "Give buyers starting packages, proof in numbers, and 1-tap Telegram/Viber contact so warm traffic never slips away.",
        },
      ],
    },
  },
  {
    slug: "nextjs-chy-wordpress",
    date: "2026-12-22",
    readTimeUk: "4 хв читання",
    readTimeEn: "4 min read",
    categoryUk: "Технології",
    categoryEn: "Technology",
    uk: {
      title: "Next.js чи WordPress (Elementor): що обрати власнику бізнесу під Google Ads",
      excerpt:
        "Простими словами без технічного жаргону: чому сучасний бізнес переходить із WordPress на Next.js і як це впливає на ціну ліда.",
      sections: [
        {
          heading: "Швидкість, яка напряму економить рекламний бюджет",
          body: "Сайти на Next.js відкриваються менш ніж за 1 секунду. Google Ads оцінює швидкість посадкової сторінки у показнику Quality Score — чим швидший сайт, тим нижча ціна кліка й вища позиція оголошення.",
        },
        {
          heading: "Ніяких «поламаних» плагінів і вірусів",
          body: "На WordPress оновлення одного плагіна часто «кладе» форму заявки або верстку. Next.js — це чистий статично-серверний код без бази вразливих плагінів, тому сайт стабільно працює 24/7.",
        },
        {
          heading: "Повна незалежність",
          body: "Ви отримуєте чистий репозиторій на GitHub і деплой на Vercel: ніякої прив’язки до самописних CMS або платних щомісячних конструкторів.",
        },
      ],
    },
    en: {
      title: "Next.js vs WordPress (Elementor): What Should Business Owners Choose for Google Ads?",
      excerpt:
        "Plain-English comparison: how sub-second Next.js architecture lowers ad costs, boosts SEO, and eliminates plugin headaches.",
      sections: [
        {
          heading: "Sub-second speed lowers your cost per click",
          body: "Next.js pages load under 1 second, improving Google Ads Quality Score and keeping mobile ad clicks from bouncing.",
        },
        {
          heading: "Zero broken plugins or maintenance fire drills",
          body: "No fragile Elementor updates breaking your contact form mid-campaign. Clean code hosted on Vercel edge servers stays fast and secure 24/7.",
        },
      ],
    },
  },
  {
    slug: "lending-pid-google-ads",
    date: "2026-12-21",
    readTimeUk: "4 хв читання",
    readTimeEn: "4 min read",
    categoryUk: "Google Ads",
    categoryEn: "Google Ads",
    uk: {
      title: "Як зробити лендінг під Google Ads, щоб ціна ліда була мінімальною",
      excerpt:
        "Чек-лист структури посадкової сторінки: перший екран, релевантність запиту, лід-магніт і коректна веб-аналітика.",
      sections: [
        {
          heading: "Точне попадання в пошуковий запит",
          body: "Людина шукає конкретне рішення. Заголовок H1 на лендінгу має повторювати суть рекламного оголошення, щоб відвідувач за секунду зрозумів: він потрапив за адресою.",
        },
        {
          heading: "Сильний лід-магніт замість «Залишити заявку»",
          body: "Запропонуйте реальну цінність ще до оплати: безкоштовний експрес-аудит ніші, прорахунок вартості або приклад рішення під його задачу. Це підіймає конверсію на 30–60%.",
        },
      ],
    },
    en: {
      title: "How to Build a Google Ads Landing Page That Minimizes Cost Per Lead",
      excerpt:
        "Message match, sub-second speed, concrete lead magnets, and clean conversion tracking.",
      sections: [
        {
          heading: "Exact message match",
          body: "Mirror the ad promise in your H1 headline so visitors immediately know they are in the right place.",
        },
        {
          heading: "Lead magnet over generic forms",
          body: "Offer a free express niche audit or instant quote instead of a dry 'Submit' button — lifting conversion by 30–60%.",
        },
      ],
    },
  },
  {
    slug: "ai-asystent-ta-crm-na-saiti",
    date: "2026-12-20",
    readTimeUk: "3 хв читання",
    readTimeEn: "3 min read",
    categoryUk: "AI та CRM",
    categoryEn: "AI & CRM",
    uk: {
      title: "AI-асистент і CRM на сайті: як не втрачати жодної заявки 24/7",
      excerpt:
        "Чому відповідь за 15 секунд у чаті підвищує продажі в 2 рази і як автоматично збирати всі ліди в одному місці.",
      sections: [
        {
          heading: "Клієнт із реклами не чекає до ранку",
          body: "Якщо людина зайшла на сайт о 21:30 і не отримала відповіді про ціну чи терміни, вранці вона вже купить у конкурента. AI-асистент на сайті відповідає миттєво, кваліфікує запит і одразу передає контакт у ваш Telegram.",
        },
        {
          heading: "Єдина воронка без втрат",
          body: "Поєднання сайту, AI-чату й CRM дає повний контроль: ви бачите кожну заявку, з якого оголошення вона прийшла і на якому етапі угода.",
        },
      ],
    },
    en: {
      title: "AI Assistant & CRM on Your Website: How to Capture 100% of Leads 24/7",
      excerpt:
        "Why 15-second AI responses double conversion and how unified CRM routing eliminates lost inquiries.",
      sections: [
        {
          heading: "Evening & weekend ad clicks won't wait until Monday",
          body: "An embedded AI assistant trained on your pricing answers questions in seconds, qualifies the buyer, and sends their contact straight to Telegram or CRM.",
        },
      ],
    },
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getLocalizedArticle(article: BlogArticle, locale: Locale) {
  const isUk = locale === "uk";
  return {
    slug: article.slug,
    date: article.date,
    readTime: isUk ? article.readTimeUk : article.readTimeEn,
    category: isUk ? article.categoryUk : article.categoryEn,
    ...(isUk ? article.uk : article.en),
  };
}
