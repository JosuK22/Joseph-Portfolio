export interface ExperienceProject {
  /** A label for the module — a compression of `description`, never new
   *  information. */
  name: string;
  /** What was built, as the CV states it. */
  description: string;
  /** Only technologies named in `description`. */
  tech?: string[];
}

/** A slice of `stack`, grouped so the stack tab reads as a shape rather than a
 *  list. Grouping only sorts technologies that are already on record — it never
 *  adds one. */
export interface StackGroup {
  /** Short, lowercase: frontend, testing, infrastructure, ... */
  label: string;
  items: string[];
}

export interface Job {
  role: string;
  company: string;
  dates: string;
  /** Where the work happened, as the role/company line already stated it. */
  location: string;
  /** 'current' only while `dates` runs to Present. */
  status: 'current' | 'completed';
  /** Short descriptor for the collapsed card, taken from the role title —
   *  or, where the title is generic, from the bullets themselves. */
  category: string;
  /** One sentence for the overview tab. A compression of the bullets below —
   *  same rule as `name` and `category`, so it names only work on record. */
  overview: string;
  /** Set only where the bullets enumerate discrete, countable projects.
   *  Omitted when a single bullet covers an open-ended number of them. */
  projectCount?: number;
  /** 3–5 headline technologies for the collapsed card; a subset of `stack`. */
  stackPreview: string[];
  /** Every technology named in this job's bullets — nothing assumed — sorted
   *  into groups. */
  stack: StackGroup[];
  responsibilities: string[];
  projects: ExperienceProject[];
  /** Explicit, stated results only. Empty where the bullets state none. */
  outcomes: string[];
}

/* Everything below restates the CV (resume/resume.html) — same roles, dates,
   numbers and claims. Change the CV first, then bring this file into line. */
export const jobs: Job[] = [
  {
    role: 'Frontend Developer',
    company: 'BeyondZ / Venture Way',
    dates: 'Jul 2025 – Present',
    location: 'Remote',
    status: 'current',
    category: 'frontend',
    overview:
      'Frontend for a multi-brand AI venture studio — an enterprise supply-chain web application, the AI assistant Fred, a multi-site headless CMS and 10 production websites.',
    // no count: the CMS and the sites each cover many, so any total would be a guess
    stackPreview: ['React', 'TypeScript', 'Next.js', 'Astro', 'TanStack Query'],
    stack: [
      { label: 'frontend', items: ['React 19', 'TypeScript', 'Next.js 15', 'Astro', 'Vite', 'React Router 7'] },
      { label: 'data / forms', items: ['TanStack Query', 'Axios', 'React Hook Form', 'Zod'] },
      { label: 'styling', items: ['Tailwind CSS', 'shadcn/ui', 'MUI'] },
      { label: '3d / motion', items: ['three.js', 'React Three Fiber', 'GSAP', 'Lenis', 'Lottie', 'Motion', 'Canvas'] },
      { label: 'api / auth', items: ['REST APIs', 'SSE', 'JWT', 'Microsoft Entra ID', 'Azure Functions', 'Supabase'] },
      { label: 'testing', items: ['Playwright'] },
      { label: 'infrastructure', items: ['pnpm monorepos', 'GitHub Actions', 'Azure Static Web Apps'] },
    ],
    responsibilities: [
      'Designed a shared Axios client with token refresh and request locking, queued retries with backoff, request deduplication, offline detection and trace-ID propagation; access tokens held in memory only, with the refresh token in an HTTP-only cookie.',
      'Built SSE token-streaming chat with optimistic messages, request cancellation, cursor-paged infinite history and file upload with lifecycle polling.',
      'Wired forms to the CMS forms API and Azure Functions endpoints, with Calendly booking, a Razorpay payment step, GeoNames lookup, GA4 with Consent Mode v2, and SEO / AI-search setup (sitemaps, robots.txt, llms.txt).',
      'Built three.js and React Three Fiber 3D globes with bloom post-processing, GSAP and Lenis scroll storytelling, Canvas particle animations, and interactive tools: a shelf-price calculator, a regulatory-approvals checker and a white-label AI assistant configurator.',
    ],
    projects: [
      {
        name: 'Enterprise supply-chain application',
        description:
          'Building the React frontend for a manufacturing client (pre-production): sales-order lists with bulk actions and Excel export, an artwork-comparison and approval workflow, supplier quotations and purchase-order tracking, a supplier portal, and an admin console with six-role access control, in two languages. A pnpm monorepo with Microsoft Entra ID sign-in, against a Go REST API.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Microsoft Entra ID'],
      },
      {
        name: 'Fred — AI assistant',
        description:
          'Architecting the frontend as a pnpm monorepo with a platform-agnostic shared package for the API client, auth, hooks and Zod schemas, so web and a future React Native app share one logic layer.',
        tech: ['React 18', 'TypeScript', 'Vite', 'TanStack Query', 'Zod'],
      },
      {
        name: 'Multi-site headless CMS',
        description:
          'Built the React admin console for an in-house CMS serving many company websites: seven content types, a form builder with submission inbox and CSV export, an email-template editor with live preview, rich-text editing, media library, user management, per-site settings and JWT login. Added a small backend feature so CMS-built forms can send PDFs.',
        tech: ['React', 'MUI', 'REST APIs', 'JWT'],
      },
      {
        name: 'Production websites',
        description:
          'Shipped 10 company, product and marketing websites (including VentureFactory.AI, BeyondZ, World Startup Federation and GETAI Foundation) on a shared component library and design tokens, deployed to Azure via GitHub Actions. One includes a password-gated Supabase admin dashboard.',
        tech: ['Astro', 'Next.js 15', 'React 19', 'Tailwind CSS', 'Supabase', 'GitHub Actions'],
      },
      {
        name: 'AI report product website',
        description:
          'Built the website and lead-capture flow for an AI-powered report product: visitors enter their company website and receive a tailored PDF report.',
        tech: ['GSAP', 'Lenis', 'Calendly', 'GA4'],
      },
    ],
    outcomes: [],
  },
  {
    role: 'Freelance Frontend Developer',
    company: 'Self-employed',
    dates: 'Oct 2024 – Jul 2025',
    location: 'Remote',
    status: 'completed',
    category: 'frontend',
    overview:
      'Client work delivered end to end — a full-stack management application, a real-time IoT dashboard UI and a responsive startup marketing site.',
    projectCount: 3,
    stackPreview: ['React', 'Wix Studio', 'CSS'],
    stack: [
      { label: 'frontend', items: ['React'] },
      { label: 'styling', items: ['CSS'] },
      { label: 'platform', items: ['Wix Studio'] },
    ],
    responsibilities: [
      'Delivered product UI from scratch against accessibility and design-system guidelines.',
    ],
    projects: [
      {
        name: 'Client management application',
        description: 'Built a full-stack management application that replaced manual tracking.',
      },
      {
        name: 'IoT dashboard UI',
        description: 'Built a real-time IoT dashboard UI in React focused on usability and live data interaction.',
        tech: ['React'],
      },
      {
        name: 'Startup marketing website',
        description: 'Developed a fully responsive startup marketing website using Wix Studio and custom CSS.',
        tech: ['Wix Studio', 'CSS'],
      },
    ],
    outcomes: [
      'The management application’s client reported an estimated 15–25% productivity gain.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Cuvette Tech',
    dates: 'Jan 2024 – Jul 2024',
    location: 'Remote',
    status: 'completed',
    category: 'full stack',
    overview:
      'Full-stack internship building two MERN applications end to end — a quiz builder implemented from Figma designs, and a task manager with JWT authentication and secured REST endpoints.',
    projectCount: 2,
    stackPreview: ['MERN', 'JWT', 'REST APIs', 'Figma'],
    stack: [
      { label: 'stack', items: ['MERN'] },
      { label: 'api / auth', items: ['JWT', 'REST APIs'] },
      { label: 'design', items: ['Figma'] },
    ],
    responsibilities: [],
    projects: [
      {
        name: 'Quizzie',
        description:
          'Built Quizzie, a MERN-stack quiz builder with a responsive interface implemented from Figma designs.',
        tech: ['MERN', 'Figma'],
      },
      {
        name: 'Task Manager',
        description:
          'Built Task Manager, a full app with JWT-based authentication, CRUD operations, and secured REST API endpoints.',
        tech: ['JWT', 'REST APIs'],
      },
    ],
    outcomes: [],
  },
  {
    role: 'Full Stack Development',
    company: 'Independent Study',
    dates: 'Jan 2023 – Dec 2023',
    location: 'India',
    status: 'completed',
    category: 'full stack',
    overview: 'A year retraining from frontend into full-stack development.',
    stackPreview: ['Authentication', 'CRUD APIs'],
    stack: [],
    responsibilities: [],
    projects: [
      {
        name: 'Practice applications',
        description: 'Built small apps with authentication and CRUD APIs.',
      },
    ],
    outcomes: [],
  },
  {
    role: 'Associate Developer L1',
    company: 'Publicis Sapient',
    dates: 'Feb 2022 – Dec 2022',
    location: 'Bangalore, India',
    status: 'completed',
    category: 'frontend',
    overview:
      'Frontend delivery on enterprise client products — a high-traffic Salesforce Commerce Cloud storefront and a hotel-management system — in a global delivery team serving European and US clients.',
    projectCount: 2,
    stackPreview: ['Salesforce Commerce Cloud', 'Agile'],
    stack: [
      { label: 'platform', items: ['Salesforce Commerce Cloud (SFCC)'] },
      { label: 'practice', items: ['Agile'] },
    ],
    responsibilities: [
      'Worked in Agile teams, with code reviews against web-performance standards.',
    ],
    projects: [
      {
        name: 'eCommerce platform',
        description:
          'Developed frontend features for a high-traffic eCommerce platform on Salesforce Commerce Cloud (SFCC), in a global delivery team serving European and US clients.',
        tech: ['Salesforce Commerce Cloud (SFCC)'],
      },
      {
        name: 'Hotel-management system',
        description:
          'Led frontend development of a hotel-management system covering booking, availability and authentication.',
      },
    ],
    outcomes: [],
  },
];
