import { Note } from "./note.model";

export interface Course {
  id: number;
  userId?: number;
  name: string;
  instructor: string;
  description?: string;
  properties?: any[];
  // otros campos si los necesitas
}

export interface Unit {
  id: number;
  courseId: number;
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  status: 'not_started' | 'in_progress' | 'completed';
  notes?: Note[];
  createdAt: Date;
  updatedAt: Date;
  
}

// El modelo Note real está en note.model.ts, elimina o ignora esta definición duplicada