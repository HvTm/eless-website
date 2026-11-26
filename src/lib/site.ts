import {
  Boxes,
  Code2,
  Gem,
  Headset,
  LayoutTemplate,
  MonitorSmartphone,
  MousePointerClick,
  Puzzle,
  ScanSearch,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "ELESS",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"),
  slogan: "نحو مستقبل رقمي أكثر تطوراً",
  description:
    "نحوّل أفكارك إلى حلول رقمية متكاملة. نصمم المواقع الإلكترونية، ونطوّر التطبيقات والأنظمة الذكية لمساعدة الشركات والمتاجر والعلامات التجارية على النمو ومواكبة التطور الرقمي.",
  tagline: "حلول رقمية تصنع مستقبلاً أفضل لأعمالك.",
  motto: "Effortless — Less Effort, More Efficiency",
  mottoAr: "أقل جهد، أعلى كفاءة.",
  promise: "نحن لا نقدم مجرد خدمات تقنية، بل نبني شراكة رقمية تنمو مع أعمالك.",
};

/* ---------- Phones ---------- */

export type Phone = {
  /** Digits exactly as published, e.g. 07727699473 (this is what gets copied). */
  display: string;
  /** Grouped for reading: 0772 769 9473. */
  grouped: string;
  /** International, grouped: +964 772 769 9473. */
  intlGrouped: string;
  intl: string;
  whatsapp: string;
  tel: string;
  label: string;
};

const phone = (local: string, label: string): Phone => {
  const intl = `964${local.slice(1)}`;
  const n = local.slice(1);
  return {
    display: local,
    grouped: `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`,
    intlGrouped: `+964 ${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`,
    intl: `+${intl}`,
    whatsapp: `https://wa.me/${intl}`,
    tel: `tel:${local}`,
    label,
  };
};

export const PHONES: Phone[] = [
  phone("07727699473", "الخط الأول"),
  phone("07825822861", "الخط الثاني"),
];

/** Contact form submissions are delivered by Formspree to the company inbox. */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xljbzvlz";

export const whatsappLink = (p: Phone, text?: string) =>
  text ? `${p.whatsapp}?text=${encodeURIComponent(text)}` : p.whatsapp;

/* ---------- Navigation and section numbering ---------- */

export const NAV_LINKS = [
  { id: "home", label: "الرئيسية" },
  { id: "services", label: "خدماتنا" },
  { id: "finder", label: "اكتشف حلّك" },
  { id: "about", label: "من نحن" },
  { id: "why", label: "لماذا ELESS" },
  { id: "contact", label: "تواصل معنا" },
] as const;

/** Section index shown as 01 / 02 … — derived from page order so it never drifts. */
export const sectionNo = (id: (typeof NAV_LINKS)[number]["id"]) =>
  String(NAV_LINKS.findIndex((l) => l.id === id)).padStart(2, "0");

/* ---------- Services ---------- */

export type Service = {
  id: string;
  title: string;
  en: string;
  text: string;
  icon: LucideIcon;
  details: string;
  /** The business problem this service solves. */
  problem: string;
  provides: string[];
  audience: string[];
  examples: string[];
};

export const SERVICES: Service[] = [
  {
    id: "web",
    problem: "عملاؤك يبحثون عنك على الإنترنت ولا يجدون مكاناً موثوقاً يعرّفهم بك ويسهّل تواصلهم معك.",
    title: "تصميم وتطوير المواقع الإلكترونية",
    en: "Website Design & Development",
    text: "تصميم وتطوير مواقع إلكترونية احترافية ومتجاوبة تعكس هوية علامتك التجارية وتمنح عملاءك تجربة استخدام مميزة.",
    icon: MonitorSmartphone,
    details:
      "موقعك هو أول انطباع يأخذه العميل عنك. نصمم ونبني مواقع سريعة وواضحة تعمل على كل الأجهزة، مكتوبة بلغة عملائك، ومهيأة للظهور في نتائج البحث.",
    provides: [
      "تصميم واجهات خاص بهوية علامتك",
      "موقع متجاوب مع الهاتف والحاسوب",
      "تهيئة أساسية لمحركات البحث (SEO)",
      "نماذج تواصل وربط مع واتساب",
      "لوحة لتحديث المحتوى عند الحاجة",
    ],
    audience: ["الشركات والمكاتب", "العيادات والمراكز", "العلامات التجارية الناشئة"],
    examples: ["موقع تعريفي لشركة", "صفحة هبوط لحملة إعلانية", "موقع حجز مواعيد"],
  },
  {
    id: "mobile",
    problem: "صعوبة البقاء على تواصل دائم مع عملائك، واعتمادك على قنوات لا تملكها لاستقبال الطلبات.",
    title: "إنشاء تطبيقات الهواتف Android وiOS",
    en: "Mobile Application Development",
    text: "إنشاء تطبيقات الهواتف الذكية لأنظمة Android وiOS لتقديم خدماتك والوصول إلى عملائك بسهولة.",
    icon: Smartphone,
    details:
      "تطبيق على هاتف عميلك يعني حضوراً دائماً. نخطط التجربة ونطوّر تطبيقات لنظامي Android وiOS ونرافقك في نشرها على المتاجر.",
    provides: [
      "تصميم تجربة استخدام للتطبيق",
      "تطوير لنظامي Android وiOS",
      "إشعارات فورية وربط مع لوحة تحكم",
      "النشر على Google Play وApp Store",
    ],
    audience: ["المطاعم وخدمات التوصيل", "مقدمو الخدمات", "المشاريع التي تخدم عملاء متكررين"],
    examples: ["تطبيق طلبات وتوصيل", "تطبيق حجوزات", "تطبيق ولاء للعملاء"],
  },
  {
    id: "systems",
    problem: "بيانات متفرقة بين الدفاتر والجداول، وأخطاء في الحسابات والمخزون، ووقت ضائع في المتابعة اليدوية.",
    title: "تطوير أنظمة إدارة الشركات والمحلات",
    en: "Business Systems & Software",
    text: "تطوير أنظمة رقمية مخصصة لإدارة الشركات والمحلات والأعمال، وتحسين الكفاءة وتنظيم العمليات.",
    icon: Boxes,
    details:
      "بدل الدفاتر والجداول المتفرقة، نبني نظاماً واحداً ينظم المبيعات والمخزون والموظفين والتقارير، مصمماً على طريقة عملك أنت.",
    provides: [
      "تحليل طريقة العمل الحالية",
      "إدارة المبيعات والفواتير والمخزون",
      "صلاحيات للمستخدمين والفروع",
      "تقارير واضحة تساعد على القرار",
    ],
    audience: ["المحلات التجارية", "الشركات متعددة الفروع", "المستودعات والموزعون"],
    examples: ["نظام نقاط بيع", "نظام إدارة مخزون", "نظام إدارة موظفين ورواتب"],
  },
  {
    id: "ecommerce",
    problem: "البيع عبر الرسائل وحدها مرهق ومحدود: طلبات تضيع، وأسئلة متكررة، ولا صورة واضحة عن المبيعات.",
    title: "إنشاء المتاجر الإلكترونية",
    en: "E-commerce Solutions",
    text: "إنشاء متاجر إلكترونية احترافية تساعدك على عرض منتجاتك وإدارة عمليات البيع والوصول إلى عملائك عبر الإنترنت.",
    icon: ShoppingBag,
    details:
      "نحوّل منتجاتك إلى متجر يعمل على مدار الساعة: عرض أنيق للمنتجات، وسلة مشتريات سهلة، وإدارة للطلبات والمخزون من مكان واحد.",
    provides: [
      "متجر بتصميم خاص بعلامتك",
      "سلة مشتريات وطرق دفع مناسبة للسوق المحلي",
      "لوحة إدارة للطلبات والمنتجات",
      "ربط مع خدمات التوصيل",
    ],
    audience: ["محلات الأزياء والإكسسوارات", "متاجر الإلكترونيات", "من يبيع عبر إنستغرام ويريد متجراً"],
    examples: ["متجر ملابس", "متجر منتجات تجميل", "متجر جملة للتجار"],
  },
  {
    id: "custom",
    problem: "احتياج خاص لا تغطيه الأنظمة والقوالب الجاهزة، أو أدوات متعددة لا تعمل معاً.",
    title: "حلول تقنية مخصصة حسب احتياجات المشروع",
    en: "Custom Digital Solutions",
    text: "نطوّر حلولاً تقنية مخصصة حسب احتياجات مشروعك وطبيعة عملك.",
    icon: Puzzle,
    details:
      "بعض الأفكار لا تناسبها القوالب الجاهزة. نجلس معك لفهم الفكرة ثم نصمم ونبني حلاً خاصاً بها من الصفر.",
    provides: [
      "جلسة لفهم الفكرة وتحديد النطاق",
      "نموذج أولي قبل التطوير الكامل",
      "تطوير وربط مع الأنظمة الأخرى",
      "دعم وتطوير بعد الإطلاق",
    ],
    audience: ["أصحاب الأفكار الناشئة", "الشركات ذات الاحتياجات الخاصة", "من جرّب حلولاً جاهزة ولم تناسبه"],
    examples: ["منصة حجوزات خاصة", "بوابة للعملاء", "ربط أنظمة مختلفة ببعضها"],
  },
];

/* ---------- Why ELESS ---------- */

export const WHY: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "تصميم احترافي وعصري",
    text: "واجهات أنيقة تواكب أحدث اتجاهات التصميم وتمنح علامتك حضوراً لا يُنسى.",
    icon: Sparkles,
  },
  {
    title: "حلول مصممة حسب احتياجات مشروعك",
    text: "لا قوالب جاهزة؛ نبني كل حل انطلاقاً من أهدافك وطبيعة عملك.",
    icon: LayoutTemplate,
  },
  {
    title: "تجربة استخدام سهلة وسلسة",
    text: "رحلة واضحة لعملائك من أول نقرة حتى إتمام الطلب، على كل الأجهزة.",
    icon: MousePointerClick,
  },
  {
    title: "اهتمام بالتفاصيل والجودة",
    text: "نختبر ونراجع كل جزء قبل التسليم لأن الجودة تظهر في التفاصيل الصغيرة.",
    icon: Gem,
  },
  {
    title: "قابلية التطوير والتوسع",
    text: "بنية تقنية مرنة تنمو مع أعمالك وتستوعب ميزات جديدة دون إعادة البناء.",
    icon: TrendingUp,
  },
  {
    title: "دعم ومتابعة للمشاريع",
    text: "نبقى معك بعد الإطلاق بالدعم الفني والتحديثات والتحسين المستمر.",
    icon: Headset,
  },
];

/* ---------- Methodology ---------- */

export const PROCESS: { en: string; title: string; text: string; points: string[]; icon: LucideIcon }[] = [
  {
    en: "DISCOVER",
    title: "الاستكشاف",
    text: "الاستكشاف وفهم مشروعك واحتياجات عملائك.",
    points: ["جلسة تعارف وفهم للمشروع", "تحديد الأهداف والأولويات", "اقتراح الحل المناسب ونطاقه"],
    icon: ScanSearch,
  },
  {
    en: "DESIGN",
    title: "التصميم",
    text: "التصميم وبناء تجربة رقمية مناسبة لهوية مشروعك.",
    points: ["تخطيط رحلة المستخدم", "تصميم الواجهات بهوية علامتك", "مراجعة وتعديل معك"],
    icon: LayoutTemplate,
  },
  {
    en: "DEVELOPMENT",
    title: "التطوير",
    text: "التطوير وتحويل الأفكار إلى حلول رقمية عملية.",
    points: ["برمجة بتقنيات حديثة", "اختبار على الهاتف والحاسوب", "تجهيز الإطلاق"],
    icon: Code2,
  },
  {
    en: "GROWTH",
    title: "المتابعة والتطوير",
    text: "المتابعة والتطوير المستمر مع نمو أعمالك.",
    points: ["دعم فني بعد الإطلاق", "تحديثات وتحسينات مستمرة", "إضافة ميزات مع نمو أعمالك"],
    icon: TrendingUp,
  },
];

/* ---------- Project Finder ---------- */

export const BUSINESS_TYPES = ["محل تجاري", "شركة", "علامة تجارية", "مشروع ناشئ", "أخرى"] as const;

export const FINDER_SOLUTIONS = [
  "موقع إلكتروني",
  "تطبيق هاتف",
  "نظام إدارة",
  "متجر إلكتروني",
  "منظومة رقمية متكاملة",
  "استشارة تقنية",
] as const;

export const FINDER_GOALS = [
  "زيادة العملاء",
  "تنظيم العمل",
  "تحسين تجربة العملاء",
  "التحول الرقمي",
  "أكثر من هدف",
] as const;
