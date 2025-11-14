export interface Question {
  sentence: string; // The sentence with '___' as a placeholder for the verb.
  verb: string; // The base verb (for context).
  options: string[];
  answer: string;
  rule: string;
  translation: string; // Portuguese translation of the full sentence.
}

export type QuizState = 'rules' | 'in_progress' | 'finished';