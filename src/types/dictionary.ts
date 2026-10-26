// Learner-dictionary entry (layout modelled on Cambridge/Oxford learner dictionaries)
// plus the part those dictionaries lack: real-life context for every sense.

export interface RealLifeSituation {
  setting: string; // e.g. "Workplace risk meetings"
  register: 'formal' | 'neutral' | 'informal' | string;
  why: string; // one sentence: why this word is the natural choice here
  example: string; // realistic sentence someone would actually say or write
}

export interface DialogueLine {
  speaker: string;
  line: string;
}

export interface DictionarySense {
  guide_word: string; // short upper-case signpost, e.g. "REDUCE HARM"
  cefr?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | string;
  grammar?: string; // e.g. "[T]", "[C or U]", "+ to infinitive"
  labels?: string[]; // e.g. ["formal"], ["informal", "UK"]
  definition: string; // learner-dictionary style, in our own words
  examples: string[]; // 2–3 dictionary-style examples
  collocations?: string[];
  real_life: {
    situations: RealLifeSituation[]; // 2–3, most typical first
    dialogue?: DialogueLine[]; // 2–4 short lines
  };
}

export interface DictionaryPosBlock {
  part_of_speech: string; // noun / verb / adjective …
  forms?: string[]; // e.g. ["mitigates", "mitigated", "mitigating"]
  senses: DictionarySense[];
}

export interface CommonMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface DictionaryLookupResult {
  word: string;
  phonetic_uk?: string;
  phonetic_us?: string;
  academic_word_list?: boolean;
  oxford_list?: 'Oxford 3000' | 'Oxford 5000' | string; // core-vocabulary band, if any
  entries: DictionaryPosBlock[];
  word_family?: string[]; // e.g. ["mitigation (n)", "unmitigated (adj)"]
  synonyms?: string[];
  opposites?: string[];
  word_origin?: string;
  common_mistakes?: CommonMistake[];
  ielts_tip?: string;
  links?: { oxford?: string; cambridge?: string };
}
