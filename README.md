                                                   AgriZenith: AI-Powered Plant Disease Detection and Remediation System

Abstract
AgriZenith is a mobile application that uses Convolutional Neural Networks (CNN) to detect plant diseases from leaf images and provides instant treatment recommendations. The system works offline, making it accessible to farmers in rural areas. By enabling early disease detection and timely action, AgriZenith helps reduce crop losses and supports food security.

Problem Statement
Many smallholder farmers lack the knowledge to identify plant diseases at an early stage. Delayed or incorrect treatment leads to significant crop losses, reduced yields, and lower income. This directly affects food production and farmer livelihoods.

Objectives
To develop an accurate CNN-based model for plant disease detection.
To provide instant and reliable treatment suggestions.
To ensure the solution works offline on low-end smartphones.
To support farmers in improving crop health and productivity.

Methodology
Farmer captures or uploads a leaf image.
Image is preprocessed (resized and normalized).
CNN model analyzes the image and predicts the disease.
Matching treatment recommendations are retrieved from the database.
Results and remedies are displayed to the user.


Technology Stack

Machine Learning: TensorFlow / (CNN) Keras
Mobile Deployment: TensorFlow Lite
Frontend: React Native
Database: Firebase
Image Processing: OpenCV

Key Innovations

Confidence Score System
The model provides a confidence percentage with every prediction, helping users understand the reliability of the result and reducing the risk of incorrect decisions.
Multilingual Treatment Recommendations
Disease diagnosis and treatment suggestions are available in local languages, making the app easy to use for farmers with different literacy levels.
Lightweight Design for Rural Smartphones
The application is optimized for low-end devices, ensuring fast performance, low storage usage, and smooth operation even on affordable smartphones.

Treatment Recommendation System
After detecting the disease, the app instantly provides practical treatment suggestions, including organic remedies, chemical options, and preventive measures, helping farmers take immediate and informed action.
