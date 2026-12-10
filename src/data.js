// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Ishvar Jangid',
  title: 'UI/UX Designer & Product Designer',
  location: 'Jaipur, Rajasthan, India',
  email: 'jangidishu9785@gmail.com',
  phone: '+91 9785250736',
  phoneHref: 'tel:+919785250736',
  resume: '/Ishvar-Jangid-Resume.pdf',
  summary: [
    "I'm a UI/UX Designer with 3+ years of hands-on experience and over 5 years in digital design, creating mobile and web products across fintech, e-commerce, food and laundry delivery, insurance, and cab-booking.",
    'I specialize in taking products from user research and wireframes to high-fidelity UI, interactive prototypes, and developer-ready design systems in Figma.',
    'I focus on creating consistent, accessible, scalable, and user-friendly digital experiences while collaborating closely with clients and stakeholders.',
  ],
};

export const INSTAGRAM_URL = 'https://www.instagram.com/uxishvar?lqvp=MTE4cXI3enczZ3Z6Mg==';

export const socials = {
  instagram: { label: 'Instagram', href: INSTAGRAM_URL },
  linkedin: { label: 'LinkedIn', href: 'https://linkedin.com/in/ishvarjangid' },
  behance: { label: 'Behance', href: 'https://behance.net/ishvarjangid' },
  dribbble: { label: 'Dribbble', href: 'https://dribbble.com/ishvarjangid' },
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

// `mock` picks which coded mockup renders for the project (see components/Mockups.jsx)
export const projects = [
  {
    no: '01',
    name: 'E-Wallet Application',
    category: 'Fintech',
    platform: 'Mobile & Web',
    mock: 'wallet',
    tint: '#EEEEFF',
    description:
      'A responsive digital wallet for mobile and web, built around fast, trustworthy money movement — send, receive, and keep track of every transaction.',
    features: ['Send and receive money', 'Secure login flows', 'Wallet interface', 'Transaction experience'],
    role: 'UI/UX Designer — user flows, wireframes and high-fidelity UI in Figma for mobile and web.',
    challenges: [
      'Money flows have to feel fast without ever feeling careless.',
      'Security steps (login, verification) can easily turn into friction.',
      'The same wallet had to work across mobile and web layouts.',
    ],
    solutions: [
      'Clear step-by-step send/receive flows with a review screen before every transfer.',
      'Secure login flows designed to be short, predictable and reassuring.',
      'A shared component set so mobile and web screens stay consistent.',
    ],
  },
  {
    no: '02',
    name: 'Laundry Service Application',
    category: 'Service Platform',
    platform: 'Mobile App',
    mock: 'laundry',
    tint: '#E9F7F1',
    description:
      'A mobile app that turns laundry into a few taps — choose a service, pick a slot for pickup and delivery, then follow the order until it is back at the door.',
    features: ['Pickup and delivery scheduling', 'Order tracking', 'Secure checkout'],
    role: 'UI/UX Designer — wireframes, high-fidelity mobile UI and checkout flow in Figma.',
    challenges: [
      'Scheduling two time slots (pickup and delivery) without overwhelming the user.',
      'Giving clear visibility of where an order is at every stage.',
    ],
    solutions: [
      'A simple slot picker that walks through pickup, then delivery.',
      'A status timeline for order tracking from pickup to delivery.',
      'A compact, secure checkout with a clear order summary.',
    ],
  },
  {
    no: '03',
    name: 'E-Commerce Platform',
    category: 'E-commerce',
    platform: 'Web & Mobile',
    mock: 'shop',
    tint: '#FFF1E8',
    description:
      'Shopping experiences for web and mobile, from product discovery to cart — supported by a scalable design system that keeps every screen consistent.',
    features: ['Product discovery', 'Shopping experience', 'Design system', 'Responsive interfaces'],
    role: 'UI/UX Designer — responsive web and app UI, and maintenance of the Figma design system.',
    challenges: [
      'Helping people find the right product quickly in a large catalogue.',
      'Keeping a growing number of screens visually consistent.',
    ],
    solutions: [
      'Discovery patterns — categories, filters and clear product cards.',
      'A reusable Figma design system with components and styles for web and mobile.',
      'Responsive layouts designed for each breakpoint, not just scaled down.',
    ],
  },
  {
    no: '04',
    name: 'Cab Booking Driver Panel',
    category: 'Mobility',
    platform: 'Mobile & Web',
    mock: 'cab',
    tint: '#FFF8DB',
    description:
      'A driver-facing panel for a cab-booking product — a dashboard, booking management and a focused trip experience for people on the move.',
    features: ['Driver dashboard', 'Booking management', 'Navigation and trip experience'],
    role: 'UI/UX Designer — driver dashboard, booking and trip screens.',
    challenges: [
      'Drivers glance at the screen while working — information must be instantly readable.',
      'Accepting, managing and completing bookings needs to be quick and error-free.',
    ],
    solutions: [
      'Large type, high contrast and big tap targets for at-a-glance use.',
      'A booking flow with clear accept / decline actions and trip states.',
      'A trip view that puts navigation and rider details front and centre.',
    ],
  },
  {
    no: '05',
    name: 'Insurance Mobile Application',
    category: 'Insurance / Fintech',
    platform: 'Mobile App',
    mock: 'insurance',
    tint: '#E8F3FF',
    description:
      'Mobile interfaces that make insurance easier to understand — browse plans, manage policies and find important details without the jargon.',
    features: ['User-friendly insurance flows', 'Policy management', 'Mobile app interfaces'],
    role: 'UI/UX Designer — insurance flows and mobile UI.',
    challenges: [
      'Insurance content is dense and full of terminology.',
      'Users need to find policy details quickly when it matters.',
    ],
    solutions: [
      'Plain-language screens with progressive disclosure of details.',
      'A policy hub that surfaces coverage, status and key dates.',
    ],
  },
  {
    no: '06',
    name: 'Admin & Attendance Portal',
    category: 'SaaS / Dashboard',
    platform: 'Web',
    mock: 'admin',
    tint: '#F2F2EE',
    description:
      'Internal web tools for operations: an admin dashboard and an employee attendance portal designed for clarity in everyday use.',
    features: ['Admin dashboard', 'Employee attendance', 'Internal operational tools'],
    role: 'UI/UX Designer — dashboard and portal design.',
    challenges: [
      'Data-heavy screens that people use every day.',
      'Different needs for administrators and employees.',
    ],
    solutions: [
      'Structured dashboards with scannable tables and summary cards.',
      'Separate, focused views for admin tasks and employee attendance.',
    ],
  },
  {
    no: '07',
    name: 'Food Delivery Platform',
    category: 'Food & Delivery',
    platform: 'Mobile & Web',
    mock: 'food',
    tint: '#FFEDEE',
    description:
      'Food ordering across mobile and web — discover restaurants and dishes, customise an order and check out in a smooth, appetising flow.',
    features: ['Food discovery', 'Ordering experience', 'Mobile and web interfaces'],
    role: 'UI/UX Designer — food delivery app and web platform design.',
    challenges: [
      'Lots of choice can make deciding harder, not easier.',
      'The ordering flow has to stay quick across mobile and web.',
    ],
    solutions: [
      'Visual, category-led discovery with clear dish cards.',
      'A short ordering path from dish to cart to checkout.',
    ],
  },
];

export const processSteps = [
  { no: '01', title: 'Discover', text: 'Understand users, business requirements, and real problems.' },
  { no: '02', title: 'Define', text: 'Identify pain points and define design opportunities.' },
  { no: '03', title: 'Ideate', text: 'Explore ideas and develop possible solutions.' },
  { no: '04', title: 'Design', text: 'Create wireframes, interfaces, prototypes, and design systems.' },
  { no: '05', title: 'Validate', text: 'Test, collect feedback, and refine the experience.' },
];

export const experience = [
  {
    company: 'Octal IT Solution LLP',
    role: 'UI/UX Designer',
    period: 'November 2025 – Present',
    current: true,
    points: [
      'Designing responsive E-Wallet applications for mobile and web.',
      'Creating send/receive money and secure login flows.',
      'Designing laundry service mobile applications.',
      'Developing wireframes and high-fidelity UI in Figma.',
      'Producing social media creatives and blog layouts.',
    ],
  },
  {
    company: 'DeepOrion Technology',
    role: 'UI/UX Designer',
    period: 'June 2023 – April 2025',
    points: [
      'Redesigned company website.',
      'Designed Admin Portal and Attendance Portal.',
      'Worked on insurance-sector mobile applications.',
      'Designed e-commerce websites and mobile apps.',
      'Maintained scalable Figma design systems.',
      'Designed cab-booking driver panels.',
      'Designed food delivery applications and web platforms.',
    ],
  },
  {
    company: 'The Cogent 360 Solutions',
    role: 'Graphic Designer',
    period: 'November 2022 – June 2023',
    points: [
      'Social media creatives.',
      'Mobile app and dashboard UI.',
      'Website redesign.',
      'Healthcare, jewelry, e-commerce, and real estate projects.',
    ],
  },
  {
    company: 'Kadam Technologies',
    role: 'Graphic Designer',
    period: 'May 2021 – October 2022',
    points: [
      'Photoshop and Illustrator creative production.',
      'Social media creatives and logos.',
      'Banners, posters, and marketing collateral.',
    ],
  },
];

export const skills = [
  {
    group: 'UX & Product Design',
    icon: 'ux',
    items: ['User Research', 'Wireframing', 'Prototyping', 'Information Architecture', 'Design Systems', 'Interaction Design', 'Usability Testing', 'User Personas', 'Empathy Mapping', 'A/B Testing'],
  },
  {
    group: 'Design Tools',
    icon: 'tools',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Miro', 'Wix Studio'],
  },
  {
    group: 'AI-Assisted Workflow',
    icon: 'ai',
    items: ['Figma Make', 'Lovable', 'Claude AI', 'Claude Design', 'ChatGPT', 'HeyGen', 'Stitch AI', 'AI-Assisted Content Creation', 'AI Video Editing', 'AI Scriptwriting', 'Prompt Engineering'],
  },
];

export const education = [
  { degree: 'BA — Bachelor of Arts', school: 'University of Rajasthan', years: '2020–2022' },
  { degree: 'Senior Secondary (RBSE)', school: 'Shri Ashok Sharma Govt. School, Lalsot', years: '2018–2019' },
  { degree: 'Secondary (RBSE)', school: 'Blue Birds School, Lalsot', years: '2016–2017' },
];
