export interface Pillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
  contextKey: 'VIDRIERAS' | 'LAYOUT' | 'INTRO' | 'CLIENTE';
}

export interface LessonVariation {
  id: string;
  title: string;
  description: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CourseModule {
  title: string;
  content: string; // Markdown supported
  imageDescription: string; // Description of image from original material
  keyTakeaway?: string;
}

export interface CourseContent {
  title: string;
  introduction: string;
  objectives: string[];
  modules: CourseModule[];
  practicalExercise: {
    title: string;
    description: string;
    steps: string[];
  };
  quiz: QuizQuestion[];
  summary: string;
}

export interface GenerationState {
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
}