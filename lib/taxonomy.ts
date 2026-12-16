/**
 * מבנה האתר החדש: 6 קטגוריות לפי מוצר, 6 אירועים, צבעים ותמחור לפי כמות.
 * הנתונים עצמם (שמות, מחירים, תמונות) נשארים ב־lib/site.ts.
 */
import { PACKAGE_TAGS, PRODUCTS, SMALL_QTY_MIN, smallQtyPrice, type Product } from "./site";

export type CatSlug = "shabbat" | "booklets" | "candles" | "havdalah" | "books" | "design";

export type Cat = { slug: CatSlug; title: string; short: string; blurb: string; image: string; tags: string[] };

export const CATS: Cat[] = [
  {
    slug: "shabbat",
    title: "פמוטים ומארזי שבת",
    short: "פמוטים ושבת",
    blurb: "פמוטים מגבס בעבודת יד ופמוטי זכוכית, עם ברכת שבת שלום ועטיפה מוקפדת.",
    image: "/images/products/round-candlesticks-blessing-1.jpg",
    tags: ["גבס", "זכוכית", "עם ברכה", "שבת שלום"],
  },
  {
    slug: "booklets",
    title: "ברכונים",
    short: "ברכונים",
    blurb: "ברכונים עם סרט תחרה – מזמור לתודה, הדלקת נרות, ברכות השחר ועוד, עם הקדשה אישית.",
    image: "/images/products/booklet-mizmor-candles-1-lia.jpg",
    tags: ["מזמור לתודה", "הדלקת נרות", "ברכות השחר", "בהתאמה אישית"],
  },
  {
    slug: "candles",
    title: "נרות ומארזי נרות",
    short: "נרות",
    blurb: "נרות ריחניים בעיצובים מיוחדים, מארזי ברכה ונרות ומארזי סגולת רחל אמנו.",
    image: "/images/products/hamsa-candle-mizmor-v2-3.jpg",
    tags: ["ריחניים", "ברכה ונרות", "סגולת רחל אמנו"],
  },
  {
    slug: "havdalah",
    title: "מארזי הבדלה",
    short: "הבדלה",
    blurb: "מארזי הבדלה – מהמארז הבסיסי ועד מארז יוקרתי בקופסה.",
    image: "/images/products/havdalah-box-2.jpg",
    tags: ["נר הבדלה", "בשמים", "בקופסה"],
  },
  {
    slug: "books",
    title: "סידורים וספרי קודש",
    short: "סידורים",
    blurb: "סידורים, תהילים וספרי קודש בכריכות בד, עם אפשרות להטבעת שם, הקדשה או שם האירוע.",
    image: "/images/lifestyle/personalized-books.jpg",
    tags: ["כריכות בד", "הטבעת שם", "הקדשה", "שם האירוע"],
  },
  {
    slug: "design",
    title: "עיצוב גרפי לאירועים",
    short: "עיצוב גרפי",
    blurb: "הזמנות דיגיטליות, לוגו זוגי ותפריטים – בשפה גרפית אחת לאירוע שלכם.",
    image: "/images/products/wedding-logo-2.jpg",
    tags: ["הזמנות דיגיטליות", "לוגואים", "תפריטים"],
  },
];

const KIND_TO_CAT: Record<string, CatSlug> = {
  gypsum: "shabbat",
  glass: "shabbat",
  booklets: "booklets",
  candles: "candles",
  books: "books",
};
const CAT_OVERRIDE: Record<string, CatSlug | null> = {
  "rachel-candle": "candles",
  "rachel-segula-set-event": "candles",
  havdalah: "havdalah",
  "havdalah-full": "havdalah",
  "havdalah-box": "havdalah",
  /* מטפחת לראש – לא שייכת לאף אחת מ־6 הקטגוריות; מופיעה לפי אירוע ובכל המוצרים */
  "eshet-chayil-scarf": null,
};

export function catOf(p: Product): CatSlug | null {
  if (p.id in CAT_OVERRIDE) return CAT_OVERRIDE[p.id];
  if (p.categories.includes("invitations") || p.categories.includes("branding")) return "design";
  const kind = PACKAGE_TAGS[p.id]?.kind;
  return kind ? (KIND_TO_CAT[kind] ?? null) : null;
}

export const catBySlug = (s: string) => CATS.find((c) => c.slug === s);
export const productsInCat = (s: CatSlug) => PRODUCTS.filter((p) => catOf(p) === s);
export const catHref = (s: CatSlug) => `/category/${s}`;

export type EventSlug = "wedding" | "henna" | "challah" | "shabbat-chatan" | "brit" | "bar-mitzvah";
export type Ev = { slug: EventSlug; title: string; blurb: string; image: string };

export const EVENTS: Ev[] = [
  { slug: "wedding", title: "חתונה", blurb: "מתנות לאורחים, הזמנה דיגיטלית ולוגו זוגי – הכול בשפה אחת.", image: "/images/atmosphere/event-round-table.jpg" },
  { slug: "henna", title: "חינה", blurb: "מארזים חגיגיים, נרות חמסה ומתנות שמתאימות לערב החינה.", image: "/images/products/hamsa-candle-mizmor-v2-4.jpg" },
  { slug: "challah", title: "הפרשת חלה", blurb: "סגולת רחל אמנו, מטפחות, ברכונים ופמוטים לערב הפרשת החלה.", image: "/images/lifestyle/event-table.jpg" },
  { slug: "shabbat-chatan", title: "שבת חתן", blurb: "פמוטים, מארזי הבדלה, ספרי קידוש וסידורים לשבת החתן.", image: "/images/products/crystal-candlesticks-bag-2.jpg" },
  { slug: "brit", title: "ברית / בריתה", blurb: "נרות דובי, ברכונים ומתנות עדינות לאורחים בברית ובבריתה.", image: "/images/products/teddy-candle-mizmor-1.jpg" },
  { slug: "bar-mitzvah", title: "בר / בת מצווה", blurb: "סידורים עם הטבעה, ברכונים ומארזים לבר ולבת המצווה.", image: "/images/products/vd-siddur-corduroy-1.jpg" },
];

export const eventBySlug = (s: string) => EVENTS.find((e) => e.slug === s);
export const eventHref = (s: EventSlug) => `/event/${s}`;

/** אילו מוצרים מתאימים לכל אירוע – לפי התגיות הקיימות של כל מארז */
export function productsForEvent(s: EventSlug): Product[] {
  return PRODUCTS.filter((p) => {
    if (catOf(p) === "design") return true; // עיצוב גרפי מתאים לכל אירוע
    const ev = PACKAGE_TAGS[p.id]?.events ?? [];
    switch (s) {
      case "wedding":
        return ev.length >= 5; // מארזים כלליים שמתאימים לכל אירוע
      case "henna":
        return ev.includes("henna");
      case "challah":
        return ev.includes("challah");
      case "shabbat-chatan":
        return ev.includes("shabbat-chatan");
      case "brit":
        return ev.includes("brit");
      case "bar-mitzvah":
        return ev.includes("birthday");
    }
  });
}

/** צבעים מתוך טקסט ההתאמה האישית ("במגוון צבעים: א, ב." / "בצבע: א.") */
export function colorsOf(p: Product): string[] {
  const t = p.customization ?? "";
  const m = t.match(/במגוון צבעים:\s*([^.]+)\./) ?? t.match(/בצבע:\s*([^.]+)\./);
  if (m) return m[1].split(",").map((s) => s.trim()).filter(Boolean);
  if (p.id === "teddy-candle-mizmor") return ["ורוד", "תכלת"];
  return [];
}

export const isBook = (p: Product) => catOf(p) === "books";
/** הטבעת שם האירוע – רק בספרי ויברך דוד */
export const canEngrave = (p: Product) => p.id.startsWith("vd-");
/** תמונות קטלוג על רקע לבן – מוצגות במלואן */
export const containImage = (p: Pick<Product, "id">) => p.id.startsWith("kv-");

/** כותרת משנה בעמוד קטגוריה */
export function groupOf(p: Product): string {
  if (p.group) return p.group;
  if (p.id.startsWith("vd-")) return "ויברך דוד";
  return "MIALOR";
}
export const isDesign = (p: Product) => p.minQty <= 1;
/** הטבעת שם האירוע על ספרים – לכל ההזמנה */
export const ENGRAVING_PRICE = 250;

/** המינימום להזמנה (מתחת לזה לא מוכרים) */
export const orderMin = (p: Product) => (isDesign(p) ? 1 : SMALL_QTY_MIN);

/** מחיר ליחידה לפי כמות. null = הכמות קטנה מדי או שאין מחיר */
export function unitPriceFor(p: Product, qty: number): number | null {
  if (p.priceFrom === null) return null;
  if (isDesign(p)) return p.priceFrom;
  if (qty >= p.minQty) return p.priceFrom;
  if (qty >= SMALL_QTY_MIN) return smallQtyPrice(p);
  return null;
}

/** טקסט קצר של כללי הכמות למוצר */
export function qtyRule(p: Product): string {
  if (isDesign(p)) return "בלי מינימום – עיצוב אחד לאירוע";
  if (p.minQty <= SMALL_QTY_MIN) return `הזמנה מ־${SMALL_QTY_MIN} יחידות`;
  return `מחיר רגיל מ־${p.minQty} יחידות · ${SMALL_QTY_MIN}–${p.minQty - 1} יחידות במחיר מיוחד`;
}

export const HOME_FEATURED = [
  "round-candlesticks-bag",
  "rachel-candle",
  "vd-siddur-corduroy",
  "booklet-mizmor-candles",
  "havdalah-box",
  "crystal-candlesticks-bag",
  "hamsa-candle-mizmor",
  "digital-invitation",
];
