export interface Note {
  id: number;
  user_id: number;
  unit_id: number;
  title: string;
  content: string;
  created_at: string;
  keyConcepts?: string;
  key_concepts?: string;
  summary?: string;
  reminders: string;
   date: string; 
}
