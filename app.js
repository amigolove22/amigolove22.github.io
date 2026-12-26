/* ==========================================================================
   QUICK CONFIG — EDIT ONLY THESE 2 LINES BEFORE PUBLISHING!
   ========================================================================== */
const CONFIG = {
  telegramHandle: "@Signatka777",            // Line 1: Your Telegram @username
  githubProfile: "github.com/amigolove22",   // Line 2: Your GitHub URL (without https://)

  // Optional branding overrides
  brandName: "DEV.OPS // AUTOMATION",
  acceptedPayments: [
    "USDT (TON / TRC-20)",
    "TON",
    "USDC (Solana / Base)",
    "BTC / Lightning"
  ]
};
/* ========================================================================== */

const I18N = {
  en: {
    pageTitle: "DEV.OPS // Telegram & Discord Bots, Scrapers & AI Automations",
    availability: "Available for same-day tasks",
    nav: {
      services: "Services",
      products: "Ready Bots",
      workflow: "Workflow",
      contact: "Contact",
      cta: "Order in TG"
    },
    hero: {
      title: "Telegram & Discord Bots, Scrapers & AI Automations Built Fast.",
      subtitle: "Same-day MVP • Direct USDT / TON / BTC accepted. Clean Python, Node.js & n8n systems delivered with a live staging demo before final payment.",
      primaryCta: "Start Project in Telegram",
      secondaryCta: "Explore Ready-Made Bots",
      m1Val: "Same-Day",
      m1Label: "Fast MVP turnaround",
      m2Val: "Live Demo",
      m2Label: "Test before final payout",
      m3Val: "0% Fee",
      m3Label: "Direct crypto settlement",
      terminalNote: "Send your task — get a fixed quote in 10 minutes."
    },
    services: {
      eyebrow: "SERVICES & TRANSPARENT PRICING",
      title: "Fixed Quotes. Zero Marketplace Markup.",
      desc: "Clear starting prices so you know the budget upfront. Exact quote is locked after a free 10-minute spec check.",
      orderCta: "Request Quote",
      tiers: [
        {
          id: "script",
          tag: "FASTEST",
          name: "Quick Script / Parser",
          price: "from $40",
          eta: "Delivery: 4–24 hours",
          featured: false,
          features: [
            "Web scrapers (Playwright / httpx / BS4)",
            "API bridges, cron monitors & price alerts",
            "CSV / Excel / Google Sheets automation",
            "Clean Python or Node.js script + README"
          ]
        },
        {
          id: "bot",
          tag: "MOST POPULAR",
          name: "Turnkey TG / Discord Bot",
          price: "from $80",
          eta: "Delivery: 1–3 days",
          featured: true,
          features: [
            "aiogram 3 / discord.py async architecture",
            "CryptoBot / TON / Stripe webhook payments",
            "Admin panel, SQLite/PostgreSQL & logs",
            "Docker / systemd setup on your VPS"
          ]
        },
        {
          id: "n8n",
          tag: "AI & WORKFLOWS",
          name: "n8n + LLM Automation",
          price: "from $150",
          eta: "Delivery: 2–4 days",
          featured: false,
          features: [
            "GPT / Gemini / Claude agents & RAG flows",
            "CRM, Notion, Sheets & Telegram pipelines",
            "Lead qualification, auto-posting & routing",
            "Self-hosted n8n JSON export + docs"
          ]
        },
        {
          id: "pack",
          tag: "INSTANT DELIVERY",
          name: "Ready-Made Bot Packs",
          price: "from $19",
          eta: "Delivery: Instant (ZIP / Repo)",
          featured: false,
          features: [
            "Production-ready source code (no lock-in)",
            "Pre-configured .env template & Dockerfile",
            "Step-by-step launch guide (RU & EN)",
            "Optional turnkey VPS deploy add-on"
          ]
        }
      ]
    },
    products: {
      eyebrow: "READY-TO-DEPLOY PRODUCTS",
      title: "Battle-Tested Bot Packs Ready Today",
      desc: "Skip weeks of boilerplate. Grab the full source pack as-is or order custom branding and turnkey VPS deployment.",
      previewCta: "Architecture",
      orderCta: "Get Pack",
      items: [
        {
          id: "paid-channel",
          badge: "TELEGRAM PAYWALL",
          price: "Pack $19 • Setup $49",
          title: "TG Paid Channel Subscription Bot",
          summary: "Automated monetization for private Telegram channels and groups with recurring reminders and instant crypto checkout.",
          stack: ["Python 3.11", "aiogram 3", "SQLite", "CryptoBot / TON"],
          highlights: [
            "Multiple subscription plans (7d / 30d / lifetime)",
            "Single-use invite links generated after payment",
            "Auto-reminders + automatic kick on expiration"
          ],
          features: [
            "Flexible tariff plans configurable via config/admin panel",
            "Automatic invoice creation & payment verification via @CryptoBot or TON",
            "One-time invite link generation (blocks link sharing)",
            "Background scheduler checks expiry, sends 24h warning, and removes expired users",
            "Admin commands: active subscriber stats, manual grant/revoke, broadcast messaging",
            "Clean SQLite schema with easy migration path to PostgreSQL"
          ],
          architecture: [
            "[Telegram User]",
            "   │ /start -> Select Plan (7d / 30d / Lifetime)",
            "   ▼",
            "[aiogram 3 Bot Engine] ──► [CryptoBot / TON API]",
            "   │                         (Create & Verify Invoice)",
            "   ▼",
            "[SQLite DB] ◄──► [Expiry Scheduler Worker]",
            "   │               ├─ 24h before end -> Renewal DM",
            "   │               └─ Expired        -> Kick + Unban",
            "   ▼",
            "[Private Channel API] -> Issues 1-use Invite Link"
          ].join("\n"),
          deployNotes: "Ships with Dockerfile, .env.example, systemd unit file, and 5-minute setup checklist. Runs comfortably on any $3–$5/mo VPS (512 MB RAM)."
        },
        {
          id: "digital-shop",
          badge: "E-COMMERCE BOT",
          price: "Pack $29 • Setup $69",
          title: "TG Digital Shop Bot with CryptoBot",
          summary: "24/7 automated storefront for digital keys, guides, configs, accounts, or files with instant delivery after crypto payment.",
          stack: ["Python 3.11", "aiogram 3", "SQLite", "CryptoBot API"],
          highlights: [
            "Nested categories, product cards & stock counter",
            "Instant automatic delivery after invoice settles",
            "Promo codes, admin stock uploader & order export"
          ],
          features: [
            "Category & item catalog with live stock count and price in USDT/TON",
            "Instant @CryptoBot invoice generation with polling/webhook confirmation",
            "Atomic inventory reservation to prevent overselling the same key/item",
            "Support for text keys, license codes, download links, and file delivery",
            "Admin dashboard: add/edit items, bulk upload keys, promo codes, CSV order export",
            "Customer order history + built-in support contact button"
          ],
          architecture: [
            "[Buyer in Telegram]",
            "   │ Browse Catalog -> Reserve Stock -> Checkout",
            "   ▼",
            "[Shop Core (aiogram 3)] ──► [@CryptoBot Invoice API]",
            "   │                           (USDT / TON / BTC)",
            "   ▼",
            "[SQLite Atomic Stock Lock]",
            "   ├─ Paid    -> Deliver Key/File + Log Order",
            "   └─ Timeout -> Release Reserved Stock",
            "   ▼",
            "[Admin Panel] -> Bulk Import / Promo / CSV Export"
          ].join("\n"),
          deployNotes: "Zero external database required out of the box. Includes sample seed catalog, .env configuration, Docker Compose file, and CryptoBot token setup guide."
        },
        {
          id: "discord-suite",
          badge: "DISCORD SUITE",
          price: "Pack $25 • Setup $59",
          title: "Discord All-in-One Ticket & Mod Bot",
          summary: "Production Discord server suite combining interactive support tickets, HTML transcripts, anti-spam auto-mod, and slash commands.",
          stack: ["Python 3.11", "discord.py 2", "SQLite", "Slash Commands"],
          highlights: [
            "Interactive ticket panels + private staff threads",
            "Auto-mod filters (links, spam, bad words, raids)",
            "Reaction/button role picker & full audit logs"
          ],
          features: [
            "Multi-category ticket panels using persistent Discord UI buttons & selects",
            "One-click ticket claim, close, and archived text/HTML transcript export",
            "Configurable auto-moderation: anti-spam rate limits, invite blocker, word filter",
            "Moderation slash commands (/warn, /mute, /kick, /ban, /purge) with mod-log channel",
            "Self-assignable button role menus & customizable welcome embeds",
            "Persistent SQLite storage for warnings, ticket counters, and guild settings"
          ],
          architecture: [
            "[Discord Guild Events & Slash Commands]",
            "   │",
            "   ├──► [Ticket Module] -> Private Channel + Transcript",
            "   ├──► [AutoMod Guard] -> Spam / Link / Word Checks",
            "   ├──► [Mod Commands]  -> Warn / Timeout / Kick / Ban",
            "   └──► [Utility UI]    -> Role Buttons + Welcome Card",
            "            │",
            "            ▼",
            "     [SQLite Guild DB] ──► [Audit Log Channel]"
          ].join("\n"),
          deployNotes: "Uses discord.py 2.x app_commands with persistent views that survive restarts. Includes setup script, permission calculator link, and Docker config."
        }
      ]
    },
    workflow: {
      eyebrow: "SAFE DEAL PROCESS",
      title: "How We Work Without Risk",
      desc: "Transparent milestone workflow designed for direct crypto deals. You verify the working product before final settlement.",
      steps: [
        {
          num: "01",
          title: "Free 10-Min Spec & Fixed Quote",
          desc: "Share your goal in Telegram. I reply with a clear technical breakdown, fixed price, and exact deadline."
        },
        {
          num: "02",
          title: "Working Live Demo on Test Server",
          desc: "I build and deploy the bot or script to my staging server so you can click through and verify every flow live."
        },
        {
          num: "03",
          title: "Direct Payment in USDT / TON / Crypto",
          desc: "Once you approve the live demo, settle directly in USDT (TON/TRC-20), TON, USDC, or BTC with zero platform fees."
        },
        {
          num: "04",
          title: "Full Source Code + Setup Support",
          desc: "You receive the full repo/ZIP, .env template, deployment guide, VPS launch help, and 7-day bug-fix support."
        }
      ]
    },
    contact: {
      eyebrow: "DIRECT ORDER & CONTACT",
      title: "Ready to Ship Your Bot or Automation?",
      desc: "Message me directly on Telegram with 2–3 sentences about your task. Fast reply, honest estimate, clean execution.",
      copy: "Copy",
      copied: "Copied!",
      paymentsLabel: "Accepted direct payments (No-KYC / Instant):",
      builderTitle: "Quick 30-Second Brief Builder",
      builderHint: "Pick a task type and optional notes — opens Telegram with a pre-filled message.",
      typeLabel: "Project Type",
      notesLabel: "Short Task Description",
      notesPlaceholder: "Example: Scrape 5 competitor sites daily and send price drops to a Telegram channel...",
      sendBtn: "Open Brief in Telegram",
      copyBriefBtn: "Copy Message Text",
      briefOptions: [
        "Quick Script / Web Parser (from $40)",
        "Turnkey Telegram / Discord Bot (from $80)",
        "n8n + LLM Automation (from $150)",
        "Ready-Made Bot Pack (from $19)",
        "Custom Task / Consultation"
      ],
      briefTemplate: (type, notes) =>
        `Hi! I'd like to discuss a project:\n• Type: ${type}\n• Details: ${notes || "[describe your goal, deadline & budget]"}\n• Preferred payment: USDT / TON / BTC`
    },
    modal: {
      tabFeatures: "Features",
      tabArchitecture: "Architecture",
      tabStack: "Stack & Deploy",
      priceLabel: "Source Pack / Turnkey Setup",
      close: "Close",
      order: "Order in Telegram",
      deployHeading: "Included in Delivery",
      stackHeading: "Tech Stack",
      orderText: (title) => `Hi! I'm interested in "${title}". Could you share demo details and setup options?`
    },
    footer: {
      tagline: "Bots, Scrapers & AI Workflows",
      note: "Zero dependencies • Built for fast direct deals"
    },
    toast: {
      handleCopied: "Telegram handle copied to clipboard",
      briefCopied: "Brief message copied to clipboard"
    }
  },

  ru: {
    pageTitle: "DEV.OPS // Telegram & Discord боты, парсеры и AI-автоматизация",
    availability: "Свободен — беру задачи сегодня",
    nav: {
      services: "Услуги",
      products: "Готовые боты",
      workflow: "Схема работы",
      contact: "Контакты",
      cta: "Заказать в TG"
    },
    hero: {
      title: "Telegram и Discord боты, парсеры и AI-автоматизация под ключ.",
      subtitle: "MVP в день обращения • Прямая оплата USDT / TON / BTC. Чистый код на Python, Node.js и n8n с живым демо на тестовом сервере до финальной оплаты.",
      primaryCta: "Обсудить задачу в Telegram",
      secondaryCta: "Смотреть готовых ботов",
      m1Val: "В день заказа",
      m1Label: "Запуск рабочего MVP",
      m2Val: "Живое демо",
      m2Label: "Проверка до финальной оплаты",
      m3Val: "0% комиссии",
      m3Label: "Прямой расчёт в крипте",
      terminalNote: "Опишите задачу — назову точную цену и срок за 10 минут."
    },
    services: {
      eyebrow: "УСЛУГИ И ПРОЗРАЧНЫЕ ЦЕНЫ",
      title: "Фиксированный бюджет. Без комиссий бирж.",
      desc: "Понятная стартовая вилка сразу. Итоговую цену и сроки фиксирую после бесплатного 10-минутного разбора ТЗ.",
      orderCta: "Узнать точную цену",
      tiers: [
        {
          id: "script",
          tag: "БЫСТРЫЙ СТАРТ",
          name: "Скрипт / Веб-парсер",
          price: "от $40",
          eta: "Срок: 4–24 часа",
          featured: false,
          features: [
            "Парсинг сайтов (Playwright / httpx / BS4)",
            "API-интеграции, мониторинг цен и алерты",
            "Автоматизация CSV / Excel / Google Sheets",
            "Чистый скрипт на Python или JS + инструкция"
          ]
        },
        {
          id: "bot",
          tag: "ХИТ ЗАКАЗОВ",
          name: "TG / Discord бот под ключ",
          price: "от $80",
          eta: "Срок: 1–3 дня",
          featured: true,
          features: [
            "Асинхронный aiogram 3 / discord.py",
            "Оплата через CryptoBot / TON / вебхуки",
            "Админ-панель, БД SQLite/PostgreSQL, логи",
            "Запуск через Docker / systemd на вашем VPS"
          ]
        },
        {
          id: "n8n",
          tag: "AI И СВЯЗКИ",
          name: "n8n + LLM автоматизация",
          price: "от $150",
          eta: "Срок: 2–4 дня",
          featured: false,
          features: [
            "ИИ-агенты (GPT / Gemini / Claude) и RAG",
            "Связки CRM, Notion, Sheets и Telegram",
            "Квалификация лидов, автопостинг, роутинг",
            "Готовый JSON-воркфлоу + установка n8n"
          ]
        },
        {
          id: "pack",
          tag: "МОМЕНТАЛЬНО",
          name: "Готовые пакеты ботов",
          price: "от $19",
          eta: "Выдача: сразу (ZIP / Repo)",
          featured: false,
          features: [
            "Проверенный исходный код без привязок",
            "Готовый шаблон .env и Dockerfile",
            "Пошаговая инструкция запуска (RU & EN)",
            "Опционально: установка под ключ на VPS"
          ]
        }
      ]
    },
    products: {
      eyebrow: "ГОТОВЫЕ ПРОДУКТЫ",
      title: "Проверенные боты, готовые к запуску сегодня",
      desc: "Не тратьте недели на разработку с нуля. Забирайте исходники готового пакета или заказывайте кастомизацию и деплой под ключ.",
      previewCta: "Архитектура",
      orderCta: "Купить пакет",
      items: [
        {
          id: "paid-channel",
          badge: "ПЛАТНЫЙ КАНАЛ TG",
          price: "Пакет $19 • Под ключ $49",
          title: "Бот для платного Telegram-канала",
          summary: "Автоматическая продажа подписок в закрытый канал или чат с приёмом крипты, одноразовыми ссылками и автокиком.",
          stack: ["Python 3.11", "aiogram 3", "SQLite", "CryptoBot / TON"],
          highlights: [
            "Гибкие тарифы (7 дней / 30 дней / навсегда)",
            "Одноразовая ссылка-приглашение после оплаты",
            "Напоминания о продлении и автоудаление по сроку"
          ],
          features: [
            "Несколько тарифов с настройкой цены и длительности через конфиг/админку",
            "Автоматическое выставление и проверка счетов через @CryptoBot или TON",
            "Генерация одноразовой инвайт-ссылки (нельзя переслать другу)",
            "Фоновый планировщик: напоминание за 24 часа и автокик при окончании подписки",
            "Админ-команды: статистика подписчиков, ручная выдача/отзыв доступа, рассылка",
            "Чистая база SQLite с лёгким переносом на PostgreSQL при росте нагрузки"
          ],
          architecture: [
            "[Пользователь Telegram]",
            "   │ /start -> Выбор тарифа (7д / 30д / Навсегда)",
            "   ▼",
            "[Бот aiogram 3] ──────► [CryptoBot / TON API]",
            "   │                      (Счёт + проверка оплаты)",
            "   ▼",
            "[БД SQLite] ◄──► [Фоновый планировщик подписок]",
            "   │               ├─ За 24ч до конца -> Напоминание",
            "   │               └─ Срок истёк      -> Кик + разбан",
            "   ▼",
            "[Закрытый канал] -> Выдача 1-разовой ссылки"
          ].join("\n"),
          deployNotes: "В комплекте: Dockerfile, .env.example, systemd-сервис и пошаговая инструкция запуска за 5 минут. Спокойно работает на любом VPS за $3–$5/мес."
        },
        {
          id: "digital-shop",
          badge: "МАГАЗИН В TG",
          price: "Пакет $29 • Под ключ $69",
          title: "TG-магазин цифровых товаров с CryptoBot",
          summary: "Круглосуточный бот-магазин для продажи ключей, файлов, доступов и гайдов с мгновенной выдачей после оплаты.",
          stack: ["Python 3.11", "aiogram 3", "SQLite", "CryptoBot API"],
          highlights: [
            "Каталог категорий, карточки товаров и остатки",
            "Мгновенная автовыдача после подтверждения оплаты",
            "Промокоды, массовая загрузка ключей и экспорт CSV"
          ],
          features: [
            "Удобный каталог с категориями, описаниями и актуальными остатками в USDT/TON",
            "Мгновенная генерация счетов через @CryptoBot с автоматической проверкой",
            "Атомарный резерв товара на время оплаты — защита от двойной продажи одного ключа",
            "Поддержка выдачи текстовых ключей, ссылок и прикреплённых файлов",
            "Админ-панель: добавление товаров, загрузка ключей пачкой, промокоды, выгрузка заказов в CSV",
            "История покупок клиента и кнопка быстрой связи с поддержкой"
          ],
          architecture: [
            "[Покупатель в Telegram]",
            "   │ Каталог -> Резерв товара -> Оплата",
            "   ▼",
            "[Ядро магазина (aiogram 3)] ──► [@CryptoBot API]",
            "   │                              (USDT / TON / BTC)",
            "   ▼",
            "[SQLite Атомарный резерв]",
            "   ├─ Оплачено -> Автовыдача ключа/файла + лог",
            "   └─ Таймаут  -> Возврат товара на склад",
            "   ▼",
            "[Админ-панель] -> Загрузка ключей / Промо / CSV"
          ].join("\n"),
          deployNotes: "Не требует внешней БД на старте. Внутри тестовый каталог для проверки, шаблон .env, Docker Compose и инструкция подключения токена CryptoBot."
        },
        {
          id: "discord-suite",
          badge: "DISCORD КОМБАЙН",
          price: "Пакет $25 • Под ключ $59",
          title: "Discord All-in-One: Тикеты + Модерация",
          summary: "Готовый бот для комьюнити и игровых/крипто-серверов: тикет-панели с транскриптами, антиспам и слэш-модерация.",
          stack: ["Python 3.11", "discord.py 2", "SQLite", "Slash Commands"],
          highlights: [
            "Кнопочные тикет-панели и экспорт переписки",
            "Автомодерация: антиспам, анти-ссылки, стоп-слова",
            "Выдача ролей по кнопкам и канал аудит-логов"
          ],
          features: [
            "Мультикатегорийные тикет-панели на постоянных кнопках Discord UI",
            "Принятие тикета саппортом, закрытие в 1 клик и сохранение транскрипта переписки",
            "Настраиваемый AutoMod: лимит спама, блокировка чужих инвайтов, фильтр слов",
            "Модерация через слэш-команды (/warn, /mute, /kick, /ban, /purge) с логами",
            "Меню самовыдачи ролей по кнопкам и настраиваемые карточки приветствия",
            "Хранение предупреждений, счётчиков тикетов и настроек сервера в SQLite"
          ],
          architecture: [
            "[События Discord и Slash-команды]",
            "   │",
            "   ├──► [Тикет-система] -> Приватный канал + Транскрипт",
            "   ├──► [AutoMod]       -> Спам / Ссылки / Стоп-слова",
            "   ├──► [Модерация]     -> Warn / Mute / Kick / Ban",
            "   └──► [Утилиты UI]    -> Роли по кнопкам + Welcome",
            "            │",
            "            ▼",
            "     [SQLite База сервера] ──► [Канал аудит-логов]"
          ].join("\n"),
          deployNotes: "Построен на discord.py 2.x с persistent views (кнопки не «ломаются» после перезапуска). В комплекте Docker-конфиг и чек-лист выдачи прав бота."
        }
      ]
    },
    workflow: {
      eyebrow: "БЕЗОПАСНАЯ СДЕЛКА",
      title: "Как проходит работа без рисков",
      desc: "Прозрачный процесс для прямых сделок в крипте. Вы тестируете рабочий продукт вживую до финального расчёта.",
      steps: [
        {
          num: "01",
          title: "Разбор ТЗ за 10 мин и фикс-цена",
          desc: "Пишете задачу в Telegram — я предлагаю архитектуру, называю фиксированную цену и точный срок."
        },
        {
          num: "02",
          title: "Живое демо на тестовом сервере",
          desc: "Разворачиваю бота или скрипт на своём сервере — вы сами кликаете и проверяете весь функционал."
        },
        {
          num: "03",
          title: "Оплата в USDT / TON / Крипте",
          desc: "После проверки демо оплачиваете напрямую в USDT (TON/TRC-20), TON, USDC или BTC без комиссий бирж."
        },
        {
          num: "04",
          title: "Полный код + помощь с запуском",
          desc: "Передаю исходники (ZIP/Git), .env-шаблон, инструкцию деплоя на ваш VPS и 7 дней поддержки."
        }
      ]
    },
    contact: {
      eyebrow: "ПРЯМОЙ ЗАКАЗ И КОНТАКТЫ",
      title: "Готовы запустить бота или автоматизацию?",
      desc: "Напишите в Telegram 2–3 предложения о задаче. Отвечаю быстро — с конкретным планом, сроком и ценой.",
      copy: "Копировать",
      copied: "Скопировано!",
      paymentsLabel: "Принимаю прямую оплату (No-KYC / Мгновенно):",
      builderTitle: "Конструктор ТЗ за 30 секунд",
      builderHint: "Выберите тип задачи и добавьте пару строк — откроется Telegram с готовым текстом.",
      typeLabel: "Тип проекта",
      notesLabel: "Кратко о задаче",
      notesPlaceholder: "Например: нужен бот для платного канала с оплатой через CryptoBot и автокиком...",
      sendBtn: "Отправить в Telegram",
      copyBriefBtn: "Скопировать текст",
      briefOptions: [
        "Скрипт / Веб-парсер (от $40)",
        "Telegram / Discord бот под ключ (от $80)",
        "n8n + LLM автоматизация (от $150)",
        "Готовый пакет бота (от $19)",
        "Нестандартная задача / Консультация"
      ],
      briefTemplate: (type, notes) =>
        `Привет! Хочу обсудить задачу:\n• Тип: ${type}\n• Детали: ${notes || "[опишите задачу, желаемый срок и бюджет]"}\n• Оплата: USDT / TON / BTC`
    },
    modal: {
      tabFeatures: "Функционал",
      tabArchitecture: "Архитектура",
      tabStack: "Стек и деплой",
      priceLabel: "Исходники / Запуск под ключ",
      close: "Закрыть",
      order: "Заказать в Telegram",
      deployHeading: "Что входит в поставку",
      stackHeading: "Технологический стек",
      orderText: (title) => `Привет! Интересует «${title}». Подскажите по демо и вариантам установки.`
    },
    footer: {
      tagline: "Боты, парсеры и AI-автоматизация",
      note: "Zero dependencies • Прямые быстрые сделки"
    },
    toast: {
      handleCopied: "Telegram-ник скопирован в буфер обмена",
      briefCopied: "Текст брифа скопирован в буфер обмена"
    }
  }
};

let currentLang = detectInitialLang();
let activeModalProductId = null;
let activeModalTab = "features";
let toastTimer = null;

function detectInitialLang() {
  try {
    const saved = localStorage.getItem("portfolio_lang");
    if (saved === "ru" || saved === "en") return saved;
  } catch (_) {
    // Ignore storage access restrictions
  }
  const navLang = (navigator.language || "en").toLowerCase();
  return navLang.startsWith("ru") ? "ru" : "en";
}

function cleanTelegramUsername(handle) {
  return String(handle || "").trim().replace(/^@+/, "");
}

function buildTelegramUrl(prefillText) {
  const user = cleanTelegramUsername(CONFIG.telegramHandle);
  const base = `https://t.me/${encodeURIComponent(user)}`;
  if (!prefillText) return base;
  return `${base}?text=${encodeURIComponent(prefillText)}`;
}

function buildGithubUrl() {
  const raw = String(CONFIG.githubProfile || "").trim();
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
    showToast(successMsg);
  } catch (_) {
    showToast(text);
  }
}

function hydrateStaticConfig() {
  const brandEl = document.getElementById("brand-name");
  const footerBrandEl = document.getElementById("footer-brand");
  const contactTgLink = document.getElementById("contact-tg-link");
  const contactGhLink = document.getElementById("contact-gh-link");
  const badgesEl = document.getElementById("payment-badges");

  if (brandEl) brandEl.textContent = CONFIG.brandName;
  if (footerBrandEl) footerBrandEl.textContent = CONFIG.brandName;

  const displayTg = CONFIG.telegramHandle.startsWith("@")
    ? CONFIG.telegramHandle
    : `@${CONFIG.telegramHandle}`;

  if (contactTgLink) {
    contactTgLink.textContent = displayTg;
    contactTgLink.href = buildTelegramUrl();
  }

  if (contactGhLink) {
    contactGhLink.textContent = CONFIG.githubProfile.replace(/^https?:\/\//i, "");
    contactGhLink.href = buildGithubUrl();
  }

  if (badgesEl) {
    badgesEl.innerHTML = CONFIG.acceptedPayments
      .map((coin) => `<span class="payment-pill">${escapeHtml(coin)}</span>`)
      .join("");
  }
}

function renderPricing(dict) {
  const grid = document.getElementById("pricing-grid");
  if (!grid) return;

  grid.innerHTML = dict.services.tiers
    .map((tier) => {
      const tgText = dict.contact.briefTemplate(`${tier.name} (${tier.price})`, "");
      const featuresHtml = tier.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
      return `
        <article class="pricing-card${tier.featured ? " is-featured" : ""}">
          <span class="card-tag">${escapeHtml(tier.tag)}</span>
          <h3 class="pricing-name">${escapeHtml(tier.name)}</h3>
          <div class="pricing-price">${escapeHtml(tier.price)}</div>
          <div class="pricing-eta">${escapeHtml(tier.eta)}</div>
          <ul class="feature-list">${featuresHtml}</ul>
          <a href="${escapeHtml(buildTelegramUrl(tgText))}" class="btn ${tier.featured ? "btn-primary" : "btn-secondary"} btn-md" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(dict.services.orderCta)}
          </a>
        </article>
      `;
    })
    .join("");
}

function renderProducts(dict) {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = dict.products.items
    .map((item) => {
      const chipsHtml = item.stack.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("");
      const bulletsHtml = item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
      const orderUrl = buildTelegramUrl(dict.modal.orderText(item.title));
      return `
        <article class="product-card">
          <div class="product-top">
            <span class="product-badge">${escapeHtml(item.badge)}</span>
            <span class="product-price">${escapeHtml(item.price)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(item.title)}</h3>
          <p class="product-summary">${escapeHtml(item.summary)}</p>
          <div class="stack-chips">${chipsHtml}</div>
          <ul class="feature-list">${bulletsHtml}</ul>
          <div class="product-actions">
            <button type="button" class="btn btn-secondary btn-md" data-open-modal="${escapeHtml(item.id)}">
              ${escapeHtml(dict.products.previewCta)}
            </button>
            <a href="${escapeHtml(orderUrl)}" class="btn btn-primary btn-md" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(dict.products.orderCta)}
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWorkflow(dict) {
  const grid = document.getElementById("workflow-grid");
  if (!grid) return;

  grid.innerHTML = dict.workflow.steps
    .map(
      (step) => `
      <article class="step-card">
        <span class="step-num">${escapeHtml(step.num)}</span>
        <h3 class="step-title">${escapeHtml(step.title)}</h3>
        <p class="step-desc">${escapeHtml(step.desc)}</p>
      </article>
    `
    )
    .join("");
}

function renderBriefOptions(dict) {
  const select = document.getElementById("brief-type");
  const notes = document.getElementById("brief-notes");
  if (!select) return;

  const previousIndex = select.selectedIndex >= 0 ? select.selectedIndex : 0;
  select.innerHTML = dict.contact.briefOptions
    .map((label) => `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`)
    .join("");
  select.selectedIndex = Math.min(previousIndex, dict.contact.briefOptions.length - 1);

  if (notes) {
    notes.placeholder = dict.contact.notesPlaceholder;
  }
  updateBriefLinks();
}

function getCurrentBriefText() {
  const dict = I18N[currentLang];
  const select = document.getElementById("brief-type");
  const notes = document.getElementById("brief-notes");
  const selectedType = select ? select.value : dict.contact.briefOptions[0];
  const noteVal = notes ? notes.value.trim() : "";
  return dict.contact.briefTemplate(selectedType, noteVal);
}

function updateBriefLinks() {
  const briefUrl = buildTelegramUrl(getCurrentBriefText());
  const sendBriefBtn = document.getElementById("send-brief-btn");
  const headerTgBtn = document.getElementById("header-tg-btn");
  const heroTgBtn = document.getElementById("hero-tg-btn");

  if (sendBriefBtn) sendBriefBtn.href = briefUrl;
  if (headerTgBtn) headerTgBtn.href = buildTelegramUrl();
  if (heroTgBtn) heroTgBtn.href = briefUrl;
}

function renderModalContent() {
  if (!activeModalProductId) return;
  const dict = I18N[currentLang];
  const product = dict.products.items.find((p) => p.id === activeModalProductId);
  if (!product) return;

  const badgeEl = document.getElementById("modal-badge");
  const titleEl = document.getElementById("modal-title");
  const priceEl = document.getElementById("modal-price");
  const orderEl = document.getElementById("modal-order-btn");
  const bodyEl = document.getElementById("modal-body");

  if (badgeEl) badgeEl.textContent = product.badge;
  if (titleEl) titleEl.textContent = product.title;
  if (priceEl) priceEl.textContent = product.price;
  if (orderEl) orderEl.href = buildTelegramUrl(dict.modal.orderText(product.title));

  document.querySelectorAll(".modal-tab").forEach((tab) => {
    const isActive = tab.dataset.tab === activeModalTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  if (!bodyEl) return;
  if (activeModalTab === "features") {
    const items = product.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
    bodyEl.innerHTML = `<ul class="feature-list">${items}</ul>`;
  } else if (activeModalTab === "architecture") {
    bodyEl.innerHTML = `
      <pre class="arch-box">${escapeHtml(product.architecture)}</pre>
      <p class="modal-note">${escapeHtml(product.summary)}</p>
    `;
  } else {
    const chips = product.stack.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("");
    bodyEl.innerHTML = `
      <p class="field-label">${escapeHtml(dict.modal.stackHeading)}</p>
      <div class="stack-chips">${chips}</div>
      <p class="field-label">${escapeHtml(dict.modal.deployHeading)}</p>
      <p class="modal-note">${escapeHtml(product.deployNotes)}</p>
    `;
  }
}

function openProductModal(productId) {
  const modal = document.getElementById("product-modal");
  if (!modal) return;
  activeModalProductId = productId;
  activeModalTab = "features";
  renderModalContent();
  modal.hidden = false;
  document.body.classList.add("modal-open");
  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) closeBtn.focus();
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  activeModalProductId = null;
}

function applyLanguage(lang) {
  currentLang = lang === "ru" ? "ru" : "en";
  try {
    localStorage.setItem("portfolio_lang", currentLang);
  } catch (_) {
    // Ignore storage access restrictions
  }

  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  const availEl = document.getElementById("availability-text");
  if (availEl) availEl.textContent = dict.availability;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getByPath(dict, el.dataset.i18n);
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  renderPricing(dict);
  renderProducts(dict);
  renderWorkflow(dict);
  renderBriefOptions(dict);

  if (activeModalProductId) {
    renderModalContent();
  }
}

function bindEvents() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const productsGrid = document.getElementById("products-grid");
  if (productsGrid) {
    productsGrid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-modal]");
      if (trigger) {
        openProductModal(trigger.dataset.openModal);
      }
    });
  }

  const modal = document.getElementById("product-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const dismissBtn = document.getElementById("modal-dismiss-btn");

  if (closeBtn) closeBtn.addEventListener("click", closeProductModal);
  if (dismissBtn) dismissBtn.addEventListener("click", closeProductModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProductModal();
    });
  }

  document.querySelectorAll(".modal-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeModalTab = tab.dataset.tab;
      renderModalContent();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProductModal();
  });

  const briefType = document.getElementById("brief-type");
  const briefNotes = document.getElementById("brief-notes");
  if (briefType) briefType.addEventListener("change", updateBriefLinks);
  if (briefNotes) briefNotes.addEventListener("input", updateBriefLinks);

  const copyTgBtn = document.getElementById("copy-tg-btn");
  if (copyTgBtn) {
    copyTgBtn.addEventListener("click", () => {
      const displayTg = CONFIG.telegramHandle.startsWith("@")
        ? CONFIG.telegramHandle
        : `@${CONFIG.telegramHandle}`;
      copyText(displayTg, I18N[currentLang].toast.handleCopied);
    });
  }

  const copyBriefBtn = document.getElementById("copy-brief-btn");
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", () => {
      copyText(getCurrentBriefText(), I18N[currentLang].toast.briefCopied);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateStaticConfig();
  bindEvents();
  applyLanguage(currentLang);
});
