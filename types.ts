import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon?: LucideIcon;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export enum AboutTab {
  COMPANY = 'Our Company',
  LEADERSHIP = 'Leadership & Team',
  CERTIFICATES = 'Certificates',
  SUSTAINABILITY = 'Sustainability Report'
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  company: string;
}

export interface Client {
  id: number;
  name: string;
  logoUrl: string; // Using placeholder URLs for this demo
}