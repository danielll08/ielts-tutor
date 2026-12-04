export interface SpeakingPrompt {
  id: string;
  question: string;
  audio: string;
  cues?: string[];
  samples: Record<7 | 8 | 9, string>;
}

export interface SpeakingTopic {
  id: string;
  title: string;
  part1: SpeakingPrompt[];
  part2: SpeakingPrompt;
  part3: SpeakingPrompt[];
}
