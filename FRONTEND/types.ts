export type Role = 'farmer' | 'expert' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  location?: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  rainfall: number;
  forecast: Array<{
    day: string;
    temp: number;
    rain: number;
  }>;
}

export interface Advisory {
  id: string;
  title: string;
  crop: string;
  season: 'Summer' | 'Winter' | 'Monsoon' | 'Spring';
  content: string;
  authorId: string;
  authorName: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  severity: 'low' | 'medium' | 'high';
  type: 'irrigation' | 'fertilizer' | 'pest' | 'general';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
