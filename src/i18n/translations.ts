import { LanguageCode } from '../types';

export interface TranslationSchema {
  // Navigation & General
  appName: string;
  tagline: string;
  language: string;
  home: string;
  dashboard: string;
  predict: string;
  diseaseLibrary: string;
  modelDocs: string;
  history: string;
  profile: string;
  login: string;
  register: string;
  logout: string;
  getStarted: string;
  backToDashboard: string;
  details: string;
  actions: string;
  date: string;
  viewDetails: string;
  delete: string;
  cancel: string;
  save: string;
  
  // Header / Auth
  welcomeUser: string; // "Welcome, {name}! 👋"
  academicDemoAccount: string;
  autoFillDemo: string;
  
  // Hero & Landing
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroSubtext: string;
  openCameraScan: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  howItWorksStep1Title: string;
  howItWorksStep1Desc: string;
  howItWorksStep2Title: string;
  howItWorksStep2Desc: string;
  howItWorksStep3Title: string;
  howItWorksStep3Desc: string;
  howItWorksStep4Title: string;
  howItWorksStep4Desc: string;
  featuresTitle: string;
  featuresSubtitle: string;
  
  // Dashboard
  detectPlantDisease: string;
  totalPredictions: string;
  healthyPlants: string;
  diseasedPlants: string;
  averageConfidence: string;
  recentPredictions: string;
  viewAllHistory: string;
  noPredictionsYet: string;
  quickNavigation: string;
  modelStatusReady: string;
  
  // Upload & Camera Page
  uploadOrCaptureTitle: string;
  uploadOrCaptureSubtitle: string;
  uploadTab: string;
  cameraTab: string;
  dragDropText: string;
  browseFiles: string;
  maxFileSizeNotice: string;
  openCamera: string;
  captureImage: string;
  closeCamera: string;
  retakeImage: string;
  analyzeLeaf: string;
  analyzingImage: string;
  cameraPermissionDeniedTitle: string;
  cameraPermissionDeniedDesc: string;
  cameraUnavailableDesc: string;
  placeLeafInFrame: string;
  liveCameraFeed: string;
  
  // Prediction Results
  predictionResultTitle: string;
  plantSpecies: string;
  diseaseNameLabel: string;
  confidenceScore: string;
  healthStatus: string;
  severityLabel: string;
  symptomsTitle: string;
  treatmentTitle: string;
  preventionTitle: string;
  recommendedFungicides: string;
  inputMethodLabel: string;
  cameraInput: string;
  uploadInput: string;
  lowConfidenceWarning: string;
  runAnotherScan: string;
  saveNotes: string;
  notesPlaceholder: string;
  
  // Common Severity Levels
  severityHealthy: string;
  severityLow: string;
  severityModerate: string;
  severityHigh: string;
  severitySevere: string;
  
  // Auth pages
  signInTitle: string;
  signInSubtitle: string;
  createAccountTitle: string;
  createAccountSubtitle: string;
  emailAddress: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  useDemoPassword: string;
  
  // History Page
  historyTitle: string;
  historySubtitle: string;
  filterByPlant: string;
  filterByStatus: string;
  allPlants: string;
  allStatuses: string;
  searchPlaceholder: string;
  
  // Footer
  footerDesc: string;
  privacyPolicy: string;
  termsOfService: string;
  allRightsReserved: string;
}

export const translations: Record<LanguageCode, TranslationSchema> = {
  en: {
    appName: 'AgriZenith',
    tagline: 'Smart Plant Disease Detection Powered by AI',
    language: 'Language',
    home: 'Home',
    dashboard: 'Dashboard',
    predict: 'Detect Disease',
    diseaseLibrary: 'Disease Library',
    modelDocs: 'CNN Model Specs',
    history: 'Prediction History',
    profile: 'User Profile',
    login: 'Sign In',
    register: 'Get Started',
    logout: 'Logout',
    getStarted: 'Get Started',
    backToDashboard: 'Back to Dashboard',
    details: 'Details',
    actions: 'Actions',
    date: 'Date & Time',
    viewDetails: 'View Details',
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save',

    welcomeUser: 'Welcome, {name}! 👋',
    academicDemoAccount: 'Academic Demo Account',
    autoFillDemo: 'Auto Fill Demo',

    heroBadge: 'AgriZenith — Smart Plant Health Detection with AI',
    heroTitlePrefix: 'Detect Plant Diseases Early with ',
    heroTitleHighlight: 'CNN AI & Camera Vision',
    heroSubtext: "Upload or capture a plant leaf image with your device camera and let AgriZenith's CNN-powered AI identify possible diseases, provide confidence levels, and recommend suitable treatments.",
    openCameraScan: 'Open Camera Scan',
    howItWorksTitle: 'AgriZenith Workflow',
    howItWorksSubtitle: 'How It Works',
    howItWorksStep1Title: '1. Upload or Capture',
    howItWorksStep1Desc: 'Provide a leaf image using your device file upload or live camera capture.',
    howItWorksStep2Title: '2. AI Analysis',
    howItWorksStep2Desc: 'Our CNN model analyzes spatial visual features of the leaf in real-time.',
    howItWorksStep3Title: '3. Get Prediction',
    howItWorksStep3Desc: 'View the detected plant species, disease classification, and confidence level.',
    howItWorksStep4Title: '4. Get Treatment',
    howItWorksStep4Desc: 'Receive tailored treatment and long-term prevention recommendations.',
    featuresTitle: 'Features',
    featuresSubtitle: 'Complete Plant Protection Suite',

    detectPlantDisease: '🌿 Detect Plant Disease',
    totalPredictions: 'Total Predictions',
    healthyPlants: 'Healthy Plants',
    diseasedPlants: 'Diseased Plants',
    averageConfidence: 'Average Confidence',
    recentPredictions: 'Recent Predictions',
    viewAllHistory: 'View All History',
    noPredictionsYet: 'No prediction history recorded yet.',
    quickNavigation: 'Quick Navigation',
    modelStatusReady: 'CNN Engine Active (224x224x3)',

    uploadOrCaptureTitle: 'Plant Leaf Disease Prediction',
    uploadOrCaptureSubtitle: 'Upload a leaf photo or open your live camera to scan for diseases using our trained CNN AI.',
    uploadTab: '📁 Upload Image',
    cameraTab: '📷 Real Camera Scan',
    dragDropText: 'Drag & drop a leaf photo here, or click to browse',
    browseFiles: 'Browse File',
    maxFileSizeNotice: 'Supported: JPG, JPEG, PNG, WEBP (Max 10MB)',
    openCamera: '📷 Open Camera',
    captureImage: '📸 Capture Image',
    closeCamera: '✕ Close Camera',
    retakeImage: '🔄 Retake Image',
    analyzeLeaf: '⚡ Analyze Leaf with AI',
    analyzingImage: 'Analyzing visual features with CNN model...',
    cameraPermissionDeniedTitle: 'Camera Access Denied',
    cameraPermissionDeniedDesc: 'Camera access was denied. Please allow camera permission in your browser settings or upload an image instead.',
    cameraUnavailableDesc: 'Camera device is not available on this system. Please upload a leaf image file instead.',
    placeLeafInFrame: 'Position the plant leaf clearly within the center frame',
    liveCameraFeed: 'Live Camera Stream',

    predictionResultTitle: 'Diagnostic Analysis Result',
    plantSpecies: 'Plant Species',
    diseaseNameLabel: 'Disease Diagnosis',
    confidenceScore: 'Model Confidence',
    healthStatus: 'Health Status',
    severityLabel: 'Disease Severity',
    symptomsTitle: 'Key Symptoms',
    treatmentTitle: 'Recommended Treatments',
    preventionTitle: 'Prevention & Management',
    recommendedFungicides: 'Recommended Fungicides & Sprays',
    inputMethodLabel: 'Input Source',
    cameraInput: 'Live Camera Capture',
    uploadInput: 'Uploaded File',
    lowConfidenceWarning: 'The prediction confidence is low (<70%). Please upload or capture a clearer leaf image with better lighting for accurate diagnosis.',
    runAnotherScan: 'Run Another Scan',
    saveNotes: 'Save Observation Notes',
    notesPlaceholder: 'Add any field notes or observations...',

    severityHealthy: 'Healthy Foliage',
    severityLow: 'Low Severity',
    severityModerate: 'Moderate Severity',
    severityHigh: 'High Severity',
    severitySevere: 'Severe Outbreak',

    signInTitle: 'AgriZenith Sign In',
    signInSubtitle: 'Sign in to access your plant disease prediction dashboard.',
    createAccountTitle: 'Create AgriZenith Account',
    createAccountSubtitle: 'Join AgriZenith to diagnose plant diseases and track crop health.',
    emailAddress: 'Email Address',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    fullName: 'Full Name',
    alreadyHaveAccount: 'Already have an account? Sign in',
    dontHaveAccount: "Don't have an account? Create one",
    useDemoPassword: 'Use Demo Credentials',

    historyTitle: 'Diagnostic Prediction History',
    historySubtitle: 'Review, filter, and manage your past plant health diagnostic records.',
    filterByPlant: 'Filter by Crop',
    filterByStatus: 'Filter by Health Status',
    allPlants: 'All Crops',
    allStatuses: 'All Health States',
    searchPlaceholder: 'Search diseases or plants...',

    footerDesc: 'Detect. Diagnose. Protect. Smart Plant Health Detection powered by AI and CNN Computer Vision.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    allRightsReserved: 'All rights reserved.'
  },

  ta: {
    appName: 'AgriZenith',
    tagline: 'AI மூலம் தாவர நோய்களை புத்திசாலித்தனமாக கண்டறியுங்கள்',
    language: 'மொழி',
    home: 'முகப்பு',
    dashboard: 'டேஷ்போர்டு',
    predict: 'நோய் கண்டறிதல்',
    diseaseLibrary: 'நோய் நூலகம்',
    modelDocs: 'CNN மாதிரி விபரங்கள்',
    history: 'கணிப்பு வரலாறு',
    profile: 'பயனர் சுயவிவரம்',
    login: 'உள்நுழைவு',
    register: 'தொடங்கவும்',
    logout: 'வெளியேறு',
    getStarted: 'தொடங்கவும்',
    backToDashboard: 'டேஷ்போர்டுக்கு திரும்பு',
    details: 'விவரங்கள்',
    actions: 'செயல்கள்',
    date: 'தேதி & நேரம்',
    viewDetails: 'விவரங்களைக் காண்க',
    delete: 'நீக்கு',
    cancel: 'ரத்து செய்',
    save: 'சேமி',

    welcomeUser: 'வரவேற்கிறோம், {name}! 👋',
    academicDemoAccount: 'கல்வி டெமோ கணக்கு',
    autoFillDemo: 'தானாக நிரப்பு',

    heroBadge: 'AgriZenith — AI மூலம் தாவர நோய்களை புத்திசாலித்தனமாக கண்டறியுங்கள்',
    heroTitlePrefix: 'AI மற்றும் கேமரா பார்வை மூலம் ',
    heroTitleHighlight: 'தாவர நோய்களை முன்கூட்டியே கண்டறியுங்கள்',
    heroSubtext: 'உங்கள் சாதன கேமராவில் இலையின் புகைப்படத்தை எடுத்து AgriZenith இன் CNN AI மூலம் நோய்களைக் கண்டறிந்து உரிய சிகிச்சைகளைப் பெறுங்கள்.',
    openCameraScan: 'கேமராவை திறக்கவும்',
    howItWorksTitle: 'AgriZenith வேலை செய்யும் முறை',
    howItWorksSubtitle: 'எப்படி வேலை செய்கிறது',
    howItWorksStep1Title: '1. பதிவேற்றம் அல்லது படம் எடுத்தல்',
    howItWorksStep1Desc: 'கேமரா மூலம் படம் எடுக்கவும் அல்லது இலை புகைப்படத்தை பதிவேற்றவும்.',
    howItWorksStep2Title: '2. AI பகுப்பாய்வு',
    howItWorksStep2Desc: 'எங்கள் CNN மாதிரி இலையின் காட்சிகளை நிகழ்நேரத்தில் பகுப்பாய்வு செய்கிறது.',
    howItWorksStep3Title: '3. கணிப்பைப் பெறுதல்',
    howItWorksStep3Desc: 'தாவர வகை, நோய் வகைப்பாடு மற்றும் நம்பகத்தன்மை அளவைக் காணவும்.',
    howItWorksStep4Title: '4. சிகிச்சை பெறுதல்',
    howItWorksStep4Desc: 'பொருத்தமான சிகிச்சை மற்றும் தடுப்பு முறைகளுக்கான வழிகாட்டுதலைப் பெறுங்கள்.',
    featuresTitle: 'அம்சங்கள்',
    featuresSubtitle: 'முழுமையான பயிர் பாதுகாப்பு தொகுப்பு',

    detectPlantDisease: '🌿 தாவர நோயைக் கண்டறியவும்',
    totalPredictions: 'மொத்த கணிப்புகள்',
    healthyPlants: 'ஆரோக்கியமான தாவரங்கள்',
    diseasedPlants: 'நோயுற்ற தாவரங்கள்',
    averageConfidence: 'சராசரி நம்பகத்தன்மை',
    recentPredictions: 'சமீபத்திய கணிப்புகள்',
    viewAllHistory: 'முழு வரலாற்றையும் காண்க',
    noPredictionsYet: 'இன்னும் கணிப்பு வரலாறு பதிவாகவில்லை.',
    quickNavigation: 'விரைவு வழிசெலுத்தல்',
    modelStatusReady: 'CNN இயங்குதளம் செயலில் உள்ளது (224x224x3)',

    uploadOrCaptureTitle: 'தாவர இலை நோய் கணிப்பு',
    uploadOrCaptureSubtitle: 'எங்கள் CNN AI மாதிரியைப் பயன்படுத்தி நோய்களைக் கண்டறிய இலை புகைப்படத்தைப் பதிவேற்றவும் அல்லது கேமராவைத் திறக்கவும்.',
    uploadTab: '📁 படத்தைப் பதிவேற்றவும்',
    cameraTab: '📷 கேமராவை திறக்கவும்',
    dragDropText: 'இலை புகைப்படத்தை இங்கே இழுத்து விடவும் அல்லது தேர்ந்தெடுக்கவும்',
    browseFiles: 'கோப்பைத் தேர்ந்தெடு',
    maxFileSizeNotice: 'ஆதரிக்கப்படும் வடிவங்கள்: JPG, JPEG, PNG, WEBP (அதிகபட்சம் 10MB)',
    openCamera: '📷 கேமராவை திறக்கவும்',
    captureImage: '📸 படத்தைப் பிடிக்கவும்',
    closeCamera: '✕ கேமராவை மூடு',
    retakeImage: '🔄 மீண்டும் படம் எடுக்கவும்',
    analyzeLeaf: '⚡ இலையை பகுப்பாய்வு செய்யவும்',
    analyzingImage: 'CNN மாதிரியைக் கொண்டு காட்சி அம்சங்கள் பகுப்பாய்வு செய்யப்படுகின்றன...',
    cameraPermissionDeniedTitle: 'கேமரா அனுமதி மறுக்கப்பட்டது',
    cameraPermissionDeniedDesc: 'கேமரா அணுகல் மறுக்கப்பட்டுள்ளது. உலாவி அமைப்புகளில் கேமரா அனுமதியை வழங்கவும் அல்லது படத்தை பதிவேற்றவும்.',
    cameraUnavailableDesc: 'இந்த சாதனத்தில் கேமரா சாதனம் கிடைக்கவில்லை. அதற்கு பதிலாக இலை கோப்பை பதிவேற்றவும்.',
    placeLeafInFrame: 'இலையை கேமரா சட்டத்தின் நடுவில் தெளிவாக வைக்கவும்',
    liveCameraFeed: 'நிகழ்நேர கேமரா காட்சி',

    predictionResultTitle: 'கணிப்பு ஆய்வு முடிவு',
    plantSpecies: 'தாவர வகை',
    diseaseNameLabel: 'நோய் கண்டறிதல்',
    confidenceScore: 'மாதிரி நம்பகத்தன்மை',
    healthStatus: 'ஆரோக்கிய நிலை',
    severityLabel: 'நோயின் தீவிரத்தன்மை',
    symptomsTitle: 'முக்கிய அறிகுறிகள்',
    treatmentTitle: 'பரிந்துரைக்கப்பட்ட சிகிச்சைகள்',
    preventionTitle: 'தடுப்பு மற்றும் மேலாண்மை',
    recommendedFungicides: 'பரிந்துரைக்கப்பட்ட பூஞ்சைக் கொல்லிகள்',
    inputMethodLabel: 'உள்ளீட்டு ஆதாரம்',
    cameraInput: 'நேரடி கேமரா புகைப்படம்',
    uploadInput: 'பதிவேற்றப்பட்ட கோப்பு',
    lowConfidenceWarning: 'கணிப்பின் நம்பகத்தன்மை குறைவாக உள்ளது (<70%). துல்லியமான முடிவிற்கு நல்ல வெளிச்சத்தில் தெளிவான புகைப்படத்தை எடுக்கவும்.',
    runAnotherScan: 'மற்றொரு ஸ்கேன் செய்யவும்',
    saveNotes: 'குறிப்புகளைச் சேமிக்கவும்',
    notesPlaceholder: 'புலம் சார்ந்த குறிப்புகளைச் சேர்க்கவும்...',

    severityHealthy: 'ஆரோக்கியமான இலை',
    severityLow: 'குறைந்த தீவிரம்',
    severityModerate: 'மிதமான தீவிரம்',
    severityHigh: 'அதிக தீவிரம்',
    severitySevere: 'மிகக் கடுமையான நோய்',

    signInTitle: 'AgriZenith உள்நுழைவு',
    signInSubtitle: 'உங்கள் தாவர நோய் கணிப்பு டாஷ்போர்டை அணுக உள்நுழையவும்.',
    createAccountTitle: 'AgriZenith கணக்கை உருவாக்கவும்',
    createAccountSubtitle: 'தாவர நோய்களைக் கண்டறிந்து பயிர் ஆரோக்கியத்தைக் கண்காணிக்க AgriZenith இல் இணையுங்கள்.',
    emailAddress: 'மின்னஞ்சல் முகவரி',
    password: 'கடவுச்சொல்',
    confirmPassword: 'கடவுச்சொல்லை உறுதிப்படுத்தவும்',
    fullName: 'முழு பெயர்',
    alreadyHaveAccount: 'ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக',
    dontHaveAccount: 'கணக்கு இல்லையா? புதிய கணக்கு உருவாக்கவும்',
    useDemoPassword: 'டெமோ கணக்கைப் பயன்படுத்தவும்',

    historyTitle: 'நோய் கணிப்பு வரலாறு',
    historySubtitle: 'உங்கள் முந்தைய தாவர ஆரோக்கிய கண்டறிதல் பதிவுகளை மதிப்பாய்வு செய்து நிர்வகிக்கவும்.',
    filterByPlant: 'பயிர் வாரியாக வடிகட்டவும்',
    filterByStatus: 'நிலை வாரியாக வடிகட்டவும்',
    allPlants: 'அனைத்து பயிர்களும்',
    allStatuses: 'அனைத்து நிலைகளும்',
    searchPlaceholder: 'நோய்கள் அல்லது பயிர்களைத் தேடுங்கள்...',

    footerDesc: 'கண்டறியுங்கள். நோய் நீக்குங்கள். பாதுகாக்கவும். AI மற்றும் CNN கணினி பார்வை மூலம் இயங்கும் புத்திசாலி தாவர ஆரோக்கிய கண்டறிதல்.',
    privacyPolicy: 'தனியுரிமைக் கொள்கை',
    termsOfService: 'சேவை விதிமுறைகள்',
    allRightsReserved: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
  },

  hi: {
    appName: 'AgriZenith',
    tagline: 'AI की मदद से पौधों की बीमारियों की स्मार्ट पहचान',
    language: 'भाषा',
    home: 'होम',
    dashboard: 'डैशबोर्ड',
    predict: 'रोग पहचानें',
    diseaseLibrary: 'रोग पुस्तकालय',
    modelDocs: 'CNN मॉडल विवरण',
    history: 'भविष्यवाणी इतिहास',
    profile: 'उपयोगकर्ता प्रोफ़ाइल',
    login: 'साइन इन',
    register: 'शुरू करें',
    logout: 'लॉग आउट',
    getStarted: 'शुरू करें',
    backToDashboard: 'डैशबोर्ड पर वापस जाएं',
    details: 'विवरण',
    actions: 'कार्रवाई',
    date: 'दिनांक और समय',
    viewDetails: 'विवरण देखें',
    delete: 'हटाएं',
    cancel: 'रद्द करें',
    save: 'सहेजें',

    welcomeUser: 'स्वागत है, {name}! 👋',
    academicDemoAccount: 'शैक्षणिक डेमो खाता',
    autoFillDemo: 'ऑटो फिल डेमो',

    heroBadge: 'AgriZenith — AI की मदद से पौधों की बीमारियों की स्मार्ट पहचान',
    heroTitlePrefix: 'AI और कैमरा विजन के साथ ',
    heroTitleHighlight: 'पौधों की बीमारियों की समय पर पहचान करें',
    heroSubtext: 'अपने डिवाइस कैमरे से पौधे की पत्ती का चित्र लें और AgriZenith के CNN AI द्वारा बीमारी का पता लगाएं और उचित उपचार पाएं।',
    openCameraScan: 'कैमरा खोलें',
    howItWorksTitle: 'AgriZenith कार्यप्रणाली',
    howItWorksSubtitle: 'यह कैसे काम करता है',
    howItWorksStep1Title: '1. अपलोड या फोटो लें',
    howItWorksStep1Desc: 'चित्र अपलोड करें या कैमरे से पत्ती की फोटो लें।',
    howItWorksStep2Title: '2. AI विश्लेषण',
    howItWorksStep2Desc: 'हमारा CNN मॉडल रीयल-टाइम में पत्ती के दृश्य लक्षणों का विश्लेषण करता है।',
    howItWorksStep3Title: '3. परिणाम पाएं',
    howItWorksStep3Desc: 'पौधे की प्रजाति, बीमारी और विश्वास स्तर देखें।',
    howItWorksStep4Title: '4. उपचार पाएं',
    howItWorksStep4Desc: 'उचित उपचार और रोकथाम के उपाय प्राप्त करें।',
    featuresTitle: 'विशेषताएं',
    featuresSubtitle: 'संपूर्ण फसल सुरक्षा सूट',

    detectPlantDisease: '🌿 पौधे की बीमारी पहचानें',
    totalPredictions: 'कुल भविष्यवाणियां',
    healthyPlants: 'स्वस्थ पौधे',
    diseasedPlants: 'रोगग्रस्त पौधे',
    averageConfidence: 'औसत विश्वास स्तर',
    recentPredictions: 'हाल की भविष्यवाणियां',
    viewAllHistory: 'पूरा इतिहास देखें',
    noPredictionsYet: 'अभी तक कोई इतिहास रिकॉर्ड नहीं किया गया है।',
    quickNavigation: 'त्वरित नेविगेशन',
    modelStatusReady: 'CNN इंजन सक्रिय है (224x224x3)',

    uploadOrCaptureTitle: 'पौधे की पत्ती का रोग विश्लेषण',
    uploadOrCaptureSubtitle: 'हमारे प्रशिक्षित CNN AI का उपयोग करके बीमारियों की जांच के लिए चित्र अपलोड करें या कैमरा खोलें।',
    uploadTab: '📁 चित्र अपलोड करें',
    cameraTab: '📷 कैमरा खोलें',
    dragDropText: 'यहां पत्ती की फोटो खींचें और छोड़ें, या चुनने के लिए क्लिक करें',
    browseFiles: 'फ़ाइल चुनें',
    maxFileSizeNotice: 'समर्थित: JPG, JPEG, PNG, WEBP (अधिकतम 10MB)',
    openCamera: '📷 कैमरा खोलें',
    captureImage: '📸 चित्र लें',
    closeCamera: '✕ कैमरा बंद करें',
    retakeImage: '🔄 दोबारा फोटो लें',
    analyzeLeaf: '⚡ पत्ती का विश्लेषण करें',
    analyzingImage: 'CNN मॉडल के साथ दृश्य लक्षणों का विश्लेषण किया जा रहा है...',
    cameraPermissionDeniedTitle: 'कैमरा एक्सेस अस्वीकृत',
    cameraPermissionDeniedDesc: 'कैमरा एक्सेस अस्वीकार कर दिया गया है। कृपया ब्राउज़र सेटिंग्स में कैमरा अनुमति दें या चित्र अपलोड करें।',
    cameraUnavailableDesc: 'कैमरा डिवाइस उपलब्ध नहीं है। कृपया इसके बजाय चित्र फ़ाइल अपलोड करें।',
    placeLeafInFrame: 'पत्ती को कैमरे के फ्रेम के बीच में स्पष्ट रखें',
    liveCameraFeed: 'लाइव कैमरा स्ट्रीम',

    predictionResultTitle: 'निदान विश्लेषण परिणाम',
    plantSpecies: 'पौधे की प्रजाति',
    diseaseNameLabel: 'बीमारी का नाम',
    confidenceScore: 'मॉडल विश्वास स्तर',
    healthStatus: 'स्वास्थ्य स्थिति',
    severityLabel: 'बीमारी की गंभीरता',
    symptomsTitle: 'मुख्य लक्षण',
    treatmentTitle: 'अनुशंसित उपचार',
    preventionTitle: 'रोकथाम और प्रबंधन',
    recommendedFungicides: 'अनुशंसित फफूंदनाशक दवाएं',
    inputMethodLabel: 'इनपुट स्रोत',
    cameraInput: 'कैमरा फोटो',
    uploadInput: 'अपलोड की गई फ़ाइल',
    lowConfidenceWarning: 'भविष्यवाणी का विश्वास स्तर कम है (<70%)। सटीक पहचान के लिए कृपया बेहतर रोशनी में स्पष्ट चित्र लें।',
    runAnotherScan: 'एक और स्कैन करें',
    saveNotes: 'टिप्पणी सहेजें',
    notesPlaceholder: 'क्षेत्र अवलोकन नोट्स जोड़ें...',

    severityHealthy: 'स्वस्थ पत्ती',
    severityLow: 'कम गंभीर',
    severityModerate: 'मध्यम गंभीर',
    severityHigh: 'उच्च गंभीर',
    severitySevere: 'अत्यंत गंभीर रोग',

    signInTitle: 'AgriZenith साइन इन',
    signInSubtitle: 'अपने प्लांट डिज़ीज़ डैशबोर्ड को एक्सेस करने के लिए साइन इन करें।',
    createAccountTitle: 'AgriZenith खाता बनाएं',
    createAccountSubtitle: 'पौधों की बीमारियों की पहचान और फसल स्वास्थ्य ट्रैकिंग के लिए AgriZenith से जुड़ें।',
    emailAddress: 'ईमेल पता',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    fullName: 'पूरा नाम',
    alreadyHaveAccount: 'क्या आपके पास पहले से खाता है? साइन इन करें',
    dontHaveAccount: 'खाता नहीं है? नया बनाएं',
    useDemoPassword: 'डेमो क्रेडेंशियल का उपयोग करें',

    historyTitle: 'रोग पहचान इतिहास',
    historySubtitle: 'अपने पिछले पौधों के स्वास्थ्य रिकॉर्ड की समीक्षा और प्रबंधन करें।',
    filterByPlant: 'फसल के अनुसार फ़िल्टर करें',
    filterByStatus: 'स्थिति के अनुसार फ़िल्टर करें',
    allPlants: 'सभी फसलें',
    allStatuses: 'सभी स्थितियां',
    searchPlaceholder: 'बीमारियों या पौधों को खोजें...',

    footerDesc: 'पहचानें। निदान करें। रक्षा करें। AI और CNN कंप्यूटर विज़न द्वारा संचालित स्मार्ट प्लांट हेल्थ डिटेक्शन।',
    privacyPolicy: 'गोपनीयता नीति',
    termsOfService: 'सेवा की शर्तें',
    allRightsReserved: 'सर्वाधिकार सुरक्षित।'
  }
};

// Multilingual translations for Plants, Diseases, Treatments, Symptoms, and Severities
export const plantNameTranslations: Record<string, Record<LanguageCode, string>> = {
  'Tomato': { en: 'Tomato', ta: 'தக்காளி', hi: 'टमाटर' },
  'Potato': { en: 'Potato', ta: 'உருளைக்கிழங்கு', hi: 'आलू' },
  'Apple': { en: 'Apple', ta: 'ஆப்பிள்', hi: 'सेब' },
  'Corn (Maize)': { en: 'Corn (Maize)', ta: 'சோளம்', hi: 'मक्का' },
  'Grape': { en: 'Grape', ta: 'திராட்சை', hi: 'अंगूर' },
  'Pepper (Bell)': { en: 'Bell Pepper', ta: 'குடமிளகாய்', hi: 'शिमला मिर्च' },
  'Peach': { en: 'Peach', ta: 'பீச்', hi: 'आडू' },
  'Strawberry': { en: 'Strawberry', ta: 'ஸ்ட்ராபெர்ரி', hi: 'स्ट्रॉबेरी' }
};

export const diseaseNameTranslations: Record<string, Record<LanguageCode, string>> = {
  'Tomato Early Blight': { en: 'Tomato Early Blight', ta: 'தக்காளி ஆரம்பகால கருகல் நோய்', hi: 'टमाटर अर्ली ब्लाइट' },
  'Tomato Late Blight': { en: 'Tomato Late Blight', ta: 'தக்காளி தாமதமான கருகல் நோய்', hi: 'टमाटर लेट ब्लाइट' },
  'Tomato Leaf Mold': { en: 'Tomato Leaf Mold', ta: 'தக்காளி இலை பூஞ்சை', hi: 'टमाटर लीफ मोल्ड' },
  'Tomato Septoria Leaf Spot': { en: 'Tomato Septoria Leaf Spot', ta: 'தக்காளி செப்டோரியா இலை புள்ளி', hi: 'टमाटर सेप्टोरिया लीफ स्पॉट' },
  'Tomato Spider Mites': { en: 'Tomato Spider Mites', ta: 'தக்காளி சிலந்தி பேன்', hi: 'टमाटर स्पाइडर माइट्स' },
  'Tomato Target Spot': { en: 'Tomato Target Spot', ta: 'தக்காளி டார்கெட் புள்ளி நோய்', hi: 'टमाटर टारगेट स्पॉट' },
  'Tomato Yellow Leaf Curl Virus': { en: 'Tomato Yellow Leaf Curl Virus', ta: 'தக்காளி மஞ்சள் இலை சுருள் வைரஸ்', hi: 'टमाटर येलो लीफ कर्ल वायरस' },
  'Tomato Mosaic Virus': { en: 'Tomato Mosaic Virus', ta: 'தக்காளி மொசைக் வைரஸ்', hi: 'टमाटर मोज़ेक वायरस' },
  'Healthy Tomato Plant': { en: 'Healthy Tomato Plant', ta: 'ஆரோக்கியமான தக்காளி தாவரம்', hi: 'स्वस्थ टमाटर का पौधा' },
  'Potato Early Blight': { en: 'Potato Early Blight', ta: 'உருளைக்கிழங்கு ஆரம்பகால கருகல் நோய்', hi: 'आलू अर्ली ब्लाइट' },
  'Potato Late Blight': { en: 'Potato Late Blight', ta: 'உருளைக்கிழங்கு தாமதமான கருகல் நோய்', hi: 'आलू लेट ब्लाइट' },
  'Healthy Potato Plant': { en: 'Healthy Potato Plant', ta: 'ஆரோக்கியமான உருளைக்கிழங்கு தாவரம்', hi: 'स्वस्थ आलू का पौधा' },
  'Apple Scab': { en: 'Apple Scab', ta: 'ஆப்பிள் சொறி நோய்', hi: 'सेब पपड़ी रोग' },
  'Apple Black Rot': { en: 'Apple Black Rot', ta: 'ஆப்பிள் கருப்பு அழுகல் நோய்', hi: 'सेब ब्लैक रॉट' },
  'Cedar Apple Rust': { en: 'Cedar Apple Rust', ta: 'சீடார் ஆப்பிள் துரு நோய்', hi: 'सिडार एप्पल रस्ट' },
  'Healthy Apple Tree': { en: 'Healthy Apple Tree', ta: 'ஆரோக்கியமான ஆப்பிள் மரம்', hi: 'स्वस्थ सेब का पेड़' },
  'Corn Common Rust': { en: 'Corn Common Rust', ta: 'சோள துரு நோய்', hi: 'मक्का कॉमन रस्ट' },
  'Corn Northern Leaf Blight': { en: 'Corn Northern Leaf Blight', ta: 'சோள வடக்கு இலை கருகல்', hi: 'मक्का नॉर्दर्न लीफ ब्लाइट' },
  'Healthy Corn Plant': { en: 'Healthy Corn Plant', ta: 'ஆரோக்கியமான சோள தாவரம்', hi: 'स्वस्थ मक्के का पौधा' },
  'Pepper Bacterial Spot': { en: 'Pepper Bacterial Spot', ta: 'மிளகாய் பாக்டீரியா புள்ளி நோய்', hi: 'मिर्च बैक्टीरियल स्पॉट' },
  'Healthy Pepper Plant': { en: 'Healthy Pepper Plant', ta: 'ஆரோக்கியமான மிளகாய் தாவரம்', hi: 'स्वस्थ मिर्च का पौधा' }
};

export function getTranslatedPlant(plantName: string, lang: LanguageCode): string {
  if (plantNameTranslations[plantName] && plantNameTranslations[plantName][lang]) {
    return plantNameTranslations[plantName][lang];
  }
  return plantName;
}

export function getTranslatedDisease(diseaseName: string, lang: LanguageCode): string {
  if (diseaseNameTranslations[diseaseName] && diseaseNameTranslations[diseaseName][lang]) {
    return diseaseNameTranslations[diseaseName][lang];
  }
  return diseaseName;
}
