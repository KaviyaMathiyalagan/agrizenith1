import express, { Response } from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import bcrypt from 'bcryptjs';
import { createServer as createViteServer } from 'vite';

import { db } from './src/server/db.js';
import { generateToken, authenticateToken, AuthenticatedRequest } from './src/server/auth.js';
import { predictPlantDisease, getModelConfig } from './src/server/ml/predictor.js';
import { DISEASE_DATABASE } from './src/server/data/diseases.js';

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
const uploadsPath = path.join(process.cwd(), UPLOAD_DIR);

if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}

// Multer storage setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    const uniqueName = `leaf_${Date.now()}_${Math.random().toString(36).substring(2, 7)}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB file size limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype.toLowerCase())) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, JPEG, PNG, and WEBP image files are allowed.'));
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  // Body parsing middleware
  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // Serve uploaded images statically
  app.use('/uploads', express.static(uploadsPath));

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Plant Disease Prediction API', timestamp: new Date() });
  });

  // Model & System Configuration
  app.get('/api/config', (req, res) => {
    res.json({
      success: true,
      config: getModelConfig()
    });
  });

  // Diseases Knowledge Base
  app.get('/api/diseases', (req, res) => {
    res.json({
      success: true,
      diseases: Object.values(DISEASE_DATABASE)
    });
  });

  // --- AUTH ROUTES ---

  // POST /api/auth/register
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { name, email, password, confirmPassword } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Please provide full name, email, and password.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      }

      if (confirmPassword && password !== confirmPassword) {
        return res.status(400).json({ error: 'Passwords do not match.' });
      }

      const existingUser = db.findUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: 'An account with this email already exists.' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const newUser = db.createUser(name, email, passwordHash);
      const token = generateToken(newUser.id);

      res.status(201).json({
        success: true,
        message: 'Registration successful!',
        user: newUser,
        token
      });
    } catch (err: any) {
      console.error('Register error:', err);
      res.status(500).json({ error: 'Failed to complete registration.' });
    }
  });

  // POST /api/auth/login
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Please provide email and password.' });
      }

      const user = db.findUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const token = generateToken(user.id);
      const { passwordHash: _, ...safeUser } = user;

      res.json({
        success: true,
        message: 'Login successful!',
        user: safeUser,
        token
      });
    } catch (err: any) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'An error occurred during login.' });
    }
  });

  // POST /api/auth/logout
  app.post('/api/auth/logout', (req, res) => {
    res.json({ success: true, message: 'Logged out successfully.' });
  });

  // GET /api/auth/me
  app.get('/api/auth/me', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    res.json({
      success: true,
      user: req.user
    });
  });

  // --- PREDICTION ROUTES ---

  // POST /api/predict
  app.post('/api/predict', authenticateToken, upload.single('image'), async (req: AuthenticatedRequest, res: Response) => {
    try {
      let imageBuffer: Buffer | null = null;
      let imageUrl = '';
      let mimeType = 'image/jpeg';

      if (req.file) {
        imageBuffer = fs.readFileSync(req.file.path);
        imageUrl = `/uploads/${req.file.filename}`;
        mimeType = req.file.mimetype;
      } else if (req.body.imageBase64) {
        const matches = req.body.imageBase64.match(/^data:(image\/\w+);base64,(.+)$/);
        if (matches) {
          mimeType = matches[1];
          imageBuffer = Buffer.from(matches[2], 'base64');
          const ext = mimeType.split('/')[1] || 'jpg';
          const filename = `leaf_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${ext}`;
          const filePath = path.join(uploadsPath, filename);
          fs.writeFileSync(filePath, imageBuffer);
          imageUrl = `/uploads/${filename}`;
        }
      }

      if (!imageBuffer) {
        return res.status(400).json({ error: 'Please select a leaf image file to run disease prediction.' });
      }

      // Run CNN ML Model Predictor
      const prediction = await predictPlantDisease(imageBuffer, mimeType);

      // Default sample image if static URL wasn't generated
      if (!imageUrl) {
        imageUrl = 'https://images.unsplash.com/photo-1592417817098-8f3d6eb1b7a5?auto=format&fit=crop&q=80&w=600';
      }

      // Parse input method ('CAMERA' or 'UPLOAD')
      const inputMethod: 'UPLOAD' | 'CAMERA' = (req.body.input_method || req.body.inputMethod) === 'CAMERA' ? 'CAMERA' : 'UPLOAD';

      // Save prediction record to database for current user
      const savedRecord = db.createPrediction({
        userId: req.userId!,
        imageUrl,
        plantName: prediction.plant,
        diseaseName: prediction.disease,
        confidence: prediction.confidence,
        isHealthy: prediction.isHealthy,
        severity: prediction.severity,
        description: prediction.description,
        symptoms: prediction.symptoms,
        treatment: prediction.treatment,
        prevention: prediction.prevention,
        notes: req.body.notes || undefined,
        inputMethod
      });

      res.json({
        success: true,
        predictionId: savedRecord.id,
        plant: prediction.plant,
        disease: prediction.disease,
        confidence: prediction.confidence,
        isHealthy: prediction.isHealthy,
        severity: prediction.severity,
        description: prediction.description,
        symptoms: prediction.symptoms,
        treatment: prediction.treatment,
        prevention: prediction.prevention,
        imageUrl: savedRecord.imageUrl,
        createdAt: savedRecord.createdAt,
        warning: prediction.warning,
        modelTypeUsed: prediction.modelTypeUsed,
        inputMethod
      });
    } catch (err: any) {
      console.error('Prediction error:', err);
      res.status(500).json({ error: err.message || 'Unable to process image for disease prediction.' });
    }
  });

  // GET /api/predictions (User history)
  app.get('/api/predictions', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const history = db.getPredictionsByUserId(req.userId!);
      res.json({
        success: true,
        count: history.length,
        predictions: history
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to retrieve prediction history.' });
    }
  });

  // GET /api/predictions/:id
  app.get('/api/predictions/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const record = db.getPredictionById(req.params.id, req.userId!);
      if (!record) {
        return res.status(404).json({ error: 'Prediction record not found or access denied.' });
      }
      res.json({
        success: true,
        prediction: record
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to retrieve prediction detail.' });
    }
  });

  // DELETE /api/predictions/:id
  app.delete('/api/predictions/:id', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const deleted = db.deletePrediction(req.params.id, req.userId!);
      if (!deleted) {
        return res.status(404).json({ error: 'Prediction record not found or already deleted.' });
      }
      res.json({ success: true, message: 'Prediction deleted successfully.' });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete prediction record.' });
    }
  });

  // GET /api/user/stats
  app.get('/api/user/stats', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
    try {
      const stats = db.getUserStats(req.userId!);
      res.json({
        success: true,
        stats
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to retrieve user statistics.' });
    }
  });

  // PUT /api/user/profile
  app.put('/api/user/profile', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { name, email, newPassword } = req.body;
      const updates: any = {};
      if (name) updates.name = name;
      if (email) updates.email = email;
      if (newPassword) {
        updates.passwordHash = await bcrypt.hash(newPassword, 10);
      }

      const updatedUser = db.updateUserProfile(req.userId!, updates);
      if (!updatedUser) {
        return res.status(404).json({ error: 'User not found.' });
      }

      res.json({
        success: true,
        message: 'Profile updated successfully!',
        user: updatedUser
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to update profile.' });
    }
  });

  // Multer error handling
  app.use((err: any, req: any, res: any, next: any) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'Image size exceeds the 10 MB maximum limit.' });
      }
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ error: err.message || 'An error occurred during file upload.' });
    }
    next();
  });

  // Vite development middleware or production static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Plant Disease App] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
