// Personal data — fill in from CV
export const personalData = {
  name: "Qasim Saeed",
  title: "MERN Stack Developer & Data Analyst",
  titles: ["MERN Stack Developer", "Data Analyst", "Frontend Developer", "React Specialist"],
  greeting: "Hello There!",
  bio: "MERN Stack Developer & Data Analyst skilled in HTML, CSS, JavaScript, Tailwind CSS, React, Node.js, Express, and MongoDB, as well as data cleaning, analysis, and interactive dashboards using Excel, SQL, Python, and Power BI. Focused on building responsive web applications and turning raw data into clear, actionable insights.",
  email: "qasimsaeed207@gmail.com",
  phone: "+923439632207",
  location: "District Peshawar",
  website: "portfolio-psi-eight-88.vercel.app",
  photo: "/assets/my-photo.jpg",
  aboutPhoto: "/about-for-work.jpeg",
  cv: "/Qasim_Saeed_Resume.pdf",
  social: {
    facebook: "#",
    twitter: "#",
    linkedin: "#",
    instagram: "#",
    github: "#",
  },
  stats: [
    { value: "1+", label: "Years Experience" },
    { value: "10+", label: "Projects Done" },
    { value: "8+", label: "Happy Clients" },
    { value: "2+", label: "Awards Won" },
  ]
};

export const services = [
  {
    icon: "Code2",
    title: "Web Development",
    desc: "Building responsive, fast and scalable web applications using modern technologies like React, Node.js and Next.js.",
  },
  {
    icon: "BarChart3",
    title: "Data Analysis & BI",
    desc: "Cleaning, analyzing, and visualizing datasets with Excel, SQL, Python, and Power BI to uncover trends and deliver actionable insights.",
  },
  {
    icon: "Smartphone",
    title: "Frontend Design",
    desc: "Crafting pixel-perfect UI/UX designs with clean code and smooth animations that delight users.",
  },
  {
    icon: "Database",
    title: "Backend & APIs",
    desc: "Developing robust REST APIs and backend systems with Node.js, Express, and databases like PostgreSQL and MongoDB.",
  },
  {
    icon: "Cloud",
    title: "Cloud & DevOps",
    desc: "Deploying and managing applications on cloud platforms like AWS, GCP and leveraging CI/CD pipelines.",
  },
  {
    icon: "ShieldCheck",
    title: "Code Quality",
    desc: "Writing clean, maintainable code following best practices, design patterns and thorough testing.",
  },
  {
    icon: "Headphones",
    title: "Full Support",
    desc: "Providing end-to-end support throughout the development lifecycle and beyond for all delivered projects.",
  },
];

export const skills = [
  { name: "React.js", percent: 92 },
  { name: "Node.js & Express", percent: 85 },
  { name: "MongoDB", percent: 80 },
  { name: "JavaScript", percent: 90 },
  { name: "Tailwind CSS & Bootstrap", percent: 88 },
  { name: "HTML & CSS", percent: 95 },
  { name: "Responsive Design", percent: 90 },
  { name: "Git, GitHub & Vercel", percent: 82 },
  { name: "Excel & Data Analysis", percent: 88 },
  { name: "Power BI & Dashboards", percent: 84 },
  { name: "SQL & Data Querying", percent: 82 },
  { name: "Python (Pandas & NumPy)", percent: 80 },
];

export const education = [
  {
    year: "2024 – 2025",
    degree: "Web Development",
    institution: "SMIT (Saylani Mass IT Training)",
    desc: "Learning modern web development with a focus on HTML, CSS, JavaScript, and React.js.",
  },
  {
    year: "2023 – Present",
    degree: "Computer Science",
    institution: "BRAINS INSTITUTE PESHAWAR",
    desc: "Current studies in Computer Science.",
  },
  {
    year: "2022",
    degree: "Intermediate (F.Sc) Pre-Medical",
    institution: "Peshawar",
    desc: "Field of Pre-Medical studies.",
  },
  {
    year: "2021 – 2022",
    degree: "DIT",
    institution: "Kabul English Language and Computer Center",
    desc: "Diploma in Information Technology.",
  },
];

export const experience = [
  {
    year: "2024",
    role: "Frontend Development Trainer",
    company: "Saylani Mass IT Training (SMIT)",
    desc: "Gaining practical experience through hands-on projects and real-world examples. Familiar with version control using Git, GitHub and deploying projects via Vercel. Building responsive and interactive websites with clean, user-friendly design. Collaborated directly with clients to gather requirements, propose solutions, and deliver projects on time.",
  },
];

export const portfolio = [
  {
    title: "E-Commerce Platform",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    tags: ["React", "Node.js", "MongoDB"],
    link: "#",
  },
  {
    title: "Project Management Dashboard",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    tags: ["React", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    title: "Real Estate App",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
    tags: ["Next.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Healthcare Portal",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    tags: ["React", "Node.js", "MySQL"],
    link: "#",
  },
  {
    title: "Food Delivery App",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    tags: ["React Native", "Firebase"],
    link: "#",
  },
  {
    title: "Portfolio Website",
    category: "Video",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80",
    tags: ["React", "Framer Motion"],
    link: "#",
  },
];

export const pricing = [
  {
    plan: "Hourly Rate",
    price: "$5",
    period: "/hr",
    features: [
      { text: "Custom Component Dev", included: true },
      { text: "HTML/CSS/JS Styling", included: true },
      { text: "Responsive Design", included: true },
      { text: "Bug Fixing & Support", included: true },
      { text: "Full Database Setup", included: false },
    ],
    featured: false,
  },
  {
    plan: "Weekly Rate",
    price: "$150",
    period: "/wk",
    features: [
      { text: "Multi-page Web App", included: true },
      { text: "React & Tailwind Styling", included: true },
      { text: "Framer Motion Animations", included: true },
      { text: "Custom API Integration", included: true },
      { text: "7 Days Post Support", included: true },
    ],
    featured: true,
  },
  {
    plan: "Monthly Rate",
    price: "$500",
    period: "/mo",
    features: [
      { text: "Full Stack MERN Dev", included: true },
      { text: "Custom Admin Dashboard", included: true },
      { text: "Database Setup (MongoDB)", included: true },
      { text: "Priority Support (24/7)", included: true },
      { text: "Unlimited Revisions", included: true },
    ],
    featured: false,
  },
];

export const blogs = [
  {
    date: "12 Jan, 2024",
    title: "10 React Patterns Every Developer Should Know",
    excerpt: "Explore the most powerful React design patterns that will level up your component architecture and code quality.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    link: "#",
  },
  {
    date: "28 Feb, 2024",
    title: "Mastering Tailwind CSS with React",
    excerpt: "A deep dive into using Tailwind CSS efficiently in large-scale React projects with best practices.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
    link: "#",
  },
  {
    date: "15 Mar, 2024",
    title: "Building Performant APIs with Node.js",
    excerpt: "Learn how to build fast, reliable and scalable REST APIs using Node.js, Express and best architecture patterns.",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&q=80",
    link: "#",
  },
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    text: "Qasim delivered an exceptional product. His attention to detail and technical expertise are outstanding. Highly recommended!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Chen",
    role: "Product Manager, InnovateCo",
    text: "Working with Qasim was a fantastic experience. He understood our requirements perfectly and delivered ahead of schedule.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emily Davis",
    role: "Founder, DigitalFlow",
    text: "Incredible work! The website Qasim built for us increased our conversion rate by 60%. A true professional.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

/**
 * Fall back through local backup profile photos before generating an avatar.
 */
export function handleProfilePhotoError(e, avatarSize = 400) {
  const currentSrc = e.target.src;
  if (currentSrc.includes('about-for-work.jpeg')) {
    e.target.src = '/assets/my-photo.jpg';
  } else if (currentSrc.includes('my-photo.jpg')) {
    e.target.src = '/my-photo.png';
  } else if (currentSrc.includes('/my-photo.png')) {
    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personalData.name)}&size=${avatarSize}&background=00A86B&color=fff&bold=true`;
  }
}
