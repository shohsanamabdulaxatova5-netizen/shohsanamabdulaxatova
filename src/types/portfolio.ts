export type Language = 'uz' | 'en';

export type ProjectCategory = 'all' | 'mobile' | 'web' | 'systems';

export interface DesignerProfile {
  fullName: string;
  brandMark: string;
  roleUz: string;
  roleEn: string;
  cityUz: string;
  cityEn: string;
  headlineUz: string;
  headlineEn: string;
  bioUz: string;
  bioEn: string;
  aboutExtendedUz: string;
  aboutExtendedEn: string;
  email: string;
  studioAddressUz: string;
  studioAddressEn: string;
  portraitUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface ProjectCaseStudy {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabelUz: string;
  categoryLabelEn: string;
  titleUz: string;
  titleEn: string;
  client: string;
  year: string;
  durationUz: string;
  durationEn: string;
  summaryUz: string;
  summaryEn: string;
  challengeUz: string;
  challengeEn: string;
  solutionUz: string;
  solutionEn: string;
  impactMetric: string;
  impactLabelUz: string;
  impactLabelEn: string;
  deliverablesUz: string[];
  deliverablesEn: string[];
  imageUrl: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  titleUz: string;
  titleEn: string;
  descriptionUz: string;
  descriptionEn: string;
}

export interface CompetencyItem {
  areaUz: string;
  areaEn: string;
  tools: string;
  experience: string;
}
