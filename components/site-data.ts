// Single source of truth for NAP (name/address/phone) + nav + carriers, shared
// by the homepage chrome and every product subpage. Change it here once.

export const PHONE_DISPLAY = "(937) 554-7159";
export const PHONE_HREF = "+19375547159";
export const EMAIL = "lawrenceinsurance937@gmail.com";
export const SITE_URL = "https://lawrenceinsurance937.com";

// Header nav — absolute hashes so the links work from any page, not just home.
export const NAV: [string, string][] = [
  ["Products", "/#products"],
  ["Why Independent", "/#why"],
  ["About", "/#about"],
  ["FAQ", "/#faq"],
];

// Antwan's appointed carriers (representative shelf — confirm final list w/ Antwan).
export const CARRIERS = [
  "Ethos",
  "Banner Life",
  "Protective",
  "Ameritas",
  "Mutual of Omaha",
  "North American",
  "TruStage",
  "Foresters",
];

// Product pages, used for footer + cross-links between subpages.
export const PRODUCTS: { title: string; href: string }[] = [
  { title: "Mortgage Protection", href: "/mortgage-protection" },
  { title: "Term Life / No-Exam", href: "/term-life-insurance" },
  { title: "Final Expense / Burial", href: "/final-expense-insurance" },
  { title: "Whole Life", href: "/whole-life-insurance" },
  { title: "Guaranteed Issue", href: "/guaranteed-issue" },
  { title: "IUL / Cash Value", href: "/iul-cash-value" },
];

export const CITIES =
  "Dayton · Kettering · Beavercreek · Centerville · Huber Heights · Springfield · Miamisburg · Vandalia · Fairborn · Xenia";
