export interface ServiceItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  target?: string;
  deliverables: string[];
  capabilities: string[];
  bulletTitle: string;
  badge?: string;
  image?: string;
}

export interface CaseStudy {
  id: string;
  brand: string;
  spend: string;
  metric1Label: string;
  metric1Val: string;
  metric2Label: string;
  metric2Val: string;
  duration: string;
  challenge: string;
  strategy: string;
  execution: string;
  metrics: string[];
  outcome: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface IndustryNode {
  id: string;
  name: string;
  description: string;
  tailoredSolution: string;
  challenge: string;
  cases: string;
  coordinates: { x: number; y: number }; // Percentage coordinate on global footprint maps
}
