export interface UserProfile {
  phone: string;
  fullName: string;
  age: number;
  gender: string;
  createdAt: string;
  otp?: string;
}

export interface EyeValidation {
  isEyeOpen: boolean;
  isFaceAligned: boolean;
  isClear: boolean;
  message_en: string;
  message_te: string;
}

export interface EyeAnalysisMetrics {
  healthyEyeStatus_en: string;
  healthyEyeStatus_te: string;
  eyeRedness_en: string;
  eyeRedness_te: string;
  dryness_en: string;
  dryness_te: string;
  eyeFatigue_en: string;
  eyeFatigue_te: string;
  eyeIrritation_en: string;
  eyeIrritation_te: string;
  wateryEyes_en: string;
  wateryEyes_te: string;
  puffyEyes_en: string;
  puffyEyes_te: string;
  swollenEyelids_en: string;
  swollenEyelids_te: string;
  eyeBrightnessAndClarity_en: string;
  eyeBrightnessAndClarity_te: string;
  faceAlignment_en: string;
  faceAlignment_te: string;
  eyeOpeningValidation_en: string;
  eyeOpeningValidation_te: string;
  imageQualityValidation_en: string;
  imageQualityValidation_te: string;
}

export type EyeDisease =
  | "Dry Eye Syndrome"
  | "Digital Eye Strain (Computer Vision Syndrome)"
  | "Conjunctivitis (Pink Eye)"
  | "Cataract"
  | "Glaucoma (Risk Screening)"
  | "Myopia"
  | "Hyperopia"
  | "Astigmatism (Screening)"
  | "Diabetic Retinopathy"
  | "Age-related Macular Degeneration (AMD)"
  | "Retinal Disease"
  | "Keratitis"
  | "Corneal Ulcer (Visible Cases)"
  | "Eye Allergy"
  | "Blepharitis"
  | "Uveitis (Initial Screening)"
  | "Pterygium"
  | "Subconjunctival Hemorrhage"
  | "Eye Infection"
  | "Eye Redness and Irritation"
  | "Healthy Eye Status";

export interface EyePrediction {
  condition: EyeDisease;
  condition_te: string;
  confidence: number;
  description_en: string;
  description_te: string;
  precautions_en: string[];
  precautions_te: string[];
  diet_en: string[];
  diet_te: string[];
  screenTimeTips_en: string[];
  screenTimeTips_te: string[];
  lifestyleSuggestions_en: string[];
  lifestyleSuggestions_te: string[];
  consultation_en: string;
  consultation_te: string;
  metrics?: EyeAnalysisMetrics;
  // Deep Learning & Machine Learning Ensemble Breakdown
  cnnConfidence?: number;
  cnnCondition?: string;
  cnnCondition_te?: string;
  rfConfidence?: number;
  rfCondition?: string;
  rfCondition_te?: string;
  datasetUsed_en?: string;
  datasetUsed_te?: string;
}

export interface EyeScanReport {
  id: string;
  userPhone: string;
  imageUrl: string; // Base64 or local image URL
  validation: EyeValidation;
  prediction?: EyePrediction;
  createdAt: string;
}

