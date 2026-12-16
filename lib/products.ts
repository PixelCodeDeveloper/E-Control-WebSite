// Every software product on the site. Set status to "available" only when the feature really exists.
export type Product = {
  slug: string;
  name: string;
  status: "available" | "soon";
  industry: string; // card title under "Industries"
  headline: string;
  intro: string;
  features: [string, string][]; // for "soon" products these are shown as planned
  problems?: string[];
  benefits?: [string, string][];
  screens?: { src: string; alt: string }[];
  faqs: [string, string][];
};

const hardwareFaq: [string, string] = [
  "Which devices does it work with?",
  "Supported face, fingerprint and card devices, including eSSL (ADMS) units and A3 face units. Tell us your model and we will confirm it before you buy.",
];
const startFaq: [string, string] = [
  "How do we get started?",
  "Contact us. Our team creates your account with the modules you need, then you add your branches and import your people from Excel or CSV.",
];
const soonFaqs = (name: string): [string, string][] => [
  [`Can I use ${name} today?`, "Not yet. It is planned and not available for purchase. Register your interest and we will tell you when it is ready."],
  ["Is anything available for my organisation now?", "Staff records, attendance, payroll and accounts are available today for any organisation. Ask us what fits."],
];

export const products: Product[] = [
  {
    slug: "institute-management",
    name: "Institute Management Software",
    status: "available",
    industry: "Institutes & Coaching",
    headline: "From first enquiry to final certificate",
    intro: "Admissions, fees, attendance, tests and results for coaching and training institutes, with a separate app for your students.",
    features: [
      ["Admissions", "Enquiries and follow-ups. Admission with course, class, batch, fee plan, discount and first payment together."],
      ["Student records", "Profile with photo and documents, progress, branch transfer and renewal."],
      ["Fees", "Installments, receipts, overdue list, discounts, extra time to pay and collection reports."],
      ["Reminders", "Ready-written fee reminders that open in WhatsApp for your staff to send."],
      ["Classes and lab", "Classes, subjects, batches, lab computers, timetable, homework and notices."],
      ["Results", "Tests and marks, report cards, marksheets and certificates."],
      ["Attendance", "Daily attendance, student leave requests and gate devices."],
    ],
    problems: ["Fee dues tracked in notebooks and spreadsheets", "Enquiries forgotten without follow-up", "Students calling to ask for receipts, marks and notices"],
    benefits: [["Know who has paid", "Dues, receipts and reminders in one place."], ["Fewer phone calls", "Students see fees, marks and notices in their own app."], ["Stay in control", "Branches, staff roles and a record of sensitive actions."]],
    screens: [{ src: "admin-home", alt: "Institute dashboard" }, { src: "leads", alt: "Enquiries and follow-ups" }, { src: "member-fees", alt: "Student app: fees and receipts" }],
    faqs: [["Is there an app for students?", "Yes. Students see fees, receipts, attendance, classes, marks and notices."], hardwareFaq, startFaq],
  },
  {
    slug: "pg-management",
    name: "PG Management Software",
    status: "available",
    industry: "PG & Accommodation",
    headline: "Every bed and every rent, in one place",
    intro: "Check residents in, track rent and meter bills, and settle deposits at check-out.",
    features: [
      ["Rooms and beds", "Buildings, rooms and beds with live occupancy."],
      ["Residents", "Check-in, stay details, documents, check-out and deposit settlement."],
      ["Rent and bills", "Monthly rent, extra charges and electricity bills split between people in a room."],
      ["Payments", "Receipts, overdue rent, part payments and time given to pay."],
      ["Daily running", "Visitors, complaints, mess menu and notices."],
      ["Staff", "Staff records, attendance and salaries."],
    ],
    problems: ["Not knowing which beds are free", "Rent and meter bills worked out by hand", "Deposit disputes at check-out"],
    benefits: [["Occupancy at a glance", "See every room and bed."], ["Clear rent records", "Every payment has a receipt."], ["Resident app", "Residents see rent, receipts, notices and raise complaints."]],
    screens: [{ src: "pg-rooms", alt: "Rooms, beds and rent status" }, { src: "pg-tenant", alt: "Resident dues and payments" }, { src: "profit-loss", alt: "Profit and loss" }],
    faqs: [["Can the gate follow rent status?", "Yes, on supported devices. You decide the rules, including grace days and extra time to pay. Deposits never count against gate access."], hardwareFaq, startFaq],
  },
  {
    slug: "shop-management",
    name: "Shop Management Software",
    status: "available",
    industry: "Retail & Shops",
    headline: "Know your sales, stock and credit",
    intro: "Record the day's sales, watch low stock, see who owes you and pay your team.",
    features: [
      ["Sales and bills", "Record daily sales and bills."],
      ["Stock", "Stock records with a low-stock view."],
      ["Customer credit", "See who owes what and record payments received."],
      ["Cash book", "Track cash in and out."],
      ["Staff and payroll", "Attendance, salaries, advances and payslips."],
      ["Accounts", "Income, expenses and profit & loss."],
    ],
    problems: ["Customer credit written in loose notebooks", "Stock running out unnoticed", "No clear picture of profit"],
    benefits: [["Credit under control", "A clear balance for every customer."], ["Fewer surprises", "Low stock is visible early."], ["One set of books", "Sales and expenses feed profit & loss."]],
    faqs: [["Can I manage more than one shop?", "Yes. Branches sit under one account with a branch switcher."], hardwareFaq, startFaq],
  },
  {
    slug: "hr-payroll",
    name: "HR & Payroll Management Software",
    status: "available",
    industry: "Corporate & Workforce",
    headline: "Attendance to salary, without the spreadsheets",
    intro: "Staff database, biometric attendance, leave, salaries and payslips for offices and teams.",
    features: [
      ["Staff database", "Staff records and documents."],
      ["Attendance", "From gate devices, phone or manual entry, with shifts, weekly offs and holidays."],
      ["Leave and advances", "Requests from staff and approvals by managers."],
      ["Payroll", "Salaries, advances and payslips."],
      ["Roles", "Each person sees and does only what their role allows."],
      ["Accounts", "Income, expenses and profit & loss."],
    ],
    problems: ["Attendance copied by hand into salary sheets", "Advances that get missed", "Staff asking for payslips"],
    benefits: [["Connected records", "Attendance and payroll in one system."], ["Self service", "Staff request leave and see salary slips on their phone."], ["Accountability", "Sensitive actions are logged."]],
    faqs: [["Can staff mark attendance from a phone?", "Yes, where you allow it. A photo and the location at that moment are recorded."], hardwareFaq, startFaq],
  },
  {
    slug: "hospital-management",
    name: "Hospital Staff & Payroll Software",
    status: "available",
    industry: "Hospitals & Healthcare",
    headline: "Run your hospital's workforce with clarity",
    intro: "Staff records, attendance, payroll and administrative accounts for hospitals and clinics. It does not include patient records, appointments or medical billing.",
    features: [
      ["Staff records", "Employees and their documents."],
      ["Attendance", "Gate devices, phone or manual, with shifts and weekly offs."],
      ["Payroll", "Salaries, advances and payslips."],
      ["Administration", "Branches, roles, income, expenses and profit & loss."],
    ],
    problems: ["Shift attendance that is hard to verify", "Slow salary preparation", "Too many people with access to everything"],
    benefits: [["Verified attendance", "Record entry and exit from supported devices."], ["Faster payroll", "Salaries, advances and payslips together."], ["Controlled access", "Role-based permissions."]],
    faqs: [["Does it manage patients?", "No. This product covers staff, attendance, payroll, accounts and gate devices."], hardwareFaq, startFaq],
  },
  {
    slug: "gym-management",
    name: "Gym Management Software",
    status: "soon",
    industry: "Gym & Fitness",
    headline: "Member management for gyms and fitness centres",
    intro: "A gym product is planned. It is not available yet.",
    features: [["Membership", "Registration and renewal."], ["Member records", "Profiles and history."], ["Attendance", "Member check-ins."], ["Fees", "Payments and dues."]],
    faqs: soonFaqs("Gym Management Software"),
  },
  {
    slug: "school-management",
    name: "School Management Software",
    status: "soon",
    industry: "Schools & Education",
    headline: "Students, staff and fees for schools",
    intro: "A school product is planned. It is not available yet.",
    features: [["Students and parents", "Records in one place."], ["Teachers", "Teacher management."], ["Attendance", "Staff and student attendance."], ["Fees", "Fee management."]],
    faqs: soonFaqs("School Management Software"),
  },
  {
    slug: "library-management",
    name: "Library Management Software",
    status: "soon",
    industry: "Libraries",
    headline: "Members, books and fines for libraries",
    intro: "A library product is planned. It is not available yet.",
    features: [["Members", "Registration and membership tracking."], ["Books", "Issue and return."], ["Payments", "Fines and fees."]],
    faqs: soonFaqs("Library Management Software"),
  },
];

export const href = (p: Product) => `/software/${p.slug}`;
export const industryNames = [...products.map((p) => p.industry), "Other"];
export const solutionNames = [...products.map((p) => p.name), "Smart hardware", "Integration / automation", "Not sure yet"];

export const hardwareCategories: [string, string][] = [
  ["Biometric Fingerprint Devices", "Staff and member attendance by fingerprint."],
  ["Face Recognition Devices", "Contactless identification at the entrance."],
  ["RFID Card Readers", "Card-based identification."],
  ["Smart Attendance Machines", "Standalone units that record entry and exit."],
  ["Access Control Devices", "Decide who may enter, and when."],
  ["Smart Entry & Exit Systems", "Gates and door systems."],
  ["Compatible IoT Hardware", "Ask us about other connected hardware."],
];

// Add real products here as photos and specifications become available. The catalogue shows them automatically.
export const devices: { name: string; category: string; image: string; overview: string; specs: string[]; compatibility: string }[] = [];
