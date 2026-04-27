export interface CareerOption {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  icon: string;
  futureStudies: string[];
  jobs: string[];
  skills: string[];
  pathway: string[];
}

export type Section = 'explorer' | 'pathway' | 'government' | 'skills' | 'recommendations';
