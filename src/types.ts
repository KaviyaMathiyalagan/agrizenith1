export type LanguageCode = 'en' | 'ta' | 'hi';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  avatarUrl?: string;
  preferredLanguage?: LanguageCode;
}

export interface DiseaseDetail {
  plant: string;
  disease: string;
  isHealthy: boolean;
  severity: 'Healthy' | 'Low' | 'Moderate' | 'High' | 'Severe';
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  recommendedFungicides?: string[];
}

export interface PredictionRecord {
  id: string;
  userId: string;
  imageUrl: string;
  plantName: string;
  diseaseName: string;
  confidence: number;
  isHealthy: boolean;
  severity: 'Healthy' | 'Low' | 'Moderate' | 'High' | 'Severe';
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  createdAt: string;
  notes?: string;
  inputMethod?: 'UPLOAD' | 'CAMERA';
}

export interface PredictResponse {
  success: boolean;
  predictionId?: string;
  plant: string;
  disease: string;
  confidence: number;
  isHealthy: boolean;
  severity: 'Healthy' | 'Low' | 'Moderate' | 'High' | 'Severe';
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  imageUrl: string;
  createdAt: string;
  warning?: string;
  inputMethod?: 'UPLOAD' | 'CAMERA';
}

export interface DashboardStats {
  totalPredictions: number;
  healthyPlants: number;
  diseasedPlants: number;
  averageConfidence: number;
  mostCommonDisease: string;
  recentPredictions: PredictionRecord[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ModelConfig {
  modelPath: string;
  imageSize: [number, number];
  confidenceThreshold: number;
  supportedPlants: string[];
  classCount: number;
}
