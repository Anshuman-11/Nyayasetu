
export type Page = 'home' | 'lawyers' | 'chatbot' | 'summarizer' | 'templates' | 'vault' | 'lessons' | 'guides';

export interface Lawyer {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  experience: number;
  fee: string;
  image: string;
}

export interface LegalTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
