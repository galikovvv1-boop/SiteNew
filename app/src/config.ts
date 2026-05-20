// ============================================================
// Site Configuration
// ============================================================

export interface SiteConfig {
  language: string;
  brandName: string;
}

export const siteConfig: SiteConfig = {
  language: "ru",
  brandName: "galikDesign",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
  ctaText: string;
}

export const navigationConfig: NavigationConfig = {
  links: [
    { label: "Работы", href: "#portfolio" },
    { label: "Услуги", href: "#services" },
    { label: "Процесс", href: "#process" },
    { label: "Контакты", href: "#footer" },
  ],
  ctaText: "Связаться",
};

// ============================================================
// Hero
// ============================================================

export interface HeroConfig {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  title: "galikDesign",
  subtitleLine1: "Создаю сайты, в которые влюбляются с первого клика",
  subtitleLine2: "Не шаблонные решения, а индивидуальный дизайн для вашего бизнеса",
  ctaText: "Посмотреть работы",
};

// ============================================================
// Portfolio
// ============================================================

export interface PortfolioItem {
  title: string;
  slug: string;
  category: string;
  description: string;
  iframeUrl: string;
  githubUrl: string;
  stack: string;
}

export interface PortfolioConfig {
  sectionLabel: string;
  items: PortfolioItem[];
}

export const portfolioConfig: PortfolioConfig = {
  sectionLabel: "// ИЗБРАННЫЕ_ПРОЕКТЫ",
  items: [
    {
      title: "V-Transfers",
      slug: "v-transfers",
      category: "Трансфер-сервис | VIP-трансферы Москва и СПб",
      description:
        "Функциональный сайт для сервиса VIP-трансферов в Москве и Санкт-Петербурге. Чистый дизайн, быстрая загрузка, интуитивная форма бронирования. Работает на хостинге.",
      iframeUrl: "https://v-transfers.ru/",
      githubUrl: "https://github.com/galikovvv1-boop",
      stack: "HTML | CSS | JavaScript",
    },
    {
      title: "Vse-Travel",
      slug: "vse-travel",
      category: "Трансферная компания | Групповые трансферы в СПб",
      description:
        "Сайт для трансферной компании Санкт-Петербурга. Групповые трансферы для туристов и корпоративных клиентов. Яркий дизайн, удобная навигация.",
      iframeUrl: "https://vse-travel.ru/",
      githubUrl: "https://github.com/galikovvv1-boop/vse-travel.ru",
      stack: "HTML | CSS | JavaScript",
    },
    {
      title: "Globus Cargo",
      slug: "globus-cargo",
      category: "Логистика | Международные грузоперевозки",
      description:
        "Лендинг для грузоперевозочной компании. Динамичный дизайн с видео-фоном, калькулятор стоимости доставки, форма заявки.",
      iframeUrl: "https://globus-cargo-landing.vercel.app/",
      githubUrl: "https://github.com/galikovvv1-boop/globus-cargo-landing",
      stack: "React | Vite | Tailwind",
    },
    {
      title: "TigerGym",
      slug: "tigergym",
      category: "Фитнес-клуб | Брутальный стиль",
      description:
        "Динамичный, 'злой' дизайн для фитнес-клуба. Мощная типографика, темная цветовая гамма, акцент на мотивацию и силу.",
      iframeUrl: "https://tiger-gym-murex.vercel.app/",
      githubUrl: "https://github.com/galikovvv1-boop/TigerGym",
      stack: "React | Vite | Tailwind",
    },
  ],
};

// ============================================================
// Services (Pricing)
// ============================================================

export interface ServiceItem {
  title: string;
  price: string;
  features: string[];
  timeline: string;
}

export interface ServicesConfig {
  sectionLabel: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  sectionLabel: "// УСЛУГИ_И_ЦЕНЫ",
  title: "Услуги и цены",
  subtitle: "Честные цены без скрытых платежей. Каждый проект — индивидуальный подход.",
  items: [
    {
      title: "Лендинг-пейдж",
      price: "от 2 000 ₽",
      features: [
        "Уникальный дизайн",
        "Верстка HTML/CSS/JS",
        "Адаптив под мобильные",
        "Базовая SEO-оптимизация",
        "Форма связи",
      ],
      timeline: "от 2 дней",
    },
    {
      title: "Многостраничный сайт",
      price: "от 5 000 ₽",
      features: [
        "Дизайн до 5 страниц",
        "Разработка на конструкторе или верстка",
        "Установка аналитики",
        "Полный адаптив",
        "Обучение работе с сайтом",
      ],
      timeline: "от 5 дней",
    },
  ],
};

// ============================================================
// Process (Workflow)
// ============================================================

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ProcessConfig {
  sectionLabel: string;
  title: string;
  steps: ProcessStep[];
}

export const processConfig: ProcessConfig = {
  sectionLabel: "// ПРОЦЕСС_РАБОТЫ",
  title: "От идеи до запуска — 5 шагов",
  steps: [
    {
      title: "Брифинг",
      description: "Обсуждаем задачи, целевую аудиторию и конкурентов. Формируем ТЗ.",
    },
    {
      title: "Прототип",
      description: "Создаю wireframe — скелет будущего сайта. Утверждаем структуру.",
    },
    {
      title: "Дизайн",
      description: "Прорабатываю визуальную концепцию. Цвета, шрифты, анимации.",
    },
    {
      title: "Верстка",
      description: "Превращаю макет в живой сайт. Адаптив, скорость, чистый код.",
    },
    {
      title: "Запуск",
      description: "Тестирую, настраиваю хостинг, передаю проект. Поддержка 30 дней.",
    },
  ],
};

// ============================================================
// Footer
// ============================================================

export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export interface FooterBottomLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  columns: FooterLinkColumn[];
  copyright: string;
  bottomLinks: FooterBottomLink[];
  telegramLink: string;
  githubLink: string;
}

export const footerConfig: FooterConfig = {
  heading: "Готовы обсудить ваш проект?",
  columns: [
    {
      title: "Контакты",
      links: ["galikDesign", "Telegram", "GitHub"],
    },
    {
      title: "Навигация",
      links: ["Работы", "Услуги", "Процесс"],
    },
  ],
  copyright: "© 2026 galikDesign. Все права защищены.",
  bottomLinks: [],
  telegramLink: "https://t.me/yolpx",
  githubLink: "https://github.com/galikovvv1-boop",
};
