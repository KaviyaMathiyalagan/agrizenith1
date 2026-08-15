import { DiseaseDetail } from '../../types.js';

// NOTE: These keys match EXACTLY the 38 classes in ml_api/class_indices.json,
// which come from the PlantVillage dataset your model was trained on.
// Do not rename these keys, or the app will fall back to "Uncertain Foliar Anomaly".

export const DISEASE_DATABASE: Record<string, DiseaseDetail> = {
  "Apple___Apple_scab": {
    plant: "Apple",
    disease: "Apple Scab",
    isHealthy: false,
    severity: "Moderate",
    description: "Apple scab is caused by the Venturia inaequalis fungus. It damages foliage and causes velvety olive spots that turn into dark corky lesions on fruit.",
    symptoms: [
      "Olive-green velvety spots on leaves and fruit",
      "Deformed, cracked, corky fruit surfaces",
      "Yellowing and premature drop of apple leaves"
    ],
    treatment: [
      "Apply sulfur, lime-sulfur, or myclobutanil fungicide starting at green tip stage.",
      "Rake and destroy fallen apple leaves in autumn to eliminate winter spore reservoir."
    ],
    prevention: [
      "Plant scab-resistant apple varieties (e.g., Liberty, Enterprise, Freedom).",
      "Prune canopy for maximum sunlight and rapid drying."
    ],
    recommendedFungicides: ["Myclobutanil", "Captan", "Sulfur", "Liquid Lime Sulfur"]
  },
  "Apple___Black_rot": {
    plant: "Apple",
    disease: "Apple Black Rot",
    isHealthy: false,
    severity: "High",
    description: "Caused by Botryosphaeria obtusa, black rot infects leaves ('frog-eye' leaf spot), fruit (concentric rot), and limbs (cankers).",
    symptoms: [
      "Frog-eye leaf spots: purple margins with tan centers",
      "Concentric black decaying rings on rotting apples",
      "Sunken reddish-brown bark cankers on branches"
    ],
    treatment: [
      "Prune out dead wood, cankers, and mummified apples during winter.",
      "Apply captan or thiophanate-methyl fungicides from pink bud through cover sprays."
    ],
    prevention: [
      "Remove mummified fruit left hanging from previous seasons.",
      "Maintain tree vigor with balanced soil pH and fertilization."
    ],
    recommendedFungicides: ["Captan", "Thiophanate-methyl", "Fludioxonil"]
  },
  "Apple___Cedar_apple_rust": {
    plant: "Apple",
    disease: "Cedar Apple Rust",
    isHealthy: false,
    severity: "Moderate",
    description: "A fungal disease (Gymnosporangium juniperi-virginianae) that requires both apple trees and nearby cedar/juniper trees to complete its life cycle.",
    symptoms: [
      "Bright orange-yellow spots on upper leaf surface",
      "Small raised cup-like structures on leaf undersides",
      "Premature defoliation in heavy infections"
    ],
    treatment: [
      "Apply myclobutanil or propiconazole fungicide starting at pink bud stage.",
      "Remove nearby galls from cedar/juniper trees if possible."
    ],
    prevention: [
      "Plant rust-resistant apple varieties.",
      "Avoid planting apple trees within a few hundred meters of cedar/juniper."
    ],
    recommendedFungicides: ["Myclobutanil", "Propiconazole", "Mancozeb"]
  },
  "Apple___healthy": {
    plant: "Apple",
    disease: "Healthy Apple Tree",
    isHealthy: true,
    severity: "Healthy",
    description: "The apple leaves are dark green, firm, and fully expanded, indicating optimal photosynthesis and canopy health.",
    symptoms: ["Vibrant green glossy leaves", "Smooth fruit skin", "Clean leaf petioles"],
    treatment: ["No disease intervention needed.", "Perform annual dormant pruning to maintain light penetration."],
    prevention: ["Inspect orchard regularly for pests and early leaf spots."]
  },
  "Blueberry___healthy": {
    plant: "Blueberry",
    disease: "Healthy Blueberry Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Foliage shows normal coloration and firm texture with no signs of fungal or bacterial infection.",
    symptoms: ["Deep green elliptical leaves", "Firm plump berries", "Vigorous cane growth"],
    treatment: ["No treatment required. Maintain acidic soil pH (4.5-5.5)."],
    prevention: ["Mulch with pine bark or sawdust to retain soil acidity."]
  },
  "Cherry_(including_sour)___Powdery_mildew": {
    plant: "Cherry",
    disease: "Cherry Powdery Mildew",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by Podosphaera clandestina, this fungal disease coats leaves and shoots with white powdery growth, weakening the tree and reducing fruit quality.",
    symptoms: [
      "White powdery fungal patches on leaves and young shoots",
      "Leaf curling and distortion",
      "Reduced fruit set and quality"
    ],
    treatment: [
      "Apply sulfur or potassium bicarbonate fungicide at first sign of infection.",
      "Prune to improve air circulation within the canopy."
    ],
    prevention: [
      "Avoid excess nitrogen fertilization which promotes susceptible new growth.",
      "Plant mildew-resistant cherry cultivars where available."
    ],
    recommendedFungicides: ["Sulfur", "Potassium Bicarbonate", "Myclobutanil"]
  },
  "Cherry_(including_sour)___healthy": {
    plant: "Cherry",
    disease: "Healthy Cherry Tree",
    isHealthy: true,
    severity: "Healthy",
    description: "Leaves are glossy, deep green, and free from powdery coating or spotting.",
    symptoms: ["Smooth glossy leaves", "Strong shoot growth", "No powdery residue"],
    treatment: ["No treatment required."],
    prevention: ["Maintain good pruning practices for airflow."]
  },
  "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
    plant: "Corn (Maize)",
    disease: "Gray Leaf Spot",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by Cercospora zeae-maydis, gray leaf spot produces rectangular lesions that restrict photosynthesis and can significantly reduce yield in humid regions.",
    symptoms: [
      "Narrow, rectangular tan-to-gray lesions bound by leaf veins",
      "Lesions merge to form large necrotic areas in severe cases",
      "Lower leaves affected first, moving upward"
    ],
    treatment: [
      "Apply strobilurin or triazole foliar fungicide if disease appears before tasseling.",
      "Rotate away from corn for at least one season in heavily infected fields."
    ],
    prevention: [
      "Plant resistant hybrids.",
      "Practice tillage to bury infected residue.",
      "Avoid continuous corn-on-corn planting."
    ],
    recommendedFungicides: ["Azoxystrobin", "Pyraclostrobin", "Propiconazole"]
  },
  "Corn_(maize)___Common_rust_": {
    plant: "Corn (Maize)",
    disease: "Corn Common Rust",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by Puccinia sorghi, common rust causes reddish-brown powdery pustules on both upper and lower corn leaf surfaces.",
    symptoms: [
      "Small brownish-red powdery pustules scattered across leaves",
      "Pustules turn black as plant matures (teliospores)",
      "Leaf chlorosis and death in severe infestations"
    ],
    treatment: [
      "Apply foliar fungicides like triazoles or strobilurins if rust appears prior to silking stage on susceptible hybrids."
    ],
    prevention: [
      "Plant rust-resistant corn hybrids.",
      "Plant early in the season to avoid peak spore loads."
    ],
    recommendedFungicides: ["Azoxystrobin", "Propiconazole", "Pyraclostrobin"]
  },
  "Corn_(maize)___Northern_Leaf_Blight": {
    plant: "Corn (Maize)",
    disease: "Northern Corn Leaf Blight",
    isHealthy: false,
    severity: "High",
    description: "Caused by the fungus Exserohilum turcicum, this disease produces large cigar-shaped gray-green lesions and can cause substantial yield loss under cool, humid conditions.",
    symptoms: [
      "Long, elliptical cigar-shaped gray-green to tan lesions on leaves",
      "Lesions often begin on lower leaves and spread upward",
      "Leaves may die entirely in severe infections"
    ],
    treatment: [
      "Apply foliar fungicide (strobilurin or triazole class) at first sign of lesions, especially before tasseling.",
      "Remove and destroy heavily infected crop residue after harvest."
    ],
    prevention: [
      "Plant resistant or tolerant hybrids.",
      "Rotate corn with non-host crops such as soybean.",
      "Till under infected residue to reduce overwintering spores."
    ],
    recommendedFungicides: ["Azoxystrobin", "Propiconazole", "Pyraclostrobin"]
  },
  "Corn_(maize)___healthy": {
    plant: "Corn (Maize)",
    disease: "Healthy Corn Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Sturdy green blades without rust pustules or leaf blights, showing high vigor for ear development.",
    symptoms: ["Deep green wide leaves", "Unblemished stalk", "Strong root anchorage"],
    treatment: ["No treatment required. Ensure adequate nitrogen fertilizer during knee-high and tassel stages."],
    prevention: ["Maintain proper weed control and crop rotation."]
  },
  "Grape___Black_rot": {
    plant: "Grape",
    disease: "Grape Black Rot",
    isHealthy: false,
    severity: "High",
    description: "Caused by Phyllosticta ampelicida, black rot is one of the most serious diseases facing grape growers, turning berries into hard black shriveled mummies.",
    symptoms: [
      "Small reddish-brown circular spots on leaves with dark borders",
      "Infected berries turn brown, shrivel, and become black mummies covered in spore pimples"
    ],
    treatment: [
      "Apply captan, mancozeb, or myclobutanil fungicides early from bud break until 4 weeks post-bloom.",
      "Remove all mummified berries during winter pruning."
    ],
    prevention: [
      "Ensure good canopy open design for breeze and sunshine.",
      "Keep vineyard floor mowed clean."
    ],
    recommendedFungicides: ["Myclobutanil", "Mancozeb", "Captan", "Ziram"]
  },
  "Grape___Esca_(Black_Measles)": {
    plant: "Grape",
    disease: "Esca (Black Measles)",
    isHealthy: false,
    severity: "Severe",
    description: "A complex fungal trunk disease affecting older grapevines, causing internal wood decay and characteristic 'tiger-stripe' leaf discoloration.",
    symptoms: [
      "Tiger-stripe pattern of yellow/red discoloration between leaf veins",
      "Dark spotting on berries ('black measles')",
      "Sudden vine collapse (apoplexy) possible in hot weather"
    ],
    treatment: [
      "There is no curative fungicide; remove and destroy severely affected wood/vines.",
      "Apply wound protectant paste to pruning cuts."
    ],
    prevention: [
      "Prune during dry weather to reduce infection risk.",
      "Avoid large pruning wounds on older trunks."
    ]
  },
  "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": {
    plant: "Grape",
    disease: "Grape Leaf Blight (Isariopsis Leaf Spot)",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by Pseudocercospora vitis (Isariopsis), this fungal disease produces angular brown spots leading to premature defoliation.",
    symptoms: [
      "Angular reddish-brown spots bound by leaf veins",
      "Spots may merge causing large necrotic patches",
      "Premature leaf drop in humid conditions"
    ],
    treatment: [
      "Apply copper-based or mancozeb fungicides during wet growing periods.",
      "Remove fallen infected leaves at season end."
    ],
    prevention: [
      "Improve canopy airflow through leaf pulling.",
      "Avoid overhead irrigation."
    ],
    recommendedFungicides: ["Copper Hydroxide", "Mancozeb"]
  },
  "Grape___healthy": {
    plant: "Grape",
    disease: "Healthy Grapevine",
    isHealthy: true,
    severity: "Healthy",
    description: "Vigorous vine foliage with clear leaf margins and healthy cluster formation.",
    symptoms: ["Bright green broad leaves", "Clean firm berry clusters", "Active tendril growth"],
    treatment: ["Maintain shoot positioning and hedge excess foliage as needed."],
    prevention: ["Continue seasonal canopy management."]
  },
  "Orange___Haunglongbing_(Citrus_greening)": {
    plant: "Orange",
    disease: "Citrus Greening (Huanglongbing)",
    isHealthy: false,
    severity: "Severe",
    description: "A devastating bacterial disease (Candidatus Liberibacter) spread by psyllid insects, causing lopsided bitter fruit and eventual tree death. No cure currently exists.",
    symptoms: [
      "Blotchy, asymmetrical yellow mottling on leaves (not mirrored on both sides of midrib)",
      "Small, lopsided, bitter-tasting fruit that stays partly green",
      "Twig dieback and gradual tree decline"
    ],
    treatment: [
      "There is no cure; remove and destroy confirmed infected trees to slow spread.",
      "Apply insecticides to control the Asian citrus psyllid vector."
    ],
    prevention: [
      "Plant only certified disease-free nursery stock.",
      "Monitor and control psyllid populations regularly.",
      "Report suspected cases to local agricultural authorities."
    ]
  },
  "Peach___Bacterial_spot": {
    plant: "Peach",
    disease: "Peach Bacterial Spot",
    isHealthy: false,
    severity: "High",
    description: "Caused by Xanthomonas arboricola pv. pruni, this disease causes leaf spotting, defoliation, and unsightly fruit lesions, especially in wet seasons.",
    symptoms: [
      "Small angular water-soaked spots on leaves that turn purple-brown",
      "'Shot-hole' appearance as dead tissue falls out of leaves",
      "Sunken, cracked spots on fruit skin"
    ],
    treatment: [
      "Apply copper-based bactericides during dormancy and early season.",
      "Avoid excessive nitrogen fertilization which increases susceptibility."
    ],
    prevention: [
      "Plant resistant peach varieties where available.",
      "Space trees for good airflow and avoid overhead irrigation."
    ],
    recommendedFungicides: ["Copper Hydroxide", "Copper Sulfate"]
  },
  "Peach___healthy": {
    plant: "Peach",
    disease: "Healthy Peach Tree",
    isHealthy: true,
    severity: "Healthy",
    description: "Leaves show uniform green color and smooth texture without spotting or shot-hole damage.",
    symptoms: ["Smooth uniform green leaves", "Firm unblemished fruit skin", "Healthy shoot extension"],
    treatment: ["No treatment required."],
    prevention: ["Continue regular dormant-season copper sprays as a preventive measure."]
  },
  "Pepper,_bell___Bacterial_spot": {
    plant: "Pepper (Bell)",
    disease: "Pepper Bacterial Spot",
    isHealthy: false,
    severity: "High",
    description: "Caused by Xanthomonas campestris pv. vesicatoria, bacterial spot causes severe defoliation and fruit spotting in peppers.",
    symptoms: [
      "Small yellow-green or dark water-soaked spots on leaves",
      "Leaves turn yellow and drop prematurely",
      "Raised rough dark spots on green peppers"
    ],
    treatment: [
      "Apply copper sprays combined with mancozeb weekly during warm wet periods.",
      "Remove infected foliage promptly."
    ],
    prevention: [
      "Use certified disease-free seeds.",
      "Avoid overhead watering and field work when wet."
    ],
    recommendedFungicides: ["Fixed Copper + Mancozeb", "Copper Octanoate"]
  },
  "Pepper,_bell___healthy": {
    plant: "Pepper (Bell)",
    disease: "Healthy Pepper Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Deep green leaves, strong stems, and healthy blossom set.",
    symptoms: ["Dark glossy green leaves", "Thick erect central stem", "Clean fruit pods"],
    treatment: ["No chemical treatment. Provide consistent moisture to prevent blossom end rot."],
    prevention: ["Mulch around pepper base to stabilize root temperature and humidity."]
  },
  "Potato___Early_blight": {
    plant: "Potato",
    disease: "Potato Early Blight",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by Alternaria solani, this fungal infection causes target-pattern spots on older foliage, reducing tuber size and storage quality.",
    symptoms: [
      "Target-ring brown lesions on lower mature leaves",
      "Yellow foliage surrounding dark spots",
      "Dark, leathery sunken lesions on harvested potato tubers"
    ],
    treatment: [
      "Apply protective fungicides like chlorothalonil or azoxystrobin.",
      "Remove heavily infected vines near harvest time."
    ],
    prevention: [
      "Rotate with non-solanaceous crops like corn, wheat, or beans.",
      "Use high-quality certified seed potatoes."
    ],
    recommendedFungicides: ["Chlorothalonil", "Mancozeb", "Azoxystrobin"]
  },
  "Potato___Late_blight": {
    plant: "Potato",
    disease: "Potato Late Blight",
    isHealthy: false,
    severity: "Severe",
    description: "The historical cause of the Irish Potato Famine, late blight (Phytophthora infestans) quickly turns potato foliage into blackened decay and rots tubers.",
    symptoms: [
      "Dark brown to black water-soaked lesions expanding rapidly",
      "White powdery growth on underside of leaves in moist weather",
      "Red-brown dry rot extending into tuber flesh"
    ],
    treatment: [
      "Apply preventive copper or translaminar fungicides.",
      "Kill vines 2 weeks prior to harvest if late blight is active to prevent tuber contact."
    ],
    prevention: [
      "Plant certified disease-free seed tubers.",
      "Hill up soil well around potatoes to shield tubers from spores."
    ],
    recommendedFungicides: ["Fixed Copper", "Cymoxanil", "Fluazinam"]
  },
  "Potato___healthy": {
    plant: "Potato",
    disease: "Healthy Potato Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Healthy potato leaves show strong green expansion with active photosynthesis supporting subterranean tuber development.",
    symptoms: ["Bright green full leaves without lesions", "Erect vigorous stems", "Normal flowering and vine habit"],
    treatment: ["No fungicide treatment needed. Maintain consistent soil moisture, especially during tuber initiation."],
    prevention: ["Hill soil up around stems to prevent greening of tubers.", "Monitor for potato beetles and aphids."]
  },
  "Raspberry___healthy": {
    plant: "Raspberry",
    disease: "Healthy Raspberry Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Canes and leaves show vigorous growth without rust, spot, or wilt symptoms.",
    symptoms: ["Deep green serrated leaves", "Sturdy upright canes", "Healthy fruit clusters"],
    treatment: ["No treatment required."],
    prevention: ["Prune out old fruiting canes after harvest to improve airflow."]
  },
  "Soybean___healthy": {
    plant: "Soybean",
    disease: "Healthy Soybean Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Trifoliate leaves are uniformly green with no rust pustules, spots, or mosaic patterns.",
    symptoms: ["Uniform trifoliate green leaves", "Strong pod set", "Healthy stem nodulation"],
    treatment: ["No treatment required."],
    prevention: ["Rotate with non-legume crops periodically to manage soil pathogens."]
  },
  "Squash___Powdery_mildew": {
    plant: "Squash",
    disease: "Squash Powdery Mildew",
    isHealthy: false,
    severity: "Moderate",
    description: "A very common fungal disease of cucurbits caused by Podosphaera xanthii, coating leaves in white powder and reducing photosynthesis.",
    symptoms: [
      "White powdery fungal spots on upper and lower leaf surfaces",
      "Leaves yellow, curl, and die as infection progresses",
      "Reduced fruit size and sugar content"
    ],
    treatment: [
      "Apply sulfur, potassium bicarbonate, or neem oil at first sign of white spots.",
      "Remove and destroy heavily infected leaves."
    ],
    prevention: [
      "Space plants for good air circulation.",
      "Choose mildew-resistant squash varieties.",
      "Water at the base rather than overhead."
    ],
    recommendedFungicides: ["Sulfur", "Potassium Bicarbonate", "Neem Oil"]
  },
  "Strawberry___Leaf_scorch": {
    plant: "Strawberry",
    disease: "Strawberry Leaf Scorch",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by the fungus Diplocarpon earlianum, leaf scorch produces small purple spots that merge into larger scorched-looking blotches.",
    symptoms: [
      "Small purple-red irregular spots on leaves",
      "Spots merge into scorched, blotchy dead tissue",
      "Reduced plant vigor and yield in severe cases"
    ],
    treatment: [
      "Apply captan or myclobutanil fungicide at early symptom onset.",
      "Remove old infected leaves after harvest (renovation)."
    ],
    prevention: [
      "Avoid overhead irrigation.",
      "Space plants adequately for airflow.",
      "Use certified disease-free transplants."
    ],
    recommendedFungicides: ["Captan", "Myclobutanil"]
  },
  "Strawberry___healthy": {
    plant: "Strawberry",
    disease: "Healthy Strawberry Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "Leaves are bright green and trifoliate with no scorch or spotting symptoms.",
    symptoms: ["Bright green trifoliate leaves", "Healthy runner production", "Clean fruit set"],
    treatment: ["No treatment required."],
    prevention: ["Renovate beds after harvest by removing old foliage."]
  },
  "Tomato___Bacterial_spot": {
    plant: "Tomato",
    disease: "Tomato Bacterial Spot",
    isHealthy: false,
    severity: "High",
    description: "Caused by Xanthomonas bacteria, bacterial spot leads to small dark lesions on leaves, stems, and fruit, reducing vigor and marketability.",
    symptoms: [
      "Small (1-3mm) dark brown spots with water-soaked margins",
      "Leaves turn yellow and drop off prematurely",
      "Scabby, slightly raised dark spots on fruit skin"
    ],
    treatment: [
      "Spray copper hydroxide mixed with mancozeb to manage bacterial populations.",
      "Remove infected leaves early when symptoms first appear."
    ],
    prevention: [
      "Use pathogen-free certified seed and disease-resistant transplants.",
      "Avoid overhead sprinkler irrigation."
    ],
    recommendedFungicides: ["Copper Hydroxide + Mancozeb", "Copper Ammonium Complex"]
  },
  "Tomato___Early_blight": {
    plant: "Tomato",
    disease: "Tomato Early Blight",
    isHealthy: false,
    severity: "Moderate",
    description: "Early blight is a common tomato disease caused by the fungus Alternaria solani. It produces target-like dark brown spots on lower leaves first, causing leaf collapse and reduced fruit yield.",
    symptoms: [
      "Concentric ring 'target board' brown spots on older leaves",
      "Yellow halo surrounding brown leaf lesions",
      "Premature dropping of lower leaves"
    ],
    treatment: [
      "Prune and remove infected lower leaves immediately.",
      "Apply copper-based or chlorothalonil fungicide."
    ],
    prevention: [
      "Practice 3-4 year crop rotation with non-solanaceous crops.",
      "Use drip irrigation instead of overhead watering."
    ],
    recommendedFungicides: ["Copper Octanoate", "Chlorothalonil", "Mancozeb"]
  },
  "Tomato___Late_blight": {
    plant: "Tomato",
    disease: "Tomato Late Blight",
    isHealthy: false,
    severity: "Severe",
    description: "Late blight is a destructive water-mold infection caused by Phytophthora infestans. It can destroy entire tomato crops in cool, wet conditions within days.",
    symptoms: [
      "Large, dark water-soaked greasy patches on leaves",
      "White cottony fungal growth on undersides of leaves in humid conditions",
      "Brown firm rot on green and ripe tomato fruits"
    ],
    treatment: [
      "Destroy and discard heavily infected plants immediately (do not compost).",
      "Apply preventive systemic fungicides like copper or metalaxyl upon first detection."
    ],
    prevention: [
      "Plant late blight-resistant cultivars (e.g., Defiant PHR, Iron Lady).",
      "Monitor local agricultural blight warnings during cool rainy spells."
    ],
    recommendedFungicides: ["Fixed Copper", "Mancozeb", "Chlorothalonil"]
  },
  "Tomato___Leaf_Mold": {
    plant: "Tomato",
    disease: "Tomato Leaf Mold",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by the fungus Passalora fulva, leaf mold thrives in high relative humidity (>85%) commonly found in greenhouses and polytunnels.",
    symptoms: [
      "Pale green to yellow spots on upper leaf surfaces",
      "Olive-green to velvet gray mold patches on leaf undersides",
      "Leaves wither and die from base of plant upwards"
    ],
    treatment: [
      "Improve greenhouse ventilation with fans and open ridge vents.",
      "Apply copper fungicides or bio-fungicides."
    ],
    prevention: [
      "Maintain relative humidity below 85%.",
      "Space plants generously and prune suckers regularly."
    ],
    recommendedFungicides: ["Copper Sulfate", "Potassium Bicarbonate"]
  },
  "Tomato___Septoria_leaf_spot": {
    plant: "Tomato",
    disease: "Septoria Leaf Spot",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by Septoria lycopersici, this fungal disease produces many small circular spots with dark borders, usually starting on lower leaves.",
    symptoms: [
      "Numerous small circular spots with dark margins and gray centers",
      "Tiny black fungal fruiting bodies visible in spot centers",
      "Severe leaf yellowing and drop starting from the bottom of the plant"
    ],
    treatment: [
      "Remove and destroy infected lower leaves promptly.",
      "Apply chlorothalonil or copper-based fungicide at first sign of spots."
    ],
    prevention: [
      "Avoid overhead watering and working with wet plants.",
      "Mulch to prevent soil splash onto lower leaves.",
      "Rotate crops away from tomato/potato family."
    ],
    recommendedFungicides: ["Chlorothalonil", "Copper Fungicide", "Mancozeb"]
  },
  "Tomato___Spider_mites Two-spotted_spider_mite": {
    plant: "Tomato",
    disease: "Two-Spotted Spider Mite Infestation",
    isHealthy: false,
    severity: "Moderate",
    description: "Tiny arachnid pests (Tetranychus urticae) that pierce leaf cells and feed on sap, thriving in hot, dry conditions.",
    symptoms: [
      "Fine yellow stippling/speckling on leaves",
      "Fine webbing visible on leaf undersides and between stems",
      "Leaves turn bronze/yellow and dry out in heavy infestations"
    ],
    treatment: [
      "Spray insecticidal soap or horticultural oil, covering leaf undersides thoroughly.",
      "Introduce predatory mites (Phytoseiulus persimilis) as biological control."
    ],
    prevention: [
      "Keep plants adequately watered, since mites thrive in drought-stressed plants.",
      "Regularly hose down foliage to disrupt mite colonies."
    ]
  },
  "Tomato___Target_Spot": {
    plant: "Tomato",
    disease: "Tomato Target Spot",
    isHealthy: false,
    severity: "Moderate",
    description: "Caused by the fungus Corynespora cassiicola, target spot produces concentric ringed lesions similar to early blight and can affect leaves, stems, and fruit.",
    symptoms: [
      "Brown lesions with concentric target-like rings",
      "Lesions can appear on leaves, stems, and fruit",
      "Severe defoliation possible in warm, humid climates"
    ],
    treatment: [
      "Apply chlorothalonil or azoxystrobin fungicide at early symptom onset.",
      "Remove and destroy severely infected plant debris."
    ],
    prevention: [
      "Improve air circulation through proper plant spacing and pruning.",
      "Avoid prolonged leaf wetness."
    ],
    recommendedFungicides: ["Chlorothalonil", "Azoxystrobin", "Mancozeb"]
  },
  "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
    plant: "Tomato",
    disease: "Tomato Yellow Leaf Curl Virus",
    isHealthy: false,
    severity: "Severe",
    description: "A viral disease transmitted by whiteflies that severely stunts growth and reduces fruit yield; there is no chemical cure once a plant is infected.",
    symptoms: [
      "Upward curling and cupping of leaves",
      "Yellowing of leaf margins and interveinal areas",
      "Severe plant stunting and flower drop"
    ],
    treatment: [
      "There is no cure for infected plants; remove and destroy them to prevent spread.",
      "Control whitefly populations with insecticidal soap or reflective mulches."
    ],
    prevention: [
      "Use virus-resistant tomato varieties where available.",
      "Install fine mesh screens/row covers to exclude whiteflies.",
      "Control weeds that host whiteflies near the growing area."
    ]
  },
  "Tomato___Tomato_mosaic_virus": {
    plant: "Tomato",
    disease: "Tomato Mosaic Virus",
    isHealthy: false,
    severity: "High",
    description: "A highly stable and contagious virus that causes mottled leaf discoloration and can spread easily via contaminated hands, tools, or plant contact.",
    symptoms: [
      "Light and dark green mottled ('mosaic') pattern on leaves",
      "Leaf curling, distortion, and stunted growth",
      "Uneven fruit ripening with internal browning possible"
    ],
    treatment: [
      "There is no chemical cure; remove and destroy infected plants immediately.",
      "Disinfect tools and hands with a 10% bleach or trisodium phosphate solution between plants."
    ],
    prevention: [
      "Wash hands thoroughly before handling plants, especially after using tobacco products.",
      "Use certified virus-free seed and resistant varieties."
    ]
  },
  "Tomato___healthy": {
    plant: "Tomato",
    disease: "Healthy Tomato Plant",
    isHealthy: true,
    severity: "Healthy",
    description: "The foliage displays rich green coloration, vigorous growth, and no visible signs of pathogen infection or nutrient deficiency.",
    symptoms: ["Uniform deep green leaves", "Sturdy stem and vigorous shoot growth", "Absence of spots, wilt, or discoloration"],
    treatment: ["No disease treatment required. Maintain balanced organic fertilization.", "Ensure consistent soil moisture."],
    prevention: ["Continue regular irrigation and pruning maintenance.", "Inspect leaves weekly for early pest detection."]
  }
};

export const DEFAULT_DISEASE_FALLBACK: DiseaseDetail = {
  plant: "Unknown Leaf Sample",
  disease: "Uncertain Foliar Anomaly",
  isHealthy: false,
  severity: "Moderate",
  description: "The visual pattern on the leaf indicates potential localized stress, nutrient imbalance, or early stage fungal spot formation.",
  symptoms: [
    "Irregular coloration or spotting on leaf blade",
    "Potential leaf margin chlorosis or minor spotting"
  ],
  treatment: [
    "Isolate the plant from healthy crops as a precaution.",
    "Inspect the underside of leaves with a hand lens for insects or spores.",
    "Ensure good air circulation and avoid wetting leaves when watering.",
    "Upload a closer, brightly lit photo of an individual leaf for re-analysis."
  ],
  prevention: [
    "Maintain clean soil hygiene.",
    "Avoid nitrogen over-fertilization.",
    "Use clean non-contaminated water sources."
  ]
};