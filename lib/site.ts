// Fill these in before the site goes live. Empty values show on the site as yellow placeholders.
export const site = {
  url: "", // e.g. https://yourdomain.com
  company: "",
  email: "",
  phone: "",
  address: "",
  policyDate: "",
  refundRule: "",
  liabilityMonths: "",
  courtCity: "",
  deletionDays: "",
  // Add store links once the apps are published.
  playStoreUrl: "",
  appStoreUrl: "",
};

export const businesses = [
  { href: "/coaching", label: "Coaching", title: "Coaching institutes", text: "Admissions, fees, reminders, tests, results and attendance." },
  { href: "/pg", label: "PG", title: "PGs and hostels", text: "Rooms and beds, tenants, rent, meter bills and complaints." },
  { href: "/shop", label: "Shop", title: "Shops and small businesses", text: "Daily sales, stock, customer credit and the cash book." },
];

// Links used by the header, footer and sitemap.
export const nav = [
  ...businesses.map(({ href, label }) => ({ href, label })),
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];
