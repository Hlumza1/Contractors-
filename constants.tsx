
import React from 'react';
import { 
  Hammer, 
  Layout, 
  Layers, 
  Paintbrush, 
  PlugZap,
  Coffee,
  Ruler,
  Sparkles
} from 'lucide-react';
import { Service, Project, Testimonial, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'full-renovation',
    title: 'Full Kitchen Renovations',
    description: 'Complete transformation from floor to ceiling. We manage everything from demolition to the final polish.',
    icon: <Hammer className="w-6 h-6" />,
  },
  {
    id: 'layout-planning',
    title: 'Kitchen Redesign & Layout',
    description: 'Optimizing flow and ergonomics. We design spaces that work for your lifestyle and family size.',
    icon: <Layout className="w-6 h-6" />,
  },
  {
    id: 'cabinetry',
    title: 'Custom Cabinetry',
    description: 'Bespoke-fitted solutions using high-quality local boards and premium soft-close hardware.',
    icon: <Layers className="w-6 h-6" />,
  },
  {
    id: 'countertops',
    title: 'Quartz & Granite',
    description: 'Premium stone installations. Precise edge cutting and seamless fitting for that luxury feel.',
    icon: <Paintbrush className="w-6 h-6" />,
  },
  {
    id: 'coordination',
    title: 'Technical Coordination',
    description: 'Full management of plumbing and electrical repositioning to suit your new modern layout.',
    icon: <PlugZap className="w-6 h-6" />,
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern Scandi-Minimalist',
    location: 'Bryanston Estates',
    imageUrl: 'https://images.unsplash.com/photo-1556912177-f51b3c17a47b?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '2',
    title: 'Industrial Charcoal Loft',
    location: 'Sandton CBD',
    imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '3',
    title: 'Classic Hamptons Kitchen',
    location: 'Rivonia Heights',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '4',
    title: 'Contemporary Family Hub',
    location: 'Fourways Gardens',
    imageUrl: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '5',
    title: 'Sleek Obsidian Upgrade',
    location: 'Morningside Manor',
    imageUrl: 'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '6',
    title: 'Warm Oak & Marble',
    location: 'Lonehill Village',
    imageUrl: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&q=80&w=1200',
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Initial Consultation',
    description: 'We visit your home in Sandton to assess your space and understand your vision.',
    icon: <Coffee className="w-6 h-6" />
  },
  {
    title: '3D Design & Quote',
    description: 'We provide a detailed 3D render of your new kitchen with a transparent, itemized cost breakdown.',
    icon: <Ruler className="w-6 h-6" />
  },
  {
    title: 'Expert Installation',
    description: 'Our local team handles everything from ripping out the old to installing the new precision cabinetry.',
    icon: <Hammer className="w-6 h-6" />
  },
  {
    title: 'Final Handover',
    description: 'A thorough snagging list and cleaning process before we hand over your dream kitchen.',
    icon: <Sparkles className="w-6 h-6" />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sipho Gumede',
    text: 'The quality of the finishes in our Bryanston home is incredible. Mark and his team were professional and hit every deadline.',
    location: 'Bryanston',
  },
  {
    id: '2',
    name: 'Johan van der Merwe',
    text: 'A seamless experience from start to finish. They managed the plumbing and electrical changes perfectly without any stress.',
    location: 'Sandton CBD',
  },
  {
    id: '3',
    name: 'Sarah Naidoo',
    text: 'I love my new kitchen! They really understood the modern look I was going for and the storage solutions are life-changing.',
    location: 'Rivonia',
  },
];

export const WHY_CHOOSE_US = [
  'Sandton-based owner managed',
  'Strict adhereance to project timelines',
  '10-Year hardware guarantee',
  'Professional, clean work-site',
  'Expert technical project management',
];

export const SERVICE_AREAS = [
  'Sandton',
  'Bryanston',
  'Rivonia',
  'Fourways',
  'Midrand',
  'Morningside',
  'Lonehill',
  'Sunninghill'
];
