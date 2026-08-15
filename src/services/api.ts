import { PredictResponse, PredictionRecord, DashboardStats, User, DiseaseDetail, ModelConfig } from '../types';

const getToken = () => localStorage.getItem('plant_app_token');

export const api = {
  // Auth
  async register(data: { name: string; email: string; password: string; confirmPassword?: string }) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Registration failed');
    return json;
  },

  async login(data: { email: string; password: string }) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Login failed');
    return json;
  },

  async logout() {
    const token = getToken();
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      }).catch(() => {});
    }
  },

  async getCurrentUser(): Promise<User> {
    const token = getToken();
    if (!token) throw new Error('No auth token found');
    const res = await fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Session expired');
    return json.user;
  },

  // Predictions & Model
  async predictImage(file: File | Blob, notes?: string, inputMethod: 'UPLOAD' | 'CAMERA' = 'UPLOAD'): Promise<PredictResponse> {
    const token = getToken();
    const formData = new FormData();
    formData.append('image', file, 'leaf_capture.jpg');
    formData.append('input_method', inputMethod);
    if (notes) formData.append('notes', notes);

    const res = await fetch('/api/predict', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Disease prediction failed');
    return json;
  },

  async predictBase64(base64Image: string, notes?: string, inputMethod: 'UPLOAD' | 'CAMERA' = 'UPLOAD'): Promise<PredictResponse> {
    const token = getToken();
    const res = await fetch('/api/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ imageBase64: base64Image, notes, input_method: inputMethod })
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Disease prediction failed');
    return json;
  },

  async getPredictions(): Promise<PredictionRecord[]> {
    const token = getToken();
    const res = await fetch('/api/predictions', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to load history');
    return json.predictions;
  },

  async getPredictionById(id: string): Promise<PredictionRecord> {
    const token = getToken();
    const res = await fetch(`/api/predictions/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to load prediction details');
    return json.prediction;
  },

  async deletePrediction(id: string): Promise<void> {
    const token = getToken();
    const res = await fetch(`/api/predictions/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to delete prediction');
  },

  async getUserStats(): Promise<DashboardStats> {
    const token = getToken();
    const res = await fetch('/api/user/stats', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to load user stats');
    return json.stats;
  },

  async updateProfile(data: { name?: string; email?: string; newPassword?: string }): Promise<User> {
    const token = getToken();
    const res = await fetch('/api/user/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to update profile');
    return json.user;
  },

  async getDiseases(): Promise<DiseaseDetail[]> {
    const res = await fetch('/api/diseases');
    const json = await res.json();
    if (!res.ok) throw new Error('Failed to load disease library');
    return json.diseases;
  },

  async getConfig(): Promise<ModelConfig & { modelExists: boolean }> {
    const res = await fetch('/api/config');
    const json = await res.json();
    if (!res.ok) throw new Error('Failed to load system config');
    return json.config;
  }
};
