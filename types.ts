
export enum View {
  HOME = 'home',
  KIDS = 'kids',
  PARENTS = 'parents',
  PARTNERS = 'partners',
  ABOUT = 'about',
  CONTACT = 'contact'
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: 'story' | 'song' | 'lesson';
  duration: string;
}

export interface Activity {
  id: string;
  title: string;
  type: 'quiz' | 'coloring' | 'memory-verse';
  description: string;
  image: string;
}

export interface VerseExplanation {
  verse: string;
  explanation: string;
  simpleLesson: string;
}
