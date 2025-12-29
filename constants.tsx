
import React from 'react';
import { Feature, PricingPlan, Testimonial, FAQItem } from './types';

export const FEATURES: Feature[] = [
  {
    id: 1,
    icon: 'fa-bolt',
    title: 'Instant Responses',
    description: 'Reduce wait times to zero with lightning-fast AI that understands intent and context immediately.'
  },
  {
    id: 2,
    icon: 'fa-clock',
    title: '24/7 Availability',
    description: 'Provide round-the-clock support to your global customers without scaling your human team.'
  },
  {
    id: 3,
    icon: 'fa-language',
    title: 'Multi-Language Support',
    description: 'Break language barriers effortlessly with native-level support for over 95 languages.'
  },
  {
    id: 4,
    icon: 'fa-plug',
    title: 'Seamless Integrations',
    description: 'Connect with Slack, WhatsApp, Shopify, and Salesforce in just a few clicks.'
  },
  {
    id: 5,
    icon: 'fa-chart-line',
    title: 'Advanced Analytics',
    description: 'Gain deep insights into customer behavior and satisfaction with automated reporting.'
  },
  {
    id: 6,
    icon: 'fa-shield-halved',
    title: 'Enterprise Security',
    description: 'SOC2 compliant and end-to-end encrypted to keep your sensitive business data safe.'
  }
];

export const PRICING: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for small projects and solo founders.',
    features: [
      '1,000 monthly messages',
      'Basic AI model',
      'Web widget only',
      '7-day chat history',
      'Community support'
    ]
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'Ideal for growing businesses needing more power.',
    recommended: true,
    features: [
      '20,000 monthly messages',
      'Gemini Pro model access',
      'Full API & Integrations',
      'Custom branding',
      'Unlimited history',
      'Priority email support'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Advanced solutions for high-volume organizations.',
    features: [
      'Unlimited messages',
      'Dedicated instance',
      'SLA guarantee',
      'White-label options',
      'Custom AI training',
      '24/7 Dedicated account manager'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Head of Support',
    company: 'GrowthOps',
    content: "NovaAI transformed our customer service. We saw a 65% reduction in ticket volume within the first month. It feels like magic!",
    avatar: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    id: 2,
    name: 'Mark Chen',
    role: 'Founder',
    company: 'EcoStore',
    content: "The multi-language support is unbelievable. Our international sales increased by 30% since NovaAI handles all our global inquiries instantly.",
    avatar: 'https://picsum.photos/seed/mark/100/100'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'How easy is the integration process?',
    answer: 'Integration takes less than 5 minutes. Simply paste a single line of code into your website header or connect via our native Shopify and Slack apps.'
  },
  {
    id: 2,
    question: 'Can I customize the chatbot persona?',
    answer: 'Absolutely. You can define the tone, personality, and knowledge base of your bot to match your brand identity perfectly.'
  },
  {
    id: 3,
    question: 'Does NovaAI support human hand-off?',
    answer: 'Yes. If the AI detects a complex issue or a frustrated customer, it can seamlessly hand off the conversation to your human agents.'
  }
];

export const INTEGRATIONS = [
  { name: 'Slack', icon: 'fa-brands fa-slack' },
  { name: 'WhatsApp', icon: 'fa-brands fa-whatsapp' },
  { name: 'Shopify', icon: 'fa-brands fa-shopify' },
  { name: 'Salesforce', icon: 'fa-brands fa-salesforce' },
  { name: 'Zendesk', icon: 'fa-headset' },
  { name: 'Discord', icon: 'fa-brands fa-discord' }
];
