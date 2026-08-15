import tensorflow as tf
from tensorflow import keras
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import tensorflow as tf
import numpy as np
import json
import io
import os

app = FastAPI(title="AgriZenith Plant Disease ML API")


# Allow AgriZenith frontend to communicate with ML API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Load trained model
# -----------------------------

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "model",
    "plant_disease_prediction_model.h5"
)

model = keras.models.load_model(MODEL_PATH)


# -----------------------------
# Load class names
# -----------------------------

CLASS_PATH = os.path.join(
    os.path.dirname(__file__),
    "class_indices.json"
)

with open(CLASS_PATH, "r") as f:
    class_indices = json.load(f)

class_names = {
    int(index): name
    for index, name in class_indices.items()
}


# -----------------------------
# Home
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "AgriZenith ML API is running",
        "classes": len(class_names)
    }


# -----------------------------
# Test-Time Augmentation prediction
# -----------------------------

def predict_with_tta(image: Image.Image):
    """
    Runs prediction on several slightly modified versions of the same
    image (original, flipped, rotated) and averages the results.
    This smooths out noise and typically improves accuracy by 1-3%
    without needing to retrain the model.
    """

    variants = [
        image,
        image.transpose(Image.FLIP_LEFT_RIGHT),
        image.rotate(10, fillcolor=(255, 255, 255)),
        image.rotate(-10, fillcolor=(255, 255, 255)),
    ]

    all_predictions = []

    for variant in variants:
        img = variant.resize((224, 224))
        arr = np.array(img).astype("float32") / 255.0
        arr = np.expand_dims(arr, axis=0)

        pred = model.predict(arr, verbose=0)
        all_predictions.append(pred[0])

    # Average the probabilities across all variants
    avg_prediction = np.mean(all_predictions, axis=0)

    return avg_prediction


# -----------------------------
# Plant disease prediction
# -----------------------------

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    # Read uploaded image
    image_bytes = await file.read()

    # Open image
    image = Image.open(
        io.BytesIO(image_bytes)
    ).convert("RGB")

    # Run prediction using Test-Time Augmentation
    predictions = predict_with_tta(image)

    # -----------------------------
    # Top-1 prediction (main result)
    # -----------------------------

    predicted_index = int(
        np.argmax(predictions)
    )

    confidence = float(
        predictions[predicted_index]
    )

    disease = class_names[predicted_index]

    # -----------------------------
    # Top-3 predictions (for transparency)
    # -----------------------------

    top_3_indices = np.argsort(predictions)[::-1][:3]

    top_3_predictions = [
        {
            "disease": class_names[int(idx)],
            "confidence": float(predictions[idx]),
            "confidence_percent": round(float(predictions[idx]) * 100, 2)
        }
        for idx in top_3_indices
    ]

    return {
        "success": True,
        "class_index": predicted_index,
        "disease": disease,
        "confidence": confidence,
        "confidence_percent": round(
            confidence * 100,
            2
        ),
        "top_predictions": top_3_predictions
    }