import { ReadingPassage } from '@/types/reading';
import { MORE_READING_PASSAGES } from './moreReading';
import { MORE_READING_PASSAGES_2 } from './moreReading2';

export const DEFAULT_READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'rd-flower-power',
    imageUrl: '/images/library/flower-power.webp',
    imageAlt: 'Red poppies and wildflowers in a sunlit meadow',
    title: 'Flower Power',
    subtitle: 'IELTS Recent Actual Test 2026 Q1 - Test 5 Passage 3',
    topic: 'Evolutionary Psychology & Botany',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 860,
    takesCount: 3840,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Why do we give people flowers? To offer condolence to those who are grieving. To celebrate. To woo. To ask for forgiveness. We all know intuitvely that there is something psychologically powerful about giving flowers; in fact, few objects provoke such a universal emotional response. In the US alone, the flower industry is now worth about $5bn a year - which suggests that, at the very least, they service a compelling human need.'
      },
      {
        label: 'B',
        text: 'Recent studies at the Department of Psychology at Rutgers State University of New Jersey investigated claims that flowers are unique among living organisms in their ability to induce profound changes in our emotional state. As the first part of their research, the Rutgers team visited 150 women in their homes. Each was presented with a variety of gifts such as flowers, fruit or sweets. The women were unaware that the study was about the effect of the flowers on their emotions. They were told that it was a study about their daily moods, and that they would receive a gift in return for taking part. Following the presentation of the gift, those receiving flowers were assessed as displaying a much more positive mood than those who got other gifts, and this effect lasted for several days. After receiving flowers, they were also more willing to answer questions concerning their social circle and intimate conversations with friends and family. The results suggest that flowers influence our secondary socio-emotional behaviours, as well as having a strong effect on our immediate emotional expression.'
      },
      {
        label: 'C',
        text: 'In the second study, the psychologists observed participants being handed single flowers, or alternative gifts, in a constrained and stressful situation - inside an elevator. Contrary to predictions regarding gender differences, both men and women presented with flowers were more likely to smile, to stand closer and to initiate conversation. Several subjects who were given the alternative gift then learnt that flowers were also being handed out, and returned to the elevator and demanded a flower. The scientists used elevators for this study precisely because the most typical behaviour in sparsely occupied elevators is for people to retreat to opposite corners. The subjects who received flowers, however, closed up that space to a considerable extent - indicating that the flowers not only induced a strong positive mood, but brought a significant affiliation among people who had never previously met.'
      },
      {
        label: 'D',
        text: 'The third study involved regularly sending flowers to a selected sample of men and women. The researchers found not only a profound elevation of mood, but also reliable improvements in other measures of cognitive function, like memory. In this series of experiments, some participants produced such extraordinary emotional displays that the psychologists were totally unprepared for them. Subjects gave spontaneous hugs and kisses to the people who delivered the flowers, and sent invitations to the psychologists to come to their homes for refreshments.'
      },
      {
        label: 'E',
        text: 'Various evolutionary hypotheses attempt to explain the remarkably powerful psychological effect of flowers. One is that our aesthetic preferences for fertile locations and growing things stem from prehistory, when these clues in our environment could mean the difference between starvation and survival. We may have become hardwired to respond positively to flowers because for early man, finding them in a particular location predicted future food supplies and possibly a better place to rear children. Yet the flaw in this argument is that the showy flowers which humans seem to find most visually attractive are generally found on those plants which yield no edible products.'
      },
      {
        label: 'F',
        text: 'The Rutgers psychologists’ findings show that the various physical attributes of flowers combine to directly affect our emotions through multi-channel interactions. We have evolved preferences for the particular colours, textures, patterned symmetries and specific floral odours which influence our moods. Indeed, previous research has established that popular perfumes, which often have a floral ‘top-note’, will actually reduce depression. The origins of these inclinations may well be as the evolutionary theories suggest: the patterned symmetries of flowers can be detected easily as a recognisable signal within a wide variety of visual arrays, and a response to certain colour tones is important in finding ripe fruit against a leafy background. But, claim the Rutgers team, these preferences have long been separated from their primary evolutionary use, and become rewarding to us more generally. Thus plants with preferred colours, shapes and odours - despite having no other products - would therefore be protected and dispersed.'
      },
      {
        label: 'G',
        text: 'The Rutgers study suggests that flowers may have actually evolved to exploit their peculiar impact on humans. The team\'s theory proposes a plant-human co-evolution, or even domestication, based on the intense emotional rewards that flowers provide. The idea that flowering plants, with no known food or other basic survival value to man, have co-evolved with us by exploiting an emotional niche instead, is very much like the scenario presented for the evolution of dogs. Flowers may be the plant equivalent of ‘companion animals’. If this is true, then there is a very real sense in which, when you next give flowers, they are using you just as much as you are using them.'
      }
    ],
    vocabularyList: [
      {
        term: 'condolence',
        partOfSpeech: 'noun',
        phonetic: '/kənˈdəʊ.ləns/',
        definition: 'An expression of sympathy and sadness to someone who is grieving the death of a close person.',
        contextSentence: 'Why do we give people flowers? To offer condolence to those who are grieving.'
      },
      {
        term: 'intuitively',
        partOfSpeech: 'adverb',
        phonetic: '/ɪnˈtjuː.ɪ.tɪv.li/',
        definition: 'In a way that is based on feelings rather than conscious reasoning or facts.',
        contextSentence: 'We all know intuitively that there is something psychologically powerful about giving flowers.'
      },
      {
        term: 'compelling',
        partOfSpeech: 'adjective',
        phonetic: '/kəmˈpel.ɪŋ/',
        definition: 'Evoking interest, attention, or conviction in an irresistible and undeniable way.',
        contextSentence: 'The flower industry suggests that they service a compelling human need.'
      },
      {
        term: 'profound',
        partOfSpeech: 'adjective',
        phonetic: '/prəˈfaʊnd/',
        definition: 'Extremely deep, far-reaching, or intense in emotional and psychological impact.',
        contextSentence: 'Flowers are unique in their ability to induce profound changes in our emotional state.'
      },
      {
        term: 'constrained',
        partOfSpeech: 'adjective',
        phonetic: '/kənˈstreɪnd/',
        definition: 'Restricted, tight, or stressful due to physical limitations or unnatural boundaries.',
        contextSentence: 'The psychologists observed participants in a constrained and stressful situation - inside an elevator.'
      },
      {
        term: 'affiliation',
        partOfSpeech: 'noun',
        phonetic: '/əˌfɪl.iˈeɪ.ʃən/',
        definition: 'A close connection, mutual feeling of warmth, or social bonding among people.',
        contextSentence: 'Flowers brought a significant affiliation among people who had never previously met.'
      },
      {
        term: 'hardwired',
        partOfSpeech: 'adjective',
        phonetic: '/ˌhɑːdˈwaɪəd/',
        definition: 'Genetically or biologically predetermined through evolutionary processes.',
        contextSentence: 'We may have become hardwired to respond positively to flowers.'
      },
      {
        term: 'symmetries',
        partOfSpeech: 'noun (plural)',
        phonetic: '/ˈsɪm.ə.triz/',
        definition: 'Balanced geometric proportions and balanced arrangements in natural visual forms.',
        contextSentence: 'We have evolved preferences for patterned symmetries and specific floral odours.'
      },
      {
        term: 'co-evolution',
        partOfSpeech: 'noun',
        phonetic: '/ˌkəʊ.ev.əˈluː.ʃən/',
        definition: 'The process whereby two interacting species influence each other\'s evolution over time.',
        contextSentence: 'The team\'s theory proposes a plant-human co-evolution based on emotional rewards.'
      },
      {
        term: 'companion animals',
        partOfSpeech: 'noun phrase',
        phonetic: '/kəmˈpæn.jən ˈæn.ɪ.məlz/',
        definition: 'Domesticated pets kept primarily for companionship, emotional comfort, and bonding.',
        contextSentence: 'Flowers may be the plant equivalent of companion animals.'
      }
    ],
    questionGroups: [
      {
        instructions: 'The Reading Passage has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.',
        type: 'matching_headings',
        groupTitle: 'Questions 1–7: Matching Headings',
        optionsPool: [
          { key: 'i', label: 'i. A negative reaction to receiving flowers' },
          { key: 'ii', label: 'ii. Some surprisingly strong responses to flowers' },
          { key: 'iii', label: 'iii. A mutually beneficial relationship?' },
          { key: 'iv', label: 'iv. Becoming more open about personal matters' },
          { key: 'v', label: 'v. Some common social functions of flowers' },
          { key: 'vi', label: 'vi. Sensory appeal versus practical purpose of flowers' },
          { key: 'vii', label: 'vii. Bridging the gap between strangers in an enclosed space' },
          { key: 'viii', label: 'viii. An imperfect theory' }
        ],
        questions: [
          {
            id: 'fp-q1',
            questionNumber: 1,
            type: 'matching_headings',
            prompt: 'Paragraph A',
            correctAnswer: 'v. Some common social functions of flowers',
            acceptableAnswers: ['v', 'v.', 'Some common social functions of flowers', 'v. Some common social functions of flowers'],
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Why do we give people flowers? To offer condolence to those who are grieving. To celebrate. To woo. To ask for forgiveness.',
            explanation: 'Paragraph A opens with four ubiquitous social reasons humans give flowers (grief, celebration, courtship, apology) and notes the $5bn market that services this compelling social need.',
            linearThinking: {
              analyzePredict: 'Heading must capture the everyday social occasions and cultural roles of giving flowers.',
              locateSentence: 'Paragraph A: "Why do we give people flowers? To offer condolence... To celebrate. To woo. To ask for forgiveness."',
              coreIdeaConnection: 'The catalog of occasions illustrates everyday social customs and rituals in human interaction.',
              paraphrasePairs: [
                { passageText: 'To offer condolence... celebrate... woo... ask for forgiveness', questionText: 'Common social functions' }
              ],
              distractorAnalysis: 'No negative responses are mentioned here, eliminating heading 0.'
            }
          },
          {
            id: 'fp-q2',
            questionNumber: 2,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'iv. Becoming more open about personal matters',
            acceptableAnswers: ['iv', 'iv.', 'Becoming more open about personal matters', 'iv. Becoming more open about personal matters'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'After receiving flowers, they were also more willing to answer questions concerning their social circle and intimate conversations with friends and family.',
            explanation: 'Paragraph B highlights that women who received flowers became more candid and willing to share details of intimate personal conversations.',
            linearThinking: {
              analyzePredict: 'Look for the behavioral change where participants disclose private relationships.',
              locateSentence: 'Paragraph B: "...more willing to answer questions concerning their social circle and intimate conversations with friends and family."',
              coreIdeaConnection: 'Willingness to answer intimate questions directly equates to becoming open about private/personal matters.',
              paraphrasePairs: [
                { passageText: 'more willing to answer questions concerning intimate conversations', questionText: 'Becoming more open about personal matters' }
              ],
              distractorAnalysis: 'Although positive mood is noted, the primary new finding in the final sentences is secondary socio-emotional disclosure.'
            }
          },
          {
            id: 'fp-q3',
            questionNumber: 3,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'vii. Bridging the gap between strangers in an enclosed space',
            acceptableAnswers: ['vii', 'vii.', 'Bridging the gap between strangers in an enclosed space', 'vii. Bridging the gap between strangers in an enclosed space'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The scientists used elevators for this study precisely because the most typical behaviour in sparsely occupied elevators is for people to retreat to opposite corners. The subjects who received flowers, however, closed up that space...',
            explanation: 'Paragraph C describes testing people inside an elevator (an enclosed space), where receiving a flower caused unacquainted individuals to converse and move closer together.',
            linearThinking: {
              analyzePredict: 'Search for social connection formed in a restricted physical environment.',
              locateSentence: 'Paragraph C: "...inside an elevator... people to retreat to opposite corners. The subjects who received flowers, however, closed up that space... affiliation among people who had never previously met."',
              coreIdeaConnection: 'Elevator = enclosed space; people who had never previously met = strangers; closing up that space = bridging the gap.',
              paraphrasePairs: [
                { passageText: 'inside an elevator', questionText: 'in an enclosed space' },
                { passageText: 'people who had never previously met', questionText: 'strangers' },
                { passageText: 'closed up that space', questionText: 'Bridging the gap' }
              ],
              distractorAnalysis: 'Gender differences were secondary and disproven in the elevator, not the overarching theme.'
            }
          },
          {
            id: 'fp-q4',
            questionNumber: 4,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'ii. Some surprisingly strong responses to flowers',
            acceptableAnswers: ['ii', 'ii.', 'Some surprisingly strong responses to flowers', 'ii. Some surprisingly strong responses to flowers'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'In this series of experiments, some participants produced such extraordinary emotional displays that the psychologists were totally unprepared for them.',
            explanation: 'Paragraph D highlights that recipients reacted with unexpected intensity (hugs, kisses, home invitations), catching researchers totally off-guard.',
            linearThinking: {
              analyzePredict: 'Look for extreme or unanticipated emotional reactions.',
              locateSentence: 'Paragraph D: "...participants produced such extraordinary emotional displays that the psychologists were totally unprepared for them."',
              coreIdeaConnection: 'Extraordinary emotional displays unprepared for = surprisingly strong responses.',
              paraphrasePairs: [
                { passageText: 'extraordinary emotional displays', questionText: 'strong responses' },
                { passageText: 'totally unprepared for them', questionText: 'surprisingly' }
              ],
              distractorAnalysis: 'Cognitive function and memory are mentioned in passing, but the emotional hugs and kisses form the dominant climax of Paragraph D.'
            }
          },
          {
            id: 'fp-q5',
            questionNumber: 5,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'viii. An imperfect theory',
            acceptableAnswers: ['viii', 'viii.', 'An imperfect theory', 'viii. An imperfect theory'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Yet the flaw in this argument is that the showy flowers which humans seem to find most visually attractive are generally found on those plants which yield no edible products.',
            explanation: 'Paragraph E presents an evolutionary hypothesis regarding prehistoric food prediction, and immediately concludes by exposing its fatal flaw.',
            linearThinking: {
              analyzePredict: 'Identify an explanation accompanied by a major caveat, contradiction, or weakness.',
              locateSentence: 'Paragraph E: "Various evolutionary hypotheses attempt to explain... Yet the flaw in this argument is..."',
              coreIdeaConnection: 'A proposed argument containing an admitted "flaw" is precisely an "imperfect theory".',
              paraphrasePairs: [
                { passageText: 'the flaw in this argument', questionText: 'An imperfect theory' }
              ],
              distractorAnalysis: 'The theory attempts to explain appeal, but because it breaks down upon scrutiny, "imperfect theory" is the precise characterization.'
            }
          },
          {
            id: 'fp-q6',
            questionNumber: 6,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'vi. Sensory appeal versus practical purpose of flowers',
            acceptableAnswers: ['vi', 'vi.', 'Sensory appeal versus practical purpose of flowers', 'vi. Sensory appeal versus practical purpose of flowers'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'But, claim the Rutgers team, these preferences have long been separated from their primary evolutionary use, and become rewarding to us more generally.',
            explanation: 'Paragraph F contrasts the sensory appeal (colours, odours, symmetry) with the historical evolutionary purpose that has now been decoupled from practical utility.',
            linearThinking: {
              analyzePredict: 'Look for visual/scent attraction contrasted against utilitarian or reproductive survival functions.',
              locateSentence: 'Paragraph F: "...preferences for colours, textures, patterned symmetries and specific floral odours... separated from their primary evolutionary use..."',
              coreIdeaConnection: 'Physical attributes (colours, scents) = sensory appeal; primary evolutionary use = practical purpose.',
              paraphrasePairs: [
                { passageText: 'colours, textures, floral odours', questionText: 'Sensory appeal' },
                { passageText: 'primary evolutionary use', questionText: 'practical purpose' }
              ],
              distractorAnalysis: 'Perfume research is simply one secondary supporting illustration of floral top-notes.'
            }
          },
          {
            id: 'fp-q7',
            questionNumber: 7,
            type: 'matching_headings',
            prompt: 'Paragraph G',
            correctAnswer: 'iii. A mutually beneficial relationship?',
            acceptableAnswers: ['iii', 'iii.', 'A mutually beneficial relationship?', 'iii. A mutually beneficial relationship?'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The team\'s theory proposes a plant-human co-evolution, or even domestication, based on the intense emotional rewards that flowers provide... when you next give flowers, they are using you just as much as you are using them.',
            explanation: 'Paragraph G examines plant-human co-evolution where both humans (emotional satisfaction) and flowers (care and propagation) benefit mutually.',
            linearThinking: {
              analyzePredict: 'Identify reciprocal advantage between two organisms (symbiosis/co-evolution).',
              locateSentence: 'Paragraph G: "...co-evolution... they are using you just as much as you are using them."',
              coreIdeaConnection: 'Mutual usage and co-evolutionary rewards constitute a mutually beneficial relationship.',
              paraphrasePairs: [
                { passageText: 'plant-human co-evolution... using you just as much as you are using them', questionText: 'A mutually beneficial relationship?' }
              ],
              distractorAnalysis: 'The companion animal comparison is an analogy supporting the mutual benefit thesis.'
            }
          }
        ]
      },
      {
        instructions: 'Look at the following statements (Questions 8–11) and the list of studies below. Match each statement with the correct study, A, B or C. You may use any letter more than once.',
        type: 'matching_features',
        groupTitle: 'Questions 8–11: Matching Features (Studies)',
        optionsPool: [
          { key: 'the first study', label: 'the first study (home visits to 150 women)' },
          { key: 'the second study', label: 'the second study (elevator interactions)' },
          { key: 'the third study', label: 'the third study (regular delivery to men & women)' }
        ],
        questions: [
          {
            id: 'fp-q8',
            questionNumber: 8,
            type: 'matching_features',
            prompt: 'The study focused on participants’ short-term reaction to receiving flowers.',
            correctAnswer: 'the second study',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In the second study, the psychologists observed participants being handed single flowers, or alternative gifts, in a constrained and stressful situation - inside an elevator. Contrary to predictions regarding gender differences, both men and women presented with flowers were more likely to smile, to stand closer and to initiate conversation.',
            explanation: 'The second study investigated immediate, real-time interpersonal reactions inside an elevator as participants were handed flowers.',
            linearThinking: {
              analyzePredict: 'Target a study monitoring instantaneous physical and social reactions upon receiving a gift.',
              locateSentence: 'Paragraph C: "...observed participants being handed single flowers... were more likely to smile, to stand closer and to initiate conversation."',
              coreIdeaConnection: 'Observing behavior in an elevator during gift exchange isolates immediate short-term reaction.',
              paraphrasePairs: [
                { passageText: 'observed participants being handed... more likely to smile', questionText: 'focused on participants’ short-term reaction' }
              ],
              distractorAnalysis: 'The first study noted effects lasting several days, disqualifying it as exclusively short-term.'
            }
          },
          {
            id: 'fp-q9',
            questionNumber: 9,
            type: 'matching_features',
            prompt: 'Participants were deliberately misled as to the aim of the study.',
            correctAnswer: 'the first study',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The women were unaware that the study was about the effect of the flowers on their emotions. They were told that it was a study about their daily moods, and that they would receive a gift in return for taking part.',
            explanation: 'In the first study, participants were told the experiment concerned daily moods, concealing the true focus on flowers.',
            linearThinking: {
              analyzePredict: 'Find where researchers used deception or omitted the actual objective.',
              locateSentence: 'Paragraph B: "The women were unaware that the study was about the effect of the flowers on their emotions. They were told that it was a study about their daily moods..."',
              coreIdeaConnection: 'Told one purpose while studying another is the definition of being deliberately misled.',
              paraphrasePairs: [
                { passageText: 'women were unaware... told that it was a study about daily moods', questionText: 'deliberately misled as to the aim' }
              ],
              distractorAnalysis: 'No deception protocol is mentioned in studies 2 or 3.'
            }
          },
          {
            id: 'fp-q10',
            questionNumber: 10,
            type: 'matching_features',
            prompt: 'Receiving flowers had a notable effect on participants’ mental capacities.',
            correctAnswer: 'the third study',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The researchers found not only a profound elevation of mood, but also reliable improvements in other measures of cognitive function, like memory.',
            explanation: 'The third study reported significant boosts in cognitive measures such as memory retention.',
            linearThinking: {
              analyzePredict: 'Identify neurological or cognitive performance enhancement (brain function, memory).',
              locateSentence: 'Paragraph D: "...reliable improvements in other measures of cognitive function, like memory."',
              coreIdeaConnection: 'Cognitive function, like memory = mental capacities; reliable improvements = notable effect.',
              paraphrasePairs: [
                { passageText: 'improvements in other measures of cognitive function, like memory', questionText: 'notable effect on participants’ mental capacities' }
              ],
              distractorAnalysis: 'Mood changes occurred in all studies, but cognitive function/mental capacity was measured and enhanced only in the third study.'
            }
          },
          {
            id: 'fp-q11',
            questionNumber: 11,
            type: 'matching_features',
            prompt: 'Male and female responses were more uniform than expected.',
            correctAnswer: 'the second study',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Contrary to predictions regarding gender differences, both men and women presented with flowers were more likely to smile, to stand closer and to initiate conversation.',
            explanation: 'In the elevator study, gender disparities failed to materialize; men and women displayed similarly friendly reactions contrary to initial expectations.',
            linearThinking: {
              analyzePredict: 'Look for unexpected similarity between men and women.',
              locateSentence: 'Paragraph C: "Contrary to predictions regarding gender differences, both men and women presented with flowers were more likely to smile..."',
              coreIdeaConnection: 'Contrary to predicted differences = more uniform than expected; both men and women = male and female responses.',
              paraphrasePairs: [
                { passageText: 'both men and women were more likely to smile', questionText: 'Male and female responses' },
                { passageText: 'Contrary to predictions regarding gender differences', questionText: 'more uniform than expected' }
              ],
              distractorAnalysis: 'The third study tested men and women but noted no comparison contradicting gender predictions.'
            }
          }
        ]
      },
      {
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        type: 'fill_in_blank',
        groupTitle: 'Questions 12–14: Summary Completion',
        summaryHeading: 'A possible explanation for the appeal of flowers',
        summaryTemplate: 'It has been suggested that our intense response to flowers originates in prehistoric times. The presence of flowers might indicate a potential source of [BLANK_12] in a particular location, and primitive humans would search for such signs when looking for a suitable site to raise their [BLANK_13]. The interpretation of these signs was essential for the survival of our ancestors. However, the problem with this idea is that the plants producing the most attractive flowers do not usually have fruit which is [BLANK_14].',
        questions: [
          {
            id: 'fp-q12',
            questionNumber: 12,
            type: 'fill_in_blank',
            prompt: 'The presence of flowers might indicate a potential source of [12] in a particular location...',
            correctAnswer: 'food',
            acceptableAnswers: ['food', 'food supplies'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'We may have become hardwired to respond positively to flowers because for early man, finding them in a particular location predicted future food supplies and possibly a better place to rear children.',
            explanation: 'Paragraph E explains that finding flowers in an area predicted future food supplies for early humans.',
            linearThinking: {
              analyzePredict: 'Grammar: Noun following "potential source of". Meaning: Sustenance or provisions signaled by blooming plants.',
              locateSentence: 'Paragraph E: "...finding them in a particular location predicted future food supplies..."',
              coreIdeaConnection: '"predicted future food supplies" directly parallels "indicate a potential source of food".',
              paraphrasePairs: [
                { passageText: 'predicted', questionText: 'might indicate' },
                { passageText: 'future food supplies', questionText: 'potential source of food' }
              ],
              distractorAnalysis: 'Words like "survival" or "starvation" do not fit the blank as a resource supplied at a location.'
            }
          },
          {
            id: 'fp-q13',
            questionNumber: 13,
            type: 'fill_in_blank',
            prompt: '...and primitive humans would search for such signs when looking for a suitable site to raise their [13].',
            correctAnswer: 'children',
            acceptableAnswers: ['children'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...and possibly a better place to rear children.',
            explanation: 'The passage explicitly mentions a better place to "rear children", which paraphrases "raise their children".',
            linearThinking: {
              analyzePredict: 'Grammar: Plural noun following "raise their". Meaning: Offspring or family members.',
              locateSentence: 'Paragraph E: "...and possibly a better place to rear children."',
              coreIdeaConnection: '"rear children" is a direct synonym for "raise their children".',
              paraphrasePairs: [
                { passageText: 'rear', questionText: 'raise' }
              ],
              distractorAnalysis: 'Offspring is not in the text; only the exact word "children" must be copied.'
            }
          },
          {
            id: 'fp-q14',
            questionNumber: 14,
            type: 'fill_in_blank',
            prompt: '...plants producing the most attractive flowers do not usually have fruit which is [14].',
            correctAnswer: 'edible',
            acceptableAnswers: ['edible'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Yet the flaw in this argument is that the showy flowers which humans seem to find most visually attractive are generally found on those plants which yield no edible products.',
            explanation: 'Paragraph E concludes that visually attractive flowers are found on plants with no edible products.',
            linearThinking: {
              analyzePredict: 'Grammar: Adjective describing fruit after "fruit which is". Meaning: Safe or suitable for eating.',
              locateSentence: 'Paragraph E: "...plants which yield no edible products."',
              coreIdeaConnection: '"yield no edible products" implies that the fruit is not "edible".',
              paraphrasePairs: [
                { passageText: 'yield no edible products', questionText: 'fruit which is edible' }
              ],
              distractorAnalysis: '"Products" is a noun, whereas the sentence structure requires the adjective "edible".'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'rd-preserving-antarctic-history',
    imageUrl: '/images/library/preserving-antarctic-history.webp',
    imageAlt: 'A historic expedition hut in an Antarctic landscape',
    title: 'Preserving Antarctic History',
    subtitle: 'IELTS Real Test 2026 - Q1 - Reading Test 5 Passage 2',
    topic: 'History & Cold-Climate Heritage Conservation',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 920,
    takesCount: 3420,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'At Cape Evans, on the barren, frost-shattered shores of Ross Island, stands an unassuming timber building that bore witness to one of the most heroic and tragic odysseys in polar exploration. Erected in January 1911 by Captain Robert Falcon Scott during the British Antarctic Expedition (the Terra Nova Expedition), this prefabricated wooden hut served as the shore base for thirty-three men during the long, pitch-black polar winter. In his personal journals, Scott frequently marvelled at how comfortable and snug the dwelling was, celebrating the sense of sanctuary and scientific camaraderie it afforded against the relentless, hurricane-force blizzards howling across McMurdo Sound.'
      },
      {
        label: 'B',
        text: 'Today, more than a century later, the New Zealand Antarctic Heritage Trust (NZAHT) has successfully brought to fruition a ten-year conservation initiative dedicated to halting the catastrophic decay of this historic site, along with Scott 1902 Discovery Hut at Hut Point and Sir Ernest Shackleton 1908 Nimrod base at Cape Royds. Inside Scott Cape Evans hut, time appears arrested in ice. Shelves are still crammed with tins of British provisions, woolen socks hang above bunks, and on the scientific workbench of marine biologist Edward Nelson sit fragile glass test tubes, chemical reagents, and iron Bunsen burners. In their haste to depart for the pole or to board rescue vessels before pack ice sealed the sound, the men abandoned thousands of possessions.'
      },
      {
        label: 'C',
        text: 'According to Nigel Watson, Executive Director of the Trust, the motivation to launch the Ross Sea Heritage Restoration Project arose from an acute sense of emergency: the global community was in imminent danger of losing these priceless historical monuments forever. Decades of severe freeze-thaw cycles, meltwater seepage from surrounding ice shelves, and corrosive chemical salts carried inland by sea winds had caused severe structural rot. Timber foundations were disintegrating, fungal decay was consuming floor joists, and precious archival documents were congealing into solid blocks of contaminated ice.'
      },
      {
        label: 'D',
        text: 'Preserving heritage structures in the world most inhospitable desert demanded unprecedented ingenuity. Rather than transporting the buildings to laboratories in Christchurch or London, the Trust deployed multinational teams of heritage carpenters, paper conservators, metallurgists, and textile specialists directly into Antarctica for months on end. Living in polar tents amidst sub-zero temperatures and sudden katabatic gales, these specialists meticulously catalogued, dismantled, repaired, and reassembled each component of the historic dwellings with surgical precision.'
      },
      {
        label: 'E',
        text: 'The conservation methodology developed for the interior artifacts was equally painstaking. More than 18,000 distinct items were carefully thawed, dried, and chemically stabilized. Heavily rusted iron provision tins were treated with corrosion inhibitors to arrest oxidation. Fragile paper diaries, hand-drawn navigational charts, and books were gently washed in specialized deacidification baths to neutralize degrading acids within wood-pulp paper fibers, restoring tensile strength and making the sheets significantly more durable than when originally salvaged.'
      },
      {
        label: 'F',
        text: 'The monumental Ross Island conservation project captivated the imagination of global news media and the scientific community. Worldwide headlines erupted in 2010 when conservators uncovered several crates of century-old Mackinlays Rare Highland Malt whisky and brandy encased in solid ice beneath Shackleton Cape Royds hut. Carefully excavated and thawed under controlled conditions by researchers in Scotland, the historic liquor yielded valuable insights into early twentieth-century distillation techniques and generated immense public goodwill for polar heritage preservation.'
      },
      {
        label: 'G',
        text: 'Crucially, the overarching preservation philosophy mandated that the artifacts should not end up behind sterile glass cabinets in distant museums. Once stabilized, cleaned, and inventoried, every tin, boot, scientific flask, and bunk plank was returned to its authentic, historical location inside the Ross Island huts. Visitors who enter the buildings experience the haunting sensation that the early explorers have merely stepped outside for a moment to take meteorological measurements and will return shortly.'
      },
      {
        label: 'H',
        text: 'Building upon the hard-won expertise acquired at Ross Island, the Antarctic Heritage Trust has recently broadened its scope to encompass other endangered sites across the white continent, including Carsten Borchgrevink 1899 hut at Cape Adare — the very first building ever constructed on the Antarctic mainland. However, conservation at Cape Adare introduces extraordinary ecological complications: the hut is encircled by the largest Adelie penguin rookery in the world, home to more than a quarter-million birds, requiring specialists to adhere to stringent bio-security measures to prevent disturbing the fragile breeding colony.'
      },
      {
        label: 'I',
        text: 'Owing to the extreme vulnerability of both the historic timbers and the surrounding ecosystem, physical visits to Ross Island are strictly regulated. The sites lie within an Antarctic Specially Protected Area (ASPA), and anyone wishing to set foot inside the huts must secure a formal government permit. To democratize access for people across the globe who will never journey to the polar ice, the Trust partnered with Google Street View to capture comprehensive, 360-degree high-definition digital panoramas of the interiors. Through Google Earth and the Trust online portal, students and enthusiasts anywhere on Earth can now explore Scott and Shackleton bases from the comfort of their computers.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        instructions: 'The Reading Passage has nine paragraphs, A–I. Which paragraph contains the following information? Choose the correct letter, A–I.',
        groupTitle: 'Questions 14–19: Matching Information',
        note: 'You may use any letter more than once.',
        questions: [
          {
            id: 'pah-q14',
            questionNumber: 14,
            type: 'matching_information',
            prompt: 'a reason the early explorers left some objects behind',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'In their haste to depart for the pole or to board rescue vessels before pack ice sealed the sound, the men abandoned thousands of possessions.',
            explanation: 'Paragraph B explains that the explorers left thousands of belongings behind due to their haste to depart for the South Pole or board rescue ships before ice closed in (Paragraph B).',
            linearThinking: {
              analyzePredict: 'Locate information explaining why early expedition members did not take all their equipment and belongings when leaving.',
              locateSentence: 'Paragraph B: "In their haste to depart for the pole or to board rescue vessels before pack ice sealed the sound, the men abandoned thousands of possessions."',
              coreIdeaConnection: 'The reason was urgency/haste to beat encroaching winter sea ice, leading them to abandon objects.',
              paraphrasePairs: [
                { passageText: 'abandoned thousands of possessions', questionText: 'left some objects behind' },
                { passageText: 'in their haste to depart', questionText: 'a reason' }
              ]
            }
          },
          {
            id: 'pah-q15',
            questionNumber: 15,
            type: 'matching_information',
            prompt: 'an explanation of how to see the huts without travelling to Antarctica',
            correctAnswer: 'I',
            evidenceParagraph: 'Paragraph I',
            evidenceSentence: 'To democratize access for people across the globe who will never journey to the polar ice, the Trust partnered with Google Street View to capture comprehensive, 360-degree high-definition digital panoramas of the interiors.',
            explanation: 'Paragraph I describes how the Trust partnered with Google Street View to allow virtual online tours through Google Earth and their website (Paragraph I).',
            linearThinking: {
              analyzePredict: 'Find mention of viewing or exploring the huts remotely without visiting the Antarctic continent in person.',
              locateSentence: 'Paragraph I: "Through Google Earth and the Trust online portal, students and enthusiasts anywhere on Earth can now explore Scott and Shackleton bases from the comfort of their computers."',
              coreIdeaConnection: 'Virtual 360-degree digital panoramas on Google Street View enable exploration without physical travel.',
              paraphrasePairs: [
                { passageText: 'explore from the comfort of their computers', questionText: 'see the huts without travelling to Antarctica' },
                { passageText: 'partnered with Google Street View', questionText: 'an explanation of how' }
              ]
            }
          },
          {
            id: 'pah-q16',
            questionNumber: 16,
            type: 'matching_information',
            prompt: 'reference to the fact that Robert Falcon Scott enjoyed the time he spent living in the hut',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'In his personal journals, Scott frequently marvelled at how comfortable and snug the dwelling was, celebrating the sense of sanctuary and scientific camaraderie it afforded...',
            explanation: 'Paragraph A explicitly references Scott writing in his personal journals about how comfortable, snug, and enjoyable the hut was during the winter (Paragraph A).',
            linearThinking: {
              analyzePredict: 'Search for personal feelings or journal entries by Robert Falcon Scott regarding life inside the base.',
              locateSentence: 'Paragraph A: "...Scott frequently marvelled at how comfortable and snug the dwelling was, celebrating the sense of sanctuary and scientific camaraderie..."',
              coreIdeaConnection: 'Scott found the dwelling snug and celebrated the camaraderie, demonstrating positive enjoyment.',
              paraphrasePairs: [
                { passageText: 'marvelled at how comfortable and snug the dwelling was', questionText: 'enjoyed the time he spent living in the hut' }
              ]
            }
          },
          {
            id: 'pah-q17',
            questionNumber: 17,
            type: 'matching_information',
            prompt: 'reference to how the Ross Island project has received attention from the media',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The monumental Ross Island conservation project captivated the imagination of global news media and the scientific community. Worldwide headlines erupted in 2010 when conservators uncovered several crates of century-old Mackinlays Rare Highland Malt whisky...',
            explanation: 'Paragraph F highlights how the project captivated global news media and generated worldwide headlines following the discovery of vintage whisky (Paragraph F).',
            linearThinking: {
              analyzePredict: 'Identify mentions of journalism, news coverage, press reports, or media interest.',
              locateSentence: 'Paragraph F: "The monumental Ross Island conservation project captivated the imagination of global news media... Worldwide headlines erupted in 2010..."',
              coreIdeaConnection: 'Global news media coverage and worldwide headlines directly match "attention from the media".',
              paraphrasePairs: [
                { passageText: 'captivated the imagination of global news media... Worldwide headlines', questionText: 'received attention from the media' }
              ]
            }
          },
          {
            id: 'pah-q18',
            questionNumber: 18,
            type: 'matching_information',
            prompt: 'the reason the trust decided to begin conservation work at Ross Island',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'According to Nigel Watson, Executive Director of the Trust, the motivation to launch the Ross Sea Heritage Restoration Project arose from an acute sense of emergency: the global community was in imminent danger of losing these priceless historical monuments forever.',
            explanation: 'Paragraph C states that the Trust began the project because of the imminent danger of permanently losing the historical buildings to environmental decay (Paragraph C).',
            linearThinking: {
              analyzePredict: 'Find why the Trust initiated or launched the conservation initiative.',
              locateSentence: 'Paragraph C: "...the motivation to launch the Ross Sea Heritage Restoration Project arose from an acute sense of emergency: the global community was in imminent danger of losing these priceless historical monuments forever."',
              coreIdeaConnection: 'The motivation was the critical danger of losing the huts forever due to moisture, rot, and freeze-thaw cycles.',
              paraphrasePairs: [
                { passageText: 'motivation to launch the Ross Sea Heritage Restoration Project', questionText: 'reason the trust decided to begin conservation work' },
                { passageText: 'in imminent danger of losing these monuments', questionText: 'acute sense of emergency' }
              ]
            }
          },
          {
            id: 'pah-q19',
            questionNumber: 19,
            type: 'matching_information',
            prompt: 'a description of the process for preserving paper / artifacts',
            correctAnswer: 'E',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Fragile paper diaries, hand-drawn navigational charts, and books were gently washed in specialized deacidification baths to neutralize degrading acids within wood-pulp paper fibers, restoring tensile strength...',
            explanation: 'Paragraph E describes the specific conservation methodology for preserving paper artifacts through specialized washing and deacidification baths (Paragraph E).',
            linearThinking: {
              analyzePredict: 'Look for technical conservation steps and chemical processes applied to paper or documents.',
              locateSentence: 'Paragraph E: "Fragile paper diaries, hand-drawn navigational charts, and books were gently washed in specialized deacidification baths to neutralize degrading acids within wood-pulp paper fibers..."',
              coreIdeaConnection: 'Detailed description of thawing, washing in deacidification baths, and stabilizing artifacts.',
              paraphrasePairs: [
                { passageText: 'washed in specialized deacidification baths to neutralize degrading acids', questionText: 'a description of the process for preserving paper' }
              ]
            }
          }
        ]
      },
      {
        type: 'multiple_choice_multi',
        instructions: 'Questions 20–23: Choose TWO letters, A–E for each question set.',
        groupTitle: 'Questions 20–23: Multiple Choice (Select Two Answers)',
        questions: [
          {
            id: 'pah-q20',
            questionNumber: 20,
            type: 'multiple_choice_multi',
            prompt: 'Questions 20–21: Which TWO research activities were carried out by Scott expedition team at Cape Evans? Choose TWO letters, A–E.',
            options: [
              'A. Collecting and studying marine organisms in glass test tubes',
              'B. Building an astronomical observatory on Mount Erebus',
              'C. Conducting chemical analyses using Bunsen burners',
              'D. Manufacturing specialized distillation machinery',
              'E. Tracking migration routes of Emperor penguins'
            ],
            correctAnswer: 'A, C',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: '...on the scientific workbench of marine biologist Edward Nelson sit fragile glass test tubes, chemical reagents, and iron Bunsen burners.',
            explanation: 'Paragraph B highlights marine biologist Edward Nelson workbench with glass test tubes for marine specimens (Option A) and Bunsen burners for chemical experiments (Option C).',
            linearThinking: {
              analyzePredict: 'Examine paragraph B description of scientific equipment left inside the laboratory area.',
              locateSentence: 'Paragraph B: "...on the scientific workbench of marine biologist Edward Nelson sit fragile glass test tubes, chemical reagents, and iron Bunsen burners."',
              coreIdeaConnection: 'Marine biology specimen collection (A) and Bunsen burner chemical testing (C) are directly stated.'
            }
          },
          {
            id: 'pah-q22',
            questionNumber: 22,
            type: 'multiple_choice_multi',
            prompt: 'Questions 22–23: Which TWO statements are TRUE regarding the conservation workers on Ross Island? Choose TWO letters, A–E.',
            options: [
              'A. They lived in polar tents in sub-zero temperatures during their mission',
              'B. They dismantled the huts and transported all timber back to New Zealand',
              'C. They restored both the structural buildings and the interior artifacts',
              'D. They replaced all original wooden foundations with reinforced steel beams',
              'E. They permanently relocated the recovered whisky to a museum in London'
            ],
            correctAnswer: 'A, C',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Living in polar tents amidst sub-zero temperatures and sudden katabatic gales, these specialists meticulously catalogued, dismantled, repaired, and reassembled each component...',
            explanation: 'Paragraph D notes workers lived in polar tents in sub-zero cold (Option A), while Paragraphs B, D, and E detail how they restored both the timber buildings and over 18,000 interior artifacts (Option C).',
            linearThinking: {
              analyzePredict: 'Assess workers living conditions and scope of work from paragraphs D and E.',
              locateSentence: 'Paragraph D: "Living in polar tents amidst sub-zero temperatures..." and Paragraph E: "More than 18,000 distinct items were carefully thawed, dried, and chemically stabilized."',
              coreIdeaConnection: 'Options A and C are directly substantiated in the text; other options contradict the passage.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        instructions: 'Questions 24–26: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        groupTitle: 'Questions 24–26: Summary Completion',
        summaryHeading: 'Conservation at Cape Adare and Visitor Access',
        summaryTemplate: 'The Antarctic Heritage Trust has extended its conservation scope to Cape Adare, which contains the first building constructed on the Antarctic [BLANK_24]. Conservation efforts there face logistical challenges because the site is located within an immense breeding colony of [BLANK_25]. In addition, because the huts are in a Specially Protected Area, any tourist or scientist who wishes to enter must first obtain an official government [BLANK_26].',
        questions: [
          {
            id: 'pah-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: 'Cape Adare contains the first building constructed on the Antarctic ________.',
            correctAnswer: 'mainland',
            acceptableAnswers: ['mainland'],
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: '...Carsten Borchgrevink 1899 hut at Cape Adare — the very first building ever constructed on the Antarctic mainland.',
            explanation: 'Paragraph H notes Borchgrevink 1899 hut was the very first building constructed on the Antarctic mainland (mainland).',
            linearThinking: {
              analyzePredict: 'Grammar requires a noun after "Antarctic". Target: geographic landmass term.',
              locateSentence: 'Paragraph H: "...the very first building ever constructed on the Antarctic mainland."',
              coreIdeaConnection: '"mainland" completes the sentence accurately with one word from the text.'
            }
          },
          {
            id: 'pah-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: 'The site at Cape Adare is located within an immense breeding colony of ________.',
            correctAnswer: 'penguins',
            acceptableAnswers: ['penguins', 'penguin'],
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: '...the hut is encircled by the largest Adelie penguin rookery in the world, home to more than a quarter-million birds...',
            explanation: 'Paragraph H explains the site is surrounded by a massive Adelie penguin rookery (penguins).',
            linearThinking: {
              analyzePredict: 'Grammar requires a plural noun of animal species forming the colony.',
              locateSentence: 'Paragraph H: "...the hut is encircled by the largest Adelie penguin rookery in the world..."',
              coreIdeaConnection: 'Rookery means a breeding colony of penguins (penguins).'
            }
          },
          {
            id: 'pah-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: 'Anyone wishing to enter the huts must first obtain an official government ________.',
            correctAnswer: 'permit',
            acceptableAnswers: ['permit'],
            evidenceParagraph: 'Paragraph I',
            evidenceSentence: '...and anyone wishing to set foot inside the huts must secure a formal government permit.',
            explanation: 'Paragraph I confirms that visitors must secure a formal government permit (permit).',
            linearThinking: {
              analyzePredict: 'Grammar requires a singular noun for legal authorization or document.',
              locateSentence: 'Paragraph I: "...anyone wishing to set foot inside the huts must secure a formal government permit."',
              coreIdeaConnection: '"permit" is the exact word used.'
            }
          }
        ]
      }
    ],
    vocabularyList: [
      {
        term: 'sanctuary',
        partOfSpeech: 'noun',
        phonetic: '/ˈsæŋktʃuəri/',
        definition: 'A place of refuge, safety, or shelter from harsh or dangerous external conditions.',
        contextSentence: 'The timber hut provided a vital sanctuary against the howling polar blizzards.'
      },
      {
        term: 'camaraderie',
        partOfSpeech: 'noun',
        phonetic: '/ˌkæməˈrɑːdəri/',
        definition: 'Mutual trust and friendship among people who spend a lot of time together.',
        contextSentence: 'Scott praised the warm camaraderie shared among his crew during the dark winter.'
      },
      {
        term: 'catastrophic',
        partOfSpeech: 'adjective',
        phonetic: '/ˌkætəˈstrɒfɪk/',
        definition: 'Involving or causing sudden, extensive destruction or disastrous damage.',
        contextSentence: 'The ten-year project successfully prevented the catastrophic loss of the historic base.'
      },
      {
        term: 'deacidification',
        partOfSpeech: 'noun',
        phonetic: '/diːˌæsɪdɪfɪˈkeɪʃən/',
        definition: 'A chemical conservation treatment that neutralizes harmful acids within paper fibers.',
        contextSentence: 'Deacidification restored strength to the fragile handwritten expedition journals.'
      },
      {
        term: 'katabatic',
        partOfSpeech: 'adjective',
        phonetic: '/ˌkætəˈbætɪk/',
        definition: 'Relating to dense, gravity-driven cold winds that blow downward from high ice plateaus.',
        contextSentence: 'Restoration crews lived in tents while battling fierce katabatic gales.'
      },
      {
        term: 'rookery',
        partOfSpeech: 'noun',
        phonetic: '/ˈrʊkəri/',
        definition: 'A breeding ground or dense nesting colony of seabirds, notably penguins.',
        contextSentence: 'The Cape Adare hut is nestled within the world largest Adelie penguin rookery.'
      }
    ]
  },
  {
    id: 'rd-decision-making',
    imageUrl: '/images/library/heuristics.webp',
    imageAlt: 'An illustration of two contrasting modes of human thinking',
    title: 'Heuristics and the Dual-Process Theory of Cognition',
    topic: 'Behavioral Economics & Cognitive Psychology',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 860,
    takesCount: 3840,
    paragraphs: [
      {
        label: 'A',
        text: 'Classical economic orthodoxy rested for generations upon the foundational axiom of the rational agent — Homo economicus. According to this model, individuals process all available data with dispassionate logic, calculate probabilities with mathematical rigor, and consistently make choices that maximize their subjective utility. However, beginning in the 1970s, pioneering cognitive psychologists Daniel Kahneman and Amos Tversky mounted a devastating empirical challenge to this idealized paradigm, unveiling the profound cognitive biases and cognitive shortcuts that systematically govern human judgement.'
      },
      {
        label: 'B',
        text: 'Central to modern behavioral psychology is the Dual-Process Theory, which posits that human cognition is partitioned into two distinct operating modes: System 1 and System 2. System 1 operates automatically, effortlessly, and rapidly, executing intuitive leaps with little or no voluntary control. It is this evolutionary ancient system that instantly detects emotional hostility in a facial expression or steers a vehicle along an empty highway. Conversely, System 2 allocates deliberate attention to demanding mental computations, responsible for analytical reasoning, statistical inference, and self-restraint.'
      },
      {
        label: 'C',
        text: 'Because System 2 requires substantial glucose consumption and mental exertion, the human brain instinctively behaves as a "cognitive miser," delegating the vast majority of daily decisions to System 1 heuristics. Heuristics are mental rules-of-thumb that compress complex decision-making into fast approximations. While heuristics are evolutionary adaptations that facilitated rapid survival responses in ancestral environments, in modern statistical environments they frequently generate catastrophic, predictable cognitive distortions.'
      },
      {
        label: 'D',
        text: 'One pervasive bias is the availability heuristic, wherein individuals estimate the likelihood of an event based upon how readily vivid instances come to mind. For example, extensive media coverage of aircraft crashes or shark attacks primes System 1 to radically overestimate the statistical probability of these occurrences, while vastly more probable causes of mortality, such as diabetes or asthma, are discounted due to their lack of sensational imagery. Similarly, the anchoring effect demonstrates that initial arbitrary numerical values disproportionately bias subsequent numerical estimates, even when subjects are explicitly informed that the anchor was generated randomly.'
      },
      {
        label: 'E',
        text: 'These psychological insights have revolutionized public policy and institutional governance through the concept of "choice architecture" or nudging, popularized by Richard Thaler and Cass Sunstein. Recognizing that humans routinely fall victim to default bias and present bias, governments have redesigned policy frameworks. For instance, shifting retirement pension enrollment from an "opt-in" model to an automatic "opt-out" structure increased employee participation rates from 49% to 86% in landmark UK trials. By aligning institutional design with cognitive reality, policy makers can nudge citizens toward superior outcomes without infringing on personal autonomy.'
      }
    ],
    questionGroups: [
      {
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        type: 'true_false_not_given',
        questions: [
          {
            id: 'dm-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'The classical concept of Homo economicus assumes people make decisions based on logical utility maximization.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: '...individuals process all available data with dispassionate logic, calculate probabilities with mathematical rigor, and consistently make choices that maximize their subjective utility.',
            explanation: 'Paragraph A confirms that the Homo economicus model posits individuals calculate logically and maximize utility (TRUE).'
          },
          {
            id: 'dm-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'System 2 operates automatically without requiring voluntary mental effort or glucose.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'System 1 operates automatically... Conversely, System 2 allocates deliberate attention to demanding mental computations... requires substantial glucose consumption and mental exertion...',
            explanation: 'System 1 is automatic; System 2 requires deliberate attention, glucose, and mental exertion (FALSE).'
          },
          {
            id: 'dm-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'In UK trials, changing pension enrollment to an automatic opt-out system resulted in a dramatic increase in participation.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...shifting retirement pension enrollment from an "opt-in" model to an automatic "opt-out" structure increased employee participation rates from 49% to 86% in landmark UK trials.',
            explanation: 'Paragraph E explicitly states that shifting to opt-out increased participation from 49% to 86% (TRUE).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'dm-q4',
            questionNumber: 4,
            type: 'multiple_choice',
            prompt: 'What causes the availability heuristic to skew people perception of risk?',
            options: [
              'A. Advanced mathematical miscalculations in statistical software',
              'B. A neurological deficiency in the occipital lobe',
              'C. The ease with which dramatic, highly publicized examples are recalled from memory',
              'D. Deliberate deceit practiced by governmental agencies'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: '...individuals estimate the likelihood of an event based upon how readily vivid instances come to mind. For example, extensive media coverage...',
            explanation: 'Paragraph D explains that availability heuristic relies on how readily vivid, highly publicized instances come to mind (Option C).'
          }
        ]
      }
    ]
  },
  {
    id: 'rd-sleep-memory',
    imageUrl: '/images/library/sleep-memory.webp',
    imageAlt: 'An illustration of sleep and memory connections',
    title: 'The Architecture of Sleep and Memory Consolidation',
    topic: 'Cognitive Neuroscience',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 780,
    takesCount: 2950,
    paragraphs: [
      {
        label: 'A',
        text: 'For centuries, sleep was regarded by philosophers and physicians alike as a passive state of physiological dormancy — a mere cessation of consciousness during which the body recuperated from daily exertion. However, the advent of electroencephalography (EEG) in the mid-twentieth century fundamentally dismantled this archaic view. Modern neuroscientists now appreciate that during sleep, the human brain undergoes intensely orchestrated sequences of neural oscillations, executing cognitive processes that are indispensable for mental acuity, emotional equilibrium, and, most crucially, the consolidation of memory.'
      },
      {
        label: 'B',
        text: 'Memory consolidation refers to the biological stabilization of newly encoded information, transforming fragile, short-term representations into resilient, long-term knowledge. This metamorphosis occurs predominantly via a dialogue between two anatomical structures: the hippocampus, a seahorse-shaped region nestled within the medial temporal lobe that acts as a temporary holding buffer, and the neocortex, the expansive outer mantle responsible for permanent, distributed semantic storage. During wakefulness, novel experiences are initially registered in the hippocampus; however, its storage capacity is inherently finite.'
      },
      {
        label: 'C',
        text: 'During non-rapid eye movement (NREM) sleep — particularly the deepest phase termed slow-wave sleep (SWS) — a striking neurochemical shift takes place. Levels of acetylcholine, a neurotransmitter linked with sensory perception and encoding, plunge drastically. In this altered chemical milieu, the hippocampus spontaneously replays the neural firing sequences established during the day, transmitting these synchronized electrical bursts — known as sharp-wave ripples — up to the neocortex. This dialogue gradually integrates recent episodes into preexisting cognitive schemas without overwriting older memories.'
      },
      {
        label: 'D',
        text: 'In stark contrast, rapid eye movement (REM) sleep, characterized by vivid dreaming and high cortical activation, serves a qualitatively distinct pedagogical function. Rather than reinforcing concrete facts, REM sleep facilitates the extraction of overarching concepts, associative connections, and creative problem-solving. Research conducted at Harvard Medical School revealed that participants who achieved REM sleep were over 30% more adept at discovering non-obvious solutions to complex linguistic puzzles than their sleep-deprived counterparts. REM sleep appears to dismantle rigid cognitive boundaries, allowing disparate ideas to form unexpected alliances.'
      },
      {
        label: 'E',
        text: 'The repercussions of chronic sleep deprivation on learning are profound. When an individual is denied adequate slow-wave sleep following an intense study session, the synaptic connections forged in the hippocampus remain vulnerable to decay and interference from new stimuli the following day. Studies tracking memory retention across diverse age cohorts demonstrate that up to 40% of newly learned vocabulary is irrevocably lost if sleep is truncated to less than six hours within a 24-hour cycle. Furthermore, chronic sleep debt precipitates premature synaptic pruning and blunts neuroplasticity.'
      },
      {
        label: 'F',
        text: 'Looking forward, breakthroughs in targeted memory reactivation (TMR) suggest that sleep-dependent learning can be intentionally augmented. By subtly presenting sensory cues — such as faint auditory tones or subtle olfactory fragrances — that were paired with learning materials during waking study, researchers can trigger specific memory replays during slow-wave sleep. Early trials indicate that TMR can enhance subsequent recall by as much as 15%, inaugurating an era where therapeutic sleep interventions might help patients recovering from stroke or decelerate cognitive decline in early-stage dementia.'
      }
    ],
    questionGroups: [
      {
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        type: 'true_false_not_given',
        questions: [
          {
            id: 'q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'Prior to the 20th century, scientists believed the brain remained actively productive while sleeping.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'For centuries, sleep was regarded by philosophers and physicians alike as a passive state of physiological dormancy...',
            explanation: 'Paragraph A explicitly states that before the 20th century, sleep was seen as a "passive state of physiological dormancy" rather than an active state. The statement directly contradicts the passage (FALSE).'
          },
          {
            id: 'q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'The storage capacity of the hippocampus is limited compared to the neocortex.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: '...the hippocampus... acts as a temporary holding buffer... however, its storage capacity is inherently finite.',
            explanation: 'Paragraph B verifies that the hippocampus serves only as a temporary buffer and that "its storage capacity is inherently finite", whereas the neocortex manages permanent distributed storage. The statement is accurate (TRUE).'
          },
          {
            id: 'q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Acetylcholine levels reach their peak during slow-wave non-REM sleep.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Levels of acetylcholine, a neurotransmitter linked with sensory perception and encoding, plunge drastically.',
            explanation: 'Paragraph C states that acetylcholine levels "plunge drastically" during slow-wave sleep, meaning they decrease substantially rather than peaking (FALSE).'
          },
          {
            id: 'q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'Targeted memory reactivation has been proven to cure clinical Alzheimer disease in human patients.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Early trials indicate that TMR can enhance subsequent recall by as much as 15%, inaugurating an era where therapeutic sleep interventions might help patients...',
            explanation: 'Paragraph F mentions TMR "might help patients" and "decelerate cognitive decline", but nowhere does the text claim it has been proven to cure Alzheimer disease (NOT GIVEN).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'q5',
            questionNumber: 5,
            type: 'multiple_choice',
            prompt: 'According to Paragraph D, what is the primary cognitive benefit of REM sleep?',
            options: [
              'A. Reinforcing precise chronological facts',
              'B. Enhancing creative problem-solving and connecting disparate concepts',
              'C. Overwriting obsolete memories in the neocortex',
              'D. Preventing the depletion of acetylcholine'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: '...REM sleep facilitates the extraction of overarching concepts, associative connections, and creative problem-solving.',
            explanation: 'Paragraph D explicitly highlights that REM sleep facilitates "the extraction of overarching concepts, associative connections, and creative problem-solving" (Option B).'
          },
          {
            id: 'q6',
            questionNumber: 6,
            type: 'multiple_choice',
            prompt: 'What proportion of newly acquired vocabulary may be lost if sleep duration is restricted to under six hours?',
            options: [
              'A. Up to 15%',
              'B. Over 30%',
              'C. Up to 40%',
              'D. Exactly 50%'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...up to 40% of newly learned vocabulary is irrevocably lost if sleep is truncated to less than six hours...',
            explanation: 'Paragraph E states that "up to 40% of newly learned vocabulary is irrevocably lost" under sleep restriction (Option C).'
          }
        ]
      }
    ]
  },
  {
    id: 'rd-biomimicry',
    imageUrl: '/images/library/biomimicry.webp',
    imageAlt: 'A high-speed train with an aerodynamic nose inspired by nature',
    title: 'Biomimicry: Engineering Inspired by Nature',
    topic: 'Sustainable Engineering & Materials',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 710,
    takesCount: 2180,
    paragraphs: [
      {
        label: 'A',
        text: 'For approximately 3.8 billion years, biological organisms have undergone relentless natural selection, evolving solutions to structural, aerodynamic, and chemical challenges. Biomimicry — the practice of emulating models, systems, and elements of nature to resolve complex human engineering dilemmas — has emerged as a cornerstone of modern technological innovation. Rather than forcing nature to yield to human design, bio-inspired design treats nature as a mentor, cataloging time-tested blueprints that optimize resource consumption while maximizing functional performance.'
      },
      {
        label: 'B',
        text: 'One of the earliest and most celebrated commercial successes of biomimicry is the Japanese Shinkansen 500 series bullet train. In the early 1990s, high-speed rail engineers confronted a formidable acoustic dilemma: upon exiting tunnels at speeds exceeding 300 kilometres per hour, the abrupt displacement of pressurized air generated an explosive sonic boom that rattled residential windows kilometres away. Eiji Nakatsu, the chief engineer and an avid birdwatcher, noted that the kingfisher dives seamlessly from air into water — an environment 800 times denser — with barely a ripple. By redesigning the train nose to replicate the kingfisher beak, engineers eliminated the boom, reduced air resistance by 30%, and slashed electrical power consumption by 15%.'
      },
      {
        label: 'C',
        text: 'In the architectural realm, biomimicry has inspired passive cooling systems that dramatically curtail dependence on mechanical air conditioning. The Eastgate Centre, an office complex in Harare, Zimbabwe designed by architect Mick Pearce, models its ventilation architecture upon the subterranean nests of Macrotermes termites. These insects construct towering mud mounds with intricate vents that utilize thermal convection currents: warm air generated by termite metabolism rises and vents through the chimney, drawing cool night air into the lower chambers. The building uses 90% less energy for temperature regulation than comparable conventional buildings.'
      },
      {
        label: 'D',
        text: 'Similarly, biomedical researchers have taken cues from marine predators to combat healthcare-associated infections. Unlike whales and manatees, which are frequently encrusted with barnacles and algae, the skin of fast-swimming sharks remains pristine. Scanning electron microscopy unveiled that shark skin consists of microscopic diamond-shaped denticles arranged in a unique topographic pattern that physically inhibits bacterial adhesion and biofilm formation. A medical technology company subsequently engineered non-toxic synthetic adhesive films mirroring this surface, reducing bacterial proliferation by 94% on hospital touch surfaces without resorting to antibiotics.'
      }
    ],
    questionGroups: [
      {
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        type: 'true_false_not_given',
        questions: [
          {
            id: 'bm-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'Early models of the Shinkansen train caused disturbing loud noises when emerging from tunnels.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: '...upon exiting tunnels at speeds exceeding 300 kilometres per hour, the abrupt displacement of pressurized air generated an explosive sonic boom...',
            explanation: 'Paragraph B explicitly notes that exiting tunnels created an "explosive sonic boom that rattled residential windows kilometres away" (TRUE).'
          },
          {
            id: 'bm-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'The Eastgate Centre in Zimbabwe requires zero electrical power for temperature regulation throughout the year.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The building uses 90% less energy for temperature regulation than comparable conventional buildings.',
            explanation: 'The building uses "90% less energy", meaning it still consumes approximately 10% compared to conventional facilities, not zero (FALSE).'
          },
          {
            id: 'bm-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Shark skin prevents bacterial adhesion primarily by releasing toxic chemical secretions.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: '...shark skin consists of microscopic diamond-shaped denticles arranged in a unique topographic pattern that physically inhibits bacterial adhesion...',
            explanation: 'The text notes that bacterial adhesion is "physically" inhibited by diamond-shaped denticles, without chemical secretions or antibiotics (FALSE).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'bm-q4',
            questionNumber: 4,
            type: 'multiple_choice',
            prompt: 'The aerodynamic nose of the Shinkansen bullet train was modeled on the beak of which creature?',
            options: [
              'A. A shark',
              'B. A kingfisher',
              'C. A termite',
              'D. A whale'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'By redesigning the train nose to replicate the kingfisher beak, engineers eliminated the boom...',
            explanation: 'The engineer observed the kingfisher bird plunging into water and replicated its beak shape (Option B).'
          }
        ]
      }
    ]
  },
  {
    id: 'rd-indus-valley',
    imageUrl: '/images/library/indus-valley.webp',
    imageAlt: 'An illustration of an ancient city in the Indus Valley',
    title: 'The Enigma of the Indus Valley Civilization',
    topic: 'Archaeology & Ancient Urban Planning',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 810,
    takesCount: 1870,
    paragraphs: [
      {
        label: 'A',
        text: 'Flourishing concurrently with the pharaonic kingdoms of ancient Egypt and the city-states of Mesopotamia, the Indus Valley Civilization (also known as the Harappan Civilization) occupied an expansive geographic expanse across modern-day Pakistan and northwest India. Covering over one million square kilometres, it was the largest of the four ancient riverine civilizations. However, while Egypt and Mesopotamia left behind towering stone monoliths and decipherable cuneiform inscriptions celebrating dynastic monarchs, the Indus civilization remains uniquely enigmatic.'
      },
      {
        label: 'B',
        text: 'The hallmark of Harappan society was its astonishing level of urban planning and civic engineering. Major metropolitan centres such as Mohenjo-daro and Harappa were constructed following precise grid layouts aligned strictly to the cardinal directions. Standardized kiln-fired mud bricks, exhibiting uniform dimensions in a fixed ratio of 1:2:4, were deployed universally across settlements situated thousands of kilometres apart. This level of metrological conformity strongly implies a centralized administrative apparatus or rigorous trade standards.'
      },
      {
        label: 'C',
        text: 'Nowhere was Harappan ingenuity more evident than in hydraulic engineering. Nearly every household in Mohenjo-daro possessed access to a private bathing chamber and a sophisticated terracotta pipe system that discharged wastewater into covered street drains. Main municipal channels were fitted with limestone inspection covers and silt traps for routine maintenance, a public sanitation feat unsurpassed in Europe until the nineteenth century. Furthermore, at the coastal port city of Lothal, archaeologists uncovered a massive trapezoidal brick basin identified as the world earliest known tidal dockyard.'
      },
      {
        label: 'D',
        text: 'Intriguingly, extensive excavations have yielded a puzzling absence of monumental palaces, royal mausoleums, or standing armies. Warfare imagery is virtually nonexistent on Harappan terracotta seals and pottery. Instead, archaeological artifacts consist predominantly of standardized weights, personal jewelry made of lapis lazuli and carnelian, and exquisitely carved steatite stamp seals depicting animals such as bulls, elephants, and mythical unicorns. This absence of martial glorification has led several preeminent anthropologists to propose that Indus society was governed by an egalitarian coalition of merchant guilds or civic councils rather than autocratic monarchs.'
      },
      {
        label: 'E',
        text: 'By approximately 1900 BCE, this grand urban network experienced a precipitous decline. Great cities were gradually abandoned, craft specialization deteriorated, and the standardized writing script vanished from the archaeological record. Early twentieth-century historians hypothesized a catastrophic Aryan invasion; however, modern bioarchaeological and paleoclimatological evidence has thoroughly refuted this theory, finding no signs of massacre. Instead, researchers attribute the collapse to shifting monsoonal patterns and the desiccation of the Saraswati river system, which rendered agricultural intensification impossible.'
      }
    ],
    questionGroups: [
      {
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        type: 'true_false_not_given',
        questions: [
          {
            id: 'iv-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'The Indus Valley Civilization encompassed a greater geographic area than ancient Mesopotamia and Egypt.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Covering over one million square kilometres, it was the largest of the four ancient riverine civilizations.',
            explanation: 'Paragraph A specifies that covering over one million square kilometres, it was "the largest of the four ancient riverine civilizations" (TRUE).'
          },
          {
            id: 'iv-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'Standardized mud bricks found in Harappan cities varied in their proportional dimensions depending on the local region.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Standardized kiln-fired mud bricks, exhibiting uniform dimensions in a fixed ratio of 1:2:4, were deployed universally across settlements situated thousands of kilometres apart.',
            explanation: 'Paragraph B explains that the bricks were standardized in a fixed ratio of 1:2:4 and deployed "universally across settlements", contradicting the statement that they varied (FALSE).'
          },
          {
            id: 'iv-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Modern archaeological research confirms that an external military invasion caused the sudden collapse of Mohenjo-daro.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...modern bioarchaeological and paleoclimatological evidence has thoroughly refuted this theory, finding no signs of massacre.',
            explanation: 'Paragraph E explicitly states that modern evidence has "thoroughly refuted" the invasion theory, identifying climate shift as the primary cause (FALSE).'
          },
          {
            id: 'iv-q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'Lothal dockyard facilitated commercial sea voyages as far as the Mediterranean coastline.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: '...at the coastal port city of Lothal, archaeologists uncovered a massive trapezoidal brick basin identified as the world earliest known tidal dockyard.',
            explanation: 'While the dockyard is discussed, the passage does not state whether voyages reached the Mediterranean coastline (NOT GIVEN).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'iv-q5',
            questionNumber: 5,
            type: 'multiple_choice',
            prompt: 'Why do scholars believe Harappan society might have lacked autocratic kings?',
            options: [
              'A. Their written records openly describe democratic elections',
              'B. Archaeological digs have found no palaces, royal tombs, or depictions of military conquerors',
              'C. The cities were completely unfortified against seasonal floods',
              'D. Neighboring civilizations left accounts mocking the weakness of Indus leadership'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: '...extensive excavations have yielded a puzzling absence of monumental palaces, royal mausoleums, or standing armies. Warfare imagery is virtually nonexistent...',
            explanation: 'Paragraph D notes the puzzling absence of palaces, royal mausoleums, and military imagery, which leads anthropologists to hypothesize merchant councils rather than kings (Option B).'
          }
        ]
      }
    ]
  },
  {
    id: 'rd-hydrothermal-vents',
    imageUrl: '/images/library/hydrothermal-vents.webp',
    imageAlt: 'An illustration of a deep-sea hydrothermal vent ecosystem',
    title: 'Deep-Sea Hydrothermal Vents and Chemosynthesis',
    topic: 'Oceanography & Astrobiology',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 830,
    takesCount: 1640,
    paragraphs: [
      {
        label: 'A',
        text: 'Until the late 1970s, fundamental biological doctrine posited that all living ecosystems on Earth were inextricably tethered to the sun. Primary production was assumed to rely exclusively upon photosynthetic organisms capturing photons to convert water and carbon dioxide into chemical energy. This dogma was shattered in 1977 during an expedition by the research submersible Alvin to the Galapagos Rift, situated 2,500 metres beneath the Pacific Ocean surface. In an abyssal realm shrouded in absolute darkness, where hydrostatic pressures exceed 250 atmospheres and ambient water temperatures hover near freezing, scientists stumbled upon thriving biological oases.'
      },
      {
        label: 'B',
        text: 'These ecosystems clustered densely around hydrothermal vents — fissures in the oceanic crust where tectonic plates pull apart. Seawater percolates down into subterranean chambers, where it is superheated by underlying magma plumes to temperatures exceeding 400°C. Although superheated well beyond the normal boiling point, the colossal hydrostatic pressure prevents the water from boiling. As it reacts with volcanic rock, the fluid dissolves substantial concentrations of minerals and sulfides before erupting back into the cold abyssal sea, precipitating mineral chimneys popularly dubbed "black smokers."'
      },
      {
        label: 'C',
        text: 'The primary energetic foundation of these vent communities is chemosynthesis, a metabolic pathway executed by extremophilic bacteria and archaea. Instead of utilizing sunlight, these microbes harness the chemical energy stored in dissolved hydrogen sulfide and methane. Through sulfur oxidation, they synthesize organic carbon compounds, forming dense microbial mats that serve as the fundamental trophic base for extraordinary endemic organisms found nowhere else on the planet.'
      },
      {
        label: 'D',
        text: 'Among the most iconic vent inhabitants are giant tube worms (Riftia pachyptila), which can attain lengths of over two metres. Remarkably, these organisms possess neither a mouth, gut, nor digestive tract. Instead, their body cavity is packed with a specialized organ called a trophosome, which houses billions of symbiotic sulfur-oxidizing bacteria. The worm absorbs hydrogen sulfide, oxygen, and carbon dioxide from the vent plumes through its bright red plume, binding these molecules to a uniquely adapted hemoglobin molecule that transports them to the internal bacteria, which in turn nourish the host.'
      },
      {
        label: 'E',
        text: 'Beyond expanding our comprehension of terrestrial biology, hydrothermal vents have profound implications for astrobiology. The physical and chemical conditions detected at oceanic spreading ridges mirror models of sub-surface oceans on icy moons in our outer solar system, notably Jupiter moon Europa and Saturn moon Enceladus. Planetary probes have identified hydrothermal activity on Enceladus, raising the thrilling possibility that extraterrestrial life may exist in subterranean oceans powered by chemosynthesis rather than solar radiation.'
      }
    ],
    questionGroups: [
      {
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        type: 'true_false_not_given',
        questions: [
          {
            id: 'hv-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'Prior to 1977, biologists believed all living ecosystems on Earth depended on solar energy.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Until the late 1970s, fundamental biological doctrine posited that all living ecosystems on Earth were inextricably tethered to the sun.',
            explanation: 'Paragraph A states that before the 1977 expedition, biology taught that all ecosystems depended on sunlight for primary production (TRUE).'
          },
          {
            id: 'hv-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'Superheated hydrothermal fluid boils vigorously into steam as it emerges from black smokers.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Although superheated well beyond the normal boiling point, the colossal hydrostatic pressure prevents the water from boiling.',
            explanation: 'Paragraph B explicitly notes that high hydrostatic pressure "prevents the water from boiling" (FALSE).'
          },
          {
            id: 'hv-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Giant tube worms consume microbial mats directly through specialized oral tentacles.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Remarkably, these organisms possess neither a mouth, gut, nor digestive tract.',
            explanation: 'Paragraph D states tube worms possess neither a mouth nor gut; they obtain nutrients through internal symbiotic bacteria within their trophosome (FALSE).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'hv-q4',
            questionNumber: 4,
            type: 'multiple_choice',
            prompt: 'Why are hydrothermal vents of intense interest to astrobiologists studying other planets?',
            options: [
              'A. They provide proof that alien spacecraft have landed in Earth oceans',
              'B. They demonstrate that life can thrive in dark, high-pressure environments resembling icy moon oceans',
              'C. They are composed of minerals exclusively found on asteroids',
              'D. They prove that photosynthesis can function without carbon dioxide'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...conditions detected at oceanic spreading ridges mirror models of sub-surface oceans on icy moons... notably Europa and Enceladus.',
            explanation: 'Paragraph E connects vent conditions to icy moons like Europa and Enceladus, indicating life could exist in dark subterranean alien oceans (Option B).'
          }
        ]
      }
    ]
  },
  {
    id: 'rd-urban-rewilding',
    imageUrl: '/images/library/urban-rewilding.webp',
    imageAlt: 'An illustration of lush greenery integrated into a modern city',
    title: 'The Renaissance of Urban Rewilding',
    topic: 'Urban Ecology & Environmental Architecture',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 880,
    takesCount: 1420,
    paragraphs: [
      {
        label: 'A',
        text: 'For more than two centuries, the dominant paradigm of urban development was characterized by the systematic subjugation of nature. Wetlands were drained, rivers were encased in concrete culverts, and indigenous vegetation was eradicated to make way for impermeable asphalt and monolithic concrete towers. However, the unchecked expansion of paved surfaces has precipitated severe ecological vulnerabilities: chronic urban heat island effects, devastating storm-water flash flooding, and staggering collapses in local biodiversity. In response, a revolutionary philosophy known as urban rewilding is gaining global traction among architects, ecologists, and municipal authorities.'
      },
      {
        label: 'B',
        text: 'Distinct from conventional municipal landscaping, which relies heavily upon manicured lawns, non-native ornamental cultivars, and chemical herbicides, urban rewilding seeks to restore self-sustaining, complex biological processes. The core premise is ecological autonomy: creating conditions where native flora and fauna can reclaim urban pockets with minimal anthropogenic interference. This paradigm shift requires urban planners to relinquish the impulse for sterile horticultural symmetry and embrace vegetative succession, organic decay, and seasonal fluctuations.'
      },
      {
        label: 'C',
        text: 'A pioneering manifestation of urban rewilding is the creation of continuous ecological corridors that bridge fragmented peri-urban wilderness with concrete city centres. In Singapore, the transformation of the Kallang River in Bishan-Ang Mo Kio Park exemplifies this approach. An artificial concrete storm-drain channel was dismantled and reconstructed into a dynamic, meandering natural river system with bioengineered riverbanks stabilized by native riparian plants. The revitalized wetland not only absorbs massive monsoon surges, preventing downstream inundation, but has also witnessed the unexpected return of smooth-coated otters, purple herons, and 66 species of wildflowers.'
      },
      {
        label: 'D',
        text: 'Vertical rewilding is simultaneously transforming metropolitan skylines. The Bosco Verticale (Vertical Forest) residential towers in Milan, designed by architect Stefano Boeri, incorporate over 800 mature trees, 5,000 shrubs, and 15,000 perennial plants integrated directly onto cantilevered concrete balconies. The vegetative canopy produces oxygen, absorbs 30 tonnes of carbon dioxide annually, and filters particulate airborne matter (PM10). Crucially, the foliage reduces interior temperatures by up to three degrees Celsius during Mediterranean heatwaves, generating substantial savings in air-conditioning energy.'
      },
      {
        label: 'E',
        text: 'Beyond measurable ecological metrics, empirical research in environmental psychology validates the profound psychological dividends of untamed nature. Under the "biophilia hypothesis" first articulated by Edward O. Wilson, human beings possess an innate evolutionary affinity for living systems. Controlled clinical trials demonstrate that exposure to biologically diverse, wild green spaces correlates with significant reductions in salivary cortisol levels, decreased arterial blood pressure, and marked alleviation of chronic mental fatigue compared to exposure to manicured urban parks.'
      }
    ],
    questionGroups: [
      {
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        type: 'true_false_not_given',
        questions: [
          {
            id: 'ur-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'Urban rewilding differs from traditional landscaping by emphasizing natural biological autonomy over tidy horticultural symmetry.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The core premise is ecological autonomy... planners to relinquish the impulse for sterile horticultural symmetry...',
            explanation: 'Paragraph B explicitly defines urban rewilding as prioritizing ecological autonomy and abandoning sterile horticultural symmetry (TRUE).'
          },
          {
            id: 'ur-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'The Bishan-Ang Mo Kio project in Singapore replaced natural riverbanks with reinforced concrete barriers.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'An artificial concrete storm-drain channel was dismantled and reconstructed into a dynamic, meandering natural river system...',
            explanation: 'The passage states the concrete channel was dismantled and replaced with a natural meandering river with bioengineered riverbanks, the exact opposite (FALSE).'
          },
          {
            id: 'ur-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'The Bosco Verticale towers in Milan rely entirely on artificial chemical fertilizers to maintain their tree canopy.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The Bosco Verticale (Vertical Forest) residential towers in Milan... incorporate over 800 mature trees...',
            explanation: 'The passage details the trees and benefits, but does not disclose whether artificial chemical fertilizers are used (NOT GIVEN).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'ur-q4',
            questionNumber: 4,
            type: 'multiple_choice',
            prompt: 'According to Paragraph E, what did clinical trials reveal regarding exposure to diverse, wild green spaces?',
            options: [
              'A. It produces identical psychological responses to manicured municipal parks',
              'B. It stimulates cortisol production and elevates heart rates',
              'C. It results in measurable physiological declines in stress hormones and mental fatigue',
              'D. It causes allergic reactions that counteract cognitive relaxation'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...exposure to biologically diverse, wild green spaces correlates with significant reductions in salivary cortisol levels... and marked alleviation of chronic mental fatigue...',
            explanation: 'Paragraph E notes reductions in salivary cortisol (stress hormone) and alleviation of mental fatigue compared to manicured parks (Option C).'
          }
        ]
      }
    ]
  },
  ...MORE_READING_PASSAGES,
  ...MORE_READING_PASSAGES_2
];
