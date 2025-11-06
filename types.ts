export type Language = 'en' | 'ar';

export type StoryTheme = 'adventure' | 'learning' | 'fantasy' | 'heroism';

export interface InteractiveWord {
  word: string;
  word_ar: string;
  animation: 'pulse' | 'swirl' | 'wobble' | 'jump';
}

export interface Story {
  id: string;
  imageUrl: string;
  title: string;
  title_ar: string;
  description: string;
  description_ar: string;
  price: number;
  theme: StoryTheme;
  interactiveWords?: InteractiveWord[];
}

export interface PersonalizationData {
  childName: string;
  childAge: number;
  childGender: 'boy' | 'girl';
  dedication?: string;
  heroChoice?: 'hero1' | 'hero2' | 'hero3';
  photoUrl?: string;
  photoPreviewUrl?: string;
}

export interface CartItem {
  story: Story;
  personalization: PersonalizationData;
  id: string; // A unique ID for the cart item, e.g., `${story.id}-${Date.now()}`
}