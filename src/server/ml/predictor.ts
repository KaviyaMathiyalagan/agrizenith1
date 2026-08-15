import fs from 'fs';
import path from 'path';
import { DISEASE_DATABASE, DEFAULT_DISEASE_FALLBACK } from '../data/diseases.js';
import { DiseaseDetail } from '../../types.js';

const MODEL_PATH = process.env.MODEL_PATH || 'backend/models/plant_disease_model.h5';
export const ML_API_URL = process.env.ML_API_URL || 'http://127.0.0.1:8000/predict';
const CONFIDENCE_THRESHOLD = parseFloat(process.env.CONFIDENCE_THRESHOLD || '0.70');
const IMAGE_SIZE = [224, 224];

export interface PredictionResult {
  plant: string;
  disease: string;
  confidence: number;
  isHealthy: boolean;
  severity: 'Healthy' | 'Low' | 'Moderate' | 'High' | 'Severe';
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  warning?: string;
  modelTypeUsed: string;
}

function normalizeForMatch(value: string): string {
  return value
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/[()]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function plantAliasMatch(left: string, right: string): boolean {
  const leftNorm = normalizeForMatch(left);
  const rightNorm = normalizeForMatch(right);

  if (!leftNorm || !rightNorm) {
    return false;
  }

  const leftTokens = leftNorm.split(' ');
  const rightTokens = rightNorm.split(' ');
  const leftCompact = leftNorm.replace(/\s+/g, '');
  const rightCompact = rightNorm.replace(/\s+/g, '');

  if (leftCompact === rightCompact) {
    return true;
  }

  const leftAlias = leftNorm.replace(/\bmaize\b/g, 'corn');
  const rightAlias = rightNorm.replace(/\bmaize\b/g, 'corn');

  if (leftAlias.replace(/\s+/g, '') === rightAlias.replace(/\s+/g, '')) {
    return true;
  }

  const tokenOverlap = leftTokens.some(token => rightTokens.includes(token));
  return tokenOverlap || leftAlias.includes(rightAlias) || rightAlias.includes(leftAlias);
}

function findDiseaseDetail(rawDiseaseLabel?: string, rawPlantName?: string): DiseaseDetail | undefined {
  if (!rawDiseaseLabel && !rawPlantName) {
    return undefined;
  }

  const normalizedRaw = normalizeForMatch(rawDiseaseLabel || rawPlantName || '');

  for (const [databaseKey, detail] of Object.entries(DISEASE_DATABASE)) {
    const normalizedDatabaseKey = normalizeForMatch(databaseKey);
    if (normalizedDatabaseKey === normalizedRaw) {
      return detail;
    }

    const normalizedDetailSignature = normalizeForMatch(`${detail.plant} ${detail.disease}`);
    if (
      normalizedDetailSignature === normalizedRaw ||
      normalizedDetailSignature.includes(normalizedRaw) ||
      normalizedRaw.includes(normalizedDetailSignature)
    ) {
      return detail;
    }

    const rawParts = (rawDiseaseLabel || '').split('___');
    const modelPlant = rawParts[0] || rawPlantName || '';
    const modelDisease = rawParts.slice(1).join('___') || rawDiseaseLabel || '';

    const dbParts = databaseKey.split('___');
    const dbPlant = dbParts[0] || detail.plant;
    const dbDisease = dbParts.slice(1).join('___') || detail.disease;

    if (plantAliasMatch(modelPlant, dbPlant) && normalizeForMatch(modelDisease) === normalizeForMatch(dbDisease)) {
      return detail;
    }

    if (plantAliasMatch(modelPlant, detail.plant) && normalizeForMatch(modelDisease) === normalizeForMatch(detail.disease)) {
      return detail;
    }

    if (rawPlantName) {
      const normalizedPlant = normalizeForMatch(rawPlantName);
      const normalizedDetailPlant = normalizeForMatch(detail.plant);
      const normalizedDetailDisease = normalizeForMatch(detail.disease);
      const rawDiseasePortion = normalizeForMatch(rawDiseaseLabel || '');

      const plantMatch =
        normalizedPlant === normalizedDetailPlant ||
        plantAliasMatch(rawPlantName, detail.plant) ||
        normalizedDetailPlant.includes(normalizedPlant) ||
        normalizedPlant.includes(normalizedDetailPlant);

      const diseaseMatch =
        rawDiseasePortion === normalizedDetailDisease ||
        normalizedDetailDisease.includes(rawDiseasePortion) ||
        rawDiseasePortion.includes(normalizedDetailDisease);

      if (plantMatch && diseaseMatch) {
        return detail;
      }
    }
  }

  return undefined;
}

// Check if a local Keras .h5 model binary exists at MODEL_PATH
function checkLocalModelExists(): boolean {
  const fullPath = path.isAbsolute(MODEL_PATH)
    ? MODEL_PATH
    : path.join(process.cwd(), MODEL_PATH);
  return fs.existsSync(fullPath);
}

/**
 * Predict plant disease from image buffer by calling the real FastAPI model server.
 */
export async function predictPlantDisease(
  imageBuffer: Buffer,
  mimeType: string = 'image/jpeg'
): Promise<PredictionResult> {
  const modelExists = checkLocalModelExists();
  console.log(`[CNN Predictor] Sending leaf image (${imageBuffer.length} bytes) to ML API at ${ML_API_URL}. Local model exists: ${modelExists}`);

  const mime = mimeType || 'image/jpeg';
  const extension = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : 'jpg';
  const formData = new FormData();
  formData.append('file', new Blob([imageBuffer], { type: mime }), `upload.${extension}`);

  const response = await fetch(ML_API_URL, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ML model request failed (${response.status}): ${errorText || 'Unknown error'}`);
  }

  const data = await response.json() as {
    success?: boolean;
    disease?: string;
    confidence?: number;
    confidence_percent?: number;
    class_index?: number;
    plant?: string;
  };
  console.log('[DEBUG] Raw ML API response:', JSON.stringify(data));
  if (!data || !data.success || !data.disease) {
    throw new Error('ML API returned an invalid prediction payload.');
  }

  const rawConfidence = Number(data.confidence ?? data.confidence_percent ?? 0);
  const confidence = Number.isFinite(rawConfidence)
    ? rawConfidence > 1 ? rawConfidence / 100 : rawConfidence
    : 0.85;

  const matchedDetail = findDiseaseDetail(data.disease, data.plant)
    ?? DEFAULT_DISEASE_FALLBACK;

  const warning = confidence < CONFIDENCE_THRESHOLD
    ? `Prediction confidence (${(confidence * 100).toFixed(1)}%) is below the threshold (${(CONFIDENCE_THRESHOLD * 100).toFixed(0)}%). Please upload a clearer, well-lit close-up image of the affected leaf.`
    : undefined;

  return {
    plant: matchedDetail.plant,
    disease: matchedDetail.disease,
    confidence: Math.round(confidence * 1000) / 1000,
    isHealthy: matchedDetail.isHealthy,
    severity: matchedDetail.severity,
    description: matchedDetail.description,
    symptoms: matchedDetail.symptoms,
    treatment: matchedDetail.treatment,
    prevention: matchedDetail.prevention,
    warning,
    modelTypeUsed: `FastAPI TensorFlow CNN (${ML_API_URL})`
  };
}

export function getModelConfig() {
  return {
    modelPath: MODEL_PATH,
    modelExists: checkLocalModelExists(),
    imageSize: IMAGE_SIZE,
    confidenceThreshold: CONFIDENCE_THRESHOLD,
    classCount: Object.keys(DISEASE_DATABASE).length,
    supportedPlants: Array.from(new Set(Object.values(DISEASE_DATABASE).map(d => d.plant))),
    mlApiUrl: ML_API_URL
  };
}
