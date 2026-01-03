import { Advisory, User, WeatherData } from '../types';

// --- MOCK DATA ---

const MOCK_USERS: User[] = [
  { id: '1', name: 'Ram Kumar', email: 'farmer@test.com', role: 'farmer', location: 'Punjab, India' },
  { id: '2', name: 'Dr. Sarah Singh', email: 'expert@test.com', role: 'expert', location: 'Delhi, India' },
  { id: '3', name: 'Admin User', email: 'admin@test.com', role: 'admin' },
];

let MOCK_ADVISORIES: Advisory[] = [
  {
    id: '101',
    title: 'Wheat Irrigation Alert',
    crop: 'Wheat',
    season: 'Winter',
    content: 'Due to rising temperatures expected this week, ensure light irrigation for wheat crops in the late seedling stage to prevent heat stress.',
    authorId: '2',
    authorName: 'Dr. Sarah Singh',
    status: 'approved',
    date: '2023-10-25',
    severity: 'medium',
    type: 'irrigation'
  },
  {
    id: '102',
    title: 'Pest Control for Cotton',
    crop: 'Cotton',
    season: 'Summer',
    content: 'High humidity levels may trigger Pink Bollworm infestation. Monitor fields closely and use pheromone traps.',
    authorId: '2',
    authorName: 'Dr. Sarah Singh',
    status: 'approved',
    date: '2023-11-02',
    severity: 'high',
    type: 'pest'
  },
  {
    id: '103',
    title: 'Rice Harvest Timing',
    crop: 'Rice',
    season: 'Monsoon',
    content: 'Harvest rice when moisture content is between 20-25% to minimize grain shattering.',
    authorId: '2',
    authorName: 'Dr. Sarah Singh',
    status: 'pending',
    date: '2023-11-05',
    severity: 'low',
    type: 'general'
  }
];

// --- API METHODS ---

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  login: async (email: string): Promise<User> => {
    await delay(800);
    const user = MOCK_USERS.find(u => u.email === email);
    if (!user) throw new Error('Invalid credentials');
    return user;
  },
  
  signup: async (name: string, email: string): Promise<User> => {
    await delay(800);
    // Simulate creating a new user
    const newUser: User = { 
      id: Math.random().toString(36).substr(2, 9), 
      name, 
      email, 
      role: 'farmer', 
      location: 'India' 
    };
    MOCK_USERS.push(newUser); // Add to mock DB
    return newUser;
  }
};

export const userService = {
  getAll: async (): Promise<User[]> => {
    await delay(600);
    return [...MOCK_USERS];
  },

  delete: async (id: string): Promise<void> => {
    await delay(400);
    const index = MOCK_USERS.findIndex(u => u.id === id);
    if (index !== -1) {
      MOCK_USERS.splice(index, 1);
    }
  }
};

export const advisoryService = {
  getAll: async (): Promise<Advisory[]> => {
    await delay(500);
    return [...MOCK_ADVISORIES];
  },
  
  create: async (advisory: Omit<Advisory, 'id' | 'status' | 'date' | 'authorName' | 'authorId'>, user: User): Promise<Advisory> => {
    await delay(600);
    const newAdvisory: Advisory = {
      ...advisory,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      authorId: user.id,
      authorName: user.name
    };
    MOCK_ADVISORIES.unshift(newAdvisory);
    return newAdvisory;
  },

  updateStatus: async (id: string, status: 'approved' | 'rejected'): Promise<void> => {
    await delay(400);
    MOCK_ADVISORIES = MOCK_ADVISORIES.map(a => a.id === id ? { ...a, status } : a);
  },

  delete: async (id: string): Promise<void> => {
    await delay(400);
    MOCK_ADVISORIES = MOCK_ADVISORIES.filter(a => a.id !== id);
  }
};

export const weatherService = {
  // Using Open-Meteo free API (no key required)
  getWeather: async (lat: number, lon: number): Promise<WeatherData> => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m&daily=temperature_2m_max,precipitation_sum&timezone=auto`
      );
      const data = await response.json();
      
      const current = data.current;
      const daily = data.daily;

      // Map API response to our domain model
      return {
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        rainfall: current.rain,
        condition: current.rain > 0 ? 'Rainy' : current.cloud_cover > 50 ? 'Cloudy' : 'Sunny',
        forecast: daily.time.slice(0, 5).map((date: string, index: number) => ({
          day: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
          temp: daily.temperature_2m_max[index],
          rain: daily.precipitation_sum[index]
        }))
      };
    } catch (error) {
      console.error("Weather fetch failed, falling back to mock data", error);
      // Fallback mock data
      return {
        temperature: 28,
        humidity: 65,
        windSpeed: 12,
        rainfall: 0,
        condition: 'Sunny',
        forecast: [
          { day: 'Mon', temp: 29, rain: 0 },
          { day: 'Tue', temp: 28, rain: 5 },
          { day: 'Wed', temp: 27, rain: 12 },
          { day: 'Thu', temp: 29, rain: 2 },
          { day: 'Fri', temp: 30, rain: 0 }
        ]
      };
    }
  }
};