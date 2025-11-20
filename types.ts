import { ReactNode } from 'react';

export type SectionId = 
  | 'identity' 
  | 'concept' 
  | 'construction' 
  | 'protection' 
  | 'colors' 
  | 'typography' 
  | 'uses' 
  | 'applications';

export interface SectionData {
  id: SectionId;
  title: string;
  subtitle: string;
  content: ReactNode;
}

export interface ToastState {
  show: boolean;
  message: string;
}

export interface LightboxState {
  show: boolean;
  imageSrc: string;
}