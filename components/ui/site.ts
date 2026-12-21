/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "MJ Smart Dental",
  short: "Smart Dental",
  tagline: "Ngaka ya meno in Golden Heights. Call or WhatsApp.",
  description: "MJ Smart Dental, Golden Heights, 64 Bok Street, Welkom. Book an assessment or find out about a dental concern. Call or WhatsApp 076 427 8367.",
  url: "https://mjsmart.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves
  street: "Golden Heights, 64 Bok Street",
  streetLine2: "Welkom Central",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "Golden Heights, 64 Bok Street, Welkom Central",
  maps: "https://www.google.com/maps/search/?api=1&query=Golden+Heights,+64+Bok+Street,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=Golden+Heights,+64+Bok+Street,+Welkom&output=embed",
  landmark: "In the Golden Heights building on Bok Street, look for the SMART DENTAL sign", // CONFIRM
  phone: { display: "076 427 8367", tel: "+27764278367" }, // from the practice's sign: call or WhatsApp
  email: "hello@mjsmartdental.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (was 27764278367)
    message: "Hi MJ Smart Dental, I have a question.",
  },
  /** From the practice's sign: Mon-Fri 09:00-17:00, Sat 09:00-13:00. */
  hours: [
    {days: "Mon-Fri", open: "09:00", close: "17:00"},
    {days: "Sat", open: "09:00", close: "13:00"},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM
  dentist: {
    name: "Dr MJ Smart", // CONFIRM full name
    title: "Dentist", // CONFIRM: add the exact qualification and HPCSA registration
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "What would you like help with?", href: "/treatments#index" },
  { label: "Fees and medical aid", href: "/about#ways" },
  { label: "Hours and directions", href: "/#find-us" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
