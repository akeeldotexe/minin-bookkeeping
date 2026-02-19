import { NavItem, StatItem, StrategyItem, TestimonialItem, CaseStudyItem, FAQItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Why Minin', href: '#whyminin' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Problems Solved', href: '#problems' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: StatItem[] = [
  { value: '$50', label: 'Monthly Flat Rate Plan' },
  { value: '24h', label: 'Books Updated While You Sleep' },
  { value: '100%', label: 'Cloud-Based & Secure' },
  { value: 'Experts', label: 'Professionally Qualified Team' },
];

export const STRATEGIES: StrategyItem[] = [
  {
    id: '01',
    title: 'ONGOING BOOKKEEPING',
    description: 'We handle transaction recording, categorization, and reconciliation. Includes monthly closing, expense tracking, and financial reporting. Pricing starts at $50/month.',
  },
  {
    id: '02',
    title: 'CLEANUP & CATCH-UP',
    description: 'Behind on your books? We specialize in fixing messy records, recovering missing transactions, and getting you audit-ready. $40 per backlogged month.',
  },
  {
    id: '03',
    title: 'FINANCIAL REPORTING',
    description: 'We convert raw data into simple insights. Receive monthly Profit & Loss, Balance Sheet, and Cash Flow reports with plain-language explanations.',
  },
  {
    id: '04',
    title: 'TAX COLLABORATION',
    description: 'We collaborate closely with your CPA or tax advisor. We share accurate reports and coordinate year-end documentation for efficient tax filing.',
  },
  {
    id: '05',
    title: 'QUICKBOOKS SETUP',
    description: 'Don\'t have a file yet? We create and update your QuickBooks file for you, ensuring a strong foundation for your business growth.',
  },
];

// Repurposed as "Why Choose Us" items
export const TESTIMONIALS: TestimonialItem[] = [
  {
    rating: '01',
    text: 'We support clients worldwide through secure cloud platforms. Location is irrelevant; we work entirely through secure cloud systems.',
    author: 'Global Service',
    role: 'Remote First',
    image: 'https://picsum.photos/id/10/100/100', // Abstract/Nature
  },
  {
    rating: '02',
    text: 'One simple fee of $50/month. No contracts, no long-term commitments, no hidden charges. Cancel anytime without penalties.',
    author: 'Transparent Pricing',
    role: 'Flat Rate',
    image: 'https://picsum.photos/id/20/100/100',
  },
  {
    rating: '03',
    text: 'Our team includes Chartered Accountants and former Big Four auditors, delivering world-class expertise at an affordable price.',
    author: 'Expert Team',
    role: 'Chartered Accountants',
    image: 'https://picsum.photos/id/3/100/100',
  },
  {
    rating: '04',
    text: 'We work while you rest. When your office closes, our day begins. Your books are updated overnight and ready each morning.',
    author: 'Time Zone Advantage',
    role: 'Overnight Updates',
    image: 'https://picsum.photos/id/48/100/100',
  },
];

// Repurposed as "Common Problems Solved"
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    industry: 'Organization',
    company: 'Disorganized Records',
    challenge: 'Struggling with incomplete records, missing receipts, and confusing expense categories.',
    solution: 'We implement transaction recording, categorization, and receipt organization.',
    result: 'Always up-to-date books with clear financial visibility and less manual work.',
  },
  {
    industry: 'Anxiety',
    company: 'Tax Season Stress',
    challenge: 'Feeling overwhelmed during tax season and falling behind on invoicing or payments.',
    solution: 'We provide monthly closing procedures and coordinate directly with your tax advisor.',
    result: 'Audit-ready documentation and smooth, efficient tax filing processes.',
  },
  {
    industry: 'Clarity',
    company: 'Unknown Numbers',
    challenge: 'Feeling anxious or unsure about business numbers and not knowing what tasks to do.',
    solution: 'We provide plain-language explanations and monthly Profit & Loss and Balance Sheet reports.',
    result: 'Better business decisions, early risk identification, and strong financial confidence.',
  },
  {
    industry: 'Backlog',
    company: 'Behind on Books',
    challenge: 'Years or months of unrecorded transactions and messy historical data.',
    solution: 'Our Cleanup Service reconstructs records, reconciles accounts, and corrects errors.',
    result: 'Accurate financial history and a clean, organized system ready for growth.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: '01. IS THERE REALLY NO CONTRACT?',
    answer: 'Yes. We operate month-to-month. Cancel anytime without penalties. No long-term commitments.',
  },
  {
    question: '02. DO YOU HANDLE MY TAXES?',
    answer: 'No. We specialize in bookkeeping. We coordinate closely with your tax advisor to ensure they have everything they need.',
  },
  {
    question: '03. WHAT ACCOUNTING SOFTWARE DO YOU USE?',
    answer: 'We are experts in QuickBooks Online and also support Xero. We can help you set up your file if needed.',
  },
  {
    question: '04. HOW DO I SEND YOU MY DOCUMENTS?',
    answer: 'Most data flows automatically through bank feeds. Other documents are uploaded via our secure portal.',
  },
];