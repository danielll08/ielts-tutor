import { ReadingPassage } from '@/types/reading';
import { MORE_READING_PASSAGES } from './moreReading';
import { MORE_READING_PASSAGES_2 } from './moreReading2';
import { MORE_READING_PASSAGES_3 } from './moreReading3';
import { MORE_READING_PASSAGES_4 } from './moreReading4';
import { FORECAST_READING_PASSAGES } from './forecastReading';

export const DEFAULT_READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'rd-flower-power',
    imageUrl: '/images/library/flower-power.webp',
    imageAlt: 'Red poppies and wildflowers in a sunlit meadow',
    title: 'The Persistent Allure of Flowers',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Evolutionary Psychology & Botany',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 934,
    takesCount: 3840,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Few objects provoke a more predictable emotional response than a bunch of cut flowers. They are offered at funerals and weddings, on first dates and after arguments, to congratulate a colleague or to welcome a new neighbour. The gesture crosses languages and religions with unusual ease, and its commercial scale is correspondingly vast: the global trade in cut flowers is now valued at roughly $30 billion a year, with the Netherlands alone re-exporting several billion stems annually. Yet the familiarity of the ritual conceals a puzzle. A flower has no practical function for the person who receives it. It cannot be eaten, worn or used as a tool, and within a few days it will wilt. Why should a perishable and largely useless object exert such a reliable influence over human feeling?'
      },
      {
        label: 'B',
        text: 'One of the more careful attempts to answer this question was begun in the late 1990s by a psychology team at a state university in New Jersey. In the first of three experiments, 150 women received an unexpected gift at home: a bouquet, a basket of fruit, or a scented candle of similar monetary value. To prevent them from guessing the purpose, the researchers described the visit as part of a survey of everyday mood and said that a small present was a token of thanks. Over the following week, the women who had been given flowers reported consistently higher spirits than those in the other two groups, and the advantage had not entirely faded when the researchers telephoned again several days later. More intriguingly, this group also proved more willing to answer questions about their friendships and family relationships, a shift that the team interpreted as evidence of heightened social confidence rather than mere good humour.'
      },
      {
        label: 'C',
        text: 'A second experiment moved the gift-giving into a confined public waiting room, where a researcher handed a single stem to some visitors and a notebook or a pen to others. The site was chosen because strangers in such spaces normally observe an unspoken rule of distance, sitting as far apart as the seating permits and avoiding eye contact. Those holding a flower broke that rule. Both men and women were more likely to smile at a stranger, to sit closer and to begin a conversation, and the effect was equally strong in the two sexes, contradicting the team\'s expectation that women would respond more warmly. Visitors who had received a notebook sometimes noticed the flowers and asked, half-jokingly, why they had not been offered one.'
      },
      {
        label: 'D',
        text: 'In the third experiment, a smaller group of volunteers received a bouquet every week for three weeks. Besides reporting a marked improvement in mood, these participants performed better on several tests of attention and short-term memory than a control group that received no gift. The researchers were unprepared, however, for the strength of the personal reactions. Participants wrote letters of thanks, sent small presents to the laboratory, and in two cases invited the delivery driver to stay for tea. Such behaviour is not what one expects from a controlled trial of decorative objects, and it strengthened the team\'s conviction that flowers engage something deeper than aesthetic pleasure.'
      },
      {
        label: 'E',
        text: 'Explanations drawn from evolutionary biology have proved harder to pin down. The most intuitive proposal is that flowers advertise fertile ground. Early humans who felt drawn to flowering plants, the argument goes, would have been led towards places where water was reliable and edible plants might later fruit, and a preference for such landscapes would therefore have been selected for. The difficulty is that the showiest flowers, the ones people find most attractive, tend to belong to species that produce nothing edible at all. Nor is it obvious why a preference should persist in a world where supermarkets, rather than meadows, supply most of our food. The hypothesis is not worthless, but it explains less than its popularity suggests.'
      },
      {
        label: 'F',
        text: 'A second account places less emphasis on survival and more on sensory exploitation. Human vision is tuned to detect certain colours, contrasts and symmetrical patterns, capacities that evolved primarily to locate ripe fruit against foliage. A flower presents exactly these features, but in an exaggerated and concentrated form. On this view, plants did not evolve flowers in order to please us; they evolved signals that happen to fit pre-existing sensitivities, much as the markings of a butterfly may exploit a bird\'s perceptual biases. Studies in Germany and Japan found that floral colours and fragrances were rated as pleasant even by volunteers who insisted that they had no particular interest in gardening, while abstract arrangements lacking petals produced no comparable effect. The researchers concluded that the response is at least partly perceptual and immediate, rather than the product of cultural instruction.'
      },
      {
        label: 'G',
        text: 'Cultural learning undoubtedly shapes the details. In societies where flowers are not customary gifts, the same bouquet carries a different meaning, and a display intended to signal romance in Paris may signify mourning in parts of Asia. A researcher who has compared gift-giving in fourteen countries argues that the emotional force of flowers is nearly universal but never uniform, and that its expression is learned even if its foundation is not. The most defensible conclusion is therefore a modest one. Flowers are neither a magic key to human emotion nor a trivial decoration. They exploit ancient perceptual preferences, acquire meaning through repeated social use, and, like dogs or cats, have secured a place in human life by fitting themselves to capacities that were already there. When we give a bouquet, we are participating in a relationship shaped by both parties, though the flowers, one suspects, have done rather less conscious shaping than we have.'
      }
    ],
    vocabularyList: [
      {
        term: 'perishable',
        partOfSpeech: 'adjective',
        phonetic: '/ˈper.ɪ.ʃə.bəl/',
        definition: 'Likely to decay or go bad quickly, especially food or natural material.',
        contextSentence: 'Why should a perishable and largely useless object exert such a reliable influence over human feeling?'
      },
      {
        term: 'wilt',
        partOfSpeech: 'verb',
        phonetic: '/wɪlt/',
        definition: 'To become limp and drooping, as a plant does when it lacks water.',
        contextSentence: 'It cannot be eaten, worn or used as a tool, and within a few days it will wilt.'
      },
      {
        term: 'intuitive',
        partOfSpeech: 'adjective',
        phonetic: '/ɪnˈtjuː.ɪ.tɪv/',
        definition: 'Based on what one feels to be true without conscious reasoning.',
        contextSentence: 'The most intuitive proposal is that flowers advertise fertile ground.'
      },
      {
        term: 'sensory exploitation',
        partOfSpeech: 'noun phrase',
        phonetic: '/ˈsen.sər.i ˌek.splɔɪˈteɪ.ʃən/',
        definition: 'A biological strategy in which one species takes advantage of another species\' existing senses or preferences.',
        contextSentence: 'A second account places less emphasis on survival and more on sensory exploitation.'
      },
      {
        term: 'symmetrical',
        partOfSpeech: 'adjective',
        phonetic: '/sɪˈmet.rɪ.kəl/',
        definition: 'Having balanced proportions in which one part mirrors another.',
        contextSentence: 'Human vision is tuned to detect certain colours, contrasts and symmetrical patterns.'
      },
      {
        term: 'perceptual',
        partOfSpeech: 'adjective',
        phonetic: '/pəˈsep.tʃu.əl/',
        definition: 'Relating to the way the mind interprets what the senses detect.',
        contextSentence: 'The markings of a butterfly may exploit a bird\'s perceptual biases.'
      },
      {
        term: 'customary',
        partOfSpeech: 'adjective',
        phonetic: '/ˈkʌs.tə.mər.i/',
        definition: 'Usual or traditional within a particular society or culture.',
        contextSentence: 'In societies where flowers are not customary gifts, the same bouquet carries a different meaning.'
      },
      {
        term: 'defensible',
        partOfSpeech: 'adjective',
        phonetic: '/dɪˈfen.sə.bəl/',
        definition: 'Able to be justified or supported with evidence and sound reasoning.',
        contextSentence: 'The most defensible conclusion is therefore a modest one.'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–32: Yes / No / Not Given',
        instructions: 'Questions 27–32: Do the following statements agree with the claims of the writer in the Reading Passage? In boxes 27–32 on your answer sheet, write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'fp-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: 'Flowers are given on a wider variety of social occasions than any other kind of gift.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph A lists several occasions on which flowers are offered and notes that the gesture crosses languages and religions, but it never compares flowers with other gifts or claims that they are the most versatile gift. The comparison is invented, so the answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'The statement hinges on a superlative comparison ("wider ... than any other kind of gift"). Scan paragraph A for any comparison between flowers and other gifts.',
              locateSentence: 'Paragraph A offers a list of occasions: "They are offered at funerals and weddings, on first dates and after arguments, to congratulate a colleague or to welcome a new neighbour."',
              coreIdeaConnection: 'A range of occasions is described, but no comparison with alternative gifts is made, so the claim cannot be verified.',
              paraphrasePairs: [
                { passageText: 'funerals and weddings, first dates and after arguments, congratulate a colleague or welcome a new neighbour', questionText: 'a wider variety of social occasions' }
              ],
              distractorAnalysis: 'The list tempts readers to infer "widest range", but listing examples is not the same as making a comparison. Any answer other than NOT GIVEN reads in information the writer never supplies.'
            }
          },
          {
            id: 'fp-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: 'The first experiment was arranged so that the women would not understand what was really being studied.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'To prevent them from guessing the purpose, the researchers described the visit as part of a survey of everyday mood and said that a small present was a token of thanks.',
            explanation: 'The writer states that the researchers deliberately disguised the study as a mood survey so that participants would not guess its real purpose. This is exactly what the statement claims, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Look for evidence of concealment or deception about the research aim in paragraph B.',
              locateSentence: 'Paragraph B: "To prevent them from guessing the purpose, the researchers described the visit as part of a survey of everyday mood and said that a small present was a token of thanks."',
              coreIdeaConnection: 'Preventing participants from guessing the purpose is the same as ensuring they would not understand what was really being studied.',
              paraphrasePairs: [
                { passageText: 'prevent them from guessing the purpose', questionText: 'would not understand what was really being studied' },
                { passageText: 'described the visit as part of a survey of everyday mood', questionText: 'the first experiment was arranged' }
              ],
              distractorAnalysis: 'A reader who assumes science must always be transparent might answer NO, but the passage explicitly describes the disguise as part of the design.'
            }
          },
          {
            id: 'fp-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'The beneficial effect on mood had completely disappeared by the time the women were contacted again.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Over the following week, the women who had been given flowers reported consistently higher spirits than those in the other two groups, and the advantage had not entirely faded when the researchers telephoned again several days later.',
            explanation: 'The writer says the advantage "had not entirely faded" at the follow-up call, which directly contradicts the claim that it had completely disappeared. The qualifier "entirely" is the key: some effect remained, so the answer is NO.',
            linearThinking: {
              analyzePredict: 'Focus on the degree of the effect at the follow-up: did it vanish wholly or only partly?',
              locateSentence: 'Paragraph B: "the advantage had not entirely faded when the researchers telephoned again several days later."',
              coreIdeaConnection: '"Had not entirely faded" means part of the advantage survived; "completely disappeared" asserts the opposite.',
              paraphrasePairs: [
                { passageText: 'had not entirely faded', questionText: 'had completely disappeared' }
              ],
              distractorAnalysis: 'The phrase "several days later" suggests time passing and may lure readers towards disappearance, but the negative construction preserves the effect rather than removing it.'
            }
          },
          {
            id: 'fp-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'Before the waiting-room experiment, the researchers expected men and women to react in different ways.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'and the effect was equally strong in the two sexes, contradicting the team\'s expectation that women would respond more warmly.',
            explanation: 'The result is said to contradict the team\'s expectation that women would respond more warmly, which means the researchers had predicted a difference between the sexes before the experiment. The statement therefore agrees with the writer, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Locate any reference to a prediction about male and female behaviour in paragraph C.',
              locateSentence: 'Paragraph C: "the effect was equally strong in the two sexes, contradicting the team\'s expectation that women would respond more warmly."',
              coreIdeaConnection: 'A contradicted expectation is a pre-existing expectation, and an expectation that women would respond more warmly is precisely a prediction of different reactions.',
              paraphrasePairs: [
                { passageText: 'the team\'s expectation that women would respond more warmly', questionText: 'the researchers expected men and women to react in different ways' },
                { passageText: 'contradicting', questionText: 'before the experiment' }
              ],
              distractorAnalysis: 'The sentence reports that the expectation was wrong, but whether a prediction existed and whether it was accurate are separate questions; the statement asks only about the former.'
            }
          },
          {
            id: 'fp-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'The volunteers in the third experiment were chosen because they already had a strong interest in flowers.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph D mentions "a smaller group of volunteers" but says nothing about the criteria used to select them, and no interest in flowers is mentioned. Readers may associate flower studies with flower lovers, but the passage supplies no information, so the answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'Search paragraph D for the recruitment or selection criteria of the third experiment.',
              locateSentence: 'Paragraph D: "In the third experiment, a smaller group of volunteers received a bouquet every week for three weeks."',
              coreIdeaConnection: 'The text identifies the participants only as volunteers; it never states why they were chosen or what they thought about flowers.',
              paraphrasePairs: [
                { passageText: 'a smaller group of volunteers', questionText: 'were chosen' }
              ],
              distractorAnalysis: 'Paragraph F later mentions volunteers with no interest in gardening, which may confuse readers, but that study is not the third experiment and still says nothing about selection criteria.'
            }
          },
          {
            id: 'fp-q32',
            questionNumber: 32,
            type: 'yes_no_not_given',
            prompt: 'In the writer\'s view, the fertile-ground explanation is more convincing than its popularity would suggest.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'The hypothesis is not worthless, but it explains less than its popularity suggests.',
            explanation: 'The writer concedes that the hypothesis has some value but insists that it explains less than its popularity suggests. The statement reverses this judgement by calling it more convincing than its popularity suggests, so the answer is NO.',
            linearThinking: {
              analyzePredict: 'Identify the writer\'s final verdict on the fertile-ground theory and note the direction of the comparison.',
              locateSentence: 'Paragraph E: "The hypothesis is not worthless, but it explains less than its popularity suggests."',
              coreIdeaConnection: 'Explaining less than its popularity suggests is a deflationary verdict; "more convincing than its popularity" inverts the comparison.',
              paraphrasePairs: [
                { passageText: 'explains less than its popularity suggests', questionText: 'more convincing than its popularity would suggest' }
              ],
              distractorAnalysis: 'The concessive "not worthless" may tempt a YES answer, but the clause after "but" carries the writer\'s actual evaluation.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 33–36: Multiple Choice',
        instructions: 'Questions 33–36: Choose the correct letter, A, B, C or D. Write the correct letter in boxes 33–36 on your answer sheet.',
        questions: [
          {
            id: 'fp-q33',
            questionNumber: 33,
            type: 'multiple_choice',
            prompt: 'What weakness does the writer identify in the fertile-ground explanation?',
            options: [
              'A. It assumes that early humans were able to eat flowers.',
              'B. It overlooks the importance of reliable water supplies.',
              'C. It cannot be tested against evidence from modern societies.',
              'D. The most attractive flowers belong to plants that provide no food.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'The difficulty is that the showiest flowers, the ones people find most attractive, tend to belong to species that produce nothing edible at all.',
            explanation: 'The writer\'s objection is that the flowers people find most beautiful generally come from plants with no edible products, which undercuts the idea that a taste for flowers guided early humans towards food. Option D restates this. Option A is not claimed; water is part of the theory rather than something it overlooks, so B is wrong; C is not the stated objection.',
            linearThinking: {
              analyzePredict: 'Find the sentence introduced by "the difficulty" or "the flaw" in paragraph E and identify the specific problem.',
              locateSentence: 'Paragraph E: "The difficulty is that the showiest flowers ... tend to belong to species that produce nothing edible at all."',
              coreIdeaConnection: 'If the most attractive flowers yield no food, their presence would not reliably signal future food supplies, which is the theory\'s central claim.',
              paraphrasePairs: [
                { passageText: 'species that produce nothing edible at all', questionText: 'plants that provide no food' },
                { passageText: 'the showiest flowers, the ones people find most attractive', questionText: 'the most attractive flowers' }
              ],
              distractorAnalysis: 'A distorts "edible products" into eating flowers; B inverts the theory, since reliable water is one of the benefits the theory claims flowers signal; C invents a methodological objection the writer never makes.'
            }
          },
          {
            id: 'fp-q34',
            questionNumber: 34,
            type: 'multiple_choice',
            prompt: 'According to the sensory-exploitation account, why do flowers appeal to people?',
            options: [
              'A. They intensify visual features that the human eye detects efficiently.',
              'B. Their shapes closely imitate those of ripe fruit.',
              'C. People learn from an early age to associate them with gifts.',
              'D. They release chemicals that reduce feelings of anxiety.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'A flower presents exactly these features, but in an exaggerated and concentrated form.',
            explanation: 'The account holds that human vision is tuned to colours, contrasts and symmetrical patterns useful for finding fruit, and that flowers present these same features in an exaggerated form. Option A captures this. Option B goes too far: flowers share features with fruit but do not imitate its shape. C describes cultural learning, which this theory downplays, and D is not mentioned.',
            linearThinking: {
              analyzePredict: 'Identify the mechanism in paragraph F: which existing visual capacities do flowers appeal to, and how?',
              locateSentence: 'Paragraph F: "A flower presents exactly these features, but in an exaggerated and concentrated form."',
              coreIdeaConnection: 'The "features" are colours, contrasts and symmetrical patterns that human vision already detects; exaggeration makes them especially effective.',
              paraphrasePairs: [
                { passageText: 'in an exaggerated and concentrated form', questionText: 'intensify visual features' },
                { passageText: 'capacities that evolved primarily to locate ripe fruit against foliage', questionText: 'features that the human eye detects efficiently' }
              ],
              distractorAnalysis: 'B is a plausible oversimplification, but the passage speaks of shared visual features, not imitation of fruit shape; C belongs to the cultural account; D invents a chemical calming effect.'
            }
          },
          {
            id: 'fp-q35',
            questionNumber: 35,
            type: 'multiple_choice',
            prompt: 'Why does the writer mention the studies carried out in Germany and Japan?',
            options: [
              'A. To show that gardening experience increases sensitivity to floral scents.',
              'B. To prove that abstract designs are disliked in every culture.',
              'C. To suggest that responses to flowers do not depend entirely on cultural teaching.',
              'D. To compare Japanese and German attitudes towards cut flowers.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The researchers concluded that the response is at least partly perceptual and immediate, rather than the product of cultural instruction.',
            explanation: 'The studies found that floral colours and fragrances were rated pleasant even by volunteers who claimed no interest in gardening, while abstract arrangements had no comparable effect. The researchers drew the conclusion that the response is at least partly perceptual rather than culturally taught, which is option C. No comparison between the two countries is reported, and the other options overstate or invent the findings.',
            linearThinking: {
              analyzePredict: 'Ask what conclusion the German and Japanese studies are used to support, not what they literally did.',
              locateSentence: 'Paragraph F: "The researchers concluded that the response is at least partly perceptual and immediate, rather than the product of cultural instruction."',
              coreIdeaConnection: 'If the response occurs without gardening interest and differs from reactions to abstract designs, it cannot be wholly a product of cultural teaching.',
              paraphrasePairs: [
                { passageText: 'rather than the product of cultural instruction', questionText: 'do not depend entirely on cultural teaching' },
                { passageText: 'at least partly perceptual and immediate', questionText: 'responses to flowers' }
              ],
              distractorAnalysis: 'A reverses the finding, since volunteers with no gardening interest still responded; B uses "every culture", which the study cannot establish; D invents a cross-national comparison that the passage never makes.'
            }
          },
          {
            id: 'fp-q36',
            questionNumber: 36,
            type: 'multiple_choice',
            prompt: 'Which best summarises the writer\'s conclusion about the human relationship with flowers?',
            options: [
              'A. Flowers have consciously evolved in order to manipulate human emotions.',
              'B. It is a two-way relationship shaped by both perceptual bias and cultural meaning.',
              'C. The human response to flowers is wholly innate and cannot be altered.',
              'D. The flower industry has greatly exaggerated the emotional benefits of its products.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'They exploit ancient perceptual preferences, acquire meaning through repeated social use, and, like dogs or cats, have secured a place in human life by fitting themselves to capacities that were already there.',
            explanation: 'The final paragraph combines ancient perceptual preferences with meanings acquired through social use, and describes a relationship shaped by both parties. Option B matches this synthesis. Option A overstates the role of conscious intention, C denies the cultural element the writer stresses, and D is not the writer\'s conclusion.',
            linearThinking: {
              analyzePredict: 'Read the final paragraph for a balanced verdict that brings together biology and culture.',
              locateSentence: 'Paragraph G: "They exploit ancient perceptual preferences, acquire meaning through repeated social use..."',
              coreIdeaConnection: 'Perceptual preferences supply the biological foundation; repeated social use supplies cultural meaning; together they form a two-way relationship.',
              paraphrasePairs: [
                { passageText: 'exploit ancient perceptual preferences', questionText: 'perceptual bias' },
                { passageText: 'acquire meaning through repeated social use', questionText: 'cultural meaning' },
                { passageText: 'a relationship shaped by both parties', questionText: 'a two-way relationship' }
              ],
              distractorAnalysis: 'A contradicts the writer\'s scepticism about conscious shaping by flowers; C ignores the paragraph\'s opening claim that cultural learning shapes the details; D is a commercial argument the passage never advances.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 37–40: Summary Completion',
        instructions: 'Questions 37–40: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 37–40 on your answer sheet.',
        summaryHeading: 'Two explanations for the appeal of flowers',
        summaryTemplate: 'The sensory-exploitation account holds that flowers succeed because they present colours, contrasts and patterns in an [BLANK_37] form, appealing to visual abilities that originally helped humans locate ripe fruit. Support comes from experiments in which even volunteers with no interest in gardening rated floral colours and scents as [BLANK_38]. However, the meaning attached to a bouquet varies between societies: a display that signals romance in one country may indicate [BLANK_39] in another. The writer therefore rejects the view that the response is either purely biological or purely [BLANK_40].',
        questions: [
          {
            id: 'fp-q37',
            questionNumber: 37,
            type: 'fill_in_blank',
            prompt: '...they present colours, contrasts and patterns in an [37] form...',
            correctAnswer: 'exaggerated',
            acceptableAnswers: ['exaggerated'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'A flower presents exactly these features, but in an exaggerated and concentrated form.',
            explanation: 'The summary paraphrases "in an exaggerated and concentrated form"; the adjective needed before "form" is "exaggerated". "Concentrated" also appears, but the phrase "in an exaggerated ... form" points to the first adjective.',
            linearThinking: {
              analyzePredict: 'Grammar: an adjective before "form". Meaning: the features are made larger or more intense than in nature.',
              locateSentence: 'Paragraph F: "A flower presents exactly these features, but in an exaggerated and concentrated form."',
              coreIdeaConnection: 'Exaggerated features are the mechanism by which flowers exploit existing visual sensitivities.',
              paraphrasePairs: [
                { passageText: 'in an exaggerated and concentrated form', questionText: 'in an ... form' }
              ],
              distractorAnalysis: '"Concentrated" is grammatically possible, but the summary already conveys intensity through "exaggerated form"; the collocation in the passage makes "exaggerated" the intended answer.'
            }
          },
          {
            id: 'fp-q38',
            questionNumber: 38,
            type: 'fill_in_blank',
            prompt: '...rated floral colours and scents as [38].',
            correctAnswer: 'pleasant',
            acceptableAnswers: ['pleasant'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Studies in Germany and Japan found that floral colours and fragrances were rated as pleasant even by volunteers who insisted that they had no particular interest in gardening',
            explanation: 'The passage says the colours and fragrances "were rated as pleasant" even by people with no gardening interest. The exact adjective is "pleasant".',
            linearThinking: {
              analyzePredict: 'Grammar: an adjective after "rated as". Meaning: the volunteers evaluated the colours and scents positively.',
              locateSentence: 'Paragraph F: "floral colours and fragrances were rated as pleasant even by volunteers who insisted that they had no particular interest in gardening."',
              coreIdeaConnection: 'A positive rating from uninterested volunteers supports the claim that the response is not culturally learned.',
              paraphrasePairs: [
                { passageText: 'were rated as pleasant', questionText: 'rated ... as pleasant' },
                { passageText: 'fragrances', questionText: 'scents' }
              ],
              distractorAnalysis: '"Attractive" or "beautiful" would fit the meaning but are not in the passage, and the instruction requires a word copied exactly; "pleasant" is the only verbatim option.'
            }
          },
          {
            id: 'fp-q39',
            questionNumber: 39,
            type: 'fill_in_blank',
            prompt: '...a display that signals romance in one country may indicate [39] in another.',
            correctAnswer: 'mourning',
            acceptableAnswers: ['mourning'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'and a display intended to signal romance in Paris may signify mourning in parts of Asia.',
            explanation: 'The summary paraphrases the example of Paris and Asia: a display signalling romance in one place may signify mourning in another. The noun required is "mourning".',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "indicate". Meaning: the opposite or different meaning a bouquet can carry in another culture.',
              locateSentence: 'Paragraph G: "a display intended to signal romance in Paris may signify mourning in parts of Asia."',
              coreIdeaConnection: 'Signify is paraphrased as indicate, and the contrasting meaning is mourning.',
              paraphrasePairs: [
                { passageText: 'signify mourning in parts of Asia', questionText: 'indicate mourning in another' },
                { passageText: 'a display intended to signal romance in Paris', questionText: 'a display that signals romance in one country' }
              ],
              distractorAnalysis: 'The paragraph later uses "meaning" and "social use", but neither names the specific contrasting meaning; only "mourning" completes the cultural example.'
            }
          },
          {
            id: 'fp-q40',
            questionNumber: 40,
            type: 'fill_in_blank',
            prompt: '...the response is either purely biological or purely [40].',
            correctAnswer: 'learned',
            acceptableAnswers: ['learned'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'and that its expression is learned even if its foundation is not.',
            explanation: 'The writer accepts both a biological foundation and an expression that is learned, so the response is neither purely biological nor purely learned. The exact word in the passage is "learned".',
            linearThinking: {
              analyzePredict: 'Grammar: an adjective after "purely". Meaning: acquired through culture or experience rather than inherited.',
              locateSentence: 'Paragraph G: "its expression is learned even if its foundation is not."',
              coreIdeaConnection: 'The contrast between foundation and expression supports a two-part conclusion: biology plus learning.',
              paraphrasePairs: [
                { passageText: 'its expression is learned', questionText: 'purely learned' }
              ],
              distractorAnalysis: '"Cultural" appears nearby, but the sentence contrasts "learned" with the biological foundation, and "purely cultural" would not parallel "purely biological" as directly as the passage\'s own word.'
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
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'History & Cold-Climate Heritage Conservation',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 911,
    takesCount: 3420,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'At Cape Evans, on the windswept shore of Ross Island, stands a plain timber hut that witnessed one of the most celebrated and tragic journeys in the history of polar exploration. It was erected in January 1911 for Captain Robert Falcon Scott\'s British Antarctic Expedition, better known as the Terra Nova expedition, and it housed thirty-three men through the long darkness of the polar winter. In his journals Scott marvelled at how warm and comfortable the building felt, and he described the companionship of the scientists and sailors who shared it as a refuge from the blizzards that swept across McMurdo Sound. The building had been designed in Britain, shipped in sections and assembled on the ice in a matter of weeks, a feat of planning that its occupants rarely paused to admire.'
      },
      {
        label: 'B',
        text: 'More than a century later, the New Zealand Antarctic Heritage Trust completed a ten-year programme to slow the decay of this hut and of two neighbours: Scott\'s Discovery Hut of 1902 at Hut Point and Ernest Shackleton\'s Nimrod base of 1908 at Cape Royds. Inside Cape Evans, time seems suspended. Shelves remain crowded with tins of British provisions, woollen socks still hang above the bunks, and on the bench once used by the marine biologist Edward Nelson lie glass test tubes, chemical reagents and iron Bunsen burners. In their haste to reach the pole, or to board a rescue ship before the pack ice closed the sound, the men left thousands of possessions behind.'
      },
      {
        label: 'C',
        text: 'Nigel Watson, the trust\'s executive director, has explained that the project was driven by a sense of emergency rather than antiquarian enthusiasm. The buildings were in danger of being lost altogether. Decades of freeze-thaw cycles, meltwater seeping from surrounding ice and corrosive salts carried inland by the wind had rotted the timber. Foundations were disintegrating, fungus was eating through floor joists, and bundles of papers had frozen into solid blocks of contaminated ice. The problems were not uniform: the northern wall, exposed to the prevailing wind, had suffered most, while the interior remained comparatively dry.'
      },
      {
        label: 'D',
        text: 'Working in one of the least hospitable environments on earth required unusual methods. Instead of shipping the huts to laboratories in Christchurch or London, the trust sent teams of carpenters, paper conservators, metallurgists and textile specialists to Antarctica for months at a time. Living in polar tents through sub-zero temperatures and sudden katabatic gales, they numbered, dismantled, repaired and reassembled each component with painstaking care. Where original timber had decayed beyond saving, they fitted replacement wood of the same species and grain, so that the repair would be invisible to future visitors. Helicopters brought timber and tools to the site, but every piece of replacement material had to be matched by eye, since modern timber behaves differently in extreme cold.'
      },
      {
        label: 'E',
        text: 'The treatment of the contents was equally exacting. More than 18,000 separate items were thawed, dried and chemically stabilised. Rusted provision tins were treated with corrosion inhibitors to halt oxidation, while fragile diaries, navigational charts and books were washed in deacidification baths that neutralised the acids in wood-pulp paper and restored its strength. Conservators later admitted that some of the paper was more durable after treatment than it had been when it was recovered. In total, the team treated more than 1,100 paper items, some of which had been fused together for decades.'
      },
      {
        label: 'F',
        text: 'The project also attracted worldwide attention. In 2010 conservators working beneath Shackleton\'s Cape Royds hut uncovered several crates of century-old Mackinlay\'s whisky encased in ice. The crates were excavated under controlled conditions and analysed in Scotland, where the liquor offered clues about early twentieth-century distillation methods. Newspaper headlines around the world reported the find, and the resulting publicity brought the trust a level of public goodwill that no fundraising campaign could have purchased. Several bottles were later returned to Cape Royds for display, while others stayed in Scotland for further analysis.'
      },
      {
        label: 'G',
        text: 'Yet the guiding principle of the restoration was that the huts should not become museums. Once cleaned, stabilised and catalogued, every tin, boot, flask and bunk plank was returned to the position it had occupied a century earlier. Visitors who step inside often report the unsettling impression that the explorers have merely gone outside to read an instrument and will be back shortly.'
      },
      {
        label: 'H',
        text: 'Building on the expertise gained at Ross Island, the trust has since extended its work to other vulnerable sites, including Carsten Borchgrevink\'s hut of 1899 at Cape Adare, the first building ever raised on the Antarctic mainland. Conservation there presents a special difficulty: the hut stands inside the largest Adélie penguin rookery in the world, a colony of more than a quarter of a million birds. Conservators must therefore follow strict biosecurity procedures, and even their clothing and equipment are checked to avoid disturbing the breeding birds. Access to Cape Adare is possible only by helicopter or ship, and every landing is planned around the birds\' breeding calendar.'
      },
      {
        label: 'I',
        text: 'Because both the historic fabric and the surrounding wildlife are so vulnerable, access to Ross Island is tightly controlled. The sites lie within an Antarctic Specially Protected Area, and anyone who wishes to enter the huts must obtain a government permit. For the many people who will never travel to the ice, the trust has partnered with Google Street View to produce 360-degree panoramas of the interiors, which can be explored through Google Earth and the trust\'s own website. Numbers are strictly limited, and permits are granted only for conservation, maintenance or approved research.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        instructions: 'Questions 14–19: The Reading Passage has nine paragraphs, A–I. Which paragraph contains the following information? Choose the correct letter, A–I.',
        groupTitle: 'Questions 14–19: Matching Information',
        note: 'You may use any letter more than once.',
        questions: [
          {
            id: 'pah-q14',
            questionNumber: 14,
            type: 'matching_information',
            prompt: 'a reason why the explorers did not take all their belongings with them',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'In their haste to reach the pole, or to board a rescue ship before the pack ice closed the sound, the men left thousands of possessions behind.',
            explanation: 'Paragraph B explains that the men abandoned thousands of possessions because they were in a hurry to reach the pole or to board a rescue vessel before the sea ice sealed the sound. The reason is urgency, not a lack of space.',
            linearThinking: {
              analyzePredict: 'Scan for a clause beginning with "because", "since" or "in their haste" that accounts for abandoned property.',
              locateSentence: 'Paragraph B: "In their haste to reach the pole, or to board a rescue ship before the pack ice closed the sound, the men left thousands of possessions behind."',
              coreIdeaConnection: 'Haste and the closing of the ice are the cause; leaving possessions behind is the result.',
              paraphrasePairs: [
                { passageText: 'left thousands of possessions behind', questionText: 'did not take all their belongings with them' },
                { passageText: 'in their haste to reach the pole', questionText: 'a reason why' }
              ],
              distractorAnalysis: 'Paragraph D mentions equipment being shipped, but that refers to conservation teams a century later, not to the explorers.'
            }
          },
          {
            id: 'pah-q15',
            questionNumber: 15,
            type: 'matching_information',
            prompt: 'a description of how the huts can be viewed by people unable to travel to Antarctica',
            correctAnswer: 'I',
            evidenceParagraph: 'Paragraph I',
            evidenceSentence: 'For the many people who will never travel to the ice, the trust has partnered with Google Street View to produce 360-degree panoramas of the interiors, which can be explored through Google Earth and the trust\'s own website.',
            explanation: 'Paragraph I explains that the trust worked with Google Street View to create 360-degree panoramas that can be explored online by people who will never visit the ice.',
            linearThinking: {
              analyzePredict: 'Look for digital, virtual or remote access to the interiors.',
              locateSentence: 'Paragraph I: "the trust has partnered with Google Street View to produce 360-degree panoramas of the interiors, which can be explored through Google Earth..."',
              coreIdeaConnection: 'Online panoramas allow remote viewing, which is exactly what people unable to travel need.',
              paraphrasePairs: [
                { passageText: 'people who will never travel to the ice', questionText: 'people unable to travel to Antarctica' },
                { passageText: '360-degree panoramas of the interiors', questionText: 'how the huts can be viewed' }
              ],
              distractorAnalysis: 'Paragraph G describes the experience of visitors who step inside, which is physical access rather than remote viewing.'
            }
          },
          {
            id: 'pah-q16',
            questionNumber: 16,
            type: 'matching_information',
            prompt: 'a positive personal opinion about the comfort of the main hut',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'In his journals Scott marvelled at how warm and comfortable the building felt, and he described the companionship of the scientists and sailors who shared it as a refuge from the blizzards that swept across McMurdo Sound.',
            explanation: 'Paragraph A reports Scott\'s own journal entry, in which he admired the warmth and comfort of the hut and praised the companionship inside it. This is a personal, positive opinion about the accommodation.',
            linearThinking: {
              analyzePredict: 'Look for a named individual\'s journal or personal reaction to living conditions.',
              locateSentence: 'Paragraph A: "In his journals Scott marvelled at how warm and comfortable the building felt..."',
              coreIdeaConnection: 'Marvelling at warmth and comfort is a positive personal opinion about the hut.',
              paraphrasePairs: [
                { passageText: 'marvelled at how warm and comfortable the building felt', questionText: 'a positive personal opinion about the comfort' },
                { passageText: 'in his journals', questionText: 'personal opinion' }
              ],
              distractorAnalysis: 'Paragraph C also mentions the buildings, but from the perspective of decay and emergency, not personal comfort.'
            }
          },
          {
            id: 'pah-q17',
            questionNumber: 17,
            type: 'matching_information',
            prompt: 'an example of the precautions taken to avoid harming wildlife',
            correctAnswer: 'H',
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'Conservators must therefore follow strict biosecurity procedures, and even their clothing and equipment are checked to avoid disturbing the breeding birds.',
            explanation: 'Paragraph H describes the strict biosecurity procedures at Cape Adare, where even clothing and equipment are checked so that the breeding birds are not disturbed. This is a concrete example of wildlife precautions.',
            linearThinking: {
              analyzePredict: 'Find rules or checks intended to protect animals, especially birds.',
              locateSentence: 'Paragraph H: "Conservators must therefore follow strict biosecurity procedures, and even their clothing and equipment are checked to avoid disturbing the breeding birds."',
              coreIdeaConnection: 'Checking clothing and equipment to avoid disturbing nesting birds is a precaution against harming wildlife.',
              paraphrasePairs: [
                { passageText: 'follow strict biosecurity procedures', questionText: 'precautions taken' },
                { passageText: 'avoid disturbing the breeding birds', questionText: 'avoid harming wildlife' }
              ],
              distractorAnalysis: 'Paragraph I mentions a protected area and permits, but those regulate human access rather than specifically protecting animals.'
            }
          },
          {
            id: 'pah-q18',
            questionNumber: 18,
            type: 'matching_information',
            prompt: 'an explanation of the natural processes that were destroying the buildings',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Decades of freeze-thaw cycles, meltwater seeping from surrounding ice and corrosive salts carried inland by the wind had rotted the timber.',
            explanation: 'Paragraph C sets out the physical processes responsible for the damage: repeated freezing and thawing, meltwater, corrosive salts and fungal growth. The passage identifies these as the cause of the emergency.',
            linearThinking: {
              analyzePredict: 'Look for a dense list of environmental causes of structural damage.',
              locateSentence: 'Paragraph C: "Decades of freeze-thaw cycles, meltwater seeping from surrounding ice and corrosive salts carried inland by the wind had rotted the timber."',
              coreIdeaConnection: 'Freeze-thaw cycles, meltwater and salts are natural processes; rotting timber is the destruction they caused.',
              paraphrasePairs: [
                { passageText: 'freeze-thaw cycles, meltwater ... corrosive salts', questionText: 'natural processes' },
                { passageText: 'had rotted the timber', questionText: 'destroying the buildings' }
              ],
              distractorAnalysis: 'Paragraph E describes chemical treatment applied by conservators, which is a response to damage rather than its cause.'
            }
          },
          {
            id: 'pah-q19',
            questionNumber: 19,
            type: 'matching_information',
            prompt: 'a reference to the public interest created by a surprising discovery',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Newspaper headlines around the world reported the find, and the resulting publicity brought the trust a level of public goodwill that no fundraising campaign could have purchased.',
            explanation: 'Paragraph F links the unexpected discovery of the whisky to worldwide newspaper headlines and the public goodwill that followed. This is public interest generated by a surprise find.',
            linearThinking: {
              analyzePredict: 'Find media coverage or public reaction attached to an unexpected object.',
              locateSentence: 'Paragraph F: "Newspaper headlines around the world reported the find, and the resulting publicity brought the trust a level of public goodwill..."',
              coreIdeaConnection: 'Headlines and publicity indicate public interest; the whisky crates hidden in ice constitute the surprising discovery.',
              paraphrasePairs: [
                { passageText: 'newspaper headlines around the world ... publicity', questionText: 'public interest' },
                { passageText: 'uncovered several crates of century-old Mackinlay\'s whisky encased in ice', questionText: 'a surprising discovery' }
              ],
              distractorAnalysis: 'Paragraph A mentions a celebrated journey, but its focus is the hut and Scott\'s journals, not public interest in a discovery.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 20–23: Multiple Choice',
        instructions: 'Questions 20–23: Choose the correct letter, A, B, C or D. Write the correct letter in boxes 20–23 on your answer sheet.',
        questions: [
          {
            id: 'pah-q20',
            questionNumber: 20,
            type: 'multiple_choice',
            prompt: 'What was the main reason for launching the Ross Island conservation project?',
            options: [
              'A. The buildings and their contents were decaying rapidly.',
              'B. The huts had become too popular with tourists.',
              'C. The original explorers had requested that they be restored.',
              'D. The land was needed for new scientific research.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The buildings were in danger of being lost altogether.',
            explanation: 'Paragraph C states that the project was driven by a sense of emergency because the buildings were in danger of being lost, with rotting timber, disintegrating foundations and frozen papers. Option A matches this. Tourist numbers, explorers\' requests and new research are not given as reasons.',
            linearThinking: {
              analyzePredict: 'Identify the motivation for the project and the condition that prompted it.',
              locateSentence: 'Paragraph C: "The buildings were in danger of being lost altogether."',
              coreIdeaConnection: 'Danger of total loss follows from rapid decay of both structure and contents, which is what option A describes.',
              paraphrasePairs: [
                { passageText: 'in danger of being lost altogether', questionText: 'were decaying rapidly' },
                { passageText: 'driven by a sense of emergency', questionText: 'the main reason for launching' }
              ],
              distractorAnalysis: 'B confuses regulation of visitors (paragraph I) with a motive; C invents a request from the explorers; D confuses the huts\' scientific past with a supposed future use.'
            }
          },
          {
            id: 'pah-q21',
            questionNumber: 21,
            type: 'multiple_choice',
            prompt: 'What does the writer say about the living conditions of the conservation teams?',
            options: [
              'A. They stayed inside the huts while they were repairing them.',
              'B. They returned home every few weeks for supplies.',
              'C. They were all recruited from New Zealand.',
              'D. They lived in tents in extreme cold for long periods.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Living in polar tents through sub-zero temperatures and sudden katabatic gales, they numbered, dismantled, repaired and reassembled each component with painstaking care.',
            explanation: 'Paragraph D says the specialists lived in polar tents through sub-zero temperatures and katabatic gales for months at a time. Option D restates this. The passage does not say they lived in the huts, returned home regularly, or came only from New Zealand.',
            linearThinking: {
              analyzePredict: 'Find where the specialists slept and how long they stayed.',
              locateSentence: 'Paragraph D: "Living in polar tents through sub-zero temperatures and sudden katabatic gales..."',
              coreIdeaConnection: 'Polar tents, sub-zero temperatures and months at a time together mean tent life in extreme cold over long periods.',
              paraphrasePairs: [
                { passageText: 'living in polar tents through sub-zero temperatures', questionText: 'lived in tents in extreme cold' },
                { passageText: 'for months at a time', questionText: 'for long periods' }
              ],
              distractorAnalysis: 'A is tempting because the huts are the subject of the work, but the teams camped outside; B contradicts "for months at a time"; C is never stated.'
            }
          },
          {
            id: 'pah-q22',
            questionNumber: 22,
            type: 'multiple_choice',
            prompt: 'Why was the discovery of the whisky significant?',
            options: [
              'A. It proved that Shackleton had planned a celebration.',
              'B. It provided evidence about early distillation techniques.',
              'C. It was the only food found at Cape Royds.',
              'D. It led to a ban on removing historical items.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The crates were excavated under controlled conditions and analysed in Scotland, where the liquor offered clues about early twentieth-century distillation methods.',
            explanation: 'Paragraph F says the whisky offered clues about early twentieth-century distillation methods. Option B paraphrases this. The passage does not mention a planned celebration, call the whisky the only food, or describe a ban.',
            linearThinking: {
              analyzePredict: 'Look for what analysis of the whisky revealed, not merely that it was found.',
              locateSentence: 'Paragraph F: "the liquor offered clues about early twentieth-century distillation methods."',
              coreIdeaConnection: 'Clues about distillation methods are evidence about how the drink was made.',
              paraphrasePairs: [
                { passageText: 'offered clues about early twentieth-century distillation methods', questionText: 'provided evidence about early distillation techniques' }
              ],
              distractorAnalysis: 'A invents a motive for Shackleton; C exaggerates one find into the only food; D reverses the trust\'s policy, which was to return items rather than ban them.'
            }
          },
          {
            id: 'pah-q23',
            questionNumber: 23,
            type: 'multiple_choice',
            prompt: 'What does the trust\'s policy towards the artefacts demonstrate?',
            options: [
              'A. They are kept in museums in Christchurch.',
              'B. They are displayed behind glass cases.',
              'C. They are returned to the places where they were found.',
              'D. They are sold to raise money for further work.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Once cleaned, stabilised and catalogued, every tin, boot, flask and bunk plank was returned to the position it had occupied a century earlier.',
            explanation: 'Paragraph G states that the guiding principle was that the huts should not become museums and that every object was returned to its original position. Option C matches. Options A and B contradict this principle, and D is not mentioned.',
            linearThinking: {
              analyzePredict: 'Find the explicit principle governing where artefacts ended up.',
              locateSentence: 'Paragraph G: "every tin, boot, flask and bunk plank was returned to the position it had occupied a century earlier."',
              coreIdeaConnection: 'Returning objects to their original positions is the opposite of removing them to a museum.',
              paraphrasePairs: [
                { passageText: 'returned to the position it had occupied', questionText: 'returned to the places where they were found' },
                { passageText: 'the huts should not become museums', questionText: 'they are kept in museums' }
              ],
              distractorAnalysis: 'A and B are exactly what the guiding principle rejects; D confuses conservation with commercial disposal.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 24–26: Summary Completion',
        instructions: 'Questions 24–26: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 24–26 on your answer sheet.',
        summaryHeading: 'Cape Adare and access to the huts',
        summaryTemplate: 'The trust\'s work now also covers Cape Adare, where the earliest structure people ever put up on the Antarctic [BLANK_24] still stands. Because the hut stands within a vast penguin [BLANK_25], conservators must follow strict biosecurity rules. Access to the Ross Island huts remains restricted, and anyone who wishes to enter must first obtain a government [BLANK_26].',
        questions: [
          {
            id: 'pah-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: '...the earliest structure people ever put up on the Antarctic [24]...',
            correctAnswer: 'mainland',
            acceptableAnswers: ['mainland'],
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'including Carsten Borchgrevink\'s hut of 1899 at Cape Adare, the first building ever raised on the Antarctic mainland.',
            explanation: 'Paragraph H identifies Borchgrevink\'s hut at Cape Adare as the first building ever raised on the Antarctic mainland. The summary keeps the phrase almost intact, so the missing noun is "mainland".',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "Antarctic". Meaning: the continental landmass rather than the surrounding islands or ice shelf.',
              locateSentence: 'Paragraph H: "the first building ever raised on the Antarctic mainland."',
              coreIdeaConnection: 'Cape Adare is on the continent itself, so "mainland" distinguishes it from islands such as Ross Island.',
              paraphrasePairs: [
                { passageText: 'the first building ever raised', questionText: 'the earliest structure people ever put up' }
              ],
              distractorAnalysis: '"Continent" would fit the meaning but is not in the passage; the instruction requires a word copied exactly, which is "mainland".'
            }
          },
          {
            id: 'pah-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: '...the hut stands within a vast penguin [25]...',
            correctAnswer: 'rookery',
            acceptableAnswers: ['rookery'],
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'the hut stands inside the largest Adélie penguin rookery in the world, a colony of more than a quarter of a million birds.',
            explanation: 'Paragraph H says the hut stands inside the largest Adélie penguin rookery in the world. A rookery is a breeding colony, so the missing noun is "rookery".',
            linearThinking: {
              analyzePredict: 'Grammar: a singular noun after "penguin". Meaning: a breeding colony of birds.',
              locateSentence: 'Paragraph H: "the hut stands inside the largest Adélie penguin rookery in the world..."',
              coreIdeaConnection: 'The following phrase "a colony of more than a quarter of a million birds" defines the rookery.',
              paraphrasePairs: [
                { passageText: 'inside the largest Adélie penguin rookery', questionText: 'within a vast penguin rookery' }
              ],
              distractorAnalysis: '"Colony" appears as the explanation, but the phrase "penguin ___" requires "rookery"; "birds" is too general and would not fit the compound.'
            }
          },
          {
            id: 'pah-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: '...must first obtain a government [26].',
            correctAnswer: 'permit',
            acceptableAnswers: ['permit'],
            evidenceParagraph: 'Paragraph I',
            evidenceSentence: 'The sites lie within an Antarctic Specially Protected Area, and anyone who wishes to enter the huts must obtain a government permit.',
            explanation: 'Paragraph I states that anyone wishing to enter the huts must obtain a government permit. The missing noun is therefore "permit".',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "government". Meaning: an official document granting permission.',
              locateSentence: 'Paragraph I: "anyone who wishes to enter the huts must obtain a government permit."',
              coreIdeaConnection: 'A permit is the official authorisation required to enter a protected area.',
              paraphrasePairs: [
                { passageText: 'must obtain a government permit', questionText: 'must first obtain a government permit' }
              ],
              distractorAnalysis: '"Permission" fits the meaning but is not the countable document named in the passage, and the answer must be copied verbatim.'
            }
          }
        ]
      }
    ],
    vocabularyList: [
      {
        term: 'expedition',
        partOfSpeech: 'noun',
        phonetic: '/ˌek.spəˈdɪʃ.ən/',
        definition: 'An organised journey made for a particular purpose, especially exploration or research.',
        contextSentence: 'It was erected in January 1911 for Captain Robert Falcon Scott\'s British Antarctic Expedition, better known as the Terra Nova expedition.'
      },
      {
        term: 'decay',
        partOfSpeech: 'noun',
        phonetic: '/dɪˈkeɪ/',
        definition: 'The gradual destruction of material through natural processes.',
        contextSentence: 'The New Zealand Antarctic Heritage Trust completed a ten-year programme to slow the decay of this hut and of two neighbours.'
      },
      {
        term: 'corrosive',
        partOfSpeech: 'adjective',
        phonetic: '/kəˈrəʊ.sɪv/',
        definition: 'Capable of destroying or eating away material by chemical action.',
        contextSentence: 'Decades of freeze-thaw cycles, meltwater seeping from surrounding ice and corrosive salts carried inland by the wind had rotted the timber.'
      },
      {
        term: 'conservator',
        partOfSpeech: 'noun',
        phonetic: '/ˈkɒn.sə.veɪ.tər/',
        definition: 'A person whose job is to preserve and repair historical objects or buildings.',
        contextSentence: 'The trust sent teams of carpenters, paper conservators, metallurgists and textile specialists to Antarctica for months at a time.'
      },
      {
        term: 'deacidification',
        partOfSpeech: 'noun',
        phonetic: '/diːˌæs.ɪ.dɪ.fɪˈkeɪ.ʃən/',
        definition: 'A conservation process that removes or neutralises acid from paper so that it lasts longer.',
        contextSentence: 'Fragile diaries, navigational charts and books were washed in deacidification baths that neutralised the acids in wood-pulp paper and restored its strength.'
      },
      {
        term: 'biosecurity',
        partOfSpeech: 'noun',
        phonetic: '/ˌbaɪ.əʊ.sɪˈkjʊə.rə.ti/',
        definition: 'Measures designed to prevent harm to living organisms or the spread of unwanted species.',
        contextSentence: 'Conservators must therefore follow strict biosecurity procedures, and even their clothing and equipment are checked to avoid disturbing the breeding birds.'
      },
      {
        term: 'rookery',
        partOfSpeech: 'noun',
        phonetic: '/ˈrʊk.ər.i/',
        definition: 'A breeding colony of birds or other animals, especially penguins.',
        contextSentence: 'The hut stands inside the largest Adélie penguin rookery in the world, a colony of more than a quarter of a million birds.'
      },
      {
        term: 'vulnerable',
        partOfSpeech: 'adjective',
        phonetic: '/ˈvʌl.nər.ə.bəl/',
        definition: 'Easily harmed or damaged because of physical weakness or exposure to risk.',
        contextSentence: 'Because both the historic fabric and the surrounding wildlife are so vulnerable, access to Ross Island is tightly controlled.'
      }
    ]
  },
  {
    id: 'rd-decision-making',
    imageUrl: '/images/library/heuristics.webp',
    imageAlt: 'An illustration of two contrasting modes of human thinking',
    title: 'Two Minds, or Many Strategies?',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Behavioral Economics & Cognitive Psychology',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 971,
    takesCount: 3840,
    paragraphs: [
      {
        label: 'A',
        text: 'For much of the twentieth century, economics rested on a flattering picture of human beings. The rational agent of textbook theory was supposed to gather all relevant information, weigh every outcome and choose the option that maximised personal benefit. Then, in the 1970s, a series of experiments began to show that real people depart from this model in predictable ways. Asked to judge probabilities, volunteers ignored base rates, treated a detailed scenario as more likely than a broader one that contained it, and allowed irrelevant numbers to shift their estimates. These findings launched the heuristics-and-biases programme and made the phrase human irrationality a familiar headline. Yet the interpretation of those experiments is far less settled than their fame implies, and the two-system account built upon them conceals as much as it explains.'
      },
      {
        label: 'B',
        text: 'The most influential framework divides thought into two modes. System 1 is fast, automatic and associative; it recognises a face, completes a phrase or flinches at a sudden noise without conscious effort. System 2 is slow, deliberate and rule-governed; it carries out long division, compares two job offers or checks a receipt. The distinction has an intuitive appeal, and reaction-time studies often reveal exactly two patterns: one rapid and effortless, the other sluggish and demanding. But the neat labels begin to leak under pressure. Mental arithmetic becomes automatic with practice, and expert chess players report instant intuitions that later prove correct. The same problem can be solved either quickly or slowly depending on familiarity. What looks like two systems may simply be two descriptions of a single flexible apparatus.'
      },
      {
        label: 'C',
        text: 'A related claim is that deliberate thought is expensive and therefore rationed. Because System 2 consumes glucose and tires easily, the argument runs, the brain behaves like a cognitive miser, delegating most decisions to cheap shortcuts. Heuristics are thus leftovers of a lazy mind. This story has obvious charm, but its foundations are weaker than textbooks suggest. Attempts to demonstrate that self-control depletes a limited resource have produced inconsistent results, and large replication studies have found effects close to zero. Meanwhile, a different research tradition reaches the opposite conclusion. Simple rules such as choose the option you recognise or take the best-known cue and ignore the rest can outperform complicated statistical models when information is scarce, because they waste less effort on noise. On this view, a heuristic is not a failure of reasoning but a tool adapted to a particular environment.'
      },
      {
        label: 'D',
        text: 'Some shortcuts do, however, produce systematic distortions. The availability heuristic leads people to estimate how common an event is from how easily examples come to mind, so a dramatic plane crash looms larger in the imagination than a common illness that kills far more people. The affect heuristic lets an immediate feeling of fear or disgust stand in for an assessment of risk. Anchoring is perhaps the most striking: when people are asked to estimate an unknown quantity after seeing an arbitrary number, their answers drift towards that number. In one well-known demonstration, experienced judges who rolled dice before deciding a sentence gave longer sentences after rolling higher numbers. Even specialists who knew the number was random were not immune. The effect is robust, but its size varies greatly with context, which makes it a poor basis for sweeping claims about human nature.'
      },
      {
        label: 'E',
        text: 'The policy consequences have been considerable. If people rarely change their behaviour deliberately, governments can adjust the environment in which choices are made. Enrolling employees in a pension scheme automatically, rather than asking them to join, raises participation sharply; making organ donation the default increases the supply of donors. Such interventions are cheap, preserve freedom of choice and avoid the resentment that taxes can provoke. Britain\'s Behavioural Insights Team, founded in 2010, became the most visible champion of this approach. Yet the evidence is more mixed than the enthusiasm suggests. Many evaluations cover only a few months and cannot show whether an effect persists, and unsuccessful trials are less likely to be published than successful ones. Some critics add that nudges can distract attention from structural problems, offering a psychological sticking plaster where regulation or investment is needed.'
      },
      {
        label: 'F',
        text: 'Methodological objections cut deeper. Laboratory tasks often present probabilities in ways that no one encounters outside a psychology experiment, and performance improves dramatically when the same information is expressed as frequencies rather than percentages, at which point many apparent errors disappear. If a bias vanishes when a problem is framed naturally, it is unclear whether the fault lies in the person or in the task. The very word bias implies a norm from which the subject has deviated, yet the choice of norm is often arbitrary. A farmer who ignores an unlikely frost may be behaving sensibly, not irrationally. Critics also complain that dual-process explanations are hard to falsify: any result can be assigned after the event to System 1 or System 2, and the theory then accommodates evidence it could never have predicted.'
      },
      {
        label: 'G',
        text: 'None of this means that the research programme was wasted. The experiments of the 1970s destroyed the assumption that ordinary people reason like statisticians, and the study of defaults has saved lives by increasing organ donation. What is doubtful is the grand architecture erected on these findings. It is one thing to say that some thinking is fast and some slow; it is another to claim that the mind contains two distinct systems with fixed properties. A more modest picture fits the evidence: people possess a repertoire of strategies, choose among them according to cost, context and expertise, and often reason well by standards appropriate to their circumstances. Policy should be tested in the field before it is scaled up. The lesson of fifty years of research may be not that we have two minds, but that we have many ways of thinking, and little idea in advance which will serve us best.'
      }
    ],
    vocabularyList: [
      {
        term: 'heuristic',
        partOfSpeech: 'noun',
        phonetic: '/hjʊˈrɪs.tɪk/',
        definition: 'A mental shortcut or rule of thumb that allows a quick decision without full analysis.',
        contextSentence: 'On this view, a heuristic is not a failure of reasoning but a tool adapted to a particular environment.'
      },
      {
        term: 'base rate',
        partOfSpeech: 'noun',
        phonetic: '/ˈbeɪs reɪt/',
        definition: 'The underlying proportion of a population that has a particular characteristic, before other information is considered.',
        contextSentence: 'Asked to judge probabilities, volunteers ignored base rates.'
      },
      {
        term: 'deplete',
        partOfSpeech: 'verb',
        phonetic: '/dɪˈpliːt/',
        definition: 'To use up a resource gradually so that little or none remains.',
        contextSentence: 'Attempts to demonstrate that self-control depletes a limited resource have produced inconsistent results.'
      },
      {
        term: 'outperform',
        partOfSpeech: 'verb',
        phonetic: '/ˌaʊt.pəˈfɔːm/',
        definition: 'To perform better than another person, product or method.',
        contextSentence: 'Simple rules can outperform complicated statistical models when information is scarce.'
      },
      {
        term: 'distortion',
        partOfSpeech: 'noun',
        phonetic: '/dɪˈstɔː.ʃən/',
        definition: 'A change that makes something inaccurate or misleading.',
        contextSentence: 'Some shortcuts do, however, produce systematic distortions.'
      },
      {
        term: 'robust',
        partOfSpeech: 'adjective',
        phonetic: '/rəʊˈbʌst/',
        definition: 'Strong and reliable; able to withstand challenge or variation.',
        contextSentence: 'The effect is robust, but its size varies greatly with context.'
      },
      {
        term: 'falsify',
        partOfSpeech: 'verb',
        phonetic: '/ˈfɔːl.sɪ.faɪ/',
        definition: 'To show that a statement or theory is false, especially by testing it.',
        contextSentence: 'Critics also complain that dual-process explanations are hard to falsify.'
      },
      {
        term: 'repertoire',
        partOfSpeech: 'noun',
        phonetic: '/ˈrep.ə.twɑːr/',
        definition: 'The full range of skills, strategies or responses that a person can use.',
        contextSentence: 'People possess a repertoire of strategies, choose among them according to cost, context and expertise.'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–32: Yes / No / Not Given',
        instructions: 'Questions 27–32: Do the following statements agree with the claims of the writer in the Reading Passage? In boxes 27–32 on your answer sheet, write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'dm-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: 'The experiments of the 1970s proved that human beings are fundamentally irrational.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Yet the interpretation of those experiments is far less settled than their fame implies, and the two-system account built upon them conceals as much as it explains.',
            explanation: 'The writer notes that the experiments produced systematic departures from the rational model, but immediately insists that their interpretation is far from settled and that the two-system account conceals much. Treating them as proof of fundamental irrationality therefore contradicts the writer, so the answer is NO.',
            linearThinking: {
              analyzePredict: 'Distinguish the experimental findings from the writer\'s interpretation of them; the statement makes a strong claim about proof.',
              locateSentence: 'Paragraph A: "Yet the interpretation of those experiments is far less settled than their fame implies, and the two-system account built upon them conceals as much as it explains."',
              coreIdeaConnection: 'If the interpretation is unsettled, the experiments cannot be said to have proved the conclusion the statement attributes to them.',
              paraphrasePairs: [
                { passageText: 'the interpretation of those experiments is far less settled', questionText: 'proved that human beings are fundamentally irrational' }
              ],
              distractorAnalysis: 'The phrase "human irrationality a familiar headline" may lure readers into a YES, but the writer presents it as a media phrase rather than an established fact.'
            }
          },
          {
            id: 'dm-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: 'The writer uses the example of practised skills to challenge the idea of two separate systems.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Mental arithmetic becomes automatic with practice, and expert chess players report instant intuitions that later prove correct.',
            explanation: 'The writer points out that arithmetic can become automatic through practice and that experts may reach correct rapid intuitions, then concludes that the same task can be solved either way and that the two systems may be one flexible apparatus. The example is used precisely to undermine a strict division, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Ask what function the example serves: is it supporting or undermining the two-system model?',
              locateSentence: 'Paragraph B: "Mental arithmetic becomes automatic with practice, and expert chess players report instant intuitions that later prove correct."',
              coreIdeaConnection: 'If effortful tasks become automatic, the boundary between System 1 and System 2 is not fixed, which weakens the case for two separate systems.',
              paraphrasePairs: [
                { passageText: 'mental arithmetic becomes automatic with practice', questionText: 'practised skills' },
                { passageText: 'What looks like two systems may simply be two descriptions of a single flexible apparatus', questionText: 'challenge the idea of two separate systems' }
              ],
              distractorAnalysis: 'A reader might treat the two reaction-time patterns as support for the model, but the writer introduces those patterns as the initial appeal before the objections begin.'
            }
          },
          {
            id: 'dm-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'Research on self-control has confirmed that willpower draws on a limited supply of energy.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Attempts to demonstrate that self-control depletes a limited resource have produced inconsistent results, and large replication studies have found effects close to zero.',
            explanation: 'The passage says attempts to demonstrate the depletion of a limited resource have produced inconsistent results and that large replications found effects close to zero. This contradicts the claim that research has confirmed the account, so the answer is NO.',
            linearThinking: {
              analyzePredict: 'Look for the writer\'s evaluation of the evidence for ego depletion, especially words such as replication or inconsistent.',
              locateSentence: 'Paragraph C: "Attempts to demonstrate that self-control depletes a limited resource have produced inconsistent results, and large replication studies have found effects close to zero."',
              coreIdeaConnection: 'Inconsistent results and near-zero replication effects cannot amount to confirmation of a limited energy supply.',
              paraphrasePairs: [
                { passageText: 'large replication studies have found effects close to zero', questionText: 'has confirmed that willpower draws on a limited supply' }
              ],
              distractorAnalysis: 'The paragraph does explain the theory at first, so a reader who stops before "but its foundations are weaker" may wrongly answer YES.'
            }
          },
          {
            id: 'dm-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'Under some conditions, simple decision rules can be more effective than complex models.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Simple rules such as choose the option you recognise or take the best-known cue and ignore the rest can outperform complicated statistical models when information is scarce, because they waste less effort on noise.',
            explanation: 'The writer states that simple rules can outperform complicated statistical models when information is scarce. This is exactly the claim that simple rules may be more effective than complex models under some conditions, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Look for a comparison between simple rules and complex models in paragraph C.',
              locateSentence: 'Paragraph C: "Simple rules ... can outperform complicated statistical models when information is scarce..."',
              coreIdeaConnection: 'Outperform means be more effective; when information is scarce specifies the conditions.',
              paraphrasePairs: [
                { passageText: 'can outperform complicated statistical models', questionText: 'can be more effective than complex models' },
                { passageText: 'when information is scarce', questionText: 'under some conditions' }
              ],
              distractorAnalysis: 'The claim is qualified rather than absolute, which supports "under some conditions"; a reader who misses the qualifier may reject the statement.'
            }
          },
          {
            id: 'dm-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'The anchoring effect was stronger among the judges than among the other participants in the experiment.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph D says that experienced judges were influenced by the dice and that even specialists who knew the number was random were not immune. It does not compare the strength of the effect in judges with that in any other group, so the comparison is invented and the answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'The statement requires a comparative measurement between judges and another group. Scan paragraph D for any such comparison.',
              locateSentence: 'Paragraph D: "experienced judges who rolled dice before deciding a sentence gave longer sentences after rolling higher numbers. Even specialists who knew the number was random were not immune."',
              coreIdeaConnection: 'The passage establishes that judges were affected; it never measures their susceptibility against anyone else\'s.',
              paraphrasePairs: [
                { passageText: 'Even specialists who knew the number was random were not immune', questionText: 'stronger among the judges than among the other participants' }
              ],
              distractorAnalysis: 'Mentioning judges may seem to invite a comparison with laypeople, but the text supplies no second group and no measurement of relative strength.'
            }
          },
          {
            id: 'dm-q32',
            questionNumber: 32,
            type: 'yes_no_not_given',
            prompt: 'Critics of nudge policies argue that such measures can divert attention from more fundamental problems.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Some critics add that nudges can distract attention from structural problems, offering a psychological sticking plaster where regulation or investment is needed.',
            explanation: 'The writer reports that some critics see nudges as a distraction from structural problems and as a sticking plaster where regulation or investment is required. The statement paraphrases this criticism accurately, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Locate the critics\' objection in paragraph E and identify what they say nudges distract attention from.',
              locateSentence: 'Paragraph E: "Some critics add that nudges can distract attention from structural problems..."',
              coreIdeaConnection: 'Structural problems are the more fundamental problems; distracting attention from them is exactly what the statement describes.',
              paraphrasePairs: [
                { passageText: 'distract attention from structural problems', questionText: 'divert attention from more fundamental problems' },
                { passageText: 'a psychological sticking plaster', questionText: 'such measures' }
              ],
              distractorAnalysis: 'The paragraph also praises nudges as cheap and freedom-preserving, but the statement concerns only the critics\' view, which the writer reports without endorsing.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 33–36: Multiple Choice',
        instructions: 'Questions 33–36: Choose the correct letter, A, B, C or D. Write the correct letter in boxes 33–36 on your answer sheet.',
        questions: [
          {
            id: 'dm-q33',
            questionNumber: 33,
            type: 'multiple_choice',
            prompt: 'What is the writer\'s main objection to the cognitive-miser account?',
            options: [
              'A. It overestimates the amount of glucose the brain uses.',
              'B. It ignores the influence of culture on decision-making.',
              'C. It relies on findings that have not been reliably reproduced.',
              'D. It assumes that every heuristic is equally useful.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Attempts to demonstrate that self-control depletes a limited resource have produced inconsistent results, and large replication studies have found effects close to zero.',
            explanation: 'The writer challenges the account by pointing to inconsistent results and replication studies showing effects close to zero. Option C captures this. Option A reverses the argument, B introduces culture, which is not the objection here, and D is not claimed.',
            linearThinking: {
              analyzePredict: 'Identify the evidence the writer uses to attack the cognitive-miser story.',
              locateSentence: 'Paragraph C: "Attempts to demonstrate that self-control depletes a limited resource have produced inconsistent results, and large replication studies have found effects close to zero."',
              coreIdeaConnection: 'Failed replications undermine the empirical basis of the claim that deliberate thought depletes a limited resource.',
              paraphrasePairs: [
                { passageText: 'large replication studies have found effects close to zero', questionText: 'findings that have not been reliably reproduced' }
              ],
              distractorAnalysis: 'A confuses the amount of glucose with the reliability of the depletion effect; B is a separate critique developed later; D misstates the writer\'s point that heuristics can be well adapted.'
            }
          },
          {
            id: 'dm-q34',
            questionNumber: 34,
            type: 'multiple_choice',
            prompt: 'Why does the writer discuss fast-and-frugal rules?',
            options: [
              'A. To argue that recognition is the only reliable cue.',
              'B. To prove that statistical models are always inferior.',
              'C. To explain why people avoid making difficult decisions.',
              'D. To show that simple strategies can be well suited to their environment.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'On this view, a heuristic is not a failure of reasoning but a tool adapted to a particular environment.',
            explanation: 'The discussion is used to support the view that a heuristic is not a failure of reasoning but a tool adapted to its environment, which matches option D. Option B overstates the claim with "always"; C and A invent conclusions the writer never draws.',
            linearThinking: {
              analyzePredict: 'Ask what the fast-and-frugal research is meant to demonstrate within the writer\'s argument.',
              locateSentence: 'Paragraph C: "a heuristic is not a failure of reasoning but a tool adapted to a particular environment."',
              coreIdeaConnection: 'A tool adapted to an environment is a strategy suited to its circumstances, not a universally superior method.',
              paraphrasePairs: [
                { passageText: 'a tool adapted to a particular environment', questionText: 'well suited to their environment' },
                { passageText: 'simple rules ... can outperform complicated statistical models', questionText: 'simple strategies' }
              ],
              distractorAnalysis: 'B turns a qualified comparison into an absolute rule; C confuses efficiency with avoidance; A singles out one example as the whole argument.'
            }
          },
          {
            id: 'dm-q35',
            questionNumber: 35,
            type: 'multiple_choice',
            prompt: 'What does the writer conclude about the nudge approach?',
            options: [
              'A. Its achievements are genuine, but its evidence base is uneven.',
              'B. It has produced no measurable benefits.',
              'C. It should replace taxation as the main tool of government.',
              'D. It is opposed by the Behavioural Insights Team.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Such interventions are cheap, preserve freedom of choice and avoid the resentment that taxes can provoke.',
            explanation: 'The writer acknowledges real benefits, including higher pension participation and organ donation, yet stresses that evaluations are short and unsuccessful trials tend to go unpublished. Option A balances these points. Option B denies the benefits, C and D misrepresent the passage.',
            linearThinking: {
              analyzePredict: 'Balance the acknowledged successes against the stated limitations of the evidence.',
              locateSentence: 'Paragraph E: "Such interventions are cheap, preserve freedom of choice and avoid the resentment that taxes can provoke" followed by "Yet the evidence is more mixed than the enthusiasm suggests."',
              coreIdeaConnection: 'The achievements are genuine, but the mixed and selectively published evidence makes the evidence base uneven.',
              paraphrasePairs: [
                { passageText: 'the evidence is more mixed than the enthusiasm suggests', questionText: 'its evidence base is uneven' },
                { passageText: 'raises participation sharply; making organ donation the default increases the supply of donors', questionText: 'achievements are genuine' }
              ],
              distractorAnalysis: 'B ignores the documented successes; C confuses "avoids the resentment of taxes" with replacing taxation; D reverses the roles, since the Behavioural Insights Team promoted nudging.'
            }
          },
          {
            id: 'dm-q36',
            questionNumber: 36,
            type: 'multiple_choice',
            prompt: 'Which statement best captures the writer\'s overall position?',
            options: [
              'A. The dual-process model should be discarded together with all its findings.',
              'B. Fast and slow thinking are real patterns, but not evidence of two separate systems.',
              'C. Human beings are fundamentally irrational in most everyday decisions.',
              'D. Psychological research has no useful role in government policy.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'It is one thing to say that some thinking is fast and some slow; it is another to claim that the mind contains two distinct systems with fixed properties.',
            explanation: 'The final paragraph distinguishes the observation that some thinking is fast and some slow from the stronger claim that the mind contains two fixed systems. Option B expresses this distinction. Option A goes too far, C contradicts the passage, and D ignores the writer\'s support for field-tested policy.',
            linearThinking: {
              analyzePredict: 'Read the final paragraph for a calibrated verdict that preserves some findings while rejecting the grand theory.',
              locateSentence: 'Paragraph G: "It is one thing to say that some thinking is fast and some slow; it is another to claim that the mind contains two distinct systems with fixed properties."',
              coreIdeaConnection: 'The writer accepts fast and slow patterns but denies that they justify a two-system architecture.',
              paraphrasePairs: [
                { passageText: 'some thinking is fast and some slow', questionText: 'fast and slow thinking are real patterns' },
                { passageText: 'two distinct systems with fixed properties', questionText: 'two separate systems' }
              ],
              distractorAnalysis: 'A is too radical because the writer says the research programme was not wasted; C is the view the passage opens by complicating; D ignores the positive example of defaults and field testing.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 37–40: Summary Completion',
        instructions: 'Questions 37–40: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 37–40 on your answer sheet.',
        summaryHeading: 'From laboratory findings to public policy',
        summaryTemplate: 'Early experiments seemed to show that people routinely ignore statistical information and rely on mental shortcuts. Later work suggested that many supposed errors were produced by the artificial [BLANK_37] used in laboratories rather than by everyday reasoning. If the identical figures are recast as frequencies instead of percentages, a large number of these supposed mistakes [BLANK_38]. Critics also complain that the two-system model is difficult to [BLANK_39], because almost any result can be explained afterwards. The writer concludes that psychological research should inform policy, but that interventions must be tested in the [BLANK_40] and their failures reported.',
        questions: [
          {
            id: 'dm-q37',
            questionNumber: 37,
            type: 'fill_in_blank',
            prompt: '...produced by the artificial [37] used in laboratories...',
            correctAnswer: 'tasks',
            acceptableAnswers: ['tasks'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Laboratory tasks often present probabilities in ways that no one encounters outside a psychology experiment',
            explanation: 'Paragraph F argues that the problems may lie in the artificial laboratory tasks rather than in the people performing them. The summary condenses this into "the artificial [tasks] used in laboratories".',
            linearThinking: {
              analyzePredict: 'Grammar: a plural noun after "artificial" and before "used in laboratories". Meaning: the experimental procedures or problems.',
              locateSentence: 'Paragraph F: "Laboratory tasks often present probabilities in ways that no one encounters outside a psychology experiment..."',
              coreIdeaConnection: 'Artificial laboratory tasks are the alternative explanation for apparent errors.',
              paraphrasePairs: [
                { passageText: 'laboratory tasks', questionText: 'the artificial tasks used in laboratories' }
              ],
              distractorAnalysis: '"Experiments" would fit grammatically but is not the noun used in the phrase "laboratory tasks"; the instruction requires a word copied from the passage.'
            }
          },
          {
            id: 'dm-q38',
            questionNumber: 38,
            type: 'fill_in_blank',
            prompt: '...a large number of these supposed mistakes [38].',
            correctAnswer: 'disappear',
            acceptableAnswers: ['disappear'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'performance improves dramatically when the same information is expressed as frequencies rather than percentages, at which point many apparent errors disappear.',
            explanation: 'Paragraph F states that once the same information is expressed as frequencies rather than percentages, many apparent errors disappear. The summary paraphrases "many apparent errors" as "a large number of these supposed mistakes", so the missing verb is "disappear".',
            linearThinking: {
              analyzePredict: 'Grammar: a plural verb after "a large number of these supposed mistakes". Meaning: the errors cease to be observed under a different presentation.',
              locateSentence: 'Paragraph F: "...performance improves dramatically when the same information is expressed as frequencies rather than percentages, at which point many apparent errors disappear."',
              coreIdeaConnection: 'The disappearance of errors under natural frequency formats supports the claim that the fault lies in the task.',
              paraphrasePairs: [
                { passageText: 'the same information is expressed as frequencies rather than percentages', questionText: 'the identical figures are recast as frequencies instead of percentages' },
                { passageText: 'many apparent errors disappear', questionText: 'a large number of these supposed mistakes [38]' }
              ],
              distractorAnalysis: '"Vanish" is a close synonym but is not in the passage; "improve" would reverse the meaning because the errors are what cease.'
            }
          },
          {
            id: 'dm-q39',
            questionNumber: 39,
            type: 'fill_in_blank',
            prompt: '...the two-system model is difficult to [39]...',
            correctAnswer: 'falsify',
            acceptableAnswers: ['falsify'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Critics also complain that dual-process explanations are hard to falsify: any result can be assigned after the event to System 1 or System 2, and the theory then accommodates evidence it could never have predicted.',
            explanation: 'Paragraph F reports the criticism that dual-process explanations are hard to falsify because any result can be assigned to one system after the event. The missing verb is "falsify".',
            linearThinking: {
              analyzePredict: 'Grammar: a base verb after "difficult to". Meaning: impossible or hard to prove wrong by testing.',
              locateSentence: 'Paragraph F: "Critics also complain that dual-process explanations are hard to falsify..."',
              coreIdeaConnection: 'A theory that accommodates any result cannot be tested against the possibility of being wrong.',
              paraphrasePairs: [
                { passageText: 'hard to falsify', questionText: 'difficult to falsify' },
                { passageText: 'any result can be assigned after the event', questionText: 'almost any result can be explained afterwards' }
              ],
              distractorAnalysis: '"Test" fits the grammar but is too general; the specific technical verb the passage uses, and the one that captures unfalsifiability, is "falsify".'
            }
          },
          {
            id: 'dm-q40',
            questionNumber: 40,
            type: 'fill_in_blank',
            prompt: '...interventions must be tested in the [40] and their failures reported.',
            correctAnswer: 'field',
            acceptableAnswers: ['field'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Policy should be tested in the field before it is scaled up.',
            explanation: 'Paragraph G recommends testing policy in the field before scaling it up. The summary turns this into a requirement that interventions be tested in the field, so the answer is "field".',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "in the". Meaning: real-world settings rather than laboratories.',
              locateSentence: 'Paragraph G: "Policy should be tested in the field before it is scaled up."',
              coreIdeaConnection: 'The field is the real-world context in which interventions must be evaluated.',
              paraphrasePairs: [
                { passageText: 'tested in the field before it is scaled up', questionText: 'tested in the field and their failures reported' }
              ],
              distractorAnalysis: '"Laboratory" is the opposite setting and would reverse the writer\'s recommendation; "practice" is not used in this sense in the passage.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'rd-sleep-memory',
    imageUrl: '/images/library/sleep-memory.webp',
    imageAlt: 'An illustration of sleep and memory connections',
    title: 'The Architecture of Sleep and Memory',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Cognitive Neuroscience',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 890,
    takesCount: 2950,
    paragraphs: [
      {
        label: 'A',
        text: 'For centuries, sleep was treated as a passive interval in which the body simply switched off. Philosophers and physicians described it as a suspension of the senses, a nightly absence of the mind that allowed the muscles to recover. The invention of the electroencephalograph in the 1920s made that picture untenable. Recordings from the scalp revealed that the sleeping brain produces organised patterns of electrical activity, and in 1953 researchers identified a stage of rapid eye movement sleep in which the brain looks almost as active as it does when awake. A night\'s sleep, we now know, is not a single state but a cycle of roughly ninety minutes, repeated four or five times, in which distinct stages alternate according to a fairly stable schedule. By the 1960s, laboratories were routinely waking volunteers at different stages in order to map the cycle, a procedure that was uncomfortable but highly revealing.'
      },
      {
        label: 'B',
        text: 'Attention soon turned to memory. Consolidation is the process by which a fragile new trace is stabilised into durable knowledge. According to the standard account, the hippocampus acts as a temporary buffer: it registers the day\'s experiences quickly, but its capacity is limited and its contents are vulnerable to interference. During sleep, the hippocampus replays those traces to the neocortex, the extensive outer layer that stores permanent knowledge, and repeated dialogue between the two gradually transfers and integrates them. The theory explains why memories often seem to improve after a night\'s sleep even though no new information has been acquired. The theory is not universally accepted, and some researchers argue that memories can also be reorganised without sleep, though the evidence for that view remains thinner.'
      },
      {
        label: 'C',
        text: 'Slow-wave sleep, the deepest stage of non-REM sleep, provides the chemical conditions for this transfer. As the night deepens, levels of acetylcholine, a neurotransmitter involved in encoding and sensory processing, fall sharply. In this quieter chemical environment, the hippocampus produces bursts of coordinated activity known as sharp-wave ripples. Recordings from sleeping rats made the pattern visible: sequences of place-cell activity that had occurred while the animals explored a maze were repeated during sleep, compressed many times faster than in waking experience. The same replay, it is thought, allows the sleeping brain to strengthen important connections while leaving older memories largely intact.'
      },
      {
        label: 'D',
        text: 'Rapid eye movement sleep looks very different. The eyes move, the cortex is highly active and dreaming is vivid, yet the chemical environment resembles wakefulness more than slow-wave sleep does. Its function appears to be less about preserving facts than about extracting structure. Research at Harvard Medical School reported that participants who had spent time in REM sleep were around thirty per cent better at spotting hidden solutions to word puzzles than participants who had been kept awake. Other studies link REM to emotional processing: the sleeping brain may strip the sting from painful memories while retaining their content. The evidence is suggestive rather than conclusive, since depriving people selectively of one sleep stage is difficult to do cleanly. Dreams themselves are also hard to study, since reports are subjective and easily distorted by the act of waking.'
      },
      {
        label: 'E',
        text: 'The consequences of insufficient sleep are easier to demonstrate. When slow-wave sleep is curtailed after a study session, newly formed memories remain unusually vulnerable to interference the next day. One widely cited experiment found that students who slept less than six hours forgot up to forty per cent of newly learned vocabulary, whereas those who slept seven or eight hours retained most of it. Chronic short sleep has also been associated with reduced neuroplasticity, the brain\'s capacity to reorganise its connections, and with poorer performance on tests of attention. Adolescents and shift workers are especially exposed, since their schedules frequently conflict with the body\'s internal clock. Even a single night of restricted sleep can impair the encoding of new material the following morning.'
      },
      {
        label: 'F',
        text: 'Can sleep be manipulated to improve learning? Targeted memory reactivation attempts to do exactly that. Participants learn a task while a particular sound or odour is present; later, while they are in slow-wave sleep, the same cue is presented faintly. The cue appears to trigger replay of the associated material, and several experiments report gains in recall of around fifteen per cent. The technique is elegant, but the samples have been small, the effects modest, and most studies have been conducted in laboratories rather than in homes. It is not yet clear whether the gains last for weeks or vanish within days, nor whether the method works equally well for skills and for facts.'
      },
      {
        label: 'G',
        text: 'Clinical hopes have run ahead of the evidence. If sleep really does consolidate memory, then treating sleep problems might slow cognitive decline in conditions such as Alzheimer\'s disease, and sleep-based therapies might help patients recovering from a stroke. Some preliminary trials are under way, but no intervention has yet been shown to reverse or prevent dementia. Nor is the popular advice to track one\'s sleep with a wrist device well founded: consumer monitors estimate sleep stages from movement and heart rate, and their accuracy varies considerably between individuals. The most reliable advice remains unglamorous. Regular hours, a dark and quiet room and a consistent routine are supported by far more evidence than any gadget or supplement. Sleep matters enormously; sleep engineering, so far, much less. Supplements marketed for brain health rarely mention that their evidence is weaker still.'
      }
    ],
    vocabularyList: [
      {
        term: 'consolidation',
        partOfSpeech: 'noun',
        phonetic: '/kənˌsɒl.ɪˈdeɪ.ʃən/',
        definition: 'The process of making a memory or structure stronger and more permanent.',
        contextSentence: 'Consolidation is the process by which a fragile new trace is stabilised into durable knowledge.'
      },
      {
        term: 'buffer',
        partOfSpeech: 'noun',
        phonetic: '/ˈbʌf.ər/',
        definition: 'Something that temporarily holds or protects data, materials or information.',
        contextSentence: 'The hippocampus acts as a temporary buffer: it registers the day\'s experiences quickly, but its capacity is limited.'
      },
      {
        term: 'neurotransmitter',
        partOfSpeech: 'noun',
        phonetic: '/ˌnjʊə.rəʊ.trænzˈmɪt.ər/',
        definition: 'A chemical substance that carries signals between nerve cells.',
        contextSentence: 'Levels of acetylcholine, a neurotransmitter involved in encoding and sensory processing, fall sharply.'
      },
      {
        term: 'neuroplasticity',
        partOfSpeech: 'noun',
        phonetic: '/ˌnjʊə.rəʊ.plæsˈtɪs.ə.ti/',
        definition: 'The brain\'s ability to reorganise itself by forming new neural connections.',
        contextSentence: 'Chronic short sleep has also been associated with reduced neuroplasticity, the brain\'s capacity to reorganise its connections.'
      },
      {
        term: 'curtail',
        partOfSpeech: 'verb',
        phonetic: '/kɜːˈteɪl/',
        definition: 'To reduce or limit something before it is complete.',
        contextSentence: 'When slow-wave sleep is curtailed after a study session, newly formed memories remain unusually vulnerable to interference the next day.'
      },
      {
        term: 'reactivation',
        partOfSpeech: 'noun',
        phonetic: '/riˌæk.tɪˈveɪ.ʃən/',
        definition: 'The process of making something active again, especially a memory or biological response.',
        contextSentence: 'Targeted memory reactivation attempts to do exactly that.'
      },
      {
        term: 'preliminary',
        partOfSpeech: 'adjective',
        phonetic: '/prɪˈlɪm.ɪ.nər.i/',
        definition: 'Coming before a more important or complete stage; initial and provisional.',
        contextSentence: 'Some preliminary trials are under way, but no intervention has yet been shown to reverse or prevent dementia.'
      },
      {
        term: 'unglamorous',
        partOfSpeech: 'adjective',
        phonetic: '/ʌnˈɡlæm.ər.əs/',
        definition: 'Not exciting or attractive, but often useful or necessary.',
        contextSentence: 'The most reliable advice remains unglamorous.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 14–20: Matching Headings',
        instructions: 'Questions 14–20: The Reading Passage has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below. Write the correct number, i–x, in boxes 14–20 on your answer sheet.',
        optionsPool: [
          { key: 'i', label: 'i. A long-held assumption overturned' },
          { key: 'ii', label: 'ii. Cooperation between two memory systems' },
          { key: 'iii', label: 'iii. The cost of insufficient sleep' },
          { key: 'iv', label: 'iv. A treatment that is not yet proven' },
          { key: 'v', label: 'v. Chemical conditions that permit replay' },
          { key: 'vi', label: 'vi. A stage linked to flexible thinking' },
          { key: 'vii', label: 'vii. A natural limit on storage' },
          { key: 'viii', label: 'viii. Advice that is better supported than gadgets' },
          { key: 'ix', label: 'ix. External cues used to strengthen memory' },
          { key: 'x', label: 'x. A misleading measure of sleep quality' }
        ],
        questions: [
          {
            id: 'sm-q14',
            questionNumber: 14,
            type: 'matching_headings',
            prompt: 'Paragraph A',
            correctAnswer: 'i. A long-held assumption overturned',
            acceptableAnswers: ['i', 'i.', 'A long-held assumption overturned', 'i. A long-held assumption overturned'],
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Recordings from the scalp revealed that the sleeping brain produces organised patterns of electrical activity, and in 1953 researchers identified a stage of rapid eye movement sleep in which the brain looks almost as active as it does when awake.',
            explanation: 'Paragraph A sets out the old view of sleep as a passive switching-off, then describes how electroencephalography revealed organised brain activity and REM sleep. The main idea is the overturning of a long-held assumption, not a detail about sleep cycles.',
            linearThinking: {
              analyzePredict: 'Identify the contrast between the historical view of sleep and the modern evidence that replaced it.',
              locateSentence: 'Paragraph A: "For centuries, sleep was treated as a passive interval ... The invention of the electroencephalograph in the 1920s made that picture untenable."',
              coreIdeaConnection: 'A picture made untenable is an assumption overturned; the rest of the paragraph supplies the evidence that did so.',
              paraphrasePairs: [
                { passageText: 'made that picture untenable', questionText: 'overturned' },
                { passageText: 'For centuries, sleep was treated as a passive interval', questionText: 'a long-held assumption' }
              ],
              distractorAnalysis: 'Heading x mentions measurement of sleep, which appears here, but the paragraph is about the discovery of active sleep rather than the accuracy of any measure.'
            }
          },
          {
            id: 'sm-q15',
            questionNumber: 15,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'ii. Cooperation between two memory systems',
            acceptableAnswers: ['ii', 'ii.', 'Cooperation between two memory systems', 'ii. Cooperation between two memory systems'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'During sleep, the hippocampus replays those traces to the neocortex, the extensive outer layer that stores permanent knowledge, and repeated dialogue between the two gradually transfers and integrates them.',
            explanation: 'Paragraph B describes the hippocampus as a temporary store and the neocortex as the permanent store, then explains that repeated dialogue between them transfers and integrates memories. This is cooperation between two memory systems.',
            linearThinking: {
              analyzePredict: 'Look for two anatomical structures and the relationship between them.',
              locateSentence: 'Paragraph B: "the hippocampus replays those traces to the neocortex ... repeated dialogue between the two gradually transfers and integrates them."',
              coreIdeaConnection: 'Replay from one structure to the other, followed by dialogue and integration, is cooperation rather than competition.',
              paraphrasePairs: [
                { passageText: 'repeated dialogue between the two', questionText: 'cooperation between two memory systems' },
                { passageText: 'the hippocampus ... the neocortex', questionText: 'two memory systems' }
              ],
              distractorAnalysis: 'Heading vii, a natural limit on storage, is mentioned as a property of the hippocampus, but it is a supporting detail rather than the paragraph\'s main point.'
            }
          },
          {
            id: 'sm-q16',
            questionNumber: 16,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'v. Chemical conditions that permit replay',
            acceptableAnswers: ['v', 'v.', 'Chemical conditions that permit replay', 'v. Chemical conditions that permit replay'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In this quieter chemical environment, the hippocampus produces bursts of coordinated activity known as sharp-wave ripples.',
            explanation: 'Paragraph C explains that falling acetylcholine creates a quieter chemical environment in which sharp-wave ripples and replay can occur. The paragraph is organised around the chemical conditions that make replay possible.',
            linearThinking: {
              analyzePredict: 'Identify the cause-and-effect chain linking a chemical change to a pattern of brain activity.',
              locateSentence: 'Paragraph C: "levels of acetylcholine ... fall sharply. In this quieter chemical environment, the hippocampus produces bursts of coordinated activity known as sharp-wave ripples."',
              coreIdeaConnection: 'The fall in acetylcholine creates the conditions; the ripples are the replay activity that those conditions permit.',
              paraphrasePairs: [
                { passageText: 'in this quieter chemical environment', questionText: 'chemical conditions' },
                { passageText: 'produces bursts of coordinated activity known as sharp-wave ripples', questionText: 'permit replay' }
              ],
              distractorAnalysis: 'The rat experiment and the maze are evidence for replay, but they illustrate the mechanism rather than supply the paragraph\'s main idea.'
            }
          },
          {
            id: 'sm-q17',
            questionNumber: 17,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'vi. A stage linked to flexible thinking',
            acceptableAnswers: ['vi', 'vi.', 'A stage linked to flexible thinking', 'vi. A stage linked to flexible thinking'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Its function appears to be less about preserving facts than about extracting structure.',
            explanation: 'Paragraph D contrasts REM sleep with slow-wave sleep and links REM to extracting structure, solving puzzles and processing emotion rather than preserving facts. This is a stage associated with flexible rather than literal thinking.',
            linearThinking: {
              analyzePredict: 'Look for the function attributed to REM sleep and the contrast with fact preservation.',
              locateSentence: 'Paragraph D: "Its function appears to be less about preserving facts than about extracting structure."',
              coreIdeaConnection: 'Extracting structure and spotting hidden solutions are forms of flexible thinking, as opposed to rote retention.',
              paraphrasePairs: [
                { passageText: 'extracting structure', questionText: 'flexible thinking' },
                { passageText: 'Rapid eye movement sleep', questionText: 'a stage' }
              ],
              distractorAnalysis: 'Heading iii mentions insufficient sleep, which is not discussed in paragraph D; heading ix concerns external cues, which belong to paragraph F.'
            }
          },
          {
            id: 'sm-q18',
            questionNumber: 18,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'iii. The cost of insufficient sleep',
            acceptableAnswers: ['iii', 'iii.', 'The cost of insufficient sleep', 'iii. The cost of insufficient sleep'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'One widely cited experiment found that students who slept less than six hours forgot up to forty per cent of newly learned vocabulary, whereas those who slept seven or eight hours retained most of it.',
            explanation: 'Paragraph E documents the damage caused by inadequate sleep: forgotten vocabulary, vulnerability to interference, reduced neuroplasticity and poorer attention. The unifying idea is the cost of not sleeping enough.',
            linearThinking: {
              analyzePredict: 'Treat the paragraph as a list of negative outcomes and identify the common cause.',
              locateSentence: 'Paragraph E: "The consequences of insufficient sleep are easier to demonstrate."',
              coreIdeaConnection: 'Consequences of insufficient sleep are costs, and every example that follows quantifies them.',
              paraphrasePairs: [
                { passageText: 'the consequences of insufficient sleep', questionText: 'the cost of insufficient sleep' },
                { passageText: 'forgot up to forty per cent of newly learned vocabulary', questionText: 'cost' }
              ],
              distractorAnalysis: 'The paragraph mentions neuroplasticity, but heading vii refers to storage limits, not to the effects of sleep loss.'
            }
          },
          {
            id: 'sm-q19',
            questionNumber: 19,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'ix. External cues used to strengthen memory',
            acceptableAnswers: ['ix', 'ix.', 'External cues used to strengthen memory', 'ix. External cues used to strengthen memory'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The cue appears to trigger replay of the associated material, and several experiments report gains in recall of around fifteen per cent.',
            explanation: 'Paragraph F explains targeted memory reactivation, in which a sound or odour presented during sleep acts as an external cue that triggers replay and improves recall. This matches heading ix.',
            linearThinking: {
              analyzePredict: 'Identify what is presented during sleep and what effect it is claimed to have on memory.',
              locateSentence: 'Paragraph F: "while they are in slow-wave sleep, the same cue is presented faintly. The cue appears to trigger replay ... gains in recall of around fifteen per cent."',
              coreIdeaConnection: 'A sound or odour is an external cue; triggering replay and improving recall is strengthening memory.',
              paraphrasePairs: [
                { passageText: 'the same cue is presented faintly', questionText: 'external cues' },
                { passageText: 'gains in recall of around fifteen per cent', questionText: 'strengthen memory' }
              ],
              distractorAnalysis: 'Heading iv sounds relevant because the paragraph mentions applications, but its focus is the method and its evidence, not an unproven treatment for disease.'
            }
          },
          {
            id: 'sm-q20',
            questionNumber: 20,
            type: 'matching_headings',
            prompt: 'Paragraph G',
            correctAnswer: 'iv. A treatment that is not yet proven',
            acceptableAnswers: ['iv', 'iv.', 'A treatment that is not yet proven', 'iv. A treatment that is not yet proven'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Clinical hopes have run ahead of the evidence.',
            explanation: 'Paragraph G cautions that hopes of using sleep-based therapies to slow dementia or aid stroke recovery have outpaced the evidence, since no intervention has yet been shown to work. The main idea is a potential treatment that remains unproven.',
            linearThinking: {
              analyzePredict: 'Find the paragraph\'s central warning about the gap between hope and demonstrated effectiveness.',
              locateSentence: 'Paragraph G: "Clinical hopes have run ahead of the evidence."',
              coreIdeaConnection: 'Hopes running ahead of evidence means the treatment is not yet proven, however promising it sounds.',
              paraphrasePairs: [
                { passageText: 'clinical hopes have run ahead of the evidence', questionText: 'a treatment that is not yet proven' },
                { passageText: 'no intervention has yet been shown to reverse or prevent dementia', questionText: 'not yet proven' }
              ],
              distractorAnalysis: 'Heading viii fits the final advice about sleep habits, but that advice is a closing detail; the paragraph opens and is framed by the unproven clinical hopes.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 21–23: Multiple Choice',
        instructions: 'Questions 21–23: Choose the correct letter, A, B, C or D. Write the correct letter in boxes 21–23 on your answer sheet.',
        questions: [
          {
            id: 'sm-q21',
            questionNumber: 21,
            type: 'multiple_choice',
            prompt: 'According to paragraph B, what is the role of the hippocampus during wakefulness?',
            options: [
              'A. It stores permanent semantic knowledge.',
              'B. It controls the cycle of sleep stages.',
              'C. It produces acetylcholine for the neocortex.',
              'D. It holds new information for a limited period.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'According to the standard account, the hippocampus acts as a temporary buffer: it registers the day\'s experiences quickly, but its capacity is limited and its contents are vulnerable to interference.',
            explanation: 'Paragraph B calls the hippocampus a temporary buffer whose capacity is limited, which means it holds new information only for a limited period. Permanent storage belongs to the neocortex, so A is wrong; C and B assign functions not given to the hippocampus.',
            linearThinking: {
              analyzePredict: 'Find the metaphor used for the hippocampus and what it implies about duration and capacity.',
              locateSentence: 'Paragraph B: "the hippocampus acts as a temporary buffer: it registers the day\'s experiences quickly, but its capacity is limited..."',
              coreIdeaConnection: 'A temporary buffer with limited capacity holds information only briefly, before transferring it elsewhere.',
              paraphrasePairs: [
                { passageText: 'acts as a temporary buffer', questionText: 'holds new information for a limited period' },
                { passageText: 'its capacity is limited', questionText: 'limited period' }
              ],
              distractorAnalysis: 'A describes the neocortex, not the hippocampus; C confuses acetylcholine, discussed in paragraph C; B invents a control function never attributed to it.'
            }
          },
          {
            id: 'sm-q22',
            questionNumber: 22,
            type: 'multiple_choice',
            prompt: 'Why does the writer describe the experiment with sleeping rats?',
            options: [
              'A. To show that patterns of neural activity are repeated during sleep.',
              'B. To prove that animals experience dreams.',
              'C. To argue that maze learning is unique to rats.',
              'D. To compare the length of rat and human sleep cycles.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'sequences of place-cell activity that had occurred while the animals explored a maze were repeated during sleep, compressed many times faster than in waking experience.',
            explanation: 'The rat experiment is introduced to make replay visible: sequences of place-cell activity from waking exploration were repeated during sleep. Option A states this. The passage does not claim that rats dream, that maze learning is unique to them, or compare sleep-cycle lengths.',
            linearThinking: {
              analyzePredict: 'Ask what the animal evidence demonstrates about brain activity during sleep.',
              locateSentence: 'Paragraph C: "sequences of place-cell activity that had occurred while the animals explored a maze were repeated during sleep..."',
              coreIdeaConnection: 'Repeated sequences constitute neural replay, which is the phenomenon the writer is explaining.',
              paraphrasePairs: [
                { passageText: 'were repeated during sleep', questionText: 'patterns of neural activity are repeated during sleep' },
                { passageText: 'sequences of place-cell activity', questionText: 'patterns of neural activity' }
              ],
              distractorAnalysis: 'B goes beyond the evidence: replay is not the same as dreaming; C and D draw conclusions the passage never suggests.'
            }
          },
          {
            id: 'sm-q23',
            questionNumber: 23,
            type: 'multiple_choice',
            prompt: 'What does the writer say about targeted memory reactivation?',
            options: [
              'A. It has been shown to cure dementia.',
              'B. It produces larger gains for skills than for facts.',
              'C. Its results are promising but come from small-scale laboratory studies.',
              'D. It requires participants to remain awake throughout the night.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The technique is elegant, but the samples have been small, the effects modest, and most studies have been conducted in laboratories rather than in homes.',
            explanation: 'The writer reports gains of around fifteen per cent but immediately qualifies them: samples were small, effects modest and most studies laboratory-based. Option C restates this balanced assessment. A is explicitly contradicted later, B is not established, and D reverses the procedure.',
            linearThinking: {
              analyzePredict: 'Separate the reported gains from the caveats attached to them.',
              locateSentence: 'Paragraph F: "The technique is elegant, but the samples have been small, the effects modest, and most studies have been conducted in laboratories rather than in homes."',
              coreIdeaConnection: 'Elegant but small-scale and laboratory-bound is exactly what "promising but based on small-scale laboratory studies" means.',
              paraphrasePairs: [
                { passageText: 'the samples have been small', questionText: 'small-scale' },
                { passageText: 'most studies have been conducted in laboratories', questionText: 'laboratory studies' }
              ],
              distractorAnalysis: 'A confuses a future possibility mentioned in paragraph G with a demonstrated cure; B and D are unsupported and D contradicts the design of the method.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 24–26: Summary Completion',
        instructions: 'Questions 24–26: Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 24–26 on your answer sheet.',
        summaryHeading: 'How sleep affects learning',
        summaryTemplate: 'During slow-wave sleep, levels of [BLANK_24] fall sharply, creating conditions in which the hippocampus can replay the day\'s activity. In one well-known study, learners who got under six hours of sleep lost as much as two-fifths of the new [BLANK_25] they had studied. Researchers have also found that a faint sound or smell presented during sleep can improve later [BLANK_26].',
        questions: [
          {
            id: 'sm-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: 'During slow-wave sleep, levels of [24] fall sharply...',
            correctAnswer: 'acetylcholine',
            acceptableAnswers: ['acetylcholine'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'As the night deepens, levels of acetylcholine, a neurotransmitter involved in encoding and sensory processing, fall sharply.',
            explanation: 'Paragraph C states that levels of acetylcholine fall sharply as the night deepens. The summary keeps the same verb, so the missing noun is "acetylcholine".',
            linearThinking: {
              analyzePredict: 'Grammar: an uncountable noun after "levels of". Meaning: a neurotransmitter whose drop accompanies deep sleep.',
              locateSentence: 'Paragraph C: "levels of acetylcholine, a neurotransmitter involved in encoding and sensory processing, fall sharply."',
              coreIdeaConnection: 'The fall in acetylcholine is the chemical change that permits replay.',
              paraphrasePairs: [
                { passageText: 'levels of acetylcholine ... fall sharply', questionText: 'levels of acetylcholine fall sharply' }
              ],
              distractorAnalysis: '"Neurotransmitter" is the category word, but the blank asks for the specific substance; "glucose" belongs to a different topic and does not appear in this passage.'
            }
          },
          {
            id: 'sm-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: '...lost as much as two-fifths of the new [25] they had studied.',
            correctAnswer: 'vocabulary',
            acceptableAnswers: ['vocabulary'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'One widely cited experiment found that students who slept less than six hours forgot up to forty per cent of newly learned vocabulary, whereas those who slept seven or eight hours retained most of it.',
            explanation: 'Paragraph E reports that students sleeping less than six hours forgot up to forty per cent of newly learned vocabulary. The noun is copied directly from the passage.',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "newly learned". Meaning: the material the students had studied.',
              locateSentence: 'Paragraph E: "forgot up to forty per cent of newly learned vocabulary."',
              coreIdeaConnection: 'The percentage and the sleep threshold identify the experiment; the missing noun is what was learned.',
              paraphrasePairs: [
                { passageText: 'forgot up to forty per cent of newly learned vocabulary', questionText: 'lost as much as two-fifths of the new [25] they had studied' },
                { passageText: 'students who slept less than six hours', questionText: 'learners who got under six hours of sleep' }
              ],
              distractorAnalysis: '"Words" would fit the meaning but is not the noun used in the passage, and "memory" is too general to complete "newly learned memory".'
            }
          },
          {
            id: 'sm-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: '...a faint sound or smell presented during sleep can improve later [26].',
            correctAnswer: 'recall',
            acceptableAnswers: ['recall'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The cue appears to trigger replay of the associated material, and several experiments report gains in recall of around fifteen per cent.',
            explanation: 'Paragraph F says the cue triggers replay and that experiments report gains in recall. Improving later recall is the paraphrase of "gains in recall", so the missing noun is "recall".',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "improve later". Meaning: the ability to remember material.',
              locateSentence: 'Paragraph F: "several experiments report gains in recall of around fifteen per cent."',
              coreIdeaConnection: 'Gains in recall mean that recall improves, which is exactly the summary\'s claim.',
              paraphrasePairs: [
                { passageText: 'gains in recall', questionText: 'improve later recall' },
                { passageText: 'a particular sound or odour', questionText: 'a faint sound or smell' }
              ],
              distractorAnalysis: '"Memory" is related but would produce "improve later memory", a less precise paraphrase; the passage\'s own noun for the measured improvement is "recall".'
            }
          }
        ]
      }
    ]
  },
  ...MORE_READING_PASSAGES_3,
  ...MORE_READING_PASSAGES,
  ...MORE_READING_PASSAGES_4,
  ...MORE_READING_PASSAGES_2,
  ...FORECAST_READING_PASSAGES
];
