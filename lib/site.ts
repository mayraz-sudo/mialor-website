/**
 * כל התוכן של האתר במקום אחד.
 * placeholder: true = תמונה או טקסט זמני שיוחלף בחומרים המקוריים של MIALOR.
 * הסימון לא מוצג באתר; הוא רק עוזר למצוא מה עוד צריך להחליף (חפשו "placeholder").
 * להחלפת תמונה: שמים קובץ חדש בתיקייה public/images ומעדכנים כאן את הנתיב.
 */

export const SITE = {
  name: "MIALOR",
  nameHe: "מיאלור",
  /** וואטסאפ בפורמט בינלאומי (בלי 0 ובלי מקפים) – לקישורים */
  whatsappNumber: "972528709088",
  whatsappDisplay: "052-870-9088",
  instagram: "mialor__",
  instagramUrl: "https://www.instagram.com/mialor__/",
  /** שם העמוד בפייסבוק. כשיהיה קישור מלא לעמוד – למלא את facebookUrl */
  facebook: "מיאלור / MIALOR",
  facebookUrl: null as string | null,
  email: "mialor555@gmail.com",
};

export const whatsappLink = (text = "שלום מיאלור, אשמח לקבל פרטים") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const LOGO = {
  // קובץ הלוגו מתוך תיקיית "מארזים - שיווק", עם רקע שקוף
  full: { src: "/images/logo-gold.png", width: 658, height: 593 },
  mark: { src: "/images/mark-logo-gold.png", width: 360, height: 256 },
};

/** תמונות אווירה – מהתמונות בתיקייה שלא שויכו למוצר */
export const ATMOSPHERE = {
  eventRoundTable: { src: "/images/atmosphere/event-round-table.jpg", alt: "שולחן אירוע עגול עם מארזים בשקיות לבנות לכל אורחת" },
  rachelRow: { src: "/images/atmosphere/rachel-row.jpg", alt: "שורת מארזי נר סגולת רחל אמנו עם סרטי סאטן לבנים" },
  calla: { src: "/images/atmosphere/save-the-date-calla.jpg", alt: "הזמנת Save the Date בצורת קשת לצד פרח קאלה לבן" },
};

export const HERO = {
  eyebrow: "עיצוב אישי לאירועים",
  title: "עיצוב אישי לכל רגע מיוחד",
  subtitle: "מארזים לאירועים, הזמנות, הדפסות ועיצוב גרפי",
  cta: "לצפייה במוצרים",
  secondaryCta: "לשיחה בוואטסאפ",
  image: ATMOSPHERE.eventRoundTable.src,
  imageAlt: ATMOSPHERE.eventRoundTable.alt,
  /** איזה חלק של התמונה במרכז (CSS object-position) */
  imagePosition: "center 72%",
};

export type CategorySlug = "packages" | "invitations" | "branding";

export type Category = {
  slug: CategorySlug;
  title: string;
  navLabel: string;
  description: string;
  /** תיאור קצר לנייד (כמה מילים) */
  shortDescription: string;
  image: string;
  imageAlt: string;
};

/** ארבע הקטגוריות הראשיות, בסדר שבאפיון. חשיבות שווה לכולן. */
export const CATEGORIES: Category[] = [
  {
    slug: "packages",
    title: "מארזים וברכונים לאירועים",
    navLabel: "מארזים וברכונים",
    description: "מארזי שבת, פמוטים, נרות, סגולות וברכונים עם סרט תחרה – עם מיתוג אישי והקדשה.",
    shortDescription: "מתנות לאורחים בעיצוב אישי",
    image: "/images/products/round-candlesticks-blessing-1.jpg",
    imageAlt: "מארז פמוטים עגולים וברכת שבת שלום עטוף בצלופן וסרט סאטן",
  },
  {
    slug: "invitations",
    title: "הזמנות לאירועים",
    navLabel: "הזמנות",
    description: "הזמנות דיגיטליות בעיצוב אישי, גם עם סרטון מונפש.",
    shortDescription: "הזמנות בעיצוב אישי",
    image: "/images/products/digital-invitation-2.jpg",
    imageAlt: "הזמנת Save the Date עם מעטפת נייר וסרט תחרה",
  },
  {
    slug: "branding",
    title: "עיצוב גרפי ומיתוג",
    navLabel: "מיתוג ועיצוב",
    description: "לוגו זוגי, הזמנות ותפריטים בשפה גרפית אחת.",
    shortDescription: "לוגו זוגי ושפה גרפית",
    image: "/images/products/wedding-logo-2.jpg",
    imageAlt: "לוגו זוגי בזהב עם עיטורים על בד שמנת",
  },
];

export type Product = {
  id: string;
  name: string;
  /** תיאור מלא מהקובץ של MIALOR */
  description: string;
  /** קטגוריה ראשית; מוצר יכול להופיע בכמה קטגוריות */
  categories: CategorySlug[];
  /** מחיר התחלתי בשקלים. null = "מחיר לפי הזמנה". */
  priceFrom: number | null;
  /** ליחידה / לעיצוב */
  unit: string;
  minQty: number;
  customization: string | null;
  leadTime: string;
  /** תמונות המוצר. מערך ריק = "Coming soon" */
  images: string[];
  /** סרטון קצר (אופציונלי) – מוצג במקום התמונה, בלי קול */
  video?: { src: string; poster: string };
};

/** זמן הכנה להזמנות כמות */
const EVENT_LEAD_TIME = "עד 20 יחידות – כשבועיים; מעל 20 יחידות – כחודש. מומלץ לבדוק זמינות מראש.";
const PACKAGE_CUSTOM = "ניתן להוסיף מדבקה במיתוג אישי על המארז והקדשה אישית בתחתית הברכה המצורפת.";
const BOOKLET_CUSTOM = "ניתן להוסיף הקדשה אישית בתחתית הברכון, בהתאמה לאירוע שלכם.";
const img = (slug: string, n: number) => Array.from({ length: n }, (_, i) => `/images/products/${slug}-${i + 1}.jpg`);

/** כל המוצרים – לפי הקובץ "MIALOR – פרטים לאתר" */
export const PRODUCTS: Product[] = [
  { id: "rachel-segula-set-event", name: "סט סגולת רחל אמנו", categories: ["packages"], priceFrom: 50, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("rachel-segula-set", 1),
    description: "הסט המלא לסגולת רחל אמנו – 40 ימים רצופים: פמוט מגבס, 40 נרות שבת, כרטיס עם סדר הסגולה ותפילת רחל אמנו וקופת צדקה שקופה, ארוז בשקית מתנה עם חלון וסרט סאטן. מתנה מרגשת לאורחות בהפרשת חלה ובאירועים." },
  { id: "rose-candles-shabbat", name: "מארז סדר הדלקת נרות וזוג נרות ריחניים בצורת פרח", categories: ["packages"], priceFrom: 35, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: "מיתוג אישי עם שם האירוע או השמות שלכם. הנרות בכל צבע – כתבו בהערות איזה צבע תרצו.", images: ["/images/products/rose-candles-shabbat-1.jpg"],
    description: "ברכת סדר הדלקת נרות שבת וזוג נרות ריחניים בצורת פרח, באריזת צלופן עם סרט סאטן ותגית מיתוג אישית. מתאים להפרשות חלה, חינות, שבת חתן, ימי הולדת – ולכל אירוע." },
  { id: "hamsa-candle-mizmor", name: "מארז נר ריחני חמסה ומזמור לתודה", categories: ["packages"], priceFrom: 19, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: "מיתוג אישי עם שם האירוע או השמות שלכם. הנר קיים במבחר צבעים – כתבו בהערות איזה צבע תרצו.", images: ["/images/products/hamsa-candle-mizmor-v2-1.jpg", "/images/products/hamsa-candle-mizmor-v2-2.jpg"],
    description: "נר ריחני בצורת חמסה, במבחר צבעים, באריזת צלופן עם ברכת מזמור לתודה ומיתוג אישי. מתאים במיוחד לחינות." },
  { id: "teddy-candle-mizmor", name: "מארז נר ריחני דובי ומזמור לתודה", categories: ["packages"], priceFrom: 22, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: "מיתוג אישי עם שם התינוק/ת או שם האירוע. הדובי בוורוד או בתכלת – כתבו בהערות איזה צבע תרצו.", images: ["/images/products/teddy-candle-mizmor-1.jpg", "/images/products/teddy-candle-mizmor-2.jpg"],
    description: "נר ריחני בצורת דובי עם לב, בוורוד או בתכלת, באריזת צלופן עם סרט סאטן, ברכת מזמור לתודה ותגית מיתוג אישית. מתנה מתוקה לאורחים בבריתה, בברית וביום הולדת."
  },
  { id: "rachel-candle", name: "מארז נר סגולת רחל אמנו", categories: ["packages"], priceFrom: 40, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("rachel-candle", 1),
    description: "מארז לאירועים בהזמנה בכמות: פמוט רחל אמנו מגבס, ברכה תואמת ואריזה יוקרתית, עם אפשרות למיתוג אישי. מתנה מרגשת לאורחות בהפרשת חלה ובאירועים. (לסט המלא עם 40 נרות וקופת צדקה – ראו \"סט סגולת רחל אמנו\".)" },
  // בקובץ סומן "הזמנות לאירועים" – הועבר למארזים כי זה מארז (לאישור)
  { id: "round-candlesticks-blessing", name: "מארז פמוטים עגולים מגבס וברכה שבת שלום", categories: ["packages"], priceFrom: 33, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("round-candlesticks-blessing", 1),
    description: "מארז שבת אלגנטי הכולל זוג פמוטים עגולים מגבס בעבודת יד וברכה מעוצבת להדלקת נרות שבת. מתנה אישית ומלאת משמעות, עם אפשרות למיתוג בהתאמה לאירוע." },
  { id: "digital-invitation", name: "עיצוב הזמנה דיגיטלית", categories: ["invitations", "branding"], priceFrom: 100, unit: "לעיצוב", minQty: 1, leadTime: "יום עסקים אחד", customization: null, images: img("digital-invitation", 4),
    description: "הזמנה דיגיטלית בעיצוב אישי ומוקפד, המותאמת לסגנון ולפרטי האירוע שלכם. דרך אלגנטית ומיוחדת להזמין את האורחים ולשתף את ההתרגשות לקראת היום הגדול." },
  { id: "wedding-logo", name: "לוגו לחתונה", categories: ["branding"], priceFrom: 100, unit: "לעיצוב", minQty: 1, leadTime: "יום עסקים אחד", customization: null, images: img("wedding-logo", 5),
    description: "לוגו זוגי בעיצוב אישי, המשלב את ראשי התיבות או שמות בני הזוג בסגנון אלגנטי ועל־זמני. מושלם למיתוג הזמנות, תפריטים, מזכרות ופריטים נוספים לחתונה." },
  { id: "digital-invitation-video", name: "הזמנה דיגיטלית עם סרטון", categories: ["invitations", "branding"], priceFrom: 130, unit: "לעיצוב", minQty: 1, leadTime: "יום עסקים אחד", customization: null,
    images: ["/images/products/digital-invitation-video-poster.jpg"],
    video: { src: "/images/products/digital-invitation-video.mp4", poster: "/images/products/digital-invitation-video-poster.jpg" },
    description: "הזמנה דיגיטלית מונפשת בעיצוב אישי, המשלבת תנועה, אלמנטים גרפיים ופרטי האירוע. דרך מרשימה ומקורית להזמין את האורחים וליצור ציפייה לקראת האירוע." },
  { id: "square-candlesticks-blessing", name: "מארז פמוטים מרובעים מגבס וברכה שבת שלום", categories: ["packages"], priceFrom: 35, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("square-candlesticks-blessing", 1),
    description: "מארז שבת קלאסי הכולל זוג פמוטים מרובעים מגבס בעבודת יד וברכה מעוצבת להדלקת נרות שבת. מתנה שימושית ומרגשת עם אפשרות למיתוג אישי." },
  { id: "shabbat-candles-blessing", name: "מארז ברכה ונרות שבת", categories: ["packages"], priceFrom: 10, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("shabbat-candles-blessing", 1),
    description: "מארז עדין ומלא משמעות הכולל נרות שבת וברכה מעוצבת להדלקת נרות. מתנה מקסימה להפרשת חלה, שבת חתן ואירועים משפחתיים, עם אפשרות להקדשה אישית." },
  { id: "crystal-candlesticks-bag", name: "מארז פמוטי זכוכית יוקרתיים ונרות גבוהים", categories: ["packages"], priceFrom: 45, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: ["/images/products/crystal-candlesticks-bag-1.jpg"],
    description: "זוג פמוטים יוקרתיים מזכוכית מעוטרת בדוגמת יהלום, זוג נרות שבת גבוהים קשורים בסרט סאטן וברכת סדר הדלקת נרות שבת מעוצבת – בשקית מתנה לבנה עם חלון שקוף וסרט. מתנה מפוארת לאורחות בהפרשת חלה, בשבת חתן ובכל אירוע." },
  { id: "square-glass-blessing", name: "מארז פמוטים מרובעים מזכוכית וברכה", categories: ["packages"], priceFrom: 26, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: ["/images/products/square-glass-blessing-1.jpg"],
    description: "זוג פמוטים מרובעים מזכוכית עם נרות, וברכת סדר הדלקת נרות שבת מעוצבת, באריזת צלופן עם סרט סאטן ותגית מיתוג אישית. מתנה אלגנטית לאורחים בכל אירוע." },
  { id: "glass-candlesticks-blessing", name: "מארז פמוטים מזכוכית וברכה", categories: ["packages"], priceFrom: 22, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("glass-candlesticks-blessing", 1),
    description: "מארז אלגנטי הכולל פמוטים מזכוכית וברכה בעיצוב נקי וקלאסי. מזכרת מיוחדת ושימושית לאורחים, המשלבת יופי ועדינות ומתאימה למגוון אירועים." },
  { id: "havdalah-full", name: "מארז סדר הבדלה שלם", categories: ["packages"], priceFrom: 35, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: ["/images/products/havdalah-full-2.jpg", "/images/products/havdalah-full-1.jpg"],
    description: "כל מה שצריך להבדלה: נר הבדלה קלוע, בשמים (ציפורן) בבקבוקון זכוכית עם פקק שעם, גפרורים וכרטיס סדר הבדלה מעוצב – באריזת צלופן עם סרט סאטן. מתנה מכובדת ושימושית לאורחים." },
  { id: "havdalah-box", name: "מארז הבדלה יוקרתי בקופסה", categories: ["packages"], priceFrom: 45, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: ["/images/products/havdalah-box-1.jpg"],
    description: "נר הבדלה מיוחד בעבודת יד עם הכיתוב \"הבדלה\", בשמים (ציפורן) בבקבוקון זכוכית עם פקק שעם וקופסת גפרורים – בקופסה שקופה מהודרת על מצע נייר מסולסל, עם סרט סאטן. מתנה יוקרתית לאורחים בשבת חתן, בברית ובכל אירוע." },
  { id: "havdalah", name: "מארז הבדלה", categories: ["packages"], priceFrom: 20, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("havdalah", 1),
    description: "מארז מיוחד בהשראת מסורת ההבדלה, הכולל נר הבדלה וברכון מעוצב עם סדר ההבדלה. מתנה בעלת משמעות לסיום השבת, עם אפשרות למיתוג אישי." },
  { id: "eshet-chayil-scarf", name: "מארז מטפחת לראש אשת חיל", categories: ["packages"], priceFrom: 25, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("eshet-chayil-scarf", 2),
    description: "מארז נשי ואלגנטי הכולל מטפחת לראש בהשראת ברכת אשת חיל. מתנה אישית ומרגשת להפרשת חלה, שבת חתן ואירועים מיוחדים, עם אפשרות למיתוג והקדשה." },
  { id: "round-candlesticks", name: "מארז פמוטים עגולים מגבס שבת שלום", categories: ["packages"], priceFrom: 26, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("round-candlesticks", 1),
    description: "זוג פמוטים עגולים מגבס בעבודת יד, בעיצוב מינימליסטי ועל־זמני. מתנה אלגנטית ושימושית לאורחים, עם אפשרות לאריזה ומיתוג בהתאמה לאירוע." },
  { id: "square-candlesticks", name: "מארז פמוטים מרובעים מגבס שבת שלום", categories: ["packages"], priceFrom: 28, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("square-candlesticks", 1),
    description: "זוג פמוטים מרובעים מגבס בעבודת יד, בעיצוב נקי ומוקפד. מזכרת מיוחדת מאירוע מרגש, המשלבת שימושיות, יופי ואפשרות למיתוג אישי." },
  { id: "booklet-mizmor-candles", name: "ברכון מזמור לתודה וסדר הדלקת נרות עם סרט תחרה", categories: ["packages"], priceFrom: 20, unit: "ליחידה", minQty: 10, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-mizmor-candles-1-lia.jpg", "/images/products/booklet-mizmor-candles-2-lia.jpg", "/images/products/booklet-mizmor-candles-3.jpg"],
    description: "ברכון מעוצב המשלב את מזמור לתודה וסדר הדלקת נרות שבת. בעיצוב קלאסי ועדין, עם סרט תחרה למראה חגיגי ואלגנטי. מזכרת מרגשת עם אפשרות להקדשה אישית." },
  { id: "booklet-mini-tehillim", name: "ברכון סדר הדלקת נרות ומזמור לתודה עם תהילים קטן", categories: ["packages"], priceFrom: 25, unit: "ליחידה", minQty: 20, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-mini-tehillim-1-lia.jpg"],
    description: "ברכון סדר הדלקת נרות שבת ומזמור לתודה עם סרט תחרה, יחד עם ספר תהילים קטן בשקית אורגנזה, ארוז בשקית שקופה עם פפיון. מזכרת מרגשת עם אפשרות להקדשה אישית." },
  { id: "booklet-tealights", name: "ברכון סדר הדלקת נרות ומזמור לתודה עם נרות שבת", categories: ["packages"], priceFrom: 22, unit: "ליחידה", minQty: 20, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-tealights-1-lia.jpg"],
    description: "ברכון סדר הדלקת נרות שבת ומזמור לתודה עם סרט תחרה, יחד עם זוג נרות שבת, ארוז בשקית שקופה עם פפיון. מזכרת מרגשת עם אפשרות להקדשה אישית." },
  { id: "booklet-shacharit", name: "ברכון ברכת השחר וברכות התורה עם סרט תחרה", categories: ["packages"], priceFrom: 20, unit: "ליחידה", minQty: 10, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-shacharit-1-lia.jpg", "/images/products/booklet-shacharit-2.jpg"],
    description: "ברכון מעוצב הכולל את ברכות השחר וברכות התורה, בעיצוב מוקפד עם סרט תחרה עדין. מתנה בעלת משמעות, המתאימה למגוון אירועים ולמיתוג אישי." },
  { id: "booklet-candles-eshet-chayil", name: "ברכון סדר הדלקת נרות שבת ואשת חיל עם סרט תחרה", categories: ["packages"], priceFrom: 20, unit: "ליחידה", minQty: 10, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-candles-eshet-chayil-1-lia.jpg"],
    description: "ברכון אלגנטי המשלב את סדר הדלקת נרות שבת ומזמור אשת חיל. מעוטר בסרט תחרה עדין, ומשמש מזכרת אישית ומרגשת מאירוע מיוחד." },
  { id: "booklet-mizmor-candles-challah", name: "ברכון מזמור לתודה, סדר הדלקת נרות והפרשת חלה עם סרט תחרה", categories: ["packages"], priceFrom: 20, unit: "ליחידה", minQty: 10, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-mizmor-candles-challah-1-lia.jpg"],
    description: "ברכון חגיגי המשלב את מזמור לתודה, סדר הדלקת נרות שבת וסדר הפרשת חלה. מעוצב בסגנון קלאסי עם סרט תחרה, ומתאים במיוחד כמתנה לאורחות בערב הפרשת חלה." },
  { id: "booklet-rachel-candles", name: "ברכון רחל אמנו וסדר הדלקת נרות שבת עם סרט תחרה", categories: ["packages"], priceFrom: 20, unit: "ליחידה", minQty: 10, leadTime: "3 ימי עסקים", customization: BOOKLET_CUSTOM, images: ["/images/products/booklet-rachel-candles-1-lia.jpg"],
    description: "ברכון מעוצב המשלב את סגולת רחל אמנו וסדר הדלקת נרות שבת. עם סרט תחרה עדין ואפשרות להקדשה אישית, ליצירת מזכרת מרגשת ומלאת משמעות." },
  { id: "menu-design", name: "עיצוב תפריט (קובץ בלבד)", categories: ["branding"], priceFrom: 169, unit: "לעיצוב", minQty: 1, leadTime: "יום עסקים אחד", customization: null, images: img("menu-design", 2),
    description: "תפריט לאירוע בעיצוב אישי ואלגנטי, המותאם לקונספט, לצבעים ולמיתוג שלכם. הקובץ נשלח בפורמט דיגיטלי מוכן להדפסה, ללא שירותי הדפסה." },
  { id: "round-candlesticks-bag", name: "מארז פמוטים עגולים מגבס שבת שלום וברכה בשקית יוקרתית", categories: ["packages"], priceFrom: 37, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("round-candlesticks-bag", 1),
    description: "מארז שבת אלגנטי הכולל זוג פמוטים עגולים מגבס בעבודת יד וברכה מעוצבת להדלקת נרות שבת. המארז מגיע בשקית יוקרתית ומוקפדת, עם אפשרות למיתוג אישי בהתאמה לאירוע." },
  { id: "square-candlesticks-bag", name: "מארז פמוטים מרובעים מגבס שבת שלום וברכה בשקית יוקרתית", categories: ["packages"], priceFrom: 38, unit: "ליחידה", minQty: 20, leadTime: EVENT_LEAD_TIME, customization: PACKAGE_CUSTOM, images: img("square-candlesticks-bag", 1),
    description: "מארז שבת קלאסי ומוקפד הכולל זוג פמוטים מרובעים מגבס בעבודת יד וברכה מעוצבת להדלקת נרות שבת. מוגש בשקית יוקרתית עם אפשרות למיתוג והקדשה אישית." },
  { id: "corduroy-siddur-event", name: "סידור בכריכת בד קורדרוי צבעוני", categories: ["packages"], priceFrom: 50, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: ורוד, בז׳, תכלת, כתום, חום וכחול כהה. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: img("corduroy-siddur", 2),
    description: "סידור בכריכת בד קורדרוי, מתנה מכובדת ושימושית לאורחים, בשישה צבעים. ₪50 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "siddur-corduroy-event", name: "סידור מבד קורדרוי", categories: ["packages"], priceFrom: 45, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בשלושה צבעים: כחול כהה, לבן וחום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/siddur-corduroy-navy.jpg", "/images/products/siddur-corduroy-white.jpg", "/images/products/siddur-corduroy-brown.jpg"],
    description: "סידור בכריכת בד קורדרוי עם הטבעת ״סידור״, מתנה מכובדת לאורחים. ₪45 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "siddur-kis-event", name: "סידור כיס ״כוונת הלב״", categories: ["packages"], priceFrom: 30, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בשלושה גוונים: לבן עם זהב, לבן עם כסף, ולבן עם ורוד. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/siddur-kis-pink.jpg", "/images/products/siddur-kis-gold.jpg", "/images/products/siddur-kis-silver.jpg"],
    description: "סידור כיס ״כוונת הלב לבת ישראל״ בכריכה חלקה ומהודרת, קטן ונוח לתיק. ₪30 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "tehillim-event", name: "תהילים מבד קורדרוי", categories: ["packages"], priceFrom: 40, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בשלושה צבעים: כחול כהה, לבן וחום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/tehillim-corduroy-navy.jpg", "/images/products/tehillim-corduroy-white.jpg", "/images/products/tehillim-corduroy-brown.jpg"],
    description: "ספר תהילים בכריכת בד קורדרוי מהודרת, מתנה מכובדת לאורחים. ₪40 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "tehillim-stone-event", name: "תהילים בסגנון אבן ירושלמית", categories: ["packages"], priceFrom: 35, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בשלושה צבעים: ורוד, לבן ובז׳. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/tehillim-stone-beige.jpg", "/images/products/tehillim-stone-pink.jpg", "/images/products/tehillim-stone-white.jpg"],
    description: "ספר תהילים בכריכה בעיצוב אבני הכותל, עם הטבעה מבריקה. ₪35 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "sefer-dvarim-event", name: "ספר דברים מבד קורדרוי", categories: ["packages"], priceFrom: 40, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: img("sefer-dvarim", 3),
    description: "ספר דברים בכריכת בד קורדרוי מהודרת, מתנה מכובדת לאורחים. ₪40 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "dvarim-stone-event", name: "ספר דברים בסגנון אבן ירושלמית", categories: ["packages"], priceFrom: 35, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בשלושה צבעים: ורוד, לבן ובז׳. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/dvarim-stone-white.jpg", "/images/products/dvarim-stone-pink.jpg", "/images/products/dvarim-stone-beige.jpg"],
    description: "ספר דברים בכריכה בעיצוב אבני הכותל, עם הטבעה מבריקה. ₪35 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-corduroy", name: "סידור ויברך דוד מבד קורדרוי", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: דובדבן, שזיף, לבן, אבן בז׳, תכלת, שחור, מוקה, כתום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-corduroy-1.jpg", "/images/products/vd-siddur-corduroy-2.jpg", "/images/products/vd-siddur-corduroy-3.jpg", "/images/products/vd-siddur-corduroy-4.jpg"],
    description: "סידור ויברך דוד בכריכת בד קורדרוי רכה ונעימה, במגוון צבעים. מתנה מכובדת ושימושית לאורחים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-cashmere-box", name: "סידור ויברך דוד קשמיר בקופסה", categories: ["packages"], priceFrom: 75, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: אבן שמנת, חום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-cashmere-box-1.jpg", "/images/products/vd-siddur-cashmere-box-2.jpg"],
    description: "סידור ויברך דוד בכריכת בד קשמיר יוקרתית, מגיע בקופסה מהודרת. מתנה מרשימה במיוחד. ₪75 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-bat-corduroy", name: "סידור לבת ישראל מבד קורדרוי", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: פטל, אבן, לבן, ורוד כסף. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-bat-corduroy-1.jpg", "/images/products/vd-siddur-bat-corduroy-2.jpg", "/images/products/vd-siddur-bat-corduroy-3.jpg", "/images/products/vd-siddur-bat-corduroy-4.jpg"],
    description: "סידור לבת ישראל בכריכת בד קורדרוי, בעיצוב נשי ועדין. מתנה מושלמת לבת מצווה, להפרשת חלה ולאירועי נשים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-bat-cashmere-box", name: "סידור לבת ישראל קשמיר בקופסה", categories: ["packages"], priceFrom: 75, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בצבע: אבן שמנת. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-bat-cashmere-box-1.jpg"],
    description: "סידור לבת ישראל בכריכת בד קשמיר בגוון אבן שמנת, מגיע בקופסה מהודרת. ₪75 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-bat-leather", name: "סידור לבת ישראל דמוי עור לבן", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בצבע: לבן. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-bat-leather-1.jpg"],
    description: "סידור לבת ישראל בכריכה לבנה דמוית עור, נקייה ואלגנטית. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-beton", name: "סידור דגם בטון", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: אבן טבעית, חום שוקולד, שחור חצות, ניוד פנינה, ירוק פיסטוק, לבן קריסטל, ורוד סחלב, תכלת יהלום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-beton-1.jpg", "/images/products/vd-siddur-beton-2.jpg", "/images/products/vd-siddur-beton-3.jpg", "/images/products/vd-siddur-beton-4.jpg"],
    description: "סידור בכריכה בעיצוב בטון מודרני, במגוון גוונים טבעיים ועדינים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-jewel", name: "סידור דגם תכשיט", categories: ["packages"], priceFrom: 70, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: ירוק אקליפטוס, אפור אבן, חום אגוז, ניוד פודרה, אבן טבעית. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-jewel-1.jpg", "/images/products/vd-siddur-jewel-2.jpg", "/images/products/vd-siddur-jewel-3.jpg", "/images/products/vd-siddur-jewel-4.jpg"],
    description: "סידור בעיצוב תכשיט מהודר, במגוון גוונים רכים. ₪70 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-tweed", name: "סידור מבד טוויד", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: ורוד בהיר, ירוק כהה, קברנה, חול ים, ירוק מרווה, כחול נייבי, כחול ג׳ינס משופשף, ורוד עתיק, קאמל, חום אדמה, טורקיז מנטה. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-tweed-1.jpg", "/images/products/vd-siddur-tweed-2.jpg", "/images/products/vd-siddur-tweed-3.jpg", "/images/products/vd-siddur-tweed-4.jpg"],
    description: "סידור בכריכת בד טוויד במבחר גדול של צבעים. מתנה אלגנטית ושימושית לאורחים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-elegant", name: "סידור מבד אלגנט", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: ירוק זית, אבן, אוקיינוס. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-elegant-1.jpg", "/images/products/vd-siddur-elegant-2.jpg", "/images/products/vd-siddur-elegant-3.jpg"],
    description: "סידור בכריכת בד אלגנט בגוונים עמוקים ומהודרים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-siddur-jute", name: "סידור מבד יוטה", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: תכלת, בורדו יין. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-siddur-jute-1.jpg", "/images/products/vd-siddur-jute-2.jpg"],
    description: "סידור בכריכת בד יוטה טבעי, במראה כפרי וחם. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-tehillim-corduroy", name: "תהילים המבואר מבד קורדרוי", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: ורוד, שחור, כתום, לבן עם הטבעת כסף, לבן, תכלת, אבן בז'. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-tehillim-corduroy-1.jpg", "/images/products/vd-tehillim-corduroy-2.jpg", "/images/products/vd-tehillim-corduroy-3.jpg", "/images/products/vd-tehillim-corduroy-4.jpg"],
    description: "ספר תהילים המבואר בכריכת בד קורדרוי, במגוון צבעים. מתנה מכובדת לאורחים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-tehillim-tweed", name: "תהילים המבואר מבד טוויד", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: ורוד בהיר, ירוק כהה, קברנה, חול ים. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-tehillim-tweed-1.jpg", "/images/products/vd-tehillim-tweed-2.jpg", "/images/products/vd-tehillim-tweed-3.jpg", "/images/products/vd-tehillim-tweed-4.jpg"],
    description: "ספר תהילים המבואר בכריכת בד טוויד. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-tehillim-elegant", name: "תהילים המבואר מבד אלגנט", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: אבן, ירוק זית, אוקיינוס. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-tehillim-elegant-1.jpg", "/images/products/vd-tehillim-elegant-2.jpg", "/images/products/vd-tehillim-elegant-3.jpg"],
    description: "ספר תהילים המבואר בכריכת בד אלגנט בגוונים עמוקים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-tehillim-jute", name: "תהילים המבואר מבד יוטה", categories: ["packages"], priceFrom: 45, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בצבע: כחול עמוק. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-tehillim-jute-1.jpg"],
    description: "ספר תהילים המבואר בכריכת בד יוטה בגוון כחול עמוק. ₪45 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-tehillim-leather", name: "תהילים מבואר דמוי עור", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בצבע: אבן. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-tehillim-leather-1.jpg"],
    description: "ספר תהילים מבואר בכריכה דמוית עור בגוון אבן. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-tehillim-jewel", name: "תהילים דגם תכשיט", categories: ["packages"], priceFrom: 70, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: אפור אבן, חום אגוז, ירוק אקליפטוס, אבן טבעית, ניוד פודרה. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-tehillim-jewel-1.jpg", "/images/products/vd-tehillim-jewel-2.jpg", "/images/products/vd-tehillim-jewel-3.jpg", "/images/products/vd-tehillim-jewel-4.jpg"],
    description: "ספר תהילים בעיצוב תכשיט מהודר, במגוון גוונים רכים. ₪70 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-dvarim-corduroy", name: "ספר דברים ויברך דוד מבד קורדרוי", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: אבן בז׳, לבן, תכלת. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-dvarim-corduroy-1.jpg", "/images/products/vd-dvarim-corduroy-2.jpg", "/images/products/vd-dvarim-corduroy-3.jpg"],
    description: "ספר דברים בכריכת בד קורדרוי. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-dvarim-jute", name: "ספר דברים מבד יוטה", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בצבע: כחול עמוק. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-dvarim-jute-1.jpg"],
    description: "ספר דברים בכריכת בד יוטה בגוון כחול עמוק. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-kiddush-cashmere", name: "ספר הקידוש המורחב מבד קשמיר", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: חול מדברי, שמנת, בורדו, אבן. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-kiddush-cashmere-1.jpg", "/images/products/vd-kiddush-cashmere-2.jpg", "/images/products/vd-kiddush-cashmere-3.jpg", "/images/products/vd-kiddush-cashmere-4.jpg"],
    description: "ספר הקידוש המורחב בכריכת בד קשמיר – לשבתות וחגים. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-kiddush-leather", name: "ספר הקידוש דמוי עור עם הטבעות זהב", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "בצבע: חום הטבעות זהב. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-kiddush-leather-1.jpg"],
    description: "ספר הקידוש בכריכה דמוית עור חומה עם הטבעות זהב. ₪60 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-kiddush-booklet", name: "ברכון סדר הקידוש", categories: ["packages"], priceFrom: 40, unit: "ליחידה", minQty: 30, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: כחול עמוק, כתום, תכלת, בורדו יין, חום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-kiddush-booklet-1.jpg", "/images/products/vd-kiddush-booklet-2.jpg", "/images/products/vd-kiddush-booklet-3.jpg", "/images/products/vd-kiddush-booklet-4.jpg"],
    description: "ברכון סדר הקידוש לשבת וחג, במגוון צבעים. ₪40 ליחידה, מחיר כמות מ־30 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-haggadah", name: "הגדה של פסח", categories: ["packages"], priceFrom: 60, unit: "ליחידה", minQty: 10, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: דגם אופל (מהדורה מוגבלת), אבן בז', בורדו יין, כחול. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-haggadah-1.jpg", "/images/products/vd-haggadah-2.jpg", "/images/products/vd-haggadah-3.jpg", "/images/products/vd-haggadah-4.jpg"],
    description: "הגדה של פסח מעוצבת, במגוון כריכות. ₪60 ליחידה, מחיר כמות מ־10 יחידות. הטבעה של שם האירוע – ₪250 לכל ההזמנה." },
  { id: "vd-machzor-set", name: "סט מחזורים", categories: ["packages"], priceFrom: 255, unit: "לסט", minQty: 10, leadTime: EVENT_LEAD_TIME, customization: "במגוון צבעים: כתום, אבן בז', צבעוני, כחול, חום. כתבו בהערות איזה צבע תרצו. אפשר להוסיף הטבעה של שם האירוע – ₪250 לכל ההזמנה, בלי קשר לכמות.", images: ["/images/products/vd-machzor-set-1.jpg", "/images/products/vd-machzor-set-2.jpg", "/images/products/vd-machzor-set-3.jpg", "/images/products/vd-machzor-set-4.jpg"],
    description: "סט מחזורים לכל חגי השנה, בכריכה מעוצבת. כתום או צבעוני – ₪255 לסט; אבן בז׳ קורדרוי – ₪300; חום או כחול – ₪385. מחיר כמות מ־10 סטים." },
];

/** אילו מוצרים מוצגים בדף הבית ובאיזה סדר (6 מובילים). אפשר להחליף מזהים כאן. */
export const HOME_FEATURED_IDS = [
  "rachel-candle",
  "round-candlesticks-bag",
  "digital-invitation-video",
  "eshet-chayil-scarf",
  "booklet-mizmor-candles",
  "wedding-logo",
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const homeFeatured = () =>
  HOME_FEATURED_IDS.map(productById).filter((p): p is Product => Boolean(p));

/** עובדות על העסק – רק מה שמופיע בקובץ של MIALOR */
export const PROMISES = [
  { title: "מיתוג והקדשה אישית", text: "מדבקה ממותגת על המארז והקדשה בתחתית הברכה" },
  { title: "עבודת יד", text: "פמוטים בעבודת יד ועטיפה מוקפדת לכל מארז" },
  { title: "מארזים החל מ־20 יחידות", text: "מתאים גם לאירועים קטנים ואינטימיים" },
  { title: "עיצוב דיגיטלי מהיר", text: "הזמנה, לוגו או תפריט תוך יום עסקים אחד" },
];

export const ABOUT = {
  eyebrow: "הסיפור שלי",
  title: "נעים להכיר, אני מאי",
  text: [
    "הסיפור של MIALOR התחיל כשהייתי כלה בעצמי. חיפשתי מתנה ייחודית לערב הפרשת החלה שלי, משהו שאני באמת אוהבת – ופשוט לא מצאתי משהו שהיה בול מה שחיפשתי. אז החלטתי לעשות אותו בעצמי.",
    "יום אחד, כשגללתי בפייסבוק, ראיתי פוסט של מישהי ששאלה: \"איזה מתנות עשיתן להפרשת חלה שלכן?\" העליתי את שלי בתמימות, וכמות ההודעות שקיבלתי בפרטי – כמה זה עולה והאם אני מוכרת – הייתה מטורפת. לא נשארה לי ברירה אלא להתחיל למכור.",
    "ושם נולדה האהבה שלי לעולם היצירה והעשייה.",
  ],
  signature: "באהבה, מאי",
  cta: "לשיחה אישית בוואטסאפ",
  /** תמונה אישית או של הסטודיו. null = האזור יוצג בלי תמונה. */
  image: "/images/products/digital-invitation-1.jpg" as string | null, // placeholder – עד שתגיע תמונה אישית
  imageAlt: "הזמנת Save the Date עם סרט סאטן ומעטפה בגוון שמנת",
  placeholder: true, // התמונה עדיין זמנית – הטקסט אמיתי
};

export type Testimonial = { quote: string; name: string; event: string };

/**
 * המלצות לקוחות.
 * testimonialsAreSamples: true = המלצות לדוגמה. באתר שעולה לאוויר האזור מוסתר אוטומטית עד שיוחלפו בהמלצות אמיתיות
 * ומשנים כאן ל־false. בתצוגה המקדימה ובהרצה מקומית האזור מוצג.
 */
export const testimonialsAreSamples = false; // המלצות אמיתיות מוואטסאפ (21.11.2026)

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "היי, רציתי להגיד לך שלפני שעה בערך הגעתי הביתה, ראיתי את המארזים וממש ממש התאהבתי. מזל שעשיתי ספייר ולקחתי גם לעצמי אחד! שוב תודה ענקית ❤️",
    name: "עומר א.",
    event: "מארזים לאירוע",
  },
  {
    quote: "רציתי לומר שהיה מושלם ברמות! הכול עשר, בדיוק מה שציפיתי. ושתדעי שאמרו שעשיתי מתנה ממש יצירתית, אהבו ממש. ובעזרת השם בזכות זה כולם יעשו את הסגולה ויהיה זיכוי הרבים ענק בזכותך!",
    name: "שיר ב.",
    event: "מארזי סגולה לאירוע",
  },
];

export type FaqItem = { q: string; a: string | null };

/**
 * שאלות ותשובות. התשובות מבוססות רק על הפרטים שבקובץ של MIALOR.
 * שאלה עם a: null לא מוצגת באתר – ממלאים תשובה והיא מופיעה אוטומטית.
 */
export const FAQ: FaqItem[] = [
  {
    q: "איך מזמינים?",
    a: "נכנסים לעמוד המוצר, ממלאים כמות, תאריך האירוע ופרטים נוספים, ולוחצים על \"שליחת ההזמנה בוואטסאפ\". ההודעה מגיעה אלינו עם כל הפרטים, ואנחנו חוזרים אליכם עם אישור.",
  },
  {
    q: "האם משלמים באתר?",
    a: "בחנות המוצרים – כן: בוחרים פריטים לסל ומשלמים באשראי בדף מאובטח של טרנזילה. במארזים, בהזמנות, בעיצוב ובברכונים – לא: שולחים את פרטי ההזמנה בוואטסאפ, ואנחנו חוזרים אליכם עם אישור והמשך התהליך.",
  },
  {
    q: "מה יש בחנות המוצרים?",
    a: "פריטים בודדים מגבס איכותי בעבודת יד – פמוטים, מעמדי הדלקת נרות, חנוכייה ומגשים – לקנייה מיידית באתר. ייתכנו הבדלים קלים בגוון, במרקם ובמידות, כי כל פריט נעשה ביד.",
  },
  {
    q: "תוך כמה זמן מגיע מוצר מהחנות?",
    a: "עד 7 ימי עסקים, כולל ההכנה והשילוח. המשלוח באמצעות דואר ישראל לכל הארץ, בעלות ₪35 – וחינם בהזמנה מ־₪249. אפשר גם לאסוף בחינם מחולון בתיאום מראש.",
  },
  {
    q: "אפשר להחזיר מוצר שקניתי בחנות?",
    a: "כן, לפי חוק הגנת הצרכן: תוך 14 ימים מקבלת המוצר, כשהוא שלם, ללא שימוש ובאריזתו המקורית. כל הפרטים בתקנון.",
  },
  { q: "אפשר לקנות פחות מהכמות לאירוע?", a: "כן. המחירים בעמודי האירועים הם מחירי כמות: במארזים מ־20 יחידות (בסידורים, בספר דברים ובתהילים – מ־30), ובברכונים מ־10 (בברכונים עם תהילים או נרות – מ־20). מ־10 יחידות ועד מחיר הכמות יש מחיר ביניים (מופיע בכל מוצר). במארזים ובספרים אפשר לקנות גם בבודדים, בחנות. ברכונים נמכרים בהזמנת כמות בלבד. בעיצוב גרפי (הזמנה דיגיטלית, לוגו לחתונה, תפריט) – המחיר הוא לעיצוב אחד." },
  {
    q: "אפשר להתאים את המארז אישית?",
    a: "כן. אפשר להוסיף מדבקה במיתוג אישי על המארז והקדשה אישית בתחתית הברכה המצורפת. בברכונים אפשר להוסיף הקדשה אישית בתחתית הברכון.",
  },
  {
    q: "כמה זמן לוקחת ההכנה?",
    a: "עיצוב דיגיטלי (הזמנה, לוגו, תפריט) – יום עסקים אחד. ברכונים – 3 ימי עסקים. במארזים – עד 20 יחידות כשבועיים, ומעל 20 יחידות כחודש. מומלץ לבדוק איתנו זמינות לפני ההזמנה. מוצרי החנות (קנייה אישית) – עד 7 ימי עסקים.",
  },
  {
    q: "מה המחירים?",
    a: "ליד כל מוצר מופיע מחיר התחלתי (\"החל מ־\"). המחיר הסופי נקבע לפי הכמות והתאמות אישיות, ונשלח אליכם לפני אישור ההזמנה.",
  },
  {
    q: "מה ההבדל בין הזמנה דיגיטלית להזמנה עם סרטון?",
    a: "הזמנה דיגיטלית היא עיצוב אישי כתמונה לשליחה לאורחים. הזמנה עם סרטון היא הזמנה מונפשת, עם תנועה ואלמנטים גרפיים.",
  },
  { q: "עיצוב התפריט כולל הדפסה?", a: "לא. עיצוב התפריט נשלח כקובץ דיגיטלי מוכן להדפסה, ללא שירותי הדפסה." },
  { q: "איך יוצרים קשר?", a: "בוואטסאפ 052-870-9088, באינסטגרם mialor__ או במייל mialor555@gmail.com." },
  {
    q: "יש משלוחים? לאן ובכמה?",
    a: "במוצרי החנות (קנייה אישית) – משלוח לכל הארץ דרך דואר ישראל ב־₪35, וחינם בהזמנה מ־₪249; עד 7 ימי עסקים. בהזמנות כמות לאירועים – בדרך כלל איסוף עצמי בחינם מחולון, ומשלוחים בתיאום מראש לאזורים מסוימים, בעיקר באזור המרכז; העלות נמסרת לפני אישור ההזמנה.",
  },
  { q: "אפשר לאסוף בעצמי?", a: "כן, אפשר לאסוף מחולון בחינם. רוב הלקוחות שלנו בוחרות באיסוף עצמי." },
  { q: "איך משלמים?", a: "בחנות המוצרים – באשראי באתר. בשאר ההזמנות – איך שנוח לכם: ביט, אשראי או העברה בנקאית. תשלום במזומן אפשרי רק באיסוף עצמי." },
  {
    q: "אפשר לבטל הזמנה?",
    a: "אפשר לבטל הזמנה עד שבועיים לפני האירוע, ובמקרה כזה המקדמה אינה מוחזרת. ביטול פחות משבועיים לפני האירוע כרוך בתשלום של 50% מסכום ההזמנה.",
  },
  {
    q: "כמה זמן מראש כדאי להזמין?",
    a: "כמה שיותר מראש, ולפחות חודש לפני האירוע. מומלץ להתייעץ איתנו בוואטסאפ לגבי לוח הזמנים.",
  },
];

/** משלוח ואיסוף – למוצרים פיזיים */
export const DELIVERY = {
  pickup: "איסוף עצמי מחולון (בחינם)",
  shipping: "משלוח בתיאום מראש לאזורים מסוימים, בעיקר באזור המרכז",
};

/** פרטים לתקנון */
export const TERMS = {
  updated: "13.11.2026",
  /** מספר עוסק / ח.פ. – יוצג בתקנון כשיתמלא */
  businessId: "214008385" as string | null,
  /** עוסק פטור – לא גובים מע"מ, המחירים סופיים */
  businessType: "עוסק פטור",
  ownerName: "מאי",
  city: "חולון",
};

export const ACCESSIBILITY = {
  /** תאריך עדכון ההצהרה */
  updated: "07.11.2026",
  /** רכזת הנגישות */
  coordinatorName: "מאי" as string | null,
};

export const ALL_PRODUCTS_HREF = "/products";

/** בתצוגה המקדימה (קובץ סטטי בלי תיקיות) עמודי המוצר נשמרים כ־product-<id>.html */
const FLAT_PREVIEW = process.env.NEXT_PUBLIC_FLAT_PREVIEW === "1";
export const productHref = (id: string) => (FLAT_PREVIEW ? `./product-${id}.html` : `/product/${id}`);

export const EVENT_TYPES = ["חתונה", "חינה", "אירוסין", "הפרשת חלה", "שבת חתן", "בר מצווה", "בת מצווה", "ברית / בריתה", "אחר"];
/** קטגוריה = עמוד המוצרים מסונן לפי הקטגוריה */
export const categoryHref = (slug: CategorySlug) => `/products#${slug}`;
export const categoryBySlug = (slug: CategorySlug) => CATEGORIES.find((c) => c.slug === slug)!;

/** group: "events" = מוצרים לאירועים (הזמנה בכמויות), "shop" = קנייה אישית של פריט בודד */
export type NavItem = { label: string; href: string; group?: "events" | "shop" };
export const NAV: NavItem[] = [
  { label: "בית", href: "/" },
  ...CATEGORIES.map((c) => ({ label: c.navLabel, href: categoryHref(c.slug), group: "events" as const })),
  { label: "קנייה אישית", href: "/shop", group: "shop" },
  { label: "אודות", href: "/#about" },
  { label: "צור קשר", href: "/#contact" },
];

/** שני "העולמות" של האתר – כדי שיהיה ברור מה נקנה בכמויות ומה אפשר לקנות כפריט בודד */
export const PATHS = {
  events: {
    title: "מתנות לאורחים באירוע",
    short: "לאירועים",
    note: "הזמנה בכמויות",
    points: ["מחירי כמות: מארזים מ־20 יחידות, ברכונים מ־10", "מיתוג והקדשה אישית לאירוע שלכם", "גם עיצוב הזמנות, לוגו ותפריטים"],
    cta: "למוצרים לאירועים",
    href: ALL_PRODUCTS_HREF,
    image: "/images/products/round-candlesticks-blessing-1.jpg",
    imageAlt: "מארז פמוטים וברכת שבת שלום לאורחים",
  },
  shop: {
    title: "קנייה אישית",
    short: "קנייה אישית",
    note: "גם פריט אחד",
    points: ["קונים גם פריט אחד – בלי מינימום", "תשלום מאובטח באשראי", "משלוח עד הבית או איסוף מחולון"],
    cta: "לחנות",
    href: "/shop",
    image: "/images/shop/round-pair-1.jpg",
    imageAlt: "זוג פמוטים מגבס שבת שלום",
  },
};

/** סוגי מארזים – סינון בתוך "מארזים וברכונים" */
export const PACKAGE_KINDS = [
  { slug: "gypsum", label: "מארזים מגבס" },
  { slug: "glass", label: "מארזים מזכוכית" },
  { slug: "booklets", label: "ברכונים" },
  { slug: "candles", label: "מארזים מנרות" },
  { slug: "misc", label: "מארזים שונים" },
  { slug: "books", label: "סידורים וספרים" },
] as const;
export type PackageKind = (typeof PACKAGE_KINDS)[number]["slug"];

/** אירועים – סינון המארזים לפי סוג האירוע */
export const PACKAGE_EVENTS = [
  { slug: "challah", label: "הפרשת חלה" },
  { slug: "henna", label: "חינה" },
  { slug: "shabbat-chatan", label: "שבת חתן" },
  { slug: "birthday", label: "יום הולדת" },
  { slug: "brit", label: "ברית" },
] as const;
export type PackageEvent = (typeof PACKAGE_EVENTS)[number]["slug"];

const ALL_EVENTS: PackageEvent[] = ["challah", "henna", "shabbat-chatan", "birthday", "brit"];

/** לכל מארז: סוג ואירועים מתאימים (מוצר בלי רשומה כאן – לא מופיע בסינון המשני) */
export const PACKAGE_TAGS: Record<string, { kind: PackageKind; events: PackageEvent[] }> = {
  "rachel-segula-set-event": { kind: "misc", events: ["challah", "henna", "birthday"] },
  "rachel-candle": { kind: "gypsum", events: ["challah", "henna", "birthday"] },
  "round-candlesticks-blessing": { kind: "gypsum", events: ALL_EVENTS },
  "square-candlesticks-blessing": { kind: "gypsum", events: ALL_EVENTS },
  "round-candlesticks": { kind: "gypsum", events: ALL_EVENTS },
  "square-candlesticks": { kind: "gypsum", events: ALL_EVENTS },
  "round-candlesticks-bag": { kind: "gypsum", events: ALL_EVENTS },
  "square-candlesticks-bag": { kind: "gypsum", events: ALL_EVENTS },
  "glass-candlesticks-blessing": { kind: "glass", events: ALL_EVENTS },
  "square-glass-blessing": { kind: "glass", events: ALL_EVENTS },
  "crystal-candlesticks-bag": { kind: "glass", events: ALL_EVENTS },
  "booklet-mizmor-candles": { kind: "booklets", events: ALL_EVENTS },
  "booklet-mini-tehillim": { kind: "booklets", events: ALL_EVENTS },
  "booklet-tealights": { kind: "booklets", events: ALL_EVENTS },
  "booklet-shacharit": { kind: "booklets", events: ["shabbat-chatan", "brit", "birthday"] },
  "booklet-candles-eshet-chayil": { kind: "booklets", events: ["challah", "henna", "shabbat-chatan", "birthday"] },
  "booklet-mizmor-candles-challah": { kind: "booklets", events: ["challah"] },
  "booklet-rachel-candles": { kind: "booklets", events: ["challah", "henna", "birthday"] },
  "hamsa-candle-mizmor": { kind: "candles", events: ["henna", "birthday", "challah"] },
  "rose-candles-shabbat": { kind: "candles", events: ALL_EVENTS },
  "teddy-candle-mizmor": { kind: "candles", events: ["brit", "birthday"] },
  "shabbat-candles-blessing": { kind: "candles", events: ALL_EVENTS },
  "havdalah": { kind: "misc", events: ["shabbat-chatan", "brit", "birthday"] },
  "havdalah-full": { kind: "misc", events: ["shabbat-chatan", "brit", "birthday"] },
  "havdalah-box": { kind: "misc", events: ["shabbat-chatan", "brit", "birthday"] },
  "eshet-chayil-scarf": { kind: "misc", events: ["challah", "henna", "shabbat-chatan", "birthday"] },
  "corduroy-siddur-event": { kind: "books", events: ["shabbat-chatan", "brit", "challah", "birthday"] },
  "siddur-corduroy-event": { kind: "books", events: ["shabbat-chatan", "brit", "challah", "birthday"] },
  "siddur-kis-event": { kind: "books", events: ["challah", "henna", "birthday"] },
  "tehillim-event": { kind: "books", events: ALL_EVENTS },
  "tehillim-stone-event": { kind: "books", events: ALL_EVENTS },
  "sefer-dvarim-event": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
  "dvarim-stone-event": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
  "vd-siddur-corduroy": { kind: "books", events: ALL_EVENTS },
  "vd-siddur-cashmere-box": { kind: "books", events: ALL_EVENTS },
  "vd-siddur-bat-corduroy": { kind: "books", events: ["challah", "henna", "birthday"] },
  "vd-siddur-bat-cashmere-box": { kind: "books", events: ["challah", "henna", "birthday"] },
  "vd-siddur-bat-leather": { kind: "books", events: ["challah", "henna", "birthday"] },
  "vd-siddur-beton": { kind: "books", events: ALL_EVENTS },
  "vd-siddur-jewel": { kind: "books", events: ALL_EVENTS },
  "vd-siddur-tweed": { kind: "books", events: ALL_EVENTS },
  "vd-siddur-elegant": { kind: "books", events: ALL_EVENTS },
  "vd-siddur-jute": { kind: "books", events: ALL_EVENTS },
  "vd-tehillim-corduroy": { kind: "books", events: ALL_EVENTS },
  "vd-tehillim-tweed": { kind: "books", events: ALL_EVENTS },
  "vd-tehillim-elegant": { kind: "books", events: ALL_EVENTS },
  "vd-tehillim-jute": { kind: "books", events: ALL_EVENTS },
  "vd-tehillim-leather": { kind: "books", events: ALL_EVENTS },
  "vd-tehillim-jewel": { kind: "books", events: ALL_EVENTS },
  "vd-dvarim-corduroy": { kind: "books", events: ALL_EVENTS },
  "vd-dvarim-jute": { kind: "books", events: ALL_EVENTS },
  "vd-kiddush-cashmere": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
  "vd-kiddush-leather": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
  "vd-kiddush-booklet": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
  "vd-haggadah": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
  "vd-machzor-set": { kind: "books", events: ["shabbat-chatan", "brit", "birthday"] },
};

/** שמות קצרים לתפריט, לפי הסדר שבו יופיעו בכל סוג */
export const MENU_LABELS: Record<string, string> = {
  "round-candlesticks-blessing": "פמוטים עגולים וברכה",
  "square-candlesticks-blessing": "פמוטים מרובעים וברכה",
  "round-candlesticks": "פמוטים עגולים",
  "square-candlesticks": "פמוטים מרובעים",
  "round-candlesticks-bag": "פמוטים עגולים בשקית יוקרתית",
  "square-candlesticks-bag": "פמוטים מרובעים בשקית יוקרתית",
  "rachel-candle": "נר רחל אמנו",
  "glass-candlesticks-blessing": "פמוטים עגולים מזכוכית",
  "square-glass-blessing": "פמוטים מרובעים מזכוכית",
  "crystal-candlesticks-bag": "פמוטי זכוכית יוקרתיים ונרות גבוהים",
  "rose-candles-shabbat": "נרות פרחים",
  "hamsa-candle-mizmor": "נר חמסה",
  "teddy-candle-mizmor": "נר דובי",
  "shabbat-candles-blessing": "ברכה ונרות שבת",
  "havdalah": "מארז הבדלה",
  "havdalah-full": "סדר הבדלה שלם",
  "havdalah-box": "הבדלה יוקרתי בקופסה",
  "eshet-chayil-scarf": "מטפחת לראש",
  "rachel-segula-set-event": "סט שלם רחל אמנו",
  "booklet-mizmor-candles": "מזמור לתודה והדלקת נרות",
  "booklet-tealights": "ברכון עם נרות שבת",
  "booklet-mini-tehillim": "ברכון עם תהילים קטן",
  "booklet-shacharit": "ברכת השחר וברכות התורה",
  "booklet-candles-eshet-chayil": "הדלקת נרות ואשת חיל",
  "booklet-mizmor-candles-challah": "הפרשת חלה",
  "booklet-rachel-candles": "רחל אמנו והדלקת נרות",
  "corduroy-siddur-event": "סידור קורדרוי צבעוני",
  "siddur-corduroy-event": "סידור קורדרוי",
  "siddur-kis-event": "סידור כיס כוונת הלב",
  "tehillim-event": "תהילים קורדרוי",
  "tehillim-stone-event": "תהילים אבן ירושלמית",
  "sefer-dvarim-event": "ספר דברים קורדרוי",
  "dvarim-stone-event": "ספר דברים אבן ירושלמית",
  "vd-siddur-corduroy": "סידור ויברך דוד קורדרוי",
  "vd-siddur-cashmere-box": "סידור קשמיר בקופסה",
  "vd-siddur-bat-corduroy": "סידור לבת ישראל קורדרוי",
  "vd-siddur-bat-cashmere-box": "סידור לבת ישראל בקופסה",
  "vd-siddur-bat-leather": "סידור לבת ישראל דמוי עור",
  "vd-siddur-beton": "סידור דגם בטון",
  "vd-siddur-jewel": "סידור תכשיט",
  "vd-siddur-tweed": "סידור טוויד",
  "vd-siddur-elegant": "סידור אלגנט",
  "vd-siddur-jute": "סידור יוטה",
  "vd-tehillim-corduroy": "תהילים מבואר קורדרוי",
  "vd-tehillim-tweed": "תהילים מבואר טוויד",
  "vd-tehillim-elegant": "תהילים מבואר אלגנט",
  "vd-tehillim-jute": "תהילים מבואר יוטה",
  "vd-tehillim-leather": "תהילים מבואר דמוי עור",
  "vd-tehillim-jewel": "תהילים תכשיט",
  "vd-dvarim-corduroy": "ספר דברים ויברך דוד קורדרוי",
  "vd-dvarim-jute": "ספר דברים יוטה",
  "vd-kiddush-cashmere": "ספר הקידוש המורחב",
  "vd-kiddush-leather": "ספר הקידוש דמוי עור",
  "vd-kiddush-booklet": "ברכון סדר הקידוש",
  "vd-haggadah": "הגדה של פסח",
  "vd-machzor-set": "סט מחזורים",
};

/** תפריט המארזים: לכל סוג – המוצרים שלו (שם קצר וקישור לעמוד המוצר) */
export const packageMenu = () =>
  PACKAGE_KINDS.map((k) => ({
    ...k,
    href: `/products#packages&kind=${k.slug}`,
    items: Object.keys(MENU_LABELS)
      .filter((id) => PACKAGE_TAGS[id]?.kind === k.slug && PRODUCTS.some((p) => p.id === id))
      .map((id) => ({ label: MENU_LABELS[id], href: productHref(id) })),
  }));

/** מדרגת ביניים: מ־10 יחידות ועד מתחת למחיר הכמות – פי 1.5 ממחיר הכמות */
export const SMALL_QTY_MIN = 10;
export const smallQtyPrice = (p: Pick<Product, "priceFrom" | "minQty">) =>
  p.priceFrom !== null && p.minQty > SMALL_QTY_MIN ? Math.round(p.priceFrom * 1.5) : null;

/** מוצר שנמכר בכמויות לאירוע (ולא עיצוב אחד) */
export const isBulk = (p: Pick<Product, "minQty">) => p.minQty > 1;

/** אותו מוצר בשני העולמות: מזהה המוצר לאירועים ← מזהה הפריט בחנות */
export const SHOP_TWINS: Record<string, string> = {
  "corduroy-siddur-event": "corduroy-siddur",
  "siddur-corduroy-event": "p-mwmn1ekmlts",
  "tehillim-event": "p-mwmndjicin0",
  "tehillim-stone-event": "p-mwmn30f2oeg",
  "sefer-dvarim-event": "p-mwls55jrm7t",
  "dvarim-stone-event": "sefer-dvarim-stone",
  "rachel-segula-set-event": "rachel-segula-set",
};
export const eventTwinOf = (shopId: string) => Object.keys(SHOP_TWINS).find((k) => SHOP_TWINS[k] === shopId);

/**
 * מבצע לפי תאריכים. מחוץ לטווח – לא מוצג באתר בכלל.
 * כדי לבטל: active: false. כדי לשנות: אחוז, תאריכים וטקסטים.
 */
export const PROMO = {
  active: true,
  percent: 5,
  /** כולל, לפי שעון ישראל, בפורמט YYYY-MM-DD */
  start: "2026-11-01",
  end: "2026-11-30",
  name: "מבצע נובמבר",
  /** על אילו קטגוריות חלה ההנחה */
  categories: ["packages"] as CategorySlug[],
  bar: "מבצע נובמבר: 5% הנחה על מארזים וברכונים בהזמנות שנשלחות בחודש נובמבר (לא כולל סידורים וספרים)",
  /** נוסח קצר לטלפון */
  barShort: "5% על מארזים וברכונים (לא כולל סידורים)",
  /** מוצרים שלא נכללים במבצע */
  excludeIds: ["corduroy-siddur-event", "sefer-dvarim-event", "tehillim-event"],
  badge: "5% הנחה",
};

/** האם המבצע פעיל בתאריך נתון (לפי שעון ישראל) */
export function isPromoActive(date: Date = new Date()) {
  if (!PROMO.active) return false;
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(date); // YYYY-MM-DD
  return day >= PROMO.start && day <= PROMO.end;
}

/** סכום בשקלים: בלי אגורות כשמדובר במספר שלם */
export const formatAmount = (n: number) =>
  `₪${n.toLocaleString("he-IL", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

/** האם ההנחה חלה על המוצר (לפי קטגוריה, ורק כשיש מחיר) */
export const isPromoProduct = (p: Product) =>
  p.priceFrom !== null && !PROMO.excludeIds.includes(p.id) && p.categories.some((c) => PROMO.categories.includes(c));

export const discounted = (price: number) => Math.round(price * (100 - PROMO.percent)) / 100;

export const formatPrice = (p: Product) =>
  p.priceFrom === null ? "מחיר לפי הזמנה" : `החל מ־₪${p.priceFrom.toLocaleString("he-IL")}`;

export const orderMessage = (p: Product) => `שלום MIALOR, אשמח לקבל פרטים ולהזמין: ${p.name}`;

export type OrderDetails = { quantity: string; date: string; eventType: string; name: string; notes: string; delivery?: string; city?: string };

/** הודעת וואטסאפ מלאה מטופס ההזמנה בעמוד המוצר – כך כל הפרטים מגיעים מראש */
export function detailedOrderMessage(p: Product, d: OrderDetails, pageUrl?: string) {
  const lines = ["שלום MIALOR, אשמח להזמין:", "", `מוצר: ${p.name}`];
  if (d.quantity) lines.push(`כמות: ${d.quantity}`);
  if (d.date) lines.push(`תאריך האירוע: ${d.date.split("-").reverse().join("/")}`);
  if (d.eventType) lines.push(`סוג האירוע: ${d.eventType}`);
  if (d.delivery) lines.push(`משלוח / איסוף: ${d.delivery}${d.city?.trim() ? ` – ${d.city.trim()}` : ""}`);
  if (d.name.trim()) lines.push(`שם: ${d.name.trim()}`);
  if (d.notes.trim()) lines.push(`הערות / הקדשה: ${d.notes.trim()}`);
  if (isPromoActive() && isPromoProduct(p)) lines.push(`${PROMO.name}: ${PROMO.percent}% הנחה`);
  if (pageUrl) lines.push("", pageUrl);
  return lines.join("\n");
}

export const relatedProducts = (p: Product, n = 4) =>
  PRODUCTS.filter((x) => x.id !== p.id && x.categories.some((c) => p.categories.includes(c))).slice(0, n);
