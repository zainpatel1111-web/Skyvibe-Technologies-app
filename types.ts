
export interface BusinessSection {
  id: string;
  title: string;
  content: string;
  category: 'Overview' | 'Market' | 'Operations' | 'Strategy' | 'Financials';
}

export interface PitchSlide {
  id: number;
  title: string;
  subtitle?: string;
  points: string[];
  visualType: 'chart' | 'list' | 'hero' | 'team';
}

export interface FinancialData {
  year: string;
  revenue: number;
  expenses: number;
  profit: number;
}
