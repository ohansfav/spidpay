
export interface Transaction {
  id: string;
  recipient: string;
  amount: number;
  date: string;
  type: 'send' | 'receive';
  status: 'completed' | 'pending';
  note?: string;
}

export interface PredictionMarket {
  id: string;
  question: string;
  volume: string;
  yesProbability: number;
  noProbability: number;
  category: string;
}

export interface DealAnalysis {
  productName: string;
  originalPrice: number;
  currentPrice: number;
  savingsScore: number; // 0-100
  riskFactor: number; // 0-100
  summary: string;
}

export interface PaymentIntent {
  recipient: string;
  amount: number;
  intentFound: boolean;
  rawText: string;
}

export interface ScamAnalysis {
  score: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  indicators: string[];
  recommendation: string;
}
