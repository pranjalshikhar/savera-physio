export const site = {
  name: "Savera Physio",
  tagline: "Home physiotherapy in Pune",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/$/, ""),
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+910000000000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@example.com",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "Pune, Maharashtra, India",
  hours: "Replace with your visiting hours",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  leadEndpoint: process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "",
  description:
    "Qualified physiotherapists visit your home in Pune for back pain, post-surgery rehab, stroke recovery, sports injuries and elderly care. Book a home visit today.",
};

export const phoneDisplay = site.phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");

// Replace with your real prices. Kept as strings so you can write "₹800" or "From ₹800".
export const prices = [
  {
    name: "Single visit",
    price: "₹ [YOUR PRICE]",
    blurb: "One home session including assessment. Good for a trial or occasional care.",
    highlight: false,
  },
  {
    name: "7-session pack",
    price: "₹ [YOUR PRICE]",
    blurb: "A lower per-visit rate for the first, most intensive weeks of recovery.",
    highlight: true,
  },
  {
    name: "14-session pack",
    price: "₹ [YOUR PRICE]",
    blurb: "Best value for chronic conditions, stroke recovery and long-term mobility work.",
    highlight: false,
  },
];

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#areas", label: "Areas" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
