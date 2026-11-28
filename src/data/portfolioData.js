export const CURATED_PROJECTS = [
  // TIER 1: TWO FLAGSHIP ENGINEERING CASE STUDIES
  {
    id: 1,
    serial: '01',
    key: 'eduexam-platform',
    category: 'fullstack',
    code: { en: 'FULL-STACK SYSTEM', ar: 'نظام متكامل عالي التزامن' },
    featured: true,
    image: 'images/eduexam.webp',
    tags: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis & BullMQ',
      'Prisma ORM',
      'Docker',
      'Tailwind CSS',
    ],
    metrics: {
      en: [
        '1,000+ Concurrent VUs',
        'p95 Latency ~22ms',
        '0% 5xx Error Rate',
        'Offline-First Sync',
      ],
      ar: [
        '+1,000 مستخدم متزامن',
        'زمن استجابة ~22ms',
        'صفر أخطاء خادم 5xx',
        'مزامنة Offline-First',
      ],
    },
    blueprint: {
      nodes: {
        en: [
          {
            layer: 'CLIENT EDGE',
            title: 'React 19 + TS Client',
            detail: 'Offline-First IndexedDB answer persistence & heartbeat auto-sync',
          },
          {
            layer: 'INGRESS',
            title: 'Nginx Reverse Proxy',
            detail: 'TLS termination, rate limiting & gzip/brotli static caching',
          },
          {
            layer: 'COMPUTE CLUSTER',
            title: 'Node.js 22 PM2 Cluster',
            detail: 'AES-256-GCM zero-leak exam payload API & JWT session guards',
          },
          {
            layer: 'CONNECTION POOL',
            title: 'PgBouncer Pooler',
            detail: 'Transaction-level connection multiplexing under mass bursts',
          },
          {
            layer: 'PERSISTENCE & QUEUE',
            title: 'PostgreSQL 18 + Redis/BullMQ',
            detail: '16 Hash-Partitioned Answer Tables + async grading workers',
          },
        ],
        ar: [
          {
            layer: 'واجهة العميل',
            title: 'عميل React 19 + TypeScript',
            detail: 'حفظ محلي للإجابات في IndexedDB مع مزامنة تلقائية عند عودة الشبكة',
          },
          {
            layer: 'بوابة العبور',
            title: 'موزع Nginx العكسي',
            detail: 'توجيه الأحمال، تحديد المعدل، وضغط الأصول الثابتة',
          },
          {
            layer: 'عنقود المعالجة',
            title: 'عنقود Node.js 22 عبر PM2',
            detail: 'واجهات API محمية بتشفير AES-256-GCM دون تسريب الإجابات',
          },
          {
            layer: 'تجميع الاتصالات',
            title: 'وسيط PgBouncer',
            detail: 'إدارة آلاف الاتصالات المتزامنة بكفاءة دون استنزاف القاعدة',
          },
          {
            layer: 'البيانات والطوابير',
            title: 'PostgreSQL 18 + Redis/BullMQ',
            detail: '16 جدول إجابات مقسمة Hash-Partitioned مع عمال تصحيح غير متزامنين',
          },
        ],
      },
      challenge: {
        en: 'Simultaneous exam start/submission spikes from 1,000+ students over unstable regional internet connections frequently overwhelm monolithic DB tables and drop unsaved answers.',
        ar: 'اندفاع أكثر من 1,000 طالب في لحظة بدء وتسليم واحدة عبر شبكات إنترنت غير مستقرة يؤدي عادة إلى اختناق الجداول الأحادية وفقدان إجابات الطلاب.',
      },
      solution: {
        en: 'Engineered local IndexedDB buffering with idempotent retries, PM2 Node.js clustering behind PgBouncer, 16 hash-partitioned PostgreSQL answer tables, and Redis/BullMQ deferred grading queues.',
        ar: 'تم بناء تخزين محلي عبر IndexedDB مع إعادة إرسال متكافئة، وعنقود Node.js خلف PgBouncer، وتقسيم جدول الإجابات إلى 16 جزءاً Hash-Partitioned مع طوابير Redis/BullMQ للتصحيح غير المتزامن.',
      },
    },
    liveUrl: '',
    githubUrl: 'https://github.com/altaibanas',
  },
  {
    id: 2,
    serial: '02',
    key: 'diafat-alrowqan',
    category: 'web',
    code: { en: 'VIP LUXURY SYSTEM', ar: 'منصة ضيافة ملكية' },
    featured: true,
    image: 'images/diafat-alrowqan.webp',
    tags: [
      'React 18+',
      'Tailwind CSS',
      'Interactive Cost Engine',
      'Framer Motion / GSAP',
      'RTL Luxury UI',
      'WhatsApp API Flow',
    ],
    metrics: {
      en: [
        'Real-Time Cost Configurator',
        'Bespoke Royal RTL UI',
        'Automated Booking Payload',
      ],
      ar: [
        'حاسبة تكلفة فورية',
        'هوية عربية ملكية RTL',
        'حجز واتساب منسق تلقائياً',
      ],
    },
    blueprint: {
      nodes: {
        en: [
          {
            layer: 'LUXURY INTERFACE',
            title: 'React 18 + Tailwind RTL UI',
            detail: 'Royal Navy (#0E1E36) & Luminous Gold (#C89B43) editorial typography',
          },
          {
            layer: 'PRICING ENGINE',
            title: 'Interactive Majlis Cost Calculator',
            detail: 'Instant guest-count, tent tier, and royal hospitality add-on computation',
          },
          {
            layer: 'STATE ORCHESTRATOR',
            title: 'Dynamic Package State Manager',
            detail: 'Zero-latency package comparison and custom event specification',
          },
          {
            layer: 'CONVERSION DISPATCH',
            title: 'WhatsApp Booking Payload Builder',
            detail: 'Serializes selected package & itemized estimate directly into WhatsApp',
          },
        ],
        ar: [
          {
            layer: 'الواجهة الملكية',
            title: 'واجهة React 18 + Tailwind RTL',
            detail: 'هوية الكحلي الملكي والذهبي المضيء بتايبوغرافي عربي فائق السلاسة',
          },
          {
            layer: 'محرك التسعير',
            title: 'حاسبة تكلفة المجالس والمناسبات',
            detail: 'احتساب فوري لعدد الضيوف وفئة المجلس وخدمات الضيافة الملكية',
          },
          {
            layer: 'إدارة الباقات',
            title: 'منسق الحالة التفاعلية للباقات',
            detail: 'تخصيص مرن للإضافات وتحديث فوري للتكلفة دون إعادة تحميل',
          },
          {
            layer: 'قناة التحويل',
            title: 'مولد رسالة الحجز عبر واتساب',
            detail: 'صياغة ملخص الطلب والتكلفة وإرساله مباشرة عبر رابط واتساب منسق',
          },
        ],
      },
      challenge: {
        en: 'VIP hospitality bookings require multi-variable customization (Majlis capacity, traditional coffee service, durations) where static price tables create friction and drop-offs.',
        ar: 'حجوزات الضيافة الملكية تتطلب تخصيصاً متعدد المتغيرات (سعة المجلس، طواقم القهوة، المدة) حيث تفشل الجداول الثابتة وتسبب عزوف العملاء.',
      },
      solution: {
        en: 'Built an RTL-first royal UI powered by an interactive live cost configurator that transforms complex package variables into an instant estimate and 1-click WhatsApp booking brief.',
        ar: 'تصميم واجهة RTL ملكية مدعومة بحاسبة تكلفة تفاعلية فورية تحول تفاصيل المناسبة إلى تسعيرة واضحة وملخص حجز جاهز عبر واتساب بضغطة زر.',
      },
    },
    liveUrl: '',
    githubUrl: 'https://github.com/altaibanas',
  },

  // TIER 2: 12 ELITE CURATED WORKS (STRICTLY 1 BEST PER VERTICAL)
  {
    id: 3,
    serial: '03',
    key: 'productly-dashboard',
    category: 'dashboard',
    code: { en: 'DASHBOARD SYSTEM', ar: 'لوحة تحليلات' },
    featured: false,
    image: 'images/dashbord-R.webp',
    tags: ['React', 'Analytics UI', 'Financial KPIs', 'Tailwind CSS'],
    liveUrl: 'https://e-commerce-dashboard-theta-gold.vercel.app',
    githubUrl: 'https://github.com/altaibanas/E-commerce-Dashboard',
  },
  {
    id: 4,
    serial: '04',
    key: 'vision-ui-dashboard',
    category: 'dashboard',
    code: { en: 'RTL ADMIN PANEL', ar: 'لوحة تحكم عربية' },
    featured: false,
    image: 'images/dashborad2-R.webp',
    tags: ['React', 'RTL Admin Panel', 'Data Reporting', 'Modern UI'],
    liveUrl: 'https://c-panel-ruddy.vercel.app/',
    githubUrl: 'https://github.com/altaibanas/c-panel',
  },
  {
    id: 5,
    serial: '05',
    key: 'yemeni-authentic-coffee',
    category: 'ecommerce',
    code: { en: 'HERITAGE COMMERCE', ar: 'متجر وهوية تراثية' },
    featured: false,
    image: 'images/YamanCoffee.webp',
    tags: ['React', 'Heritage Branding', 'Luxury Product UI', 'RTL Design'],
    liveUrl: 'https://yemeni-coffee-r.vercel.app',
    githubUrl: 'https://github.com/altaibanas/Yamani-Coffee-R',
  },
  {
    id: 6,
    serial: '06',
    key: 'webdevpro-academy',
    category: 'web',
    code: { en: 'EDTECH PLATFORM', ar: 'منصة تعليمية' },
    featured: false,
    image: 'images/webEducation.webp',
    tags: ['React', 'EdTech Platform', 'Course Architecture', 'Interactive UI'],
    liveUrl: 'https://webdev-academy-r.vercel.app',
    githubUrl: 'https://github.com/altaibanas/WebDev-Academy',
  },
  {
    id: 7,
    serial: '07',
    key: 'gamepro-platform',
    category: 'web',
    code: { en: 'GAMING COMMUNITY', ar: 'بوابة ألعاب' },
    featured: false,
    image: 'images/Gaming-R.webp',
    tags: ['React', 'High-Contrast UI', 'Gaming Hub', 'Dynamic Filtering'],
    liveUrl: 'https://gaming-beta-roan.vercel.app',
    githubUrl: 'https://github.com/altaibanas/Gaming',
  },
  {
    id: 8,
    serial: '08',
    key: 'dentalcare-clinic',
    category: 'web',
    code: { en: 'HEALTHCARE SYSTEM', ar: 'منصة طبية' },
    featured: false,
    image: 'images/dentast-R.webp',
    tags: ['React', 'Healthcare UX', 'Appointment Booking', 'Responsive UI'],
    liveUrl: 'https://dental-clinic-one-beryl.vercel.app',
    githubUrl: 'https://github.com/altaibanas/Dental-Clinic',
  },
  {
    id: 9,
    serial: '09',
    key: 'cpa-advisory-firm',
    category: 'web',
    code: { en: 'CORPORATE FINTECH', ar: 'استشارات مالية' },
    featured: false,
    image: 'images/portfolio-abd-v7.webp',
    tags: ['Tailwind CSS', 'Corporate FinTech', 'RTL Arabic', 'JavaScript'],
    liveUrl: 'https://altaibanas.github.io/portfolio-abd-v7/',
    githubUrl: 'https://github.com/altaibanas/portfolio-abd-v7',
  },
  {
    id: 10,
    serial: '10',
    key: 'techserve-solutions',
    category: 'web',
    code: { en: 'B2B TECH AGENCY', ar: 'وكالة تقنية' },
    featured: false,
    image: 'images/tech-v5.webp',
    tags: ['Tailwind CSS', 'B2B Digital Agency', 'JavaScript', 'Modern Layout'],
    liveUrl: 'https://altaibanas.github.io/tech-v5/',
    githubUrl: 'https://github.com/altaibanas/tech-v5',
  },
  {
    id: 11,
    serial: '11',
    key: 'creative-ads-agency',
    category: 'design',
    code: { en: 'BRAND & PRINT UI', ar: 'هوية وإعلان' },
    featured: false,
    image: 'images/ads-v3.webp',
    tags: ['Tailwind CSS', 'Brand & Print Agency', 'Visual Hierarchy', 'JavaScript'],
    liveUrl: 'https://altaibanas.github.io/ads-v3/',
    githubUrl: 'https://github.com/altaibanas/ads-v3',
  },
  {
    id: 12,
    serial: '12',
    key: 'nike-athletic-store',
    category: 'ecommerce',
    code: { en: 'E-COMMERCE STORE', ar: 'متجر إلكتروني' },
    featured: false,
    image: 'images/ShoesShop.webp',
    tags: ['React', 'E-Commerce UX', 'Product Showcase', 'Interactive Cart'],
    liveUrl: 'https://phone-shop-r-3xs2.vercel.app',
    githubUrl: 'https://github.com/altaibanas/Nike-Shoes-Shop-R',
  },
  {
    id: 13,
    serial: '13',
    key: 'world-travel-agency',
    category: 'web',
    code: { en: 'TRAVEL PLATFORM', ar: 'منصة سياحة وسفر' },
    featured: false,
    image: 'images/Travel.webp',
    tags: ['React', 'Travel Discovery', 'Destination Filtering', 'Responsive UI'],
    liveUrl: 'https://travel-website-r.vercel.app',
    githubUrl: 'https://github.com/altaibanas/Travel-Website-R',
  },
  {
    id: 14,
    serial: '14',
    key: 'yemeni-heritage-restaurant',
    category: 'web',
    code: { en: 'CULINARY IDENTITY', ar: 'ضيافة ومطعم تراثي' },
    featured: false,
    image: 'images/ResturantYamani.webp',
    tags: ['React', 'Hospitality UX', 'Interactive Menu', 'Cultural Identity'],
    liveUrl: 'https://resturant-yeman.vercel.app',
    githubUrl: 'https://github.com/altaibanas/ResturantYeman',
  },
];

// Technology to Project matching helper for Skills interactive filter
export const TECH_FILTER_TAGS = [
  { label: 'React', match: ['React', 'React 18+'] },
  { label: 'Tailwind CSS', match: ['Tailwind CSS'] },
  { label: 'TypeScript', match: ['TypeScript'] },
  { label: 'Node.js', match: ['Node.js'] },
  { label: 'PostgreSQL', match: ['PostgreSQL'] },
  { label: 'Redis & BullMQ', match: ['Redis & BullMQ'] },
  { label: 'RTL Architecture', match: ['RTL Luxury UI', 'RTL Admin Panel', 'RTL Arabic', 'RTL Design'] },
  { label: 'JavaScript', match: ['JavaScript'] },
];

export const getDefaultBlueprintForProject = (project, lang, projectCopy) => {
  if (project.blueprint) {
    return {
      nodes: project.blueprint.nodes[lang],
      challenge: project.blueprint.challenge[lang],
      solution: project.blueprint.solution[lang],
      metrics: project.metrics ? project.metrics[lang] : [],
    };
  }

  return {
    nodes:
      lang === 'ar'
        ? [
            {
              layer: 'الواجهة التفاعلية',
              title: project.tags[0] || 'React / Tailwind UI',
              detail: 'بناء هيكل مكونات نظيف وتجربة استخدام متجاوبة',
            },
            {
              layer: 'منطق التفاعل',
              title: project.tags[1] || 'Interactive State',
              detail: 'إدارة التصفية والعرض الديناميكي بسلاسة تامة',
            },
            {
              layer: 'النشر والاستضافة',
              title: project.liveUrl?.includes('vercel') ? 'Vercel Edge CDN' : 'GitHub Pages Edge',
              detail: 'توزيع سريع للأصول عبر شبكات CDN عالية الاعتمادية',
            },
          ]
        : [
            {
              layer: 'FRONTEND LAYER',
              title: project.tags[0] || 'React / Tailwind UI',
              detail: 'Modular UI composition and responsive grid architecture',
            },
            {
              layer: 'STATE & LOGIC',
              title: project.tags[1] || 'Interactive State',
              detail: 'Dynamic filtering, routing, and client-side state transitions',
            },
            {
              layer: 'EDGE DEPLOYMENT',
              title: project.liveUrl?.includes('vercel') ? 'Vercel Edge CDN' : 'GitHub Pages Edge',
              detail: 'Optimized static bundle delivery with rapid global edge caching',
            },
          ],
    challenge:
      lang === 'ar'
        ? 'تقديم تجربة استخدام سريعة ومنظمة تعكس هوية المجال بوضوح بصري عبر الهاتف وسطح المكتب.'
        : 'Delivering a fast, structured user journey tailored to the vertical with crisp visual hierarchy across mobile and desktop viewports.',
    solution: projectCopy.description,
    metrics: project.tags.slice(0, 3),
  };
};
