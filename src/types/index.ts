export interface Project {
  id: string;
  title: string;
  student: string;
  year: number;
  department: string;
  similarity?: number;
}

export interface Suggestion {
  title: string;
  strengths: string;
  weaknesses: string;
  suggestions: string;
  tech: string;
}

export interface DocMatch {
  id: string;
  title: string;
  similarity: number;
}

export interface DocResult {
  id: string;
  title: string;
  objectives: string;
  similarity: number;
  matches: DocMatch[];
}

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Main: undefined;
};

export type TabParamList = {
  Home: undefined;
  Chat: undefined;
  Dashboard: undefined;
  Profile: undefined;
};
