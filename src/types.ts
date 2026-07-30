export type Language = 'TH' | 'EN' | 'KO' | 'ZH' | 'JA';

export interface SensorData {
  pm25: number;
  co2: number;
  temp: number;
  humidity: number;
  timestamp: string;
}

export interface MetricThresholds {
  pm25High: number;
  pm25Low: number;
  co2High: number;
  co2Low: number;
  tempHigh: number;
  tempLow: number;
  humHigh: number;
  humLow: number;
}

export interface HistoryRow {
  id: string;
  date: string;
  score: number;
  pm25: number;
  co2: number;
  status: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
}

export interface Recommendation {
  id: string;
  iconName: string;
  titleKey: string;
  descKey: string;
  titleCustom?: string;
  descCustom?: string;
  type: 'air' | 'light' | 'temp' | 'general';
  applied?: boolean;
}

export interface Classroom {
  id: string;
  nameKey: string;
  nameCustom?: string;
  building: string;
  capacity: number;
  studentsPresent: number;
  currentSensor: SensorData;
  history: HistoryRow[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'admin' | 'student';
  avatarUrl?: string;
}

export type ActiveTab = 'dashboard' | 'classroom' | 'ai' | 'about';
export type AuthMode = 'login' | 'register' | null;
