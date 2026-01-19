
import { BusinessSection, PitchSlide, FinancialData } from './types';

export const INITIAL_BUSINESS_PLAN: BusinessSection[] = [
  {
    id: 'exec-summary',
    category: 'Overview',
    title: 'Executive Summary',
    content: "Skyvibe Technologies is a premier software development firm led by CEO Muhammad Zain ul Abadeen. We specialize in transforming complex business challenges into scalable digital solutions. Our core focus lies in software development, web & mobile app creation, UI/UX design, and strategic digital marketing for startups and SMEs worldwide."
  },
  {
    id: 'vision-mission',
    category: 'Overview',
    title: 'Vision & Mission',
    content: "Vision: To be the global heartbeat of digital innovation. Mission: Empowering businesses through cutting-edge technology, user-centric design, and result-oriented digital strategies."
  },
  {
    id: 'services',
    category: 'Operations',
    title: 'Services Portfolio',
    content: "1. Custom Software Development (Enterprise Solutions)\n2. Web & Mobile App Development (iOS, Android, PWA)\n3. UI/UX Design (Wireframing, Prototyping, Visual Identity)\n4. Digital Marketing (SEO, SMM, Content Strategy)\n5. IT Consulting & Managed Services"
  }
];

export const INITIAL_PITCH_DECK: PitchSlide[] = [
  {
    id: 1,
    title: "Skyvibe Technologies",
    subtitle: "Innovate. Scale. Conquer.",
    points: ["Led by Muhammad Zain ul Abadeen", "Global Software Solutions Partner", "Digital Transformation Experts"],
    visualType: 'hero'
  },
  {
    id: 2,
    title: "The Problem",
    subtitle: "The Digital Gap",
    points: ["Startups struggle with scaling technical debt", "SMEs lack integrated digital marketing strategies", "High barrier to entry for quality UI/UX design"],
    visualType: 'list'
  },
  {
    id: 3,
    title: "Our Solution",
    subtitle: "End-to-End Digital Ecosystem",
    points: ["Agile development cycles", "Scalable cloud-native architectures", "Data-driven marketing ROI"],
    visualType: 'list'
  }
];

export const MOCK_FINANCIALS: FinancialData[] = [
  { year: '2024', revenue: 450000, expenses: 320000, profit: 130000 },
  { year: '2025', revenue: 850000, expenses: 540000, profit: 310000 },
  { year: '2026', revenue: 1600000, expenses: 900000, profit: 700000 },
  { year: '2027', revenue: 3200000, expenses: 1600000, profit: 1600000 }
];
