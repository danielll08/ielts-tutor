export interface DictionaryDefinitionItem {
  sense_number: number;
  cefr?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | string;
  grammar_code?: string; // e.g. [transitive], [T], [C or U]
  definition: string;
  examples: string[];
  collocations?: string[];
}

export interface DictionarySource {
  source_name: 'Oxford Advanced Learner\'s Dictionary' | 'Cambridge Advanced Learner\'s Dictionary' | string;
  official_url: string;
  definitions: DictionaryDefinitionItem[];
}

export interface DictionaryLookupResult {
  word: string;
  phonetic_uk?: string;
  phonetic_us?: string;
  part_of_speech: string;
  academic_word_list?: boolean;
  oxford: DictionarySource;
  cambridge: DictionarySource;
  synonyms?: string[];
}
