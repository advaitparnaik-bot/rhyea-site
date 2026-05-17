// ============================================================
//  RHYEA APPS CONFIG
//  This is the only file you need to edit to manage your site.
//
//  TO EDIT AN APP:    Find it below and change the text.
//  TO ADD A NEW APP:  Copy one block from --- to --- and paste
//                     it at the end of the array, then fill in.
//  TO HIDE AN APP:    Set  status: "hidden"
// ============================================================

const apps = [

  // ---- APP 1 ----
  {
    // URL slug: this app will live at rhyea.com/apps/grihaz
    slug: "grihaz",

    // App name shown on the site
    name: "Grihaz",

    // Short line shown on the homepage card
    tagline: "Home management, simplified",

    // Emoji icon shown on cards
    icon: "🏠",

    // "live" shows a green Live badge
    // "coming-soon" shows an orange Coming Soon badge
    // "hidden" removes the app from the site entirely
    status: "live",

    // The URL where users can open or install the app
    appUrl: "https://grihaz.rhyea.com",

    // Install options shown on the app page
    // type: "pwa"  | "android" | "ios"
    // status: "live" | "coming-soon"
    installOptions: [
      { type: "pwa",     label: "Web App (PWA)",  status: "live",        url: "https://grihaz.rhyea.com" },
      { type: "android", label: "Android App",    status: "coming-soon", url: "" },
      { type: "ios",     label: "iOS App",         status: "coming-soon", url: "" },
    ],

    // Full description shown on the app's own page
    description: `Grihaz is a home management platform built for urban Indian households. It brings together the financial and operational threads of running a home — tracking household expenses, managing domestic staff attendance and payments, and keeping the whole home in sync — into one clean, shared space.

At its core, Grihaz connects to your Gmail to automatically pull in order data from platforms like Zomato, Amazon, Blinkit, Nykaa, and Doolally — no manual entry required. Every order is categorised, dated, and visible to all members of your home. The Ledger gives you a clear view of what's been spent, by whom, and on what. The Settle tab helps you square up shared expenses between home members.

Grihaz is built for the way Indian homes actually work — multiple people, multiple spending streams, one household.`,

    // Short version shown on the homepage card (1-2 sentences)
    shortDescription: "Track staff, manage vendors, and sync household expenses automatically from Gmail — all in one place.",

    // Feature list shown on the app page
    features: [
      { icon: "👥", name: "Staff Attendance",      description: "Mark daily attendance for maids, drivers, cooks, and any household help. Track leaves and half-days with ease." },
      { icon: "💰", name: "Salary Calculator",     description: "Auto-calculates what you owe each staff member at month-end, adjusted for attendance, leaves, and advances." },
      { icon: "🔧", name: "Service Providers",     description: "Keep a directory of your plumber, electrician, AC technician — with past visits and payment history." },
      { icon: "📧", name: "Gmail Invoice Sync",    description: "Connect Gmail to automatically pull order data from Zomato, Amazon, Blinkit, Nykaa, and platforms you configure." },
      { icon: "📒", name: "Shared Ledger",         description: "Every expense is visible to all home members — categorised, dated, and searchable." },
      { icon: "🤝", name: "Settle Up",             description: "The Settle tab helps home members square up shared expenses fairly at the end of each month." },
    ],

    // Steps shown in the "How it works" section
    howItWorks: [
      { step: 1, title: "Add your home",        description: "Set up your household — name, location, and who lives there." },
      { step: 2, title: "Add staff & vendors",  description: "Enter each person's name, role, salary, and working days." },
      { step: 3, title: "Mark attendance",      description: "Tap present or absent each day — Grihaz handles the math." },
      { step: 4, title: "Connect Gmail",        description: "Authorise once and invoices start appearing automatically." },
    ],
  },
  // ---- END APP 1 ----


  // ---- APP 2 ----
  {
    slug: "suraksha",
    name: "Suraksha",
    tagline: "Safety & security for your family",
    icon: "🛡️",
    status: "coming-soon",
    appUrl: "https://rhyea.com/apps/suraksha",

    installOptions: [
      { type: "dashboard", label: "Dashboard", status: "live", url: "https://dashboard.suraksha.rhyea.com" },
      { type: "android", label: "Android App", status: "coming-soon", url: "" },
      { type: "ios",     label: "iOS App",     status: "coming-soon", url: "" },
    ],

    description: `Suraksha is being built to give Indian families peace of mind. More details coming soon.`,

    shortDescription: "Your family's safety net — emergency contacts, real-time alerts, and family check-ins in one place.",

    features: [
      { icon: "🆘", name: "Emergency Contacts",  description: "Store and share emergency contacts with your entire household instantly." },
      { icon: "🔔", name: "Safety Alerts",        description: "Get notified when something needs your attention." },
      { icon: "📍", name: "Family Check-ins",     description: "Stay connected with the people who matter most." },
      { icon: "🔒", name: "More coming soon",     description: "Suraksha is actively being built. Watch this space." },
    ],

    howItWorks: [
      { step: 1, title: "Coming soon", description: "Suraksha is currently in development." },
    ],
  },
  // ---- END APP 2 ----


  // ---- TO ADD A NEW APP, PASTE A NEW BLOCK HERE ----

]

export default apps
