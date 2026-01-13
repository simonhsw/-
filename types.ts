
export interface UserImage {
  data: string; // base64
  mimeType: string;
}

export interface GenerationResult {
  imageUrl: string;
  prompt: string;
}

export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface HairstyleOption {
  id: string;
  name: string;
  description: string;
  prompt: string;
}
