export const projects = [
  {
    title: 'Dac-Diag',
    tag: 'Healthcare & medical tourism · Android & iOS',
    text: 'A multi-module healthcare platform connecting patients with doctors, hospitals, labs, nurses, clinics and vendors, including medical tourism services.',
    points: [
      'Patient app: doctor appointments, upcoming appointments and online video consultation',
      'Services for hospitals, home nurses, online doctors, laboratory tests, medicine and medical tourism',
      'Partner dashboards for labs and providers to manage new and in-progress requests and schedules',
      'REST APIs with Dio, GetX state management and module-based navigation',
      'Firebase push notifications, testing, debugging and releases on Google Play and the App Store',
    ],
    stack: ['Flutter', 'Dart', 'GetX', 'Dio', 'Firebase', 'REST APIs'],
  },
  {
    title: 'Kruzz',
    tag: 'Ride · Delivery · Logistics',
    text: 'Customer and rider apps for Kruzz, a ride, delivery and logistics platform.',
    points: [
      'Live ride tracking with route, arrival time and ride status',
      'Trip completed screen with distance, time and fare breakup, plus receipt download',
      'Driver rating for comfort, safety, timely arrival and behaviour',
      'Firebase Cloud Messaging push notifications and REST API integration',
      'Supported Android and iOS publishing',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'FCM', 'REST APIs'],
  },
  {
    title: 'VandiMandi',
    tag: 'Car dealership · Sai Techno Solutions',
    text: 'A car marketplace app where sellers list cars with vehicle details, images and pricing.',
    points: [
      'Responsive UIs and reusable Flutter widgets',
      'REST API integration with JSON data',
      'Navigation, app functionality and data management',
    ],
    stack: ['Flutter', 'Dart', 'REST APIs'],
  },
  {
    title: 'Goldify',
    tag: 'Gold finance · Sai Techno Solutions',
    text: 'A gold finance mobile app built with responsive screens and live data from REST APIs.',
    points: [
      'Responsive UIs and reusable widgets',
      'REST API integration and JSON handling',
      'Debugging, testing and resolving issues',
    ],
    stack: ['Flutter', 'Dart', 'REST APIs'],
  },
  {
    title: 'Medin Expo',
    tag: 'Exhibition management · Web',
    text: 'An exhibition management web application with exhibitor registration, payment and stall booking.',
    points: [
      'Brochure download form with exhibitor details and database storage',
      'Mobile number OTP verification with SMS Horizon',
      'PHP backend, MySQL operations and admin dashboard integration',
    ],
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Shop Billing',
    tag: 'Billing & inventory · In progress',
    text: 'A billing app for clothing retail shops, built to work offline.',
    points: [
      'Invoice generation, product and stock management',
      'Sales statistics, business analytics and accounting',
      'User-friendly screens for daily shop operations',
    ],
    stack: ['Flutter', 'Dart', 'SQLite'],
  },
];

export const cards = [
  { type: 'mobile', img: 'assets/img/dacdiag.webp', alt: 'Dac-Diag healthcare app', title: 'Dac-Diag', meta: 'Healthcare & medical tourism · Flutter' },
  { type: 'mobile', img: 'assets/img/kruzz.webp', alt: 'Kruzz ride, delivery and logistics app screens', title: 'Kruzz', meta: 'Ride · Delivery · Logistics · Flutter' },
  { type: 'mobile', img: 'assets/img/vandimandi.webp', alt: 'VandiMandi car marketplace app', title: 'VandiMandi', meta: 'Car marketplace · Flutter' },
  { type: 'mobile', img: 'assets/img/goldify.webp', alt: 'Goldify gold finance app', title: 'Goldify', meta: 'Gold finance · Flutter' },
  { type: 'web', img: 'assets/img/medinexpo.webp', alt: 'Medin Expo web application', title: 'Medin Expo', meta: 'Exhibition web app · PHP' },
  { type: 'mobile', img: 'assets/img/billing.webp', alt: 'Shop billing app', title: 'Shop Billing', meta: 'Billing & inventory · In progress' },
];

export const tickerWords = ['Flutter', 'Dart', 'GetX', 'Provider', 'Firebase', 'REST APIs', 'Dio', 'SQLite', 'Push notifications', 'Play Store', 'App Store'];

export const chapters = [
  {
    date: 'Jun 2026 — Nov 2026',
    role: 'Flutter Developer',
    place: 'at Dac-Diag',
    text: 'Built and maintained a multi-module healthcare app for Android and iOS. Integrated REST APIs with Dio, managed state with GetX, added Firebase and push notifications, and contributed to store releases.',
  },
  {
    date: 'Oct 2025 — Mar 2026',
    role: 'Flutter Developer',
    place: 'at Sai Techno Solutions',
    text: 'Developed an HRMS app, VandiMandi (car dealership) and Goldify (gold finance) with responsive UIs, reusable widgets and REST APIs.',
  },
  {
    date: 'Jun 2025 — Sep 2025',
    role: 'Flutter Intern',
    place: 'at Sai Techno Solutions',
    text: 'Built app screens and reusable UI components, and learned REST API integration, JSON parsing and navigation on real projects.',
  },
  {
    date: '2020 — 2023',
    role: 'B.Sc. Computer Technology',
    place: 'at Hindustan College',
    text: 'Hindustan College of Arts and Science, Coimbatore — programming, databases and software fundamentals.',
  },
];

export const skillSets = [
  { label: 'Mobile', items: ['Flutter', 'Dart', 'Android', 'iOS', 'Custom Widgets', 'Material Design', 'Responsive UI', 'Java', 'JavaScript'] },
  { label: 'State & APIs', items: ['GetX', 'Provider', 'REST APIs', 'Dio', 'HTTP', 'JSON Parsing', 'Auth & Tokens'] },
  { label: 'Firebase & data', items: ['Firebase', 'Cloud Messaging', 'Push Notifications', 'SQLite', 'MySQL', 'SharedPreferences', 'Location', 'Camera'] },
  { label: 'Tools & release', items: ['Android Studio', 'VS Code', 'Xcode', 'Git & GitHub', 'Postman', 'Figma', 'Play Console', 'App Store Connect'] },
];
