import { QuestionType } from '@/types/reading';

export interface ReadingStrategy {
  type: QuestionType;
  name: string;
  summary: string;
  steps: string[];
  checklist?: string[]; // what to compare between the statement and the passage
  traps: string[];
  timeTip: string;
}

export interface CoreMethod {
  name: string;
  summary: string;
  steps: { title: string; detail: string }[];
  questionFamilies: string[];
}

export const READING_STRATEGIES: ReadingStrategy[] = [
  {
    type: 'true_false_not_given',
    name: 'True / False / Not Given',
    summary: 'Decide whether each statement matches factual information in the passage.',
    steps: [
      'Underline the keywords in the statement, especially names, numbers and qualifiers (all, some, always, only).',
      'Scan for the names or numbers first — they are rarely paraphrased — then read the surrounding sentences closely.',
      'Compare meaning, not words: TRUE if the passage says the same thing, FALSE if it says the opposite.',
      'Choose NOT GIVEN when the passage simply does not say — do not use your own knowledge.',
      'Find the part of the passage about the same idea, not just the same words.',
    ],
    checklist: ['Subject — who/what', 'Time', 'Condition', 'Degree / quantity (all, some, only, always, never)', 'Cause', 'Result'],
    traps: [
      'Qualifier swaps: "rarely needed" in the passage vs "never needed" in the statement is FALSE.',
      'Statements that are true in real life but never mentioned are NOT GIVEN.',
      'Answers follow the order of the passage, so a missing answer is usually between its neighbours.',
      'The statement adds a cause, condition or detail the passage never states → NOT GIVEN.',
    ],
    timeTip: 'Spend no more than about a minute per statement; mark and move on if stuck.',
  },
  {
    type: 'yes_no_not_given',
    name: 'Yes / No / Not Given',
    summary: 'Decide whether each statement agrees with the writer’s opinions or claims.',
    steps: [
      'Recognise that you are judging the writer’s view, not just facts.',
      'Look for opinion language: argue, suggest, believe, it is clear that, misleading, surprisingly.',
      'YES if the writer holds that view, NO if the writer rejects it, NOT GIVEN if the writer gives no view.',
    ],
    checklist: ['Subject — who/what', 'Time', 'Condition', 'Degree / quantity (all, some, only, always, never)', 'Cause', 'Result'],
    traps: [
      '"Not X but Y" structures: the writer rejects X, so a statement claiming X is NO.',
      'Views of other people quoted in the passage are not automatically the writer’s view.',
      'Modal verbs matter: "could provide" is a possibility, not a claim that it already happens.',
      'Turning a trend the writer mentions into a certain conclusion, or filling gaps with real-world knowledge.',
    ],
    timeTip: 'These usually appear in Passage 3; allow slightly more time per statement.',
  },
  {
    type: 'multiple_choice',
    name: 'Multiple Choice',
    summary: 'Choose the option that matches the passage for each question.',
    steps: [
      'Read the question stem first and predict the answer before looking at the options.',
      'Locate the relevant part of the passage using the stem’s keywords.',
      'Eliminate options one by one: each wrong option is usually wrong for a specific reason.',
      'Decide what the question wants: main idea, reason, opinion or a specific detail.',
      'Explain to yourself why each option is right or wrong; commit only when you can point to evidence.',
    ],
    traps: [
      'Options that use exact words from the passage are often distractors.',
      'Options can be true in the passage but not answer the question asked.',
      '"Purpose" questions ask why the writer mentions something, not what it is.',
      'Right topic but wrong on a key detail.',
      'Over-generalising, or inferring beyond what the passage supports.',
    ],
    timeTip: 'Stems follow passage order; a quick scan of all stems first saves time.',
  },
  {
    type: 'multiple_choice_multi',
    name: 'Multiple Choice (Choose TWO)',
    summary: 'Choose two (or three) correct options from a longer list.',
    steps: [
      'Check exactly how many letters are required.',
      'Find the section of the passage the question covers; the correct options are often close together.',
      'Verify each chosen option against a specific sentence.',
    ],
    traps: [
      'Options that are partly correct — one detail wrong makes the whole option wrong.',
      'Two answers can come from different paragraphs; do not stop after the first.',
    ],
    timeTip: 'Treat each correct letter as a separate mark — never leave one blank.',
  },
  {
    type: 'matching_headings',
    name: 'Matching Headings',
    summary: 'Choose the heading that best summarises the main idea of each paragraph.',
    steps: [
      'Read the paragraph’s first and last sentences to find its main idea.',
      'Summarise the paragraph in a few of your own words before reading the headings.',
      'Match your summary to a heading, then cross the heading out.',
      'Separate the main point from examples, figures and supporting detail.',
      'Pick the heading that covers the whole paragraph, not just one part of it.',
    ],
    traps: [
      'Headings that match a single detail or example rather than the whole paragraph.',
      'Headings that repeat a word from the paragraph but change the idea.',
      'There are always more headings than paragraphs.',
    ],
    timeTip: 'Do this type first if it appears — it gives you a map of the whole passage.',
  },
  {
    type: 'matching_information',
    name: 'Matching Information',
    summary: 'Find which paragraph contains a specific piece of information.',
    steps: [
      'Identify the type of information asked for: a reason, an example, a comparison, a description.',
      'Skim each paragraph quickly and note what kind of information it contains.',
      'Questions are not in passage order, so work through the easiest ones first.',
      'Reduce the statement to its core idea and predict how the passage might paraphrase it.',
      'Check the paragraph really contains that information, not just the same topic.',
    ],
    traps: [
      'A paragraph can be used more than once, and some paragraphs may not be used.',
      'The information is often a small detail inside a paragraph, not its main idea.',
      'Scanning only for keywords — the passage usually paraphrases strongly.',
    ],
    timeTip: 'Leave this type until after the in-order question types in the same passage.',
  },
  {
    type: 'matching_features',
    name: 'Matching Features',
    summary: 'Match statements to people, studies, dates or places listed in a box.',
    steps: [
      'Scan the passage and underline every name from the list so you can find them quickly.',
      'Read the sentences around each name and compare with the statements.',
      'Paraphrase is common — match the idea, not the exact words.',
    ],
    traps: [
      'A name may appear in several places; check all of them.',
      'Options can be used more than once, so do not cross them out.',
    ],
    timeTip: 'Underlining names first takes 30 seconds and saves several minutes.',
  },
  {
    type: 'fill_in_blank',
    name: 'Summary / Sentence Completion',
    summary: 'Complete a summary or sentences with words taken from the passage.',
    steps: [
      'Check the word limit (e.g. ONE WORD ONLY, NO MORE THAN TWO WORDS).',
      'Predict the type of word needed: noun, verb, adjective, number.',
      'Locate the section of the passage the summary covers; answers usually come in order.',
      'Copy the word exactly as it appears in the passage, with correct spelling.',
    ],
    traps: [
      'Going over the word limit makes the answer wrong even if the idea is right.',
      'Singular vs plural: check whether the blank needs an "s".',
      'Words that fit grammatically but change the meaning of the summary.',
    ],
    timeTip: 'Read the whole summary first — the title tells you where to look.',
  },
];

export const READING_CORE_METHOD: CoreMethod = {
  name: 'Linearthinking: read for structure',
  summary: 'Read each paragraph for its main clause and the connections between sentences, so you understand the structure before you answer.',
  steps: [
    {
      title: 'Simplify',
      detail: 'Split each sentence into its main clause and supporting parts; read the main part carefully and skim the extras.',
    },
    {
      title: 'Read connections',
      detail: 'Follow how sentences link (contrast, cause, example, conclusion) to build the main idea of the paragraph.',
    },
  ],
  questionFamilies: [
    'Detail questions — locate one specific fact (scan, then read closely)',
    'Main-idea questions — understand what a whole paragraph is about (headings, summary)',
  ],
};

export const READING_GENERAL_TIPS: string[] = [
  'About 20 minutes per passage, including 3–4 minutes to transfer answers.',
  'Work Passage 1 → 3 in order and set a time limit per passage.',
  'If you get stuck, skip the question and come back to it.',
  'Never leave a blank — there is no penalty for a wrong answer.',
  'Read the instructions and word limits carefully.',
  'Never use your background knowledge; answer only from the passage.',
  'In practice, go slow and review why each mistake happened.',
  'Learn synonyms, because the test paraphrases heavily.',
];

export interface WritingGuide {
  title: string;
  subtitle: string;
  structure: { label: string; detail: string }[];
  tips: string[];
}

export const WRITING_GUIDES: WritingGuide[] = [
  {
    title: 'Task 1 Academic',
    subtitle: 'Report on a chart, graph, table, map or process — 150+ words, about 20 minutes',
    structure: [
      { label: 'Introduction', detail: 'Paraphrase the task: what the visual shows, where and when.' },
      { label: 'Overview', detail: 'Two or three main trends or the biggest differences — no numbers needed.' },
      { label: 'Body 1', detail: 'Key details for the first group of data, with accurate figures.' },
      { label: 'Body 2', detail: 'Key details for the second group, with comparisons.' },
    ],
    tips: [
      'The overview is essential for Task Achievement above Band 6.',
      'Select and compare — do not describe every single number.',
      'Use a range of comparison language: twice as high as, a marginal rise, peaked at.',
    ],
  },
  {
    title: 'Task 1 General Training',
    subtitle: 'A letter (formal, semi-formal or informal) — 150+ words, about 20 minutes',
    structure: [
      { label: 'Opening', detail: 'Greeting and the reason for writing.' },
      { label: 'Bullet 1–3', detail: 'One paragraph for each bullet point in the task.' },
      { label: 'Closing', detail: 'What you expect next, then a suitable sign-off.' },
    ],
    tips: [
      'Match the tone to the reader: formal for a manager, informal for a friend.',
      'Cover every bullet point fully — missing one limits your score.',
    ],
  },
  {
    title: 'Task 2 Essay',
    subtitle: 'Discuss, argue or solve a problem — 250+ words, about 40 minutes',
    structure: [
      { label: 'Introduction', detail: 'Paraphrase the question and give a clear position or outline.' },
      { label: 'Body 1', detail: 'One main idea, explained and supported with an example.' },
      { label: 'Body 2', detail: 'A second main idea, or the opposing view, developed in the same way.' },
      { label: 'Conclusion', detail: 'Restate your position — no new ideas.' },
    ],
    tips: [
      'Answer every part of the question; "discuss both views and give your opinion" has three parts.',
      'Plan for five minutes before writing — it improves coherence more than any linking word.',
      'Task 2 is worth twice as much as Task 1, so give it more time.',
    ],
  },
];

export const WRITING_CRITERIA = [
  { name: 'Task Achievement / Response', detail: 'How fully and relevantly you answer the task, with a clear position or overview.' },
  { name: 'Coherence & Cohesion', detail: 'Logical paragraphing and natural linking between ideas.' },
  { name: 'Lexical Resource', detail: 'Range and accuracy of vocabulary, including collocation and spelling.' },
  { name: 'Grammatical Range & Accuracy', detail: 'A mix of complex structures with few errors.' },
];

export const EXAM_DAY_TIPS = [
  'Bring the same ID you used to register and arrive early.',
  'In Reading, transfer or check answers as you go — there is no extra transfer time on computer.',
  'Never leave an answer blank: there is no penalty for wrong answers.',
  'Watch the word limits in completion questions and the word counts in Writing.',
  'If a question takes too long, flag it and come back later.',
];
