import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { User, PredictionRecord, DiseaseDetail } from '../types.js';
import { DISEASE_DATABASE } from './data/diseases.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PREDICTIONS_FILE = path.join(DATA_DIR, 'predictions.json');

interface UserWithPassword extends User {
  passwordHash: string;
}

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

let users: UserWithPassword[] = [];
let predictions: PredictionRecord[] = [];

// Initialize or load database from JSON
function initDb() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
    } else {
      // Seed default demo user
      const defaultPasswordHash = bcrypt.hashSync('password123', 10);
      const demoUser: UserWithPassword = {
        id: 'usr_demo_101',
        name: 'Dr. Sarah Jenkins',
        email: 'demo@agri.ai',
        passwordHash: defaultPasswordHash,
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
      };
      users = [demoUser];
      saveUsers();
    }

    if (fs.existsSync(PREDICTIONS_FILE)) {
      predictions = JSON.parse(fs.readFileSync(PREDICTIONS_FILE, 'utf-8'));
    } else {
      // Seed initial realistic predictions for demonstration
      const demoUserId = users[0]?.id || 'usr_demo_101';
      const now = Date.now();
      
      predictions = [
        {
          id: 'pred_101',
          userId: demoUserId,
          imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb1b7a5?auto=format&fit=crop&q=80&w=600',
          plantName: 'Tomato',
          diseaseName: 'Tomato Early Blight',
          confidence: 0.947,
          isHealthy: false,
          severity: 'Moderate',
          description: DISEASE_DATABASE['Tomato___Early_blight'].description,
          symptoms: DISEASE_DATABASE['Tomato___Early_blight'].symptoms,
          treatment: DISEASE_DATABASE['Tomato___Early_blight'].treatment,
          prevention: DISEASE_DATABASE['Tomato___Early_blight'].prevention,
          createdAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Lower leaves showing target-like brown spots.',
          inputMethod: 'CAMERA'
        },
        {
          id: 'pred_102',
          userId: demoUserId,
          imageUrl: 'https://images.unsplash.com/photo-1588615419955-580a14f44778?auto=format&fit=crop&q=80&w=600',
          plantName: 'Tomato',
          diseaseName: 'Healthy Tomato Plant',
          confidence: 0.982,
          isHealthy: true,
          severity: 'Healthy',
          description: DISEASE_DATABASE['Tomato___Healthy'].description,
          symptoms: DISEASE_DATABASE['Tomato___Healthy'].symptoms,
          treatment: DISEASE_DATABASE['Tomato___Healthy'].treatment,
          prevention: DISEASE_DATABASE['Tomato___Healthy'].prevention,
          createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Greenhouse section B inspection sample.',
          inputMethod: 'UPLOAD'
        },
        {
          id: 'pred_103',
          userId: demoUserId,
          imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=600',
          plantName: 'Potato',
          diseaseName: 'Potato Late Blight',
          confidence: 0.914,
          isHealthy: false,
          severity: 'Severe',
          description: DISEASE_DATABASE['Potato___Late_blight'].description,
          symptoms: DISEASE_DATABASE['Potato___Late_blight'].symptoms,
          treatment: DISEASE_DATABASE['Potato___Late_blight'].treatment,
          prevention: DISEASE_DATABASE['Potato___Late_blight'].prevention,
          createdAt: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Water-soaked lesion detected after rainy week.',
          inputMethod: 'CAMERA'
        },
        {
          id: 'pred_104',
          userId: demoUserId,
          imageUrl: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=600',
          plantName: 'Apple',
          diseaseName: 'Apple Scab',
          confidence: 0.889,
          isHealthy: false,
          severity: 'Moderate',
          description: DISEASE_DATABASE['Apple___Apple_scab'].description,
          symptoms: DISEASE_DATABASE['Apple___Apple_scab'].symptoms,
          treatment: DISEASE_DATABASE['Apple___Apple_scab'].treatment,
          prevention: DISEASE_DATABASE['Apple___Apple_scab'].prevention,
          createdAt: new Date(now - 8 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Orchard sample block 4.',
          inputMethod: 'UPLOAD'
        },
        {
          id: 'pred_105',
          userId: demoUserId,
          imageUrl: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=600',
          plantName: 'Corn (Maize)',
          diseaseName: 'Healthy Corn Plant',
          confidence: 0.965,
          isHealthy: true,
          severity: 'Healthy',
          description: DISEASE_DATABASE['Corn___Healthy'].description,
          symptoms: DISEASE_DATABASE['Corn___Healthy'].symptoms,
          treatment: DISEASE_DATABASE['Corn___Healthy'].treatment,
          prevention: DISEASE_DATABASE['Corn___Healthy'].prevention,
          createdAt: new Date(now - 12 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Field test batch 12.',
          inputMethod: 'UPLOAD'
        }
      ];
      savePredictions();
    }
  } catch (err) {
    console.error('Database init error:', err);
  }
}

function saveUsers() {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function savePredictions() {
  fs.writeFileSync(PREDICTIONS_FILE, JSON.stringify(predictions, null, 2));
}

// Initialize on load
initDb();

export const db = {
  findUserByEmail: (email: string): UserWithPassword | undefined => {
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  findUserById: (id: string): User | undefined => {
    const user = users.find((u) => u.id === id);
    if (!user) return undefined;
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  },

  createUser: (name: string, email: string, passwordHash: string): User => {
    const newUser: UserWithPassword = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      email: email.toLowerCase(),
      passwordHash,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers();
    const { passwordHash: _, ...safeUser } = newUser;
    return safeUser;
  },

  updateUserProfile: (id: string, updates: { name?: string; email?: string; passwordHash?: string }): User | null => {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    if (updates.name) users[index].name = updates.name;
    if (updates.email) users[index].email = updates.email.toLowerCase();
    if (updates.passwordHash) users[index].passwordHash = updates.passwordHash;
    saveUsers();
    const { passwordHash: _, ...safeUser } = users[index];
    return safeUser;
  },

  getPredictionsByUserId: (userId: string): PredictionRecord[] => {
    return predictions
      .filter((p) => p.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  getPredictionById: (predictionId: string, userId: string): PredictionRecord | undefined => {
    return predictions.find((p) => p.id === predictionId && p.userId === userId);
  },

  createPrediction: (data: Omit<PredictionRecord, 'id' | 'createdAt'>): PredictionRecord => {
    const newRecord: PredictionRecord = {
      ...data,
      id: `pred_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString()
    };
    predictions.unshift(newRecord);
    savePredictions();
    return newRecord;
  },

  deletePrediction: (predictionId: string, userId: string): boolean => {
    const initialLen = predictions.length;
    predictions = predictions.filter((p) => !(p.id === predictionId && p.userId === userId));
    if (predictions.length < initialLen) {
      savePredictions();
      return true;
    }
    return false;
  },

  getUserStats: (userId: string) => {
    const userPreds = predictions.filter((p) => p.userId === userId);
    const totalPredictions = userPreds.length;
    const healthyPlants = userPreds.filter((p) => p.isHealthy).length;
    const diseasedPlants = totalPredictions - healthyPlants;
    const averageConfidence = totalPredictions > 0
      ? userPreds.reduce((acc, p) => acc + p.confidence, 0) / totalPredictions
      : 0;

    // Most common disease calculation
    const diseaseCounts: Record<string, number> = {};
    userPreds.filter(p => !p.isHealthy).forEach(p => {
      diseaseCounts[p.diseaseName] = (diseaseCounts[p.diseaseName] || 0) + 1;
    });
    let mostCommonDisease = 'None';
    let maxCount = 0;
    Object.entries(diseaseCounts).forEach(([disease, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostCommonDisease = disease;
      }
    });

    return {
      totalPredictions,
      healthyPlants,
      diseasedPlants,
      averageConfidence: Math.round(averageConfidence * 100) / 100,
      mostCommonDisease,
      recentPredictions: userPreds.slice(0, 5)
    };
  }
};
