/** Wording of the start page in every interface language. English is repeated in index.html, so it paints first. */
export type Lang = "ar" | "bn" | "zh" | "en" | "fr" | "ru" | "es";

export interface Copy {
  name: string;
  dir?: "rtl";
  beta: string;
  title: string;
  open: string;
  drop: string;
  promise: string;
  sample: string;
  about: string;
  source: string;
  loading: string;
  failed: string;
  resume: string;
}

export const COPY: Record<Lang, Copy> = {
  ar: {
    name: "العربية",
    dir: "rtl",
    beta: "نسخة تجريبية",
    title: "عدّل ملف PDF مجانًا",
    open: "افتح ملف PDF",
    drop: "أو أفلته هنا",
    promise: "بلا تسجيل دخول. بلا إعلانات. ملفك يبقى على جهازك.",
    sample: "جرّب نموذجًا",
    about: "الخصوصية والحدود",
    source: "الشفرة المصدرية",
    loading: "جارٍ تجهيز المحرر",
    failed: "تعذّر تحميل المحرر. تحقق من الاتصال ثم حاول مرة أخرى.",
    resume: "متابعة العمل غير المحفوظ",
  },
  bn: {
    name: "বাংলা",
    beta: "পরীক্ষামূলক সংস্করণ",
    title: "বিনামূল্যে PDF সম্পাদনা করুন",
    open: "PDF খুলুন",
    drop: "অথবা এখানে ছেড়ে দিন",
    promise: "লগইন নেই। বিজ্ঞাপন নেই। ফাইল আপনার ডিভাইসেই থাকে।",
    sample: "নমুনা দিয়ে দেখুন",
    about: "গোপনীয়তা ও সীমাবদ্ধতা",
    source: "সোর্স কোড",
    loading: "এডিটর প্রস্তুত হচ্ছে",
    failed: "এডিটর লোড করা যায়নি। সংযোগ দেখে আবার চেষ্টা করুন।",
    resume: "অসংরক্ষিত কাজ চালিয়ে যান",
  },
  zh: {
    name: "中文",
    beta: "测试版",
    title: "免费编辑 PDF",
    open: "打开 PDF",
    drop: "或拖放到这里",
    promise: "无需登录，没有广告，文件始终留在您的设备上。",
    sample: "试用示例",
    about: "隐私与限制",
    source: "源代码",
    loading: "正在准备编辑器",
    failed: "编辑器未能加载。请检查网络连接后重试。",
    resume: "继续未保存的工作",
  },
  en: {
    name: "English",
    beta: "Beta",
    title: "Edit your PDF, free",
    open: "Open a PDF",
    drop: "or drop it here",
    promise: "No login. No ads. Your file stays on your device.",
    sample: "Try a sample",
    about: "Privacy and limits",
    source: "Source code",
    loading: "Getting the editor ready",
    failed: "The editor did not load. Check your connection and try again.",
    resume: "Continue unsaved work",
  },
  fr: {
    name: "Français",
    beta: "Version bêta",
    title: "Modifiez votre PDF, gratuitement",
    open: "Ouvrir un PDF",
    drop: "ou déposez-le ici",
    promise: "Sans compte. Sans publicité. Votre fichier reste sur votre appareil.",
    sample: "Essayer un exemple",
    about: "Confidentialité et limites",
    source: "Code source",
    loading: "Préparation de l’éditeur",
    failed: "L’éditeur ne s’est pas chargé. Vérifiez votre connexion et réessayez.",
    resume: "Reprendre le travail non enregistré",
  },
  ru: {
    name: "Русский",
    beta: "Бета-версия",
    title: "Редактируйте PDF бесплатно",
    open: "Открыть PDF",
    drop: "или перетащите его сюда",
    promise: "Без регистрации. Без рекламы. Файл остаётся на вашем устройстве.",
    sample: "Попробовать на примере",
    about: "Конфиденциальность и ограничения",
    source: "Исходный код",
    loading: "Редактор загружается",
    failed: "Редактор не загрузился. Проверьте подключение и попробуйте снова.",
    resume: "Продолжить несохранённую работу",
  },
  es: {
    name: "Español",
    beta: "Versión beta",
    title: "Edite su PDF gratis",
    open: "Abrir un PDF",
    drop: "o suéltelo aquí",
    promise: "Sin registro. Sin anuncios. Su archivo permanece en su dispositivo.",
    sample: "Probar un ejemplo",
    about: "Privacidad y límites",
    source: "Código fuente",
    loading: "Preparando el editor",
    failed: "El editor no se cargó. Compruebe su conexión e inténtelo de nuevo.",
    resume: "Continuar el trabajo sin guardar",
  },
};
