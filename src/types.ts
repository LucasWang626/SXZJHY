/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Inquiry {
  id?: string;
  projectName: string;
  clientName: string;
  contactPerson: string;
  phone: string;
  serviceType: string;
  estimatedArea: number; // in square meters
  projectLocation: string; // e.g. 西安市, 咸阳市
  projectDescription: string;
  submittedAt?: string;
  status?: 'pending' | 'reviewed';
}

export interface CalculatorInput {
  projectType: 'residential' | 'commercial' | 'industrial' | 'infrastructure';
  structureType: 'concrete' | 'steel' | 'brick' | 'frame';
  area: number; // in sq.m
  region: string; // e.g. 西安, 咸阳, 宝鸡, 榆林, 延安
  hasBasement: boolean;
  basementArea?: number;
  decorationLevel: 'basic' | 'standard' | 'premium';
}

export interface CostBreakdownItem {
  name: string;
  pricePerSqm: number;
  totalPrice: number;
  percentage: number;
}

export interface CalculatorResult {
  totalCostEstimateMin: number;
  totalCostEstimateMax: number;
  avgCostPerSqm: number;
  breakdown: CostBreakdownItem[];
  suggestedContingency: number;
  estimatedDurationMonths: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  englishTitle: string;
  iconName: string;
  description: string;
  details: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  type: string;
  scale: string;
  cost: string; // e.g. 1.2亿元
  location: string;
  highlight: string;
  details: string;
  image: string;
}
