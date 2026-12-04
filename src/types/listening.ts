export interface ListeningOption {
  id: string;
  text: string;
}

export interface ListeningQuestion {
  number: number;
  prompt: string;
  answers: string[];
  explanation: string;
}

export interface ListeningQuestionGroup {
  type: 'form_completion' | 'multiple_choice' | 'matching' | 'map_labelling' | 'diagram_labelling' | 'sentence_completion';
  instructions: string;
  options?: ListeningOption[];
  diagram?: { src: string; alt: string };
  questions: ListeningQuestion[];
}

export interface ListeningSection {
  title: string;
  context: string;
  audio: string;
  transcript: { speaker: string; text: string }[];
  groups: ListeningQuestionGroup[];
}

export interface ListeningTest {
  id: string;
  title: string;
  sections: [ListeningSection, ListeningSection, ListeningSection, ListeningSection];
}
