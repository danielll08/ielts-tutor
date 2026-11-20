import type { QuestionType } from '@/types/reading';

export const READING_GUIDE_EXAMPLES: Record<QuestionType, {
  passage: string;
  question: string;
  answer: string;
  explanation: string;
}> = {
  true_false_not_given: {
    passage: 'The library opens on Sundays during July and August.',
    question: 'The library opens on Sundays throughout the year.',
    answer: 'Not Given',
    explanation: 'The summer schedule confirms Sunday opening in two months. The rest of the year is unspecified.',
  },
  yes_no_not_given: {
    passage: 'In my view, cities should make bus services more reliable before making them free.',
    question: 'The writer thinks reducing bus fares should come before improving reliability.',
    answer: 'No',
    explanation: 'The writer gives the opposite priority. The phrase “before making them free” places reliability first.',
  },
  matching_headings: {
    passage: 'The town reduced flooding by planting rain gardens. The gardens also gave butterflies more habitat, but their main purpose was to slow stormwater.',
    question: 'Which heading fits better: “A way to manage rainwater” or “New habitat for butterflies”?',
    answer: 'A way to manage rainwater',
    explanation: 'Flooding and stormwater frame the paragraph. The butterfly habitat is a secondary benefit.',
  },
  matching_information: {
    passage: 'A · Solar panels were installed in June. B · Staff checked output every week. C · The school used the savings to replace old heaters.',
    question: 'Which paragraph explains how the money saved was spent?',
    answer: 'C',
    explanation: 'The spending detail is in “used the savings to replace old heaters”. The question asks for a detail, so the main topic of the entire passage is irrelevant.',
  },
  matching_features: {
    passage: 'Lopez measured pedestrian traffic at weekends. Rahman investigated how brighter lighting changed the evening route. Chen compared weekly transport costs.',
    question: 'Who studied how lighting affects where people walk?',
    answer: 'Rahman',
    explanation: '“Brighter lighting changed the evening route” expresses the effect of lighting on the route. Lopez counted pedestrians without studying that effect.',
  },
  multiple_choice: {
    passage: 'The team delayed publication until its findings had been checked by a second laboratory.',
    question: 'Why did the team delay publication? A · To collect more funding. B · To verify its findings.',
    answer: 'B · To verify its findings',
    explanation: 'A second laboratory checking the findings is verification. The passage gives no funding reason.',
  },
  multiple_choice_multi: {
    passage: 'The garden supplied vegetables for the canteen and gave pupils a place to observe insects. It remained closed on weekends.',
    question: 'Choose two benefits: A · Food for the canteen. B · A weekend venue. C · A place to observe insects.',
    answer: 'A and C',
    explanation: 'Both benefits are stated. The weekend detail describes a restriction.',
  },
  fill_in_blank: {
    passage: 'The team stored the specimens in sealed jars to prevent contamination.',
    question: 'The specimens were kept in ___. Use no more than two words from the passage.',
    answer: 'sealed jars',
    explanation: '“Kept” paraphrases “stored”. Copy the two words after “in” and check that they fit the sentence.',
  },
};
