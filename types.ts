
export interface TryOnState {
  personImage: string | null;
  garmentImage: string | null;
  resultImage: string | null;
  isProcessing: boolean;
  error: string | null;
}

export enum ViewMode {
  TRY_ON = 'TRY_ON',
  ARCHITECTURE = 'ARCHITECTURE',
  PYTHON_POSE = 'PYTHON_POSE',
  GAN_BACKEND = 'GAN_BACKEND',
  FLASK_API = 'FLASK_API'
}

export enum Language {
  EN = 'EN',
  SI = 'SI'
}
