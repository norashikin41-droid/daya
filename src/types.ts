export enum GameStatus {
  MENU = 'MENU',
  STORY = 'STORY',
  PLAYING = 'PLAYING',
  QUIZ = 'QUIZ',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  topic: string;
}

export interface Level {
  id: number;
  title: string;
  focus: string[];
  questions: Question[];
  minScore: number;
}

export interface GameState {
  status: GameStatus;
  currentLevel: number;
  score: number;
  lives: number;
  correctAnswers: number;
  totalQuestionsAsked: number;
  points: number;
}
