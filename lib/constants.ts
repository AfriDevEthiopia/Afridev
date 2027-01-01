import type { Project, Testimonial } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "agentx",
    title: "AgentX",
    type: "AI Apps & Integration",
    description:
      "An AI RevOps assistant for field sales teams. It captures every sales meeting, updates HubSpot automatically, and flags deal risks with the next best action, so new reps sell like top closers from day one.",
    features: [
      "Meeting notes, action items and next steps captured automatically",
      "Contacts, deals and tasks written to HubSpot with zero manual logging",
      "Deal risk scoring from 500+ signals, with one-click next actions",
    ],
    image: "/images/projects/agentx-cover.jpg",
    link: "https://operatorx.barrierx.ai/",
  },
  {
    id: "masscardrequests",
    title: "Mass Card Requests",
    type: "Web Application",
    description:
      "An online platform where Catholic parishes receive Mass intentions. Families choose a Mass, share their intention and make an offering in about three minutes, with canon law built into every step.",
    features: [
      "Guided request flow in about three minutes, no account required",
      "Secure offerings through Stripe with an emailed, printable PDF receipt",
      "Parish registration and staff sign-in to receive and manage intentions",
    ],
    image: "/images/projects/masscardrequests-cover.jpg",
    link: "https://masscardrequests.com/",
  },
  {
    id: "passa",
    title: "Passa",
    type: "Web Application",
    description:
      "An exit exam preparation platform for Ethiopian university students. Practice by course, sit timed mock exams in the real exam format, and track progress on the web and on Android.",
    features: [
      "Full-length mock exams with 100 questions in 180 minutes",
      "Practice by course topic, with explanations and review of past mistakes",
      "Telebirr payments with automatic receipt verification",
    ],
    image: "/images/projects/passa-cover.jpg",
    link: "https://passa.afridev.io/",
  },
  {
    id: "leadconnector",
    title: "Investor Callback",
    type: "AI Apps & Integration",
    description:
      "AI-powered lead qualification platform for real estate professionals. Deploy AI Lead Qualifiers that work 24/7 to convert prospects into qualified clients.",
    features: [
      "98% contact rate with 24/7 AI availability",
      "3x more conversions with personalized follow-up calls",
      "Professional voice quality that builds credibility",
    ],
    image: "/images/projects/investorcallback-hero.jpg",
    link: "https://investorcallback.com/",
  },
];

// Excerpts of real Upwork reviews, strongest first. Any word we swap (a name or pronoun for AfriDev)
// goes in [brackets] and a cut in the middle is marked with …; never reword the rest.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    project: "Full stack development",
    rating: 5,
    period: "Oct 2026",
    quote:
      "[AfriDev] does incredible work, is very resourceful, and is very intelligent. For anybody looking for full-stack development, AI automations, or anything technical, I strongly, strongly recommend using [AfriDev]. You will not be disappointed.",
  },
  {
    id: "2",
    project: "Set up MCP Servers for Cursor: n8n + ClickUp",
    rating: 5,
    period: "Dec 2025",
    quote:
      "[AfriDev] solved our problems and went absolutely above and beyond. … [They] will do whatever it takes to get a project done. We absolutely love [them] and we will hire [them] over and over and over again.",
  },
  {
    id: "3",
    project: "Skilled Full Stack Software Engineer",
    rating: 5,
    period: "Feb 2026",
    quote:
      "[AfriDev] quickly understands complex requirements, communicates clearly, and takes full ownership of the project. [Their] problem-solving skills and efficiency made a significant impact on our workflow.",
  },
  {
    id: "4",
    project: "Full-Stack Engineer with AI chatbot Integration Experience",
    rating: 5,
    period: "Jul 2025",
    quote:
      "[AfriDev’s] expertise in AI chatbot integration was clearly demonstrated throughout the project. [AfriDev] delivered high-quality work on time and communicated effectively at every stage.",
  },
  {
    id: "5",
    project: "Bug fix",
    rating: 5,
    period: "May 2026",
    quote:
      "Fantastic developer who went above and beyond to provide an innovative solution for our technical problems/bugs. Would highly recommend to anyone serious about a project.",
  },
  {
    id: "6",
    project: "Database and Frontend Development with Postgres SQL and Streamlit",
    rating: 5,
    period: "Dec 2025",
    quote:
      "[AfriDev] understood the requirements quickly, delivered clean and well-structured work, and made the entire process smooth and stress-free. I’d confidently recommend [them] to anyone.",
  },
  {
    id: "7",
    project: "EuroStack - MVP",
    rating: 5,
    period: "Jun 2025",
    quote:
      "From the very beginning, communication was smooth and professional. The quality of the design work exceeded expectations – clean, modern, and fully aligned with the project vision. [AfriDev] was responsive, reliable, and very easy to collaborate with.",
  },
  {
    id: "8",
    project: "Fix bug in web application",
    rating: 5,
    period: "Feb 2026",
    quote:
      "Great developer. Super quick and goes above and beyond. Never felt annoyed when I had a lot of feedback to provide, which is the mark of a great software engineer.",
  },
  {
    id: "9",
    project: "Database and Frontend Development with Postgres SQL and Streamlit",
    rating: 5,
    period: "Nov 2025",
    quote:
      "[AfriDev] was highly professional, incredibly easy to work with, and delivered top-notch results. The quality of [their] work was excellent. Highly recommended!",
  },
];

export const SUCCESS_STORIES = [
  {
    title: "E-Commerce Platform",
    metric: "50K+",
    description: "monthly users with 99.9% uptime",
  },
  {
    title: "AI Product Recommendations",
    metric: "25%",
    description: "increase in sales",
  },
  {
    title: "API Optimization",
    metric: "70%",
    description: "reduction in response times",
  },
];

