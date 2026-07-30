export interface WinGoItem {
  issueNumber: string;
  number: string;
  colour?: string;
  premium?: string;
}

export interface WinGoResponse {
  code?: number;
  msg?: string;
  data?: {
    list?: WinGoItem[];
  };
  list?: WinGoItem[];
}

export interface PredictionResult {
  size: 'BIG' | 'SMALL';
  n1: number; // Matching number
  n2: number; // Opposite number
  confidence: number;
  confidenceLevel: string;
  recommendation: string;
  modelUsed: string;
  accuracy: number;
  patternDetected?: string;
}

export interface SessionHistoryItem {
  id: string;
  period: string;
  predictedSize: 'BIG' | 'SMALL';
  predictedN1: number;
  predictedN2: number;
  actualNum: number;
  actualSize: 'BIG' | 'SMALL';
  status: 'JACKPOT' | 'WIN' | 'LOSS';
  timestamp: string;
  betAmount?: number;
  netProfit?: number;
  walletBalance?: number;
}

export interface AIStats {
  accuracy: string;
  bestAccuracy: string;
  totalPredictions: number;
  correctPredictions: number;
  trained: boolean;
  epochs: number;
  winRate: string;
  winStreak: number;
  bestStreak: number;
  jackpotCount: number;
}
