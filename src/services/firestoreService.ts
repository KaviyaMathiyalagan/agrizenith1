import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { PredictionRecord, DashboardStats, User } from '../types';

export const firestoreService = {
  // Sync or save user profile to Firestore
  async saveUserProfile(user: {
    uid: string;
    email: string;
    name: string;
    photoURL?: string | null;
    role?: string;
    preferredLanguage?: string;
  }): Promise<User> {
    const userDocPath = `users/${user.uid}`;
    try {
      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      const now = new Date().toISOString();

      if (!userDoc.exists()) {
        const newUser: User = {
          id: user.uid,
          name: user.name || user.email.split('@')[0],
          email: user.email,
          createdAt: now
        };
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          name: newUser.name,
          createdAt: now,
          updatedAt: now,
          preferredLanguage: user.preferredLanguage || 'en'
        });
        return newUser;
      } else {
        const data = userDoc.data();
        await setDoc(
          userRef,
          {
            name: user.name || data.name,
            email: user.email || data.email,
            updatedAt: now,
            ...(user.preferredLanguage ? { preferredLanguage: user.preferredLanguage } : {})
          },
          { merge: true }
        );
        return {
          id: user.uid,
          name: user.name || data.name,
          email: data.email || user.email,
          createdAt: data.createdAt || now
        };
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userDocPath);
      throw error;
    }
  },

  // Save a new plant disease prediction record to Firestore
  async savePrediction(predictionData: Omit<PredictionRecord, 'id' | 'createdAt' | 'userId'> & { id?: string; userId?: string }): Promise<PredictionRecord> {
    const currentUser = auth.currentUser;
    const userId = predictionData.userId || currentUser?.uid || 'guest';

    const predictionId = predictionData.id || `pred_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const path = `predictions/${predictionId}`;
    const createdAt = new Date().toISOString();

    const record: PredictionRecord = {
      id: predictionId,
      userId,
      plantName: predictionData.plantName,
      diseaseName: predictionData.diseaseName,
      confidence: predictionData.confidence,
      isHealthy: predictionData.isHealthy,
      severity: predictionData.severity,
      description: predictionData.description,
      symptoms: predictionData.symptoms,
      treatment: predictionData.treatment,
      prevention: predictionData.prevention,
      imageUrl: predictionData.imageUrl,
      notes: predictionData.notes,
      inputMethod: predictionData.inputMethod,
      createdAt
    };

    try {
      const docRef = doc(db, 'predictions', predictionId);
      await setDoc(docRef, {
        id: predictionId,
        userId: currentUser.uid,
        plant_name: record.plantName,
        disease_name: record.diseaseName,
        confidence: record.confidence,
        isHealthy: record.isHealthy,
        severity: record.severity,
        description: record.description,
        symptoms: record.symptoms,
        treatment: record.treatment,
        prevention: record.prevention,
        imageUrl: record.imageUrl,
        notes: record.notes || '',
        input_method: record.inputMethod,
        createdAt
      });
      return record;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      throw error;
    }
  },

  // Get prediction history for the current authenticated user
  async getUserPredictions(): Promise<PredictionRecord[]> {
    const currentUser = auth.currentUser;
    if (!currentUser) return [];

    const path = 'predictions';
    try {
      const q = query(
        collection(db, 'predictions'),
        where('userId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(q);

      const records: PredictionRecord[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        records.push({
          id: data.id || docSnap.id,
          userId: data.userId,
          plantName: data.plant_name || data.plantName,
          diseaseName: data.disease_name || data.diseaseName,
          confidence: data.confidence,
          isHealthy: data.isHealthy,
          severity: data.severity,
          description: data.description,
          symptoms: data.symptoms || [],
          treatment: data.treatment || [],
          prevention: data.prevention || [],
          imageUrl: data.imageUrl,
          notes: data.notes,
          inputMethod: data.input_method || data.inputMethod || 'UPLOAD',
          createdAt: data.createdAt
        });
      });

      // Sort descending by creation date
      records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      return records;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return [];
    }
  },

  // Get prediction by ID
  async getPredictionById(predictionId: string): Promise<PredictionRecord | null> {
    const currentUser = auth.currentUser;
    if (!currentUser) return null;

    const path = `predictions/${predictionId}`;
    try {
      const docRef = doc(db, 'predictions', predictionId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) return null;

      const data = docSnap.data();
      if (data.userId !== currentUser.uid) {
        throw new Error('Unauthorized access to prediction record');
      }

      return {
        id: data.id || docSnap.id,
        userId: data.userId,
        plantName: data.plant_name || data.plantName,
        diseaseName: data.disease_name || data.diseaseName,
        confidence: data.confidence,
        isHealthy: data.isHealthy,
        severity: data.severity,
        description: data.description,
        symptoms: data.symptoms || [],
        treatment: data.treatment || [],
        prevention: data.prevention || [],
        imageUrl: data.imageUrl,
        notes: data.notes,
        inputMethod: data.input_method || data.inputMethod || 'UPLOAD',
        createdAt: data.createdAt
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  // Delete a prediction record
  async deletePrediction(predictionId: string): Promise<void> {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const path = `predictions/${predictionId}`;
    try {
      const docRef = doc(db, 'predictions', predictionId);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
      throw error;
    }
  },

  // Get user dashboard statistics calculated from Firestore
  async getUserStats(): Promise<DashboardStats> {
    const predictions = await this.getUserPredictions();

    const totalPredictions = predictions.length;
    const healthyPlants = predictions.filter(p => p.isHealthy).length;
    const diseasedPlants = totalPredictions - healthyPlants;
    const totalConfidence = predictions.reduce((acc, p) => acc + (p.confidence || 0), 0);
    const averageConfidence = totalPredictions > 0 ? totalConfidence / totalPredictions : 0;
    const recentPredictions = predictions.slice(0, 5);

    return {
      totalPredictions,
      healthyPlants,
      diseasedPlants,
      averageConfidence,
      recentPredictions
    };
  }
};
