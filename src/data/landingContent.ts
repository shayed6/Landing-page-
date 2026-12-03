export type Lang = 'bn' | 'en';

export interface BiText {
  bn: string;
  en: string;
}

export const REGISTER_URL = 'https://app.pcsm.workers.dev/register';
export const LOGIN_URL = 'https://app.pcsm.workers.dev/login';
export const SUBSCRIPTION_URL = 'https://app.pcsm.workers.dev/subscription';
export const WHATSAPP_URL = 'https://wa.me/8801630965636';
export const LOGO_URL = '/assets/aistudio/file_00000000ad9c8211ad092d8c5d53630e_2dc50096.png';
export const PRIVACY_PDF = '/assets/aistudio/privacy_update_8e53cb06.pdf';

export const NAV_LINKS: Array<{ href: string; label: BiText }> = [
  { href: '#features', label: { bn: 'সুবিধা', en: 'Features' } },
  { href: '#how-it-works', label: { bn: 'শুরু করুন', en: 'Get Started' } },
  { href: '#roles', label: { bn: 'ভূমিকা', en: 'Roles' } },
  { href: '#pricing', label: { bn: 'মূল্য', en: 'Pricing' } },
  { href: '#faq', label: { bn: 'প্রশ্নোত্তর', en: 'FAQ' } },
];

export const HERO_BOTTOM_STRIP: Array<{ icon: 'globe' | 'smartphone' | 'building' | 'file'; label: BiText }> = [
  { icon: 'globe', label: { bn: 'বাংলা ও ইংরেজি ইন্টারফেস', en: 'Bangla & English Interface' } },
  { icon: 'smartphone', label: { bn: 'মোবাইল-বান্ধব ওয়েব অ্যাপ', en: 'Mobile-friendly Web App' } },
  { icon: 'building', label: { bn: 'আলাদা সেন্টার অ্যাকাউন্ট', en: 'Isolated Center Accounts' } },
  { icon: 'file', label: { bn: 'PDF রিপোর্ট', en: 'PDF Reports' } },
];

export const CHALLENGES: Array<{ icon: 'book' | 'wallet' | 'calendar'; title: BiText; desc: BiText }> = [
  {
    icon: 'book',
    title: { bn: 'খাতার হিসাবের ঝামেলা', en: 'Paper ledger hassles' },
    desc: {
      bn: 'রোগী ও সেশনের তথ্য খাতায় লিখে রাখা এবং পরে খুঁজে বের করা সময়সাপেক্ষ।',
      en: 'Writing patient and session details by hand—and finding them later—takes time.',
    },
  },
  {
    icon: 'wallet',
    title: { bn: 'বকেয়া ভুলে যাওয়া', en: 'Forgotten dues' },
    desc: {
      bn: 'কার কত টাকা বাকি, তা মনে রাখা বা হিসাব মিলানো কঠিন হতে পারে।',
      en: 'It can be hard to remember who owes what and reconcile payments.',
    },
  },
  {
    icon: 'calendar',
    title: { bn: 'হাজিরার হিসাব না মেলা', en: 'Mismatched attendance records' },
    desc: {
      bn: 'রোগীর আসা-যাওয়া ও সেশনের রেকর্ডে অমিল হলে কাজের চাপ বাড়ে।',
      en: 'When attendance and session records do not match, daily work gets harder.',
    },
  },
];

export const CORE_FEATURES: Array<{
  num: string;
  icon: 'users' | 'wallet' | 'file' | 'chart' | 'usersRound' | 'globe';
  title: BiText;
  desc: BiText;
}> = [
  {
    num: '01',
    icon: 'users',
    title: { bn: 'রোগী ও সেশন ব্যবস্থাপনা', en: 'Patient & session management' },
    desc: {
      bn: 'রোগীর তথ্য রাখুন এবং সেশনের কাজ গুছিয়ে পরিচালনা করুন।',
      en: 'Keep patient details and organize treatment sessions.',
    },
  },
  {
    num: '02',
    icon: 'wallet',
    title: { bn: 'বিলিং ও বকেয়া', en: 'Billing & dues' },
    desc: {
      bn: 'পেমেন্ট, বিল এবং বকেয়ার হিসাব এক জায়গায় রাখুন।',
      en: 'Keep payment, billing and due records together.',
    },
  },
  {
    num: '03',
    icon: 'file',
    title: { bn: 'বাংলা প্রেসক্রিপশন প্রিন্ট', en: 'Bangla prescription printing' },
    desc: {
      bn: 'রোগীর জন্য বাংলায় প্রেসক্রিপশন তৈরি ও প্রিন্ট করুন।',
      en: 'Prepare and print prescriptions in Bangla for patients.',
    },
  },
  {
    num: '04',
    icon: 'chart',
    title: { bn: 'আয়-ব্যয় ও PDF রিপোর্ট', en: 'Income, expenses & PDF reports' },
    desc: {
      bn: 'আয়-ব্যয়ের হিসাব রাখুন এবং PDF রিপোর্ট তৈরি করুন।',
      en: 'Track income and expenses and generate PDF reports.',
    },
  },
  {
    num: '05',
    icon: 'usersRound',
    title: { bn: 'কর্মী ও বেতন', en: 'Staff & salary' },
    desc: {
      bn: 'সেন্টারের কর্মীদের তথ্য ও বেতনের হিসাব পরিচালনা করুন।',
      en: 'Manage staff details and salary records for your center.',
    },
  },
  {
    num: '06',
    icon: 'globe',
    title: { bn: 'বাংলা ও ইংরেজি ইন্টারফেস', en: 'Bangla & English interface' },
    desc: {
      bn: 'আপনার সুবিধামতো বাংলা অথবা ইংরেজি ভাষায় ব্যবহার করুন।',
      en: 'Use the interface in Bangla or English, whichever you prefer.',
    },
  },
];

export const UPCOMING_FEATURES: Array<{
  icon: 'mail' | 'clock';
  title: BiText;
  desc: BiText;
}> = [
  {
    icon: 'mail',
    title: { bn: 'স্বয়ংক্রিয় দৈনিক ইমেইল', en: 'Automatic daily email' },
    desc: {
      bn: 'দিনের শেষে আয়-ব্যয় ও রোগীর উপস্থিতির সারাংশ সেন্টারের ইমেইলে পৌঁছে যাবে।',
      en: 'A summary of the day’s income, expenses and patient attendance will reach your center’s email.',
    },
  },
  {
    icon: 'clock',
    title: { bn: 'সেশন রিমাইন্ডার', en: 'Session reminders' },
    desc: {
      bn: 'আগের রাতে পরের দিনের সেশনের সময়সূচি থেরাপিস্ট ও ডাক্তারের কাছে পৌঁছে যাবে।',
      en: 'The next day’s session schedule will reach therapists and doctors the evening before.',
    },
  },
];

export const ONBOARDING_STEPS: Array<{ num: string; title: BiText; desc: BiText }> = [
  {
    num: '01',
    title: { bn: 'সেন্টার রেজিস্টার করুন', en: 'Register your center' },
    desc: {
      bn: 'আপনার সেন্টারের প্রয়োজনীয় তথ্য দিয়ে রেজিস্ট্রেশন শুরু করুন।',
      en: 'Start by registering with your center’s basic details.',
    },
  },
  {
    num: '02',
    title: { bn: 'WhatsApp-এ কর্মীদের যুক্ত করুন', en: 'Invite staff via WhatsApp' },
    desc: {
      bn: 'আপনার টিমের সদস্যদের সঙ্গে যোগাযোগ করে তাদের যুক্ত করুন।',
      en: 'Contact your team members and invite them to join.',
    },
  },
  {
    num: '03',
    title: { bn: 'কাজ শুরু করুন', en: 'Start managing your center' },
    desc: {
      bn: 'রোগী, সেশন ও হিসাবের কাজ এক জায়গায় পরিচালনা করুন।',
      en: 'Manage patients, sessions and records in one place.',
    },
  },
];

export const ROLE_CARDS: Array<{
  time: BiText;
  role: BiText;
  desc: BiText;
}> = [
  {
    time: { bn: 'সকাল', en: 'Morning' },
    role: { bn: 'Receptionist', en: 'Receptionist' },
    desc: {
      bn: 'নতুন রোগী নিবন্ধন করেন, দিনের অ্যাপয়েন্টমেন্ট সাজান, আর সেশন শেষ হলে সেটি সম্পন্ন হিসেবে চিহ্নিত করেন।',
      en: 'Registers new patients, arranges the day’s appointments, and marks sessions complete when they finish.',
    },
  },
  {
    time: { bn: 'দুপুর', en: 'Afternoon' },
    role: { bn: 'Doctor / Therapist', en: 'Doctor / Therapist' },
    desc: {
      bn: 'নিজের সময়সূচি দেখেন, রোগীর আগের সেশন ও অগ্রগতি জানেন, এবং অনুমতি থাকলে প্রেসক্রিপশন লিখে ছাপান।',
      en: 'Checks their own schedule, reviews the patient’s earlier sessions and progress, and prints a prescription if permitted.',
    },
  },
  {
    time: { bn: 'রাত', en: 'Evening' },
    role: { bn: 'সেন্টার Owner', en: 'Center Owner' },
    desc: {
      bn: 'দিনের আয়, ব্যয়, বকেয়া ও রোগী সংখ্যা এক জায়গায় দেখেন, আর মাসের রিপোর্ট PDF হিসেবে নামান।',
      en: 'Sees the day’s income, expenses, dues and patient count in one place, and downloads monthly reports as PDF.',
    },
  },
];

export interface ScreenshotItem {
  src: string;
  title: BiText;
  alt: BiText;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: '/assets/aistudio/Screenshot_20261128-201505_78d4db62.png',
    title: { bn: 'ড্যাশবোর্ড', en: 'Dashboard' },
    alt: { bn: 'PhysioCare ক্লিনিক ড্যাশবোর্ড', en: 'PhysioCare clinic dashboard' },
  },
  {
    src: '/assets/aistudio/Screenshot_20261128-201513_49c1e1ec.png',
    title: { bn: 'রোগী ব্যবস্থাপনা', en: 'Patient management' },
    alt: { bn: 'PhysioCare রোগী ও সেশন ব্যবস্থাপনা', en: 'PhysioCare patient and session management' },
  },
  {
    src: '/assets/aistudio/Screenshot_20261128-201535_bd69e572.png',
    title: { bn: 'বিলিং ব্যবস্থাপনা', en: 'Billing management' },
    alt: { bn: 'PhysioCare বিলিং ব্যবস্থাপনা', en: 'PhysioCare billing management' },
  },
  {
    src: '/assets/aistudio/Screenshot_20261128-201526_9ea95dfa.png',
    title: { bn: 'প্রেসক্রিপশন', en: 'Prescription' },
    alt: { bn: 'PhysioCare প্রেসক্রিপশন', en: 'PhysioCare prescription' },
  },
];

export const COMPARISON_ROWS: Array<{ label: BiText; oldWay: BiText; newWay: BiText }> = [
  {
    label: { bn: 'বাকি টাকার হিসাব', en: 'Dues tracking' },
    oldWay: { bn: 'খাতায় খুঁজে বের করতে সময় লাগে', en: 'Searching the ledger takes time' },
    newWay: { bn: 'প্রতিটি রোগীর বিল ও বাকি এক ক্লিকে', en: 'Each patient’s bills and dues in one click' },
  },
  {
    label: { bn: 'সেশনের ইতিহাস', en: 'Session history' },
    oldWay: { bn: 'পাতা উল্টে দেখতে হয়', en: 'Flipping through pages' },
    newWay: { bn: 'রোগীর প্রতিটি সেশন ও অগ্রগতি একসাথে', en: 'Every session and progress in one view' },
  },
  {
    label: { bn: 'প্রেসক্রিপশন', en: 'Prescriptions' },
    oldWay: { bn: 'হাতের লেখা, পড়া কঠিন হতে পারে', en: 'Handwriting can be hard to read' },
    newWay: { bn: 'ডাক্তারের নামসহ ছাপানো যায়', en: 'Printed with the doctor’s name' },
  },
  {
    label: { bn: 'মাসিক রিপোর্ট', en: 'Monthly reports' },
    oldWay: { bn: 'মাস শেষে হিসাব মেলাতে বসতে হয়', en: 'Reconciling the books at month end' },
    newWay: { bn: 'আয়-ব্যয়ের রিপোর্ট PDF হিসেবে তৈরি', en: 'Income and expense reports generated as PDF' },
  },
  {
    label: { bn: 'কাজের ভাগ', en: 'Access by role' },
    oldWay: { bn: 'সবাই সব খাতা দেখতে পারে', en: 'Everyone sees everything' },
    newWay: { bn: 'প্রতিটি ভূমিকার জন্য আলাদা অনুমতি', en: 'Separate permissions for each role' },
  },
];

export type BillingPeriod = '1m' | '3m' | '6m' | '12m';

export interface PricingTierData {
  period: BillingPeriod;
  tabLabel: BiText;
  single: {
    price: BiText;
    effective: BiText;
    badge: BiText;
  };
  group: {
    price: BiText;
    effective: BiText;
    badge: BiText;
  };
}

export const PRICING_TIERS: PricingTierData[] = [
  {
    period: '1m',
    tabLabel: { bn: '১ মাস', en: '1 Month' },
    single: {
      price: { bn: '৳২৫০', en: '৳250' },
      effective: { bn: 'মাসপ্রতি ৳২৫০', en: '৳250 per month' },
      badge: { bn: 'সাধারণ মূল্য', en: 'Standard rate' },
    },
    group: {
      price: { bn: '৳৭০০', en: '৳700' },
      effective: { bn: '৩–৫টি সেন্টার · ১ মাস', en: '3–5 centers · 1 month' },
      badge: { bn: 'গ্রুপ মূল্য', en: 'Group rate' },
    },
  },
  {
    period: '3m',
    tabLabel: { bn: '৩ মাস', en: '3 Months' },
    single: {
      price: { bn: '৳৬০০', en: '৳600' },
      effective: { bn: 'মাসপ্রতি ৳২০০', en: '৳200 per month' },
      badge: { bn: '২০% ছাড়', en: '20% off' },
    },
    group: {
      price: { bn: '৳১,৬৮০', en: '৳1,680' },
      effective: { bn: '৩–৫টি সেন্টার · ৩ মাস', en: '3–5 centers · 3 months' },
      badge: { bn: 'গ্রুপ মূল্য', en: 'Group rate' },
    },
  },
  {
    period: '6m',
    tabLabel: { bn: '৬ মাস', en: '6 Months' },
    single: {
      price: { bn: '৳১,১০০', en: '৳1,100' },
      effective: { bn: 'মাসপ্রতি প্রায় ৳১৮৩', en: 'About ৳183 per month' },
      badge: { bn: '২৭% ছাড়', en: '27% off' },
    },
    group: {
      price: { bn: '৳৩,০৮০', en: '৳3,080' },
      effective: { bn: '৩–৫টি সেন্টার · ৬ মাস', en: '3–5 centers · 6 months' },
      badge: { bn: 'গ্রুপ মূল্য', en: 'Group rate' },
    },
  },
  {
    period: '12m',
    tabLabel: { bn: '১২ মাস', en: '12 Months' },
    single: {
      price: { bn: '৳২,০০০', en: '৳2,000' },
      effective: { bn: 'মাসপ্রতি প্রায় ৳১৬৭', en: 'About ৳167 per month' },
      badge: { bn: '৩৩% ছাড় · সেরা মান', en: '33% off · Best value' },
    },
    group: {
      price: { bn: '৳৫,৬০০', en: '৳5,600' },
      effective: { bn: '৩–৫টি সেন্টার · ১২ মাস', en: '3–5 centers · 12 months' },
      badge: { bn: 'গ্রুপ মূল্য', en: 'Group rate' },
    },
  },
];

export const FAQS: Array<{ q: BiText; a: BiText }> = [
  {
    q: { bn: 'আমার সেন্টারের তথ্য কোথায় সংরক্ষিত থাকবে?', en: 'Where will my center’s data be stored?' },
    a: {
      bn: 'নিরাপদ ক্লাউড ডেটাবেসে প্রতিটি সেন্টারের তথ্য আলাদা করে সংরক্ষণ করা হয়। বিস্তারিত জানতে আমাদের সঙ্গে যোগাযোগ করুন।',
      en: 'Each center’s data is stored securely in an isolated cloud database. Please contact us for architecture details.',
    },
  },
  {
    q: { bn: 'ইন্টারনেট না থাকলে কি ব্যবহার করতে পারব?', en: 'Can I use it without an internet connection?' },
    a: {
      bn: 'এটি একটি ওয়েব অ্যাপ। ব্যবহার করতে ইন্টারনেট সংযোগ প্রয়োজন।',
      en: 'This is a web app and requires an internet connection to use.',
    },
  },
  {
    q: { bn: 'মোবাইল থেকে ব্যবহার করা যাবে?', en: 'Can I use it on a mobile phone?' },
    a: {
      bn: 'হ্যাঁ, মোবাইল ও ডেস্কটপ—উভয় স্ক্রিনে ব্যবহার করার উপযোগী করে তৈরি করা হয়েছে।',
      en: 'Yes. It is designed to adapt smoothly to both mobile and desktop screens.',
    },
  },
  {
    q: { bn: 'ফ্রি ট্রায়াল শেষ হলে কী হবে?', en: 'What happens after the free trial?' },
    a: {
      bn: 'ট্রায়াল শেষে ব্যবহার চালিয়ে যেতে সাবস্ক্রিপশন নিতে হবে। বিস্তারিত জানতে আমাদের সঙ্গে যোগাযোগ করুন।',
      en: 'To continue using the service after the trial, you will need a subscription. Contact us for details.',
    },
  },
  {
    q: { bn: 'কে কোন তথ্য দেখতে পারবেন?', en: 'Who can see what?' },
    a: {
      bn: 'প্রতিটি ভূমিকার আলাদা অনুমতি আছে। রিসেপশনিস্ট ও ডাক্তারদের কাজের অনুমতি সীমিত, আর আয়-ব্যয় ও রিপোর্ট শুধু সেন্টার Owner দেখেন।',
      en: 'Each role has its own permissions. Receptionists and doctors see only what their work needs, while income, expenses and reports are visible to the center owner.',
    },
  },
  {
    q: { bn: 'প্রেসক্রিপশনে ডাক্তারের নাম কীভাবে আসে?', en: 'How does the doctor’s name appear on prescriptions?' },
    a: {
      bn: 'প্রেসক্রিপশনের নিচে যিনি লিখছেন তাঁর নাম ও পদবি থাকে। ছাপার আগে স্ক্রিনে পূর্বরূপ দেখে নেওয়া যায়।',
      en: 'The footer shows the name and title of the person who wrote the prescription. You can preview the layout on screen before printing.',
    },
  },
];
