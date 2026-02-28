import { Code2, Database, Shield, Zap, Globe, Wrench, Cloud, Bot, Monitor, Server, Package, Box, Network, FileCode, Smartphone } from 'lucide-react';
import React from 'react';

export const mockProjects = [
  {
    title: 'AI Assessment & Proctoring Platform',
    description: 'Built a secure assessment portal with real-time proctoring using WebSockets and face detection.',
    impact: [
      'Reduced cheating by 85%',
      'Improved API performance by 30%',
      'AWS auto-scaling backend'
    ],
    tech: ['Angular', 'Node.js', 'MongoDB', 'AWS', 'WebSockets'],
    icon: <Shield className="h-16 w-16" />
  },
  {
    title: 'Large Scale Angular Migration',
    description: 'Migrated legacy AngularJS application to Angular 16 with modern architecture.',
    impact: [
      'Reduced bundle size by 50%',
      'Improved maintainability',
      'Implemented lazy loading'
    ],
    tech: ['Angular 16', 'TypeScript', 'RxJS'],
    icon: <Code2 className="h-16 w-16" />
  },
  {
    title: 'AI Labs Portal',
    description: 'Built AI-powered portal integrating OpenAI embeddings and ChromaDB for semantic search.',
    impact: [
      'Semantic search integration',
      'AI-powered learning modules',
      'Vector database optimization'
    ],
    tech: ['Node.js', 'OpenAI API', 'ChromaDB', 'Vector DB'],
    icon: <Bot className="h-16 w-16" />
  },
  {
    title: 'Electron Desktop Application',
    description: 'Built cross-platform desktop app with offline caching and encrypted storage.',
    impact: [
      'Improved reliability by 60%',
      'Offline-first architecture',
      'Encrypted local storage'
    ],
    tech: ['Electron', 'Angular', 'SQLite'],
    icon: <Monitor className="h-16 w-16" />
  },
  {
    title: 'Bus Ticket Booking System',
    description: 'Full-stack online booking system with seat selection and payment gateway integration.',
    impact: [
      'Real-time seat selection',
      'Payment gateway integration',
      'Admin dashboard'
    ],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Razorpay'],
    icon: <Globe className="h-16 w-16" />
  },
  {
    title: 'Local Business Website Template',
    description: 'SEO-optimized responsive website template for local businesses with admin CMS.',
    impact: [
      'WhatsApp integration',
      'Performance optimized',
      'Mobile-first design'
    ],
    tech: ['React', 'Node.js', 'SEO'],
    icon: <Wrench className="h-16 w-16" />
  },
  {
    title: 'E-Commerce Platform',
    description: 'Complete e-commerce solution with product management, cart system, and order processing.',
    impact: [
      'Product listing & cart',
      'Order management',
      'Admin panel'
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    icon: <Database className="h-16 w-16" />
  },
  {
    title: 'GraymanTech Website',
    description: 'Company website as Founder & Lead Developer with full UI/UX design and deployment.',
    impact: [
      'UI/UX design',
      'Frontend architecture',
      'Performance optimization'
    ],
    tech: ['React', 'Tailwind CSS', 'AWS'],
    icon: <Cloud className="h-16 w-16" />
  }
];

export const mockTechStack = [
  { name: 'Angular', icon: <Code2 className="h-8 w-8 text-emerald-500" /> },
  { name: 'React', icon: <Code2 className="h-8 w-8 text-emerald-500" /> },
  { name: 'React Native', icon: <Smartphone className="h-8 w-8 text-emerald-500" /> },
  { name: 'Vue.js', icon: <Code2 className="h-8 w-8 text-emerald-500" /> },
  { name: 'Next.js', icon: <Zap className="h-8 w-8 text-emerald-500" /> },
  { name: 'TypeScript', icon: <FileCode className="h-8 w-8 text-emerald-500" /> },
  { name: 'Node.js', icon: <Server className="h-8 w-8 text-emerald-500" /> },
  { name: 'Express', icon: <Server className="h-8 w-8 text-emerald-500" /> },
  { name: 'MongoDB', icon: <Database className="h-8 w-8 text-emerald-500" /> },
  { name: 'MySQL', icon: <Database className="h-8 w-8 text-emerald-500" /> },
  { name: 'AWS', icon: <Cloud className="h-8 w-8 text-emerald-500" /> },
  { name: 'Docker', icon: <Package className="h-8 w-8 text-emerald-500" /> },
  { name: 'Redis', icon: <Box className="h-8 w-8 text-emerald-500" /> },
  { name: 'GraphQL', icon: <Network className="h-8 w-8 text-emerald-500" /> },
];

export const mockServices = [
  {
    title: 'SaaS Application Development',
    description: 'Build scalable, secure SaaS platforms with modern architecture',
    icon: <Cloud className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'Admin Dashboard Development',
    description: 'Create powerful admin panels with analytics and data visualization',
    icon: <Database className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'Angular / React Migration',
    description: 'Migrate legacy applications to modern frameworks',
    icon: <Code2 className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'Performance Optimization',
    description: 'Optimize web applications for speed and efficiency',
    icon: <Zap className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'Real-Time Applications',
    description: 'Build real-time systems with WebSockets and event-driven architecture',
    icon: <Shield className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'AI Integration',
    description: 'Integrate AI/ML capabilities with OpenAI and vector databases',
    icon: <Bot className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'AWS Deployment',
    description: 'Deploy and scale applications on AWS with CI/CD pipelines',
    icon: <Cloud className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'Local Business Websites',
    description: 'Create SEO-optimized websites for local businesses',
    icon: <Globe className="h-6 w-6 text-emerald-500" />
  },
  {
    title: 'Maintenance & Support',
    description: 'Provide long-term maintenance and technical support',
    icon: <Wrench className="h-6 w-6 text-emerald-500" />
  }
];

export const mockStats = [
  { value: '5+', label: 'Years Experience' },
  { value: 'Build', label: 'Scalable Products' },
  { value: '10+', label: 'Technologies' },
  { value: 'Full Stack', label: 'Development' }
];