import { ReadingPassage } from '@/types/reading';

// ---------------------------------------------------------------------------
// FORECAST-STYLE PASSAGES — original passages built on topics circulating in
// recent real exams and forecast lists (see docs/content-forecast.md).
// ---------------------------------------------------------------------------

export const FORECAST_READING_PASSAGES: ReadingPassage[] = [
  // -------------------------------------------------------------------------
  // PASSAGE 1 (EASY) — The Potato
  // -------------------------------------------------------------------------
  {
    id: 'rd-potato-history',
    imageUrl: '/images/library/coffee-trade.webp',
    imageAlt: 'Sacks of harvested produce stacked for shipping',
    title: 'The Potato: A Global History',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'Agriculture & History',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 773,
    takesCount: 1540,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Of all the foods that crossed the Atlantic after 1492, none had a deeper effect on the ordinary diet of Europe than a small tuber domesticated high in the South American Andes. Farmers there had been cultivating potatoes for at least seven thousand years, selecting them in the cold, thin air around Lake Titicaca where few other crops would grow. By the time Spanish soldiers arrived in the sixteenth century, Andean communities were growing several thousand distinct varieties, ranging in colour from pale yellow to almost black, and preserving a freeze-dried form called chuño that could be stored for years. Spanish colonists learned to rely on chuño to feed the conscripted workers of the silver mines.'
      },
      {
        label: 'B',
        text: 'The potato reached Spain in the second half of the sixteenth century, probably aboard ships returning from the port of Cartagena in present-day Colombia. Its reception was cool. Because the plant belongs to the same family as deadly nightshade, many Europeans suspected it of being poisonous, and its knobbly appearance inspired tales that it caused leprosy or worse. For several decades it circulated mainly among botanists and collectors, who prized it as an exotic curiosity and grew it in ornamental gardens rather than kitchen plots. Physicians argued over whether the tuber heated or cooled the body, and a few parishes banned it from church land entirely.'
      },
      {
        label: 'C',
        text: 'What turned a curiosity into a staple was hunger. The grain harvests of Europe failed repeatedly in the seventeenth and eighteenth centuries, and a crop that produced more calories per hectare than wheat and could grow in poor soil became attractive to rulers facing restive populations. King Frederick the Great of Prussia ordered his subjects to plant potatoes in 1756, backing the order with officials who inspected villages for compliance. In France the pharmacist Antoine Parmentier waged a long publicity campaign, hosting potato dinners for celebrities and posting guards around a royal potato field, on the correct assumption that peasants would steal what was so carefully protected. By the late eighteenth century it was routine for European governments to hand out free seed potatoes to villages recovering from failed harvests.'
      },
      {
        label: 'D',
        text: 'Nowhere did the potato take hold more completely than in Ireland. Introduced around 1600, it allowed families to feed themselves on plots too small for grain, and it underpinned a population that grew from roughly two million in 1700 to more than eight million by 1841. Contemporaries recorded whole districts subsisting on little else. The dependence carried a terrible risk. When a water mould, Phytophthora infestans, reached Ireland in 1845 it destroyed successive harvests, and over the following seven years about a million people died of hunger and disease. A further million emigrated, most of them to North America, beginning a demographic decline that continued for a century.'
      },
      {
        label: 'E',
        text: 'The potato’s influence was not confined to Ireland. A group of economic historians has argued that the crop can explain a significant share of Europe’s population growth and urbanisation between 1700 and 1900, on the grounds that it delivered more nutrition per hectare than any grain and lifted children above the threshold at which chronic hunger stunts growth. The claim is debated — improved trade and public sanitation were advancing at the same time — but it is notable that the regions that adopted the potato earliest tended also to industrialise early.'
      },
      {
        label: 'F',
        text: 'The twentieth century transformed the potato into an industrial product. Potato crisps, first fried in the 1850s, became a mass-market snack once packaging could keep them fresh; frozen chips followed after the Second World War, carried by the spread of domestic freezers and fast-food chains. More consequential still was the crop’s eastward expansion. Chinese farmers planted it in mountain districts where rice would not grow, and by the early twenty-first century China had become the largest producer in the world, harvesting more than ninety million tonnes a year. The average American now consumes roughly twenty kilograms of potatoes a year, most of them in processed form.'
      },
      {
        label: 'G',
        text: 'For all its success, the potato remains vulnerable. Commercial farming relies on a handful of high-yielding varieties, a narrowness that recalls the genetic uniformity which left Ireland’s crop so exposed to blight. The International Potato Center in Peru conserves more than four thousand varieties as a living library, and breeders now draw on that stock to develop strains that can tolerate drought, heat and new forms of disease. The tuber’s long journey suggests that its future, like its past, will be shaped less by any single innovation than by the diversity it has always carried within it. Demand is still growing fastest in Africa and Asia, where the crop continues to spread into new districts.'
      }
    ],
    vocabularyList: [
      {
        term: 'tuber',
        partOfSpeech: 'noun',
        phonetic: '/ˈtjuː.bər/',
        definition: 'A swollen underground stem of a plant, such as a potato, that stores food.',
        contextSentence: 'a small tuber domesticated high in the South American Andes'
      },
      {
        term: 'staple',
        partOfSpeech: 'noun',
        phonetic: '/ˈsteɪ.pəl/',
        definition: 'A basic food that forms a large part of what people eat every day.',
        contextSentence: 'What turned a curiosity into a staple was hunger.'
      },
      {
        term: 'restive',
        partOfSpeech: 'adjective',
        phonetic: '/ˈres.tɪv/',
        definition: 'Difficult to control because of impatience or dissatisfaction.',
        contextSentence: 'became attractive to rulers facing restive populations'
      },
      {
        term: 'blight',
        partOfSpeech: 'noun',
        phonetic: '/blaɪt/',
        definition: 'A disease that damages and destroys plants, especially crops.',
        contextSentence: 'it destroyed successive harvests'
      },
      {
        term: 'emigrate',
        partOfSpeech: 'verb',
        phonetic: '/ˈem.ɪ.ɡreɪt/',
        definition: 'To leave your own country to live permanently in another.',
        contextSentence: 'A further million emigrated, most of them to North America'
      },
      {
        term: 'stunt',
        partOfSpeech: 'verb',
        phonetic: '/stʌnt/',
        definition: 'To prevent someone or something from growing or developing fully.',
        contextSentence: 'the threshold at which chronic hunger stunts growth'
      },
      {
        term: 'consequential',
        partOfSpeech: 'adjective',
        phonetic: '/ˌkɒn.sɪˈkwen.ʃəl/',
        definition: 'Important or significant in its effects.',
        contextSentence: 'More consequential still was the crop’s eastward expansion.'
      },
      {
        term: 'conserve',
        partOfSpeech: 'verb',
        phonetic: '/kənˈsɜːv/',
        definition: 'To protect something from harm or loss so that it continues to exist.',
        contextSentence: 'conserves more than four thousand varieties as a living library'
      }
    ],
    questionGroups: [
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 1–5: True / False / Not Given',
        instructions: 'Questions 1–5: Do the following statements agree with the information given in the Reading Passage? In boxes 1–5 on your answer sheet, write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'potato-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'The potato was first cultivated in a mountainous region of South America.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'a small tuber domesticated high in the South American Andes',
            explanation: 'Paragraph A states that the potato was domesticated high in the Andes, the mountain range of South America. The statement restates this directly, so the answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Check where domestication happened: the paragraph should name the place.',
              locateSentence: 'Paragraph A: "a small tuber domesticated high in the South American Andes".',
              coreIdeaConnection: 'Domesticated high in the Andes is the same as first cultivated in a mountainous South American region.',
              paraphrasePairs: [
                { passageText: 'domesticated high in the South American Andes', questionText: 'first cultivated in a mountainous region of South America' }
              ],
              distractorAnalysis: 'No trick here; the information is stated at the very start of the passage.'
            }
          },
          {
            id: 'potato-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'When the potato first reached Europe, it was quickly adopted as food by the poor.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'For several decades it circulated mainly among botanists and collectors, who prized it as an exotic curiosity and grew it in ornamental gardens rather than kitchen plots.',
            explanation: 'Paragraph B says the potato spent decades circulating among botanists and collectors as a curiosity, not feeding the poor. The statement claims quick adoption by the poor, which contradicts the passage, so the answer is FALSE.',
            linearThinking: {
              analyzePredict: 'Look for who first ate the potato and how quickly ordinary people adopted it.',
              locateSentence: 'Paragraph B: "it circulated mainly among botanists and collectors ... rather than kitchen plots."',
              coreIdeaConnection: 'Circulating among collectors in ornamental gardens is the opposite of quick adoption by the poor.',
              paraphrasePairs: [
                { passageText: 'circulated mainly among botanists and collectors', questionText: 'quickly adopted as food by the poor' },
                { passageText: 'ornamental gardens rather than kitchen plots', questionText: 'adopted as food' }
              ],
              distractorAnalysis: 'The suspicion described earlier in the paragraph may suggest slow adoption, but the direct contradiction is in the sentence naming botanists and collectors.'
            }
          },
          {
            id: 'potato-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Frederick the Great punished villages that refused to plant potatoes.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph C says Frederick ordered his subjects to plant potatoes and that officials inspected villages for compliance, but it never says villages were punished for refusing. Inspection and punishment are different things, and the passage gives no information about punishment, so the answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'Search paragraph C for what the king actually did to enforce his order.',
              locateSentence: 'Paragraph C: "ordered his subjects to plant potatoes in 1756, backing the order with officials who inspected villages for compliance."',
              coreIdeaConnection: 'The text describes inspection for compliance; whether refusal was punished is simply not stated.',
              paraphrasePairs: [
                { passageText: 'ordered his subjects to plant potatoes', questionText: 'punished villages that refused to plant potatoes' }
              ],
              distractorAnalysis: 'Inspected for compliance hints at enforcement and tempts TRUE, but no punishment is mentioned; the answer cannot be inferred.'
            }
          },
          {
            id: 'potato-q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'Most of the people who left Ireland during the famine went to North America.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'A further million emigrated, most of them to North America, beginning a demographic decline that continued for a century.',
            explanation: 'Paragraph D states that a further million emigrated, most of them to North America. The statement repeats this almost exactly, so the answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Find the destination named for the famine emigrants.',
              locateSentence: 'Paragraph D: "A further million emigrated, most of them to North America."',
              coreIdeaConnection: 'Most going to North America matches the statement directly.',
              paraphrasePairs: [
                { passageText: 'a further million emigrated', questionText: 'the people who left Ireland' },
                { passageText: 'most of them to North America', questionText: 'Most ... went to North America' }
              ],
              distractorAnalysis: 'Readers who know emigrants also went to Britain or Australia may hesitate, but the passage compares destinations only as "most ... to North America".'
            }
          },
          {
            id: 'potato-q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'The potato blight arrived in Ireland before 1845.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'When a water mould, Phytophthora infestans, reached Ireland in 1845 it destroyed successive harvests',
            explanation: 'The passage dates the blight’s arrival to 1845 exactly. Saying it arrived before 1845 contradicts the stated date, so the answer is FALSE.',
            linearThinking: {
              analyzePredict: 'Locate the exact date the disease reached Ireland and compare it with the claim.',
              locateSentence: 'Paragraph D: "a water mould, Phytophthora infestans, reached Ireland in 1845".',
              coreIdeaConnection: 'Arriving in 1845 is not arriving before 1845; the statement is a date contradiction.',
              paraphrasePairs: [
                { passageText: 'reached Ireland in 1845', questionText: 'arrived in Ireland before 1845' },
                { passageText: 'a water mould, Phytophthora infestans', questionText: 'the potato blight' }
              ],
              distractorAnalysis: 'The mention of "successive harvests" may suggest a long build-up, but the arrival date is stated without ambiguity.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 6–9: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 6–9 on your answer sheet.',
        summaryHeading: 'From the Andes to the world',
        summaryTemplate: 'The potato was first developed by highland farmers around Lake [BLANK_6]. Centuries later, the monarch of [BLANK_7] commanded his people to cultivate it, and in the industrial age fried slices called potato [BLANK_8] turned into a mass-market snack. Today [BLANK_9] grows more of the crop than any other nation.',
        questions: [
          {
            id: 'potato-q6',
            questionNumber: 6,
            type: 'fill_in_blank',
            prompt: 'The potato was first developed by highland farmers around Lake [6].',
            correctAnswer: 'Titicaca',
            acceptableAnswers: ['Titicaca'],
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'selecting them in the cold, thin air around Lake Titicaca where few other crops would grow',
            explanation: 'Paragraph A locates early cultivation in the cold, thin air around Lake Titicaca. The missing word is the lake’s name, copied from the passage.',
            linearThinking: {
              analyzePredict: 'Grammar: a proper noun after "Lake". Meaning: the location of early cultivation.',
              locateSentence: 'Paragraph A: "selecting them in the cold, thin air around Lake Titicaca".',
              coreIdeaConnection: 'The cold, thin air identifies the high-altitude location; the lake name completes it.',
              paraphrasePairs: [
                { passageText: 'selecting them in the cold, thin air around Lake Titicaca', questionText: 'first selected potatoes in the cold, thin air around Lake [6]' }
              ],
              distractorAnalysis: 'Any other lake name is wrong; the question quotes the passage phrase almost word for word.'
            }
          },
          {
            id: 'potato-q7',
            questionNumber: 7,
            type: 'fill_in_blank',
            prompt: 'In 1756 the monarch of [7] commanded his people to cultivate it.',
            correctAnswer: 'Prussia',
            acceptableAnswers: ['Prussia'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'King Frederick the Great of Prussia ordered his subjects to plant potatoes in 1756',
            explanation: 'Paragraph C says King Frederick the Great of Prussia ordered his subjects to plant potatoes in 1756. The missing word names his state.',
            linearThinking: {
              analyzePredict: 'Grammar: a place name after "the ruler of". Meaning: the country that issued the order.',
              locateSentence: 'Paragraph C: "King Frederick the Great of Prussia ordered his subjects to plant potatoes in 1756."',
              coreIdeaConnection: 'Frederick is the ruler; Prussia is what he ruled.',
              paraphrasePairs: [
                { passageText: 'King Frederick the Great of Prussia', questionText: 'the ruler of [7]' },
                { passageText: 'ordered his subjects to plant potatoes in 1756', questionText: 'an official order to grow potatoes was issued in 1756' }
              ],
              distractorAnalysis: '"France" appears in the same paragraph but Parmentier campaigned rather than ordered; the order belongs to Prussia.'
            }
          },
          {
            id: 'potato-q8',
            questionNumber: 8,
            type: 'fill_in_blank',
            prompt: 'Fried slices called potato [8] turned into a mass-market snack.',
            correctAnswer: 'crisps',
            acceptableAnswers: ['crisps'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Potato crisps, first fried in the 1850s, became a mass-market snack once packaging could keep them fresh',
            explanation: 'Paragraph F says potato crisps became a mass-market snack once packaging could keep them fresh. The missing word is the snack’s name.',
            linearThinking: {
              analyzePredict: 'Grammar: a plural noun after "potato". Meaning: the fried snack product.',
              locateSentence: 'Paragraph F: "Potato crisps, first fried in the 1850s, became a mass-market snack once packaging could keep them fresh."',
              coreIdeaConnection: 'The mass-market snack is named in the passage as potato crisps.',
              paraphrasePairs: [
                { passageText: 'became a mass-market snack once packaging could keep them fresh', questionText: 'reached a mass market once packaging could keep it fresh' }
              ],
              distractorAnalysis: '"Chips" appears in the same sentence but refers to the frozen product that came later; the snack kept fresh by packaging is crisps.'
            }
          },
          {
            id: 'potato-q9',
            questionNumber: 9,
            type: 'fill_in_blank',
            prompt: 'Today [9] grows more of the crop than any other nation.',
            correctAnswer: 'China',
            acceptableAnswers: ['China'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'by the early twenty-first century China had become the largest producer in the world',
            explanation: 'Paragraph F states that by the early twenty-first century China had become the largest producer in the world. The missing word is the country’s name.',
            linearThinking: {
              analyzePredict: 'Grammar: a country name after "is". Meaning: the biggest producer nation.',
              locateSentence: 'Paragraph F: "China had become the largest producer in the world."',
              coreIdeaConnection: 'Largest producer and largest producer in the world are the same claim.',
              paraphrasePairs: [
                { passageText: 'China had become the largest producer in the world', questionText: 'the world’s largest producer of potatoes today' }
              ],
              distractorAnalysis: 'Peru is mentioned in paragraph G as the home of the conservation centre, but the production title belongs to China.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 10–13: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 10–13 on your answer sheet.',
        questions: [
          {
            id: 'potato-q10',
            questionNumber: 10,
            type: 'multiple_choice',
            prompt: 'According to the passage, why were many Europeans at first reluctant to eat potatoes?',
            options: [
              'A. They disliked the way the vegetable tasted.',
              'B. They believed the plant could harm their health.',
              'C. They could not grow the plant in a cold climate.',
              'D. Their rulers had forbidden them to grow it.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'many Europeans suspected it of being poisonous, and its knobbly appearance inspired tales that it caused leprosy or worse',
            explanation: 'Paragraph B explains that Europeans suspected the potato of being poisonous and told tales that it caused leprosy. Both are health fears, so B is correct. Taste, climate and royal bans are not mentioned as reasons.',
            linearThinking: {
              analyzePredict: 'Find the reason given for the cool reception of the potato in Europe.',
              locateSentence: 'Paragraph B: "many Europeans suspected it of being poisonous, and its knobbly appearance inspired tales that it caused leprosy or worse."',
              coreIdeaConnection: 'Suspected of being poisonous and blamed for leprosy are both beliefs about harm to health.',
              paraphrasePairs: [
                { passageText: 'suspected it of being poisonous', questionText: 'could harm their health' },
                { passageText: 'caused leprosy or worse', questionText: 'harm their health' }
              ],
              distractorAnalysis: 'D is tempting because rulers appear in the next paragraph, but they promoted potatoes rather than banning them.'
            }
          },
          {
            id: 'potato-q11',
            questionNumber: 11,
            type: 'multiple_choice',
            prompt: 'The writer mentions the guards around Parmentier’s field in order to illustrate',
            options: [
              'A. how heavily royal property was protected.',
              'B. the hostility of peasants towards new crops.',
              'C. a deliberate tactic for making the potato desirable.',
              'D. the high cost of running experimental farms.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'posting guards around a royal potato field, on the correct assumption that peasants would steal what was so carefully protected',
            explanation: 'Paragraph C says Parmentier posted guards on the correct assumption that peasants would steal what was protected — a publicity trick to make the potato seem valuable. C is correct; the point is persuasion, not security or cost.',
            linearThinking: {
              analyzePredict: 'Ask why the guards were posted and what the writer says about Parmentier’s assumption.',
              locateSentence: 'Paragraph C: "posting guards around a royal potato field, on the correct assumption that peasants would steal what was so carefully protected."',
              coreIdeaConnection: 'The guard-posting is described as a publicity campaign whose goal was to create desire through scarcity.',
              paraphrasePairs: [
                { passageText: 'a long publicity campaign', questionText: 'a deliberate tactic' },
                { passageText: 'steal what was so carefully protected', questionText: 'making the potato desirable' }
              ],
              distractorAnalysis: 'B sounds plausible but reverses the logic: the peasants wanted the potatoes once they seemed valuable; they were not hostile.'
            }
          },
          {
            id: 'potato-q12',
            questionNumber: 12,
            type: 'multiple_choice',
            prompt: 'What does the writer suggest about Ireland’s reliance on the potato?',
            options: [
              'A. It made rapid population growth possible but left the country dangerously exposed.',
              'B. It was imposed on Ireland by foreign landowners.',
              'C. It ended after the population began to grow again.',
              'D. It was avoided by families who had larger farms.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'it underpinned a population that grew from roughly two million in 1700 to more than eight million by 1841.',
            explanation: 'Paragraph D says the potato underpinned huge population growth and then that the dependence carried a terrible risk, fulfilled by the famine. A captures both halves; B and D are unmentioned, and growth ended rather than the reliance.',
            linearThinking: {
              analyzePredict: 'Look for the two sides of dependence: what it enabled and what it risked.',
              locateSentence: 'Paragraph D: "it underpinned a population that grew ... The dependence carried a terrible risk."',
              coreIdeaConnection: 'Underpinning growth plus carrying risk equals enabling growth while creating exposure.',
              paraphrasePairs: [
                { passageText: 'underpinned a population that grew', questionText: 'made rapid population growth possible' },
                { passageText: 'carried a terrible risk', questionText: 'left the country dangerously exposed' }
              ],
              distractorAnalysis: 'D misreads "plots too small for grain": small-plot families relied most on potatoes, not least.'
            }
          },
          {
            id: 'potato-q13',
            questionNumber: 13,
            type: 'multiple_choice',
            prompt: 'In the final paragraph, the writer concludes that the potato’s future will mainly depend on',
            options: [
              'A. a single breakthrough in plant breeding.',
              'B. commercial demand for new varieties.',
              'C. reducing the amount of farmland it uses.',
              'D. the range of varieties that has been preserved.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'its future, like its past, will be shaped less by any single innovation than by the diversity it has always carried within it',
            explanation: 'The last sentence states the future will be shaped by the diversity the crop has always carried — preserved in the Peruvian gene bank — rather than by one innovation. D is correct; A states the opposite of the conclusion.',
            linearThinking: {
              analyzePredict: 'Identify the contrast in the concluding sentence and which side the writer favours.',
              locateSentence: 'Paragraph G: "shaped less by any single innovation than by the diversity it has always carried within it."',
              coreIdeaConnection: 'Diversity carried within it refers to the conserved range of varieties.',
              paraphrasePairs: [
                { passageText: 'the diversity it has always carried', questionText: 'the range of varieties that has been preserved' },
                { passageText: 'conserves more than four thousand varieties', questionText: 'has been preserved' }
              ],
              distractorAnalysis: 'A reverses the comparison: the writer says the future will be shaped less by single innovation, not more.'
            }
          }
        ]
      }
    ]
  },

  // -------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — The Bilingual Mind
  // -------------------------------------------------------------------------
  {
    id: 'rd-bilingual-brain',
    imageUrl: '/images/library/language-extinction.webp',
    imageAlt: 'A library of books representing the world’s languages',
    title: 'The Two-Headed Coin: The Bilingual Mind',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Psychology & Linguistics',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 872,
    takesCount: 1185,
    paragraphs: [
      {
        label: 'A',
        text: 'For much of the twentieth century, raising a child in two languages was regarded by many teachers and doctors as a risk. The advice offered to immigrant parents was often blunt: speak the language of the new country at home, or the child will grow up confused between two half-learned tongues. That advice shaped school and clinic policy for decades. Yet bilingualism has never been unusual. Linguists estimate that more than half of the world’s population uses two or more languages in daily life, and in much of Africa and South Asia monolingualism is the exception rather than the rule. The question researchers have spent a century trying to answer is not whether bilingualism is common, but what it does to the mind.'
      },
      {
        label: 'B',
        text: 'The early evidence seemed damning. Studies conducted in the United States and Britain between the 1920s and the 1950s reported that bilingual children scored lower on tests of verbal intelligence than their monolingual classmates, and some researchers described the condition as a handicap. These findings, however, rarely survived scrutiny. The bilingual groups were typically poor immigrants tested in their weaker language, and the comparisons seldom controlled for schooling or family income. One much-cited comparison even drew its monolingual group from fee-paying schools and its bilingual group from families who had only recently arrived. What the studies measured was less the effect of two languages than the effect of poverty.'
      },
      {
        label: 'C',
        text: 'The turning point came in 1962, when the Canadian psychologists Elizabeth Peal and Wallace Lambert compared monolingual and bilingual ten-year-olds in Montreal, carefully matching the groups for social class, sex and age. Contrary to the prevailing view, the bilingual children outperformed the monolinguals on most measures of verbal and non-verbal intelligence, and appeared more flexible in their thinking. Later researchers questioned whether the matching had been perfect, but the study broke the assumption that a second language must be a burden, and it opened a field that has not stopped arguing since.'
      },
      {
        label: 'D',
        text: 'The central claim of the modern field is known as the bilingual advantage: the idea that constantly managing two languages exercises the brain’s executive control system, the set of processes that switches attention, suppresses distraction and monitors conflict, and that bilinguals should therefore outperform monolinguals on tasks that demand it. Support came from experiments in which bilinguals responded faster on attention and switching tasks, and from studies suggesting that bilingual children grasp earlier that the link between a word and its object is arbitrary. The theory has intuitive appeal: a bilingual speaker, it is argued, is never fully monolingual, because both languages remain active in the mind and must be continually managed. A bilingual adult, the argument runs, must select the right language, suppress the wrong one, and do so again within seconds.'
      },
      {
        label: 'E',
        text: 'Yet the advantage has proved slippery. In a widely discussed review, the psychologist Kenneth Paap and his colleagues argued that the effect appears reliably only in small studies and largely vanishes as samples grow, accusing the field of a publication bias that favours positive results. Several large-scale attempts to replicate the executive-control benefit have found no difference between groups at all. Defenders respond that the advantage is real but conditional — strongest in children, in the elderly, and in people who switch between languages often in daily life — and that crude comparisons between any bilingual and any monolingual are bound to dilute it. The honest summary is that the advantage is probably real, probably small, and heavily dependent on who is being studied. The debate is complicated by the fact that bilingualism is not a single condition: a child raised by bilingual parents and an adult who studied a language in evening classes may share little beyond the label.'
      },
      {
        label: 'F',
        text: 'The strongest evidence for a lasting effect comes not from attention tests but from hospital wards. In a series of studies beginning in 2007, the psychologist Ellen Bialystok and her colleagues examined the records of patients diagnosed with dementia and found that lifelong bilinguals had developed symptoms an average of four to five years later than comparable monolinguals. The result has been replicated in Canada and India, though not without criticism: some datasets show no delay, and later diagnosis among immigrants can distort the figures. Even so, brain-imaging studies offer a plausible mechanism. Lifelong bilinguals appear to maintain better connectivity in the brain’s control networks, and a 2004 study found that early bilinguals had measurably denser grey matter in the inferior parietal cortex, a region implicated in language processing.'
      },
      {
        label: 'G',
        text: 'Where does this leave parents weighing up two languages? The fairest reading of a century of research is that the alarm was misplaced and the utopian claims overdone. A second language does not scramble a child’s mind, but neither does it guarantee higher intelligence; the documented benefits — earlier metalinguistic insight, some advantages in attention, and possibly a buffer against cognitive decline — are modest and uneven. What remains uncontested is that using two languages is normal for most of humanity, and that the burden of proof has shifted to anyone who would still call it a deficit. The strongest argument for bilingualism may ultimately need no laboratory at all: it is the only training that lets a person think, and be thought of, in more than one world.'
      }
    ],
    vocabularyList: [
      {
        term: 'damning',
        partOfSpeech: 'adjective',
        phonetic: '/ˈdæm.ɪŋ/',
        definition: 'Strongly suggesting that someone or something is wrong or guilty.',
        contextSentence: 'The early evidence seemed damning.'
      },
      {
        term: 'handicap',
        partOfSpeech: 'noun',
        phonetic: '/ˈhæn.di.kæp/',
        definition: 'Something that makes progress or success more difficult; a disadvantage.',
        contextSentence: 'some researchers described the condition as a handicap'
      },
      {
        term: 'executive control',
        partOfSpeech: 'noun phrase',
        phonetic: '/ɪɡˈzek.jə.tɪv kənˈtrəʊl/',
        definition: 'The brain processes that manage attention, switching and suppressing distraction.',
        contextSentence: 'constantly managing two languages exercises the brain’s executive control system'
      },
      {
        term: 'arbitrary',
        partOfSpeech: 'adjective',
        phonetic: '/ˈɑː.bɪ.trər.i/',
        definition: 'Based on chance or convention rather than any necessary reason.',
        contextSentence: 'the link between a word and its object is arbitrary'
      },
      {
        term: 'publication bias',
        partOfSpeech: 'noun phrase',
        phonetic: '/ˌpʌb.lɪˈkeɪ.ʃən ˈbaɪ.əs/',
        definition: 'The tendency of journals to publish positive findings more often than negative ones.',
        contextSentence: 'accusing the field of a publication bias that favours positive results'
      },
      {
        term: 'replicate',
        partOfSpeech: 'verb',
        phonetic: '/ˈrep.lɪ.keɪt/',
        definition: 'To repeat a study or experiment to check whether it gives the same result.',
        contextSentence: 'Several large-scale attempts to replicate the executive-control benefit'
      },
      {
        term: 'buffer',
        partOfSpeech: 'noun',
        phonetic: '/ˈbʌf.ər/',
        definition: 'Something that reduces the harmful effect of something else.',
        contextSentence: 'possibly a buffer against cognitive decline'
      },
      {
        term: 'utopian',
        partOfSpeech: 'adjective',
        phonetic: '/juːˈtəʊ.pi.ən/',
        definition: 'Unrealistically perfect or idealistic.',
        contextSentence: 'the alarm was misplaced and the utopian claims overdone'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 14–18: Matching Headings',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below. Write the correct number, i–ix, in boxes 14–18 on your answer sheet.',
        optionsPool: [
          { key: 'i', label: 'i. The first controlled challenge to a consensus' },
          { key: 'ii', label: 'ii. Unreliable evidence for a harmful effect' },
          { key: 'iii', label: 'iii. How a bilingual family should choose a home language' },
          { key: 'iv', label: 'iv. The proposed mechanism behind a bilingual advantage' },
          { key: 'v', label: 'v. Why the advantage is difficult to confirm' },
          { key: 'vi', label: 'vi. Evidence that bilingualism may delay illness' },
          { key: 'vii', label: 'vii. The global spread of bilingual education' },
          { key: 'viii', label: 'viii. The cost of raising children with two scripts' },
          { key: 'ix', label: 'ix. Advice that doctors once gave immigrant parents' }
        ],
        questions: [
          {
            id: 'bil-q14',
            questionNumber: 14,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'ii. Unreliable evidence for a harmful effect',
            acceptableAnswers: ['ii', 'ii.'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'What the studies measured was less the effect of two languages than the effect of poverty.',
            explanation: 'Paragraph B first reports early findings of harm and then dismantles them: the bilingual groups were poor immigrants tested in a weaker language, so the evidence was unreliable. Heading ii captures both the harmful effect claimed and its weakness. Heading i belongs to paragraph C.',
            linearThinking: {
              analyzePredict: 'Notice the paragraph moves from reporting findings to attacking their method.',
              locateSentence: 'Paragraph B: "What the studies measured was less the effect of two languages than the effect of poverty."',
              coreIdeaConnection: 'The paragraph’s purpose is to discredit early evidence of harm, not to endorse it.',
              paraphrasePairs: [
                { passageText: 'scored lower on tests of verbal intelligence', questionText: 'a harmful effect' },
                { passageText: 'rarely survived scrutiny', questionText: 'Unreliable evidence' }
              ],
              distractorAnalysis: 'ix (advice to parents) belongs to paragraph A; i describes Peal and Lambert’s study, which is C.'
            }
          },
          {
            id: 'bil-q15',
            questionNumber: 15,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'i. The first controlled challenge to a consensus',
            acceptableAnswers: ['i', 'i.'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Contrary to the prevailing view, the bilingual children outperformed the monolinguals on most measures of verbal and non-verbal intelligence',
            explanation: 'Paragraph C describes Peal and Lambert’s matched comparison — a controlled study whose result ran contrary to the prevailing view. That is a controlled challenge to a consensus, so i is correct.',
            linearThinking: {
              analyzePredict: 'Find the sentence that states the study’s controlled design and its contrary result.',
              locateSentence: 'Paragraph C: "carefully matching the groups for social class, sex and age. Contrary to the prevailing view..."',
              coreIdeaConnection: 'Careful matching equals controlled; contrary to the prevailing view equals a challenge to consensus.',
              paraphrasePairs: [
                { passageText: 'carefully matching the groups', questionText: 'controlled' },
                { passageText: 'Contrary to the prevailing view', questionText: 'challenge to a consensus' }
              ],
              distractorAnalysis: 'v (difficulty confirming) describes the replication debate in E, not this pioneering study.'
            }
          },
          {
            id: 'bil-q16',
            questionNumber: 16,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'iv. The proposed mechanism behind a bilingual advantage',
            acceptableAnswers: ['iv', 'iv.'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'constantly managing two languages exercises the brain’s executive control system',
            explanation: 'Paragraph D names the bilingual advantage and explains its proposed mechanism: managing two active languages exercises executive control. Heading iv matches; the paragraph explains the theory, not the debate about it, which belongs to E.',
            linearThinking: {
              analyzePredict: 'Identify whether the paragraph defines a theory, reports data, or argues about evidence.',
              locateSentence: 'Paragraph D: "the idea that constantly managing two languages exercises the brain’s executive control system".',
              coreIdeaConnection: 'Executive control exercised by managing two languages is the mechanism proposed for the advantage.',
              paraphrasePairs: [
                { passageText: 'exercises the brain’s executive control system', questionText: 'the proposed mechanism' },
                { passageText: 'the bilingual advantage', questionText: 'a bilingual advantage' }
              ],
              distractorAnalysis: 'v is about why the effect is hard to confirm — that is E’s content, not D’s confident statement of the theory.'
            }
          },
          {
            id: 'bil-q17',
            questionNumber: 17,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'v. Why the advantage is difficult to confirm',
            acceptableAnswers: ['v', 'v.'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'the effect appears reliably only in small studies and largely vanishes as samples grow',
            explanation: 'Paragraph E centres on the replication problem: the effect vanishes in large samples, publication bias is alleged, and defenders can only qualify it. That is exactly why the advantage is difficult to confirm (v).',
            linearThinking: {
              analyzePredict: 'Track the paragraph’s verbs: vanishes, no difference, dilute — all about the effect slipping away.',
              locateSentence: 'Paragraph E: "the effect appears reliably only in small studies and largely vanishes as samples grow".',
              coreIdeaConnection: 'An effect that vanishes in large samples and depends on who is studied is hard to confirm.',
              paraphrasePairs: [
                { passageText: 'found no difference between groups at all', questionText: 'difficult to confirm' },
                { passageText: 'heavily dependent on who is being studied', questionText: 'difficult to confirm' }
              ],
              distractorAnalysis: 'iv states the theory’s mechanism (D); E is about the evidence problem, so v, not iv.'
            }
          },
          {
            id: 'bil-q18',
            questionNumber: 18,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'vi. Evidence that bilingualism may delay illness',
            acceptableAnswers: ['vi', 'vi.'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'lifelong bilinguals had developed symptoms an average of four to five years later than comparable monolinguals',
            explanation: 'Paragraph F reports the dementia studies: bilingual patients developed symptoms four to five years later, with a plausible brain mechanism. That is evidence that bilingualism may delay illness (vi).',
            linearThinking: {
              analyzePredict: 'The paragraph shifts from laboratory tasks to medical records; identify the illness involved.',
              locateSentence: 'Paragraph F: "patients diagnosed with dementia ... developed symptoms an average of four to five years later".',
              coreIdeaConnection: 'Later symptoms of dementia is a delayed illness.',
              paraphrasePairs: [
                { passageText: 'developed symptoms ... later', questionText: 'may delay illness' },
                { passageText: 'patients diagnosed with dementia', questionText: 'illness' }
              ],
              distractorAnalysis: 'v is again the decoy: F does report criticisms, but its main idea is the positive medical evidence, not the difficulty of confirmation.'
            }
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 19–23: True / False / Not Given',
        instructions: 'Questions 19–23: Do the following statements agree with the information given in the Reading Passage? In boxes 19–23 on your answer sheet, write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'bil-q19',
            questionNumber: 19,
            type: 'true_false_not_given',
            prompt: 'People who speak only one language are a minority of the world’s population.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'more than half of the world’s population uses two or more languages in daily life',
            explanation: 'If more than half of the world uses two or more languages, then monolingual speakers must be less than half — a minority. The statement follows directly, so the answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Convert the proportion: if bilinguals exceed half, monolinguals fall below half.',
              locateSentence: 'Paragraph A: "more than half of the world’s population uses two or more languages in daily life".',
              coreIdeaConnection: 'More than half multilingual implies fewer than half monolingual.',
              paraphrasePairs: [
                { passageText: 'more than half of the world’s population', questionText: 'a minority of the world’s population' }
              ],
              distractorAnalysis: 'The statement requires one logical step (more than half bilingual means less than half monolingual); it is stated information, not speculation.'
            }
          },
          {
            id: 'bil-q20',
            questionNumber: 20,
            type: 'true_false_not_given',
            prompt: 'Peal and Lambert’s findings were accepted by other researchers at once.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Later researchers questioned whether the matching had been perfect',
            explanation: 'Paragraph C says later researchers questioned whether the matching had been perfect, and that the field has not stopped arguing since. Immediate acceptance contradicts this, so the answer is FALSE.',
            linearThinking: {
              analyzePredict: 'Check whether the study met with agreement or continued dispute.',
              locateSentence: 'Paragraph C: "Later researchers questioned whether the matching had been perfect ... a field that has not stopped arguing since."',
              coreIdeaConnection: 'Questioning and ongoing argument are the opposite of immediate acceptance.',
              paraphrasePairs: [
                { passageText: 'questioned whether the matching had been perfect', questionText: 'accepted ... at once' },
                { passageText: 'has not stopped arguing since', questionText: 'accepted by other researchers' }
              ],
              distractorAnalysis: 'The study is described as a turning point, which may suggest acceptance; but the paragraph explicitly records continued dispute.'
            }
          },
          {
            id: 'bil-q21',
            questionNumber: 21,
            type: 'true_false_not_given',
            prompt: 'Bilingual children learn to read at an earlier age than monolingual children.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'The passage says bilingual children grasp earlier that word–object links are arbitrary — a metalinguistic insight — but it never compares the age at which the two groups learn to read. The answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'Search for any comparison of reading age between the two groups.',
              locateSentence: 'Paragraph D: "bilingual children grasp earlier that the link between a word and its object is arbitrary".',
              coreIdeaConnection: 'Earlier insight into the arbitrariness of labels is not the same as earlier reading.',
              paraphrasePairs: [
                { passageText: 'grasp earlier that the link between a word and its object is arbitrary', questionText: 'learn to read at an earlier age' }
              ],
              distractorAnalysis: 'The metalinguistic advantage tempts TRUE, but a specific claim about reading age is never made.'
            }
          },
          {
            id: 'bil-q22',
            questionNumber: 22,
            type: 'true_false_not_given',
            prompt: 'Paap’s review argued that positive findings were more likely to appear in print.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'accusing the field of a publication bias that favours positive results',
            explanation: 'Paragraph E says Paap’s review accused the field of publication bias favouring positive results — meaning positive findings are more likely to be published. The statement matches, so the answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Locate the accusation in the Paap review and unpack "publication bias".',
              locateSentence: 'Paragraph E: "accusing the field of a publication bias that favours positive results".',
              coreIdeaConnection: 'A bias favouring positive results in publication means positive findings print more readily.',
              paraphrasePairs: [
                { passageText: 'publication bias that favours positive results', questionText: 'positive findings were more likely to appear in print' }
              ],
              distractorAnalysis: 'Readers may link the claim to "small studies", but the bias accusation is explicit and exactly matches the statement.'
            }
          },
          {
            id: 'bil-q23',
            questionNumber: 23,
            type: 'true_false_not_given',
            prompt: 'Bialystok’s dementia findings have been reproduced in more than one country.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The result has been replicated in Canada and India',
            explanation: 'Paragraph F states that the result has been replicated in Canada and India — two countries — which is more than one. The statement agrees with the passage, so the answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Find whether the dementia result was reproduced and where.',
              locateSentence: 'Paragraph F: "The result has been replicated in Canada and India."',
              coreIdeaConnection: 'Replicated in two named countries satisfies "more than one country".',
              paraphrasePairs: [
                { passageText: 'replicated in Canada and India', questionText: 'reproduced in more than one country' }
              ],
              distractorAnalysis: 'The next clause notes some datasets show no delay, but a failed replication elsewhere does not cancel the two confirmed replications.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 24–26: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 24–26 on your answer sheet.',
        summaryHeading: 'Evidence from the ageing brain',
        summaryTemplate: 'The most persuasive case for a lasting bilingual effect comes from medical rather than laboratory research. Older bilinguals appear to preserve better [BLANK_24] across the brain’s control networks, and people who acquired two languages early in life show measurably denser [BLANK_25] in a region tied to language. In several studies, patients with dementia had their [BLANK_26] emerge noticeably later than in comparable monolinguals.',
        questions: [
          {
            id: 'bil-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: 'Older bilinguals appear to preserve better [24] across the brain’s control networks.',
            correctAnswer: 'connectivity',
            acceptableAnswers: ['connectivity'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Lifelong bilinguals appear to maintain better connectivity in the brain’s control networks',
            explanation: 'Paragraph F says lifelong bilinguals maintain better connectivity in the brain’s control networks. The missing noun is connectivity, copied verbatim.',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "better". Meaning: the property maintained between brain networks.',
              locateSentence: 'Paragraph F: "maintain better connectivity in the brain’s control networks".',
              coreIdeaConnection: 'Preserve better connectivity is a direct paraphrase of maintain better connectivity.',
              paraphrasePairs: [
                { passageText: 'maintain better connectivity', questionText: 'preserve better [24]' }
              ],
              distractorAnalysis: '"Grey matter" is nearby but belongs to the following sentence about the parietal cortex, not the control networks.'
            }
          },
          {
            id: 'bil-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: 'Early bilinguals show measurably denser [25] in a region tied to language.',
            correctAnswer: 'grey matter',
            acceptableAnswers: ['grey matter'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'early bilinguals had measurably denser grey matter in the inferior parietal cortex, a region implicated in language processing',
            explanation: 'Paragraph F reports measurably denser grey matter in the inferior parietal cortex, described as a region implicated in language processing. The answer is grey matter.',
            linearThinking: {
              analyzePredict: 'Grammar: a noun phrase after "denser". Meaning: the brain tissue that was denser.',
              locateSentence: 'Paragraph F: "measurably denser grey matter in the inferior parietal cortex".',
              coreIdeaConnection: 'A region implicated in language processing matches "a region tied to language"; the denser tissue is grey matter.',
              paraphrasePairs: [
                { passageText: 'measurably denser grey matter', questionText: 'measurably denser [25]' },
                { passageText: 'a region implicated in language processing', questionText: 'a region tied to language' }
              ],
              distractorAnalysis: '"Connectivity" fits "denser" poorly and was used for the previous blank; the tissue named here is grey matter.'
            }
          },
          {
            id: 'bil-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: 'Patients with dementia had their [26] emerge noticeably later than in comparable monolinguals.',
            correctAnswer: 'symptoms',
            acceptableAnswers: ['symptoms'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'lifelong bilinguals had developed symptoms an average of four to five years later than comparable monolinguals',
            explanation: 'Paragraph F says bilingual patients developed symptoms four to five years later than comparable monolinguals. The missing noun is symptoms.',
            linearThinking: {
              analyzePredict: 'Grammar: a plural noun after "their". Meaning: what appeared later in the bilingual patients.',
              locateSentence: 'Paragraph F: "developed symptoms an average of four to five years later than comparable monolinguals".',
              coreIdeaConnection: 'Symptoms emerging later is the same as developing symptoms later.',
              paraphrasePairs: [
                { passageText: 'developed symptoms ... later', questionText: 'had their [26] emerge noticeably later' }
              ],
              distractorAnalysis: '"Diagnosis" sounds plausible because it appears in the paragraph, but the measured delay concerns symptoms, not the diagnostic event.'
            }
          }
        ]
      }
    ]
  },

  // -------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — The Thylacine
  // -------------------------------------------------------------------------
  {
    id: 'rd-thylacine',
    imageUrl: '/images/library/urban-rewilding.webp',
    imageAlt: 'Wild country like the habitat the thylacine once roamed',
    title: 'The Thylacine: Anatomy of an Extinction',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Conservation & Zoology',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 827,
    takesCount: 942,
    paragraphs: [
      {
        label: 'A',
        text: 'On the night of 7 September 1936, the last known thylacine died in a cage at the Beaumaris Zoo in Hobart, Tasmania. The animal, remembered as Benjamin, had reportedly been shut out of its sheltered quarters during a spell of extreme weather and succumbed to exposure. In death it became one of the most recognisable emblems of human-caused extinction: a dog-sized marsupial predator with dark stripes across its lower back, which had survived for millions of years until its final century brought it into fatal contact with European settlement. No confirmed wild sighting had been recorded for more than three years before Benjamin’s death, and the last wild animal reliably documented is thought to have been shot by a farmer in 1930.'
      },
      {
        label: 'B',
        text: 'The thylacine was not a tiger, nor was it a dog, though its resemblance to the latter was close enough to earn it the name Tasmanian wolf. It was the largest carnivorous marsupial of the modern era, and its likeness to dogs is a textbook case of convergent evolution, in which unrelated animals arrive at similar forms for similar ways of life. Both sexes carried a backwards-opening pouch, and the jaws could gape to an extraordinary width, a feature once thought to suit it for hunting large prey, though later analysis of its skull suggests it took smaller animals and may have been a less powerful hunter than its reputation implied.'
      },
      {
        label: 'C',
        text: 'The animal had not always been confined to Tasmania. Fossils and rock art show that thylacines once ranged across mainland Australia and New Guinea, but they vanished from the mainland roughly three thousand years ago. The cause is debated: competition with the dingo, introduced by seafarers several thousand years earlier, is the favoured explanation, though shifts in climate and intensifying human activity may also have played a part. Tasmania’s isolation, which spared the island the dingo, became the thylacine’s last refuge. Aboriginal memory preserved the animal long after it was gone from the mainland, and cave paintings in the north still show the stripes that settlers would later describe.'
      },
      {
        label: 'D',
        text: 'Fatefully, the island was also becoming a sheep farm. Settlers blamed thylacines for killing livestock, and although later studies suggest that dogs and poor husbandry accounted for much of the loss, the reputation stuck. Between 1888 and 1909 the Tasmanian government paid a bounty of one pound for every adult thylacine killed, and more than two thousand carcasses were officially claimed. Trapping for zoos added to the toll, and habitat clearance and a distemper-like disease finished what the bounty began; by the 1930s confirmed sightings in the wild had almost ceased. Contemporary photographs of trappers posing with long strings of carcasses suggest the hunting was systematic rather than incidental.'
      },
      {
        label: 'E',
        text: 'Captivity proved no refuge. Benjamin’s death closed a lineage that zoos had failed to breed reliably, and the species was formally declared extinct in 1982 under rules requiring fifty years without a verified record. Yet the animal refused to vanish from public attention. Black-and-white film shot in the 1930s of a thylacine pacing its enclosure circulates endlessly online, and it has become one of the most watched of all extinct species, a ghost that technology keeps alive. Other thylacines had been exhibited in London, New York and Washington, yet none of the zoo populations bred consistently enough to become self-sustaining.'
      },
      {
        label: 'F',
        text: 'The thylacine is also among the most frequently "seen" dead animals on earth. Since 1936, thousands of unconfirmed sightings have been reported from Tasmania and even from the mainland, and they have justified camera-trap surveys, helicopter searches and at least one expedition funded by a magazine. None has produced a carcass, a photograph or a DNA sample that survived scrutiny, and biologists point out that a breeding population could hardly have persisted for eighty years without leaving corpses, kills or roadkill. The searches, the consensus holds, tell us more about longing than about marsupials. A government dossier released in 2005 catalogued hundreds of reports, some from experienced rangers, yet none met the evidentiary standard needed to change the species’ status.'
      },
      {
        label: 'G',
        text: 'What has changed is that extinction is no longer regarded as necessarily final. A preserved infant specimen held by Museums Victoria yielded enough genetic material for researchers to sequence the thylacine genome in 2017, and a company in Melbourne has since proposed rebuilding the animal through genome editing, using the fat-tailed dunnart, a small marsupial relative, as the living foundation. Critics argue that the result would at best be a thylacine-like hybrid, that habitat for it is scarce, and that the millions involved would save more species if spent on the living. Defenders reply that de-extinction research will sharpen the tools conservation already needs. The thylacine may yet return, then — though whether as animal, hybrid or monument remains an open question. The Melbourne project has attracted investors who see it as a flagship for reviving lost species, and it has already prompted regulators to ask how a recreated animal would be classified under conservation law.'
      }
    ],
    vocabularyList: [
      {
        term: 'succumb',
        partOfSpeech: 'verb',
        phonetic: '/səˈkʌm/',
        definition: 'To die or fail as a result of something that is too powerful to resist.',
        contextSentence: 'succumbed to exposure'
      },
      {
        term: 'marsupial',
        partOfSpeech: 'noun',
        phonetic: '/mɑːˈsuː.pi.əl/',
        definition: 'A mammal, such as a kangaroo, whose young develop in a pouch.',
        contextSentence: 'a dog-sized marsupial predator'
      },
      {
        term: 'convergent evolution',
        partOfSpeech: 'noun phrase',
        phonetic: '/kənˈvɜː.dʒənt ˌiː.vəˈluː.ʃən/',
        definition: 'The process by which unrelated species develop similar features for similar lifestyles.',
        contextSentence: 'a textbook case of convergent evolution'
      },
      {
        term: 'bounty',
        partOfSpeech: 'noun',
        phonetic: '/ˈbaʊn.ti/',
        definition: 'A sum of money paid as a reward for capturing or killing a person or animal.',
        contextSentence: 'paid a bounty of one pound for every adult thylacine killed'
      },
      {
        term: 'husbandry',
        partOfSpeech: 'noun',
        phonetic: '/ˈhʌz.bən.dri/',
        definition: 'The activity of raising crops and farm animals; farming.',
        contextSentence: 'dogs and poor husbandry accounted for much of the loss'
      },
      {
        term: 'refuge',
        partOfSpeech: 'noun',
        phonetic: '/ˈref.juːdʒ/',
        definition: 'A place that provides shelter or protection from danger.',
        contextSentence: 'became the thylacine’s last refuge'
      },
      {
        term: 'scrutiny',
        partOfSpeech: 'noun',
        phonetic: '/ˈskruː.tɪ.ni/',
        definition: 'Careful and thorough examination.',
        contextSentence: 'a DNA sample that survived scrutiny'
      },
      {
        term: 'de-extinction',
        partOfSpeech: 'noun',
        phonetic: '/ˌdiː.ɪkˈstɪŋk.ʃən/',
        definition: 'The proposed revival of an extinct species through cloning or genome editing.',
        contextSentence: 'de-extinction research will sharpen the tools conservation already needs'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        groupTitle: 'Questions 14–17: Matching Information',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G, in boxes 14–17 on your answer sheet. NB: you may use any letter more than once.',
        questions: [
          {
            id: 'thy-q14',
            questionNumber: 14,
            type: 'matching_information',
            prompt: 'a description of the technique proposed for bringing the species back',
            correctAnswer: 'G',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'proposed rebuilding the animal through genome editing, using the fat-tailed dunnart, a small marsupial relative, as the living foundation',
            explanation: 'Paragraph G describes the proposal to rebuild the thylacine through genome editing with the fat-tailed dunnart as the foundation — the technique for bringing the species back. The answer is G.',
            linearThinking: {
              analyzePredict: 'Scan for genetic technology and a named surrogate species.',
              locateSentence: 'Paragraph G: "rebuilding the animal through genome editing, using the fat-tailed dunnart ... as the living foundation."',
              coreIdeaConnection: 'Genome editing on a dunnart base is the revival technique.',
              paraphrasePairs: [
                { passageText: 'rebuilding the animal through genome editing', questionText: 'the technique proposed for bringing the species back' }
              ],
              distractorAnalysis: 'F mentions DNA samples but only to say searches found none; the actual revival method is in G.'
            }
          },
          {
            id: 'thy-q15',
            questionNumber: 15,
            type: 'matching_information',
            prompt: 'a suggested reason why the species vanished from mainland Australia',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'competition with the dingo, introduced by seafarers several thousand years earlier, is the favoured explanation',
            explanation: 'Paragraph C gives the favoured explanation for the mainland disappearance — competition with the dingo. The answer is C.',
            linearThinking: {
              analyzePredict: 'Look for the paragraph that discusses the mainland extinction and its cause.',
              locateSentence: 'Paragraph C: "competition with the dingo ... is the favoured explanation".',
              coreIdeaConnection: 'A favoured explanation for vanishing from the mainland is a suggested reason.',
              paraphrasePairs: [
                { passageText: 'vanished from the mainland roughly three thousand years ago', questionText: 'vanished from mainland Australia' },
                { passageText: 'competition with the dingo', questionText: 'a suggested reason' }
              ],
              distractorAnalysis: 'D explains the Tasmanian decline through bounty hunting, which is a different event on a different island.'
            }
          },
          {
            id: 'thy-q16',
            questionNumber: 16,
            type: 'matching_information',
            prompt: 'a reference to filmed records of the species that can still be viewed today',
            correctAnswer: 'E',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Black-and-white film shot in the 1930s of a thylacine pacing its enclosure circulates endlessly online',
            explanation: 'Paragraph E mentions black-and-white 1930s film of a thylacine that circulates online today — filmed records still viewable. The answer is E.',
            linearThinking: {
              analyzePredict: 'Search for film, footage or photographs of a living thylacine.',
              locateSentence: 'Paragraph E: "Black-and-white film shot in the 1930s of a thylacine pacing its enclosure circulates endlessly online".',
              coreIdeaConnection: 'Film circulating online is a viewable record of the species.',
              paraphrasePairs: [
                { passageText: 'film shot in the 1930s', questionText: 'filmed records of the species' },
                { passageText: 'circulates endlessly online', questionText: 'can still be viewed today' }
              ],
              distractorAnalysis: 'F also mentions photographs, but only to say none of the alleged modern ones survived scrutiny; the genuine historic footage is in E.'
            }
          },
          {
            id: 'thy-q17',
            questionNumber: 17,
            type: 'matching_information',
            prompt: 'details of a payment scheme intended to reduce the animal’s numbers',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'the Tasmanian government paid a bounty of one pound for every adult thylacine killed, and more than two thousand carcasses were officially claimed',
            explanation: 'Paragraph D details the government bounty — one pound per adult carcass, over two thousand claimed — a payment scheme designed to reduce numbers. The answer is D.',
            linearThinking: {
              analyzePredict: 'Find money offered per animal killed.',
              locateSentence: 'Paragraph D: "paid a bounty of one pound for every adult thylacine killed".',
              coreIdeaConnection: 'A bounty paying per carcass is a payment scheme to reduce the population.',
              paraphrasePairs: [
                { passageText: 'a bounty of one pound for every adult thylacine killed', questionText: 'a payment scheme intended to reduce the animal’s numbers' }
              ],
              distractorAnalysis: 'Trapping for zoos in the same paragraph also reduced numbers, but the payment scheme is the bounty.'
            }
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 18–21: True / False / Not Given',
        instructions: 'Questions 18–21: Do the following statements agree with the information given in the Reading Passage? In boxes 18–21 on your answer sheet, write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'thy-q18',
            questionNumber: 18,
            type: 'true_false_not_given',
            prompt: 'Both male and female thylacines possessed a pouch.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Both sexes carried a backwards-opening pouch',
            explanation: 'Paragraph B states that both sexes carried a backwards-opening pouch, which is exactly what the statement claims. The answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Check whether the pouch was limited to females or carried by both sexes.',
              locateSentence: 'Paragraph B: "Both sexes carried a backwards-opening pouch".',
              coreIdeaConnection: 'Both sexes carrying a pouch is identical to the statement.',
              paraphrasePairs: [
                { passageText: 'Both sexes carried a backwards-opening pouch', questionText: 'Both male and female thylacines possessed a pouch' }
              ],
              distractorAnalysis: 'Readers who know most marsupials pouch only females may answer FALSE on outside knowledge; the passage says otherwise.'
            }
          },
          {
            id: 'thy-q19',
            questionNumber: 19,
            type: 'true_false_not_given',
            prompt: 'Later research confirmed that the thylacine hunted very large animals.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'later analysis of its skull suggests it took smaller animals and may have been a less powerful hunter than its reputation implied',
            explanation: 'Paragraph B says the jaw was once thought to suit large prey, but later analysis suggests smaller animals and a less powerful hunter. The statement claims later research confirmed large-animal hunting — the opposite — so the answer is FALSE.',
            linearThinking: {
              analyzePredict: 'Separate what was once believed from what later analysis found.',
              locateSentence: 'Paragraph B: "later analysis of its skull suggests it took smaller animals".',
              coreIdeaConnection: 'Later analysis contradicts the large-prey idea rather than confirming it.',
              paraphrasePairs: [
                { passageText: 'once thought to suit it for hunting large prey', questionText: 'hunted very large animals' },
                { passageText: 'later analysis ... suggests it took smaller animals', questionText: 'later research confirmed' }
              ],
              distractorAnalysis: 'The phrase "once thought" is the trap: the belief existed, but the later evidence overturned it.'
            }
          },
          {
            id: 'thy-q20',
            questionNumber: 20,
            type: 'true_false_not_given',
            prompt: 'Benjamin produced offspring while in captivity.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph E says zoos had failed to breed thylacines reliably, but it does not state whether Benjamin himself ever produced offspring. Breeding being unreliable is not the same as never occurring, so the answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'Look for a statement about Benjamin’s own breeding record.',
              locateSentence: 'Paragraph E: "closed a lineage that zoos had failed to breed reliably".',
              coreIdeaConnection: 'Unreliable breeding across zoos says nothing definite about this individual animal.',
              paraphrasePairs: [
                { passageText: 'zoos had failed to breed reliably', questionText: 'produced offspring while in captivity' }
              ],
              distractorAnalysis: 'Failed to breed reliably tempts FALSE, but unreliable success is not zero success, and Benjamin’s own record is unstated.'
            }
          },
          {
            id: 'thy-q21',
            questionNumber: 21,
            type: 'true_false_not_given',
            prompt: 'Modern searches have failed to yield any photographic proof of surviving animals.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'None has produced a carcass, a photograph or a DNA sample that survived scrutiny',
            explanation: 'Paragraph F says none of the searches produced a photograph — or carcass or DNA — that survived scrutiny. The statement agrees, so the answer is TRUE.',
            linearThinking: {
              analyzePredict: 'Check what the post-1936 surveys and expeditions actually produced.',
              locateSentence: 'Paragraph F: "None has produced a carcass, a photograph or a DNA sample that survived scrutiny".',
              coreIdeaConnection: 'No photograph surviving scrutiny means no photographic proof.',
              paraphrasePairs: [
                { passageText: 'camera-trap surveys, helicopter searches', questionText: 'modern searches' },
                { passageText: 'a photograph ... that survived scrutiny', questionText: 'photographic proof' }
              ],
              distractorAnalysis: 'Thousands of sightings sound like evidence, but the paragraph is explicit that none produced verifiable proof.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 22–26: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 22–26 on your answer sheet.',
        summaryHeading: 'Decline and possible return',
        summaryTemplate: 'Settlers held the thylacine responsible for killing [BLANK_22], and the authorities ran a [BLANK_23] that paid hunters for each carcass. When the last captive died, breeding attempts in zoos had already proved unreliable, and in 1982 the species was formally declared [BLANK_24]. Occasional [BLANK_25] are still reported, and scientists have now proposed reviving a version of the creature by editing genomes, with the [BLANK_26] as its living base.',
        questions: [
          {
            id: 'thy-q22',
            questionNumber: 22,
            type: 'fill_in_blank',
            prompt: 'Settlers held the thylacine responsible for killing [22].',
            correctAnswer: 'livestock',
            acceptableAnswers: ['livestock'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Settlers blamed thylacines for killing livestock',
            explanation: 'Paragraph D says settlers blamed thylacines for killing livestock. The missing word is livestock, copied verbatim.',
            linearThinking: {
              analyzePredict: 'Grammar: a noun after "killing". Meaning: what the settlers accused the animal of attacking.',
              locateSentence: 'Paragraph D: "Settlers blamed thylacines for killing livestock".',
              coreIdeaConnection: 'Held responsible for killing matches blamed for killing; the object is livestock.',
              paraphrasePairs: [
                { passageText: 'blamed thylacines for killing livestock', questionText: 'held the thylacine responsible for killing [22]' }
              ],
              distractorAnalysis: '"Sheep" appears in the same paragraph as the farm type, but the word for the victims in the passage is livestock.'
            }
          },
          {
            id: 'thy-q23',
            questionNumber: 23,
            type: 'fill_in_blank',
            prompt: 'The authorities ran a [23] that paid hunters for each carcass.',
            correctAnswer: 'bounty',
            acceptableAnswers: ['bounty'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'the Tasmanian government paid a bounty of one pound for every adult thylacine killed',
            explanation: 'Paragraph D describes the government’s bounty paying per carcass. The missing noun is bounty.',
            linearThinking: {
              analyzePredict: 'Grammar: a countable noun after "a". Meaning: the payment scheme.',
              locateSentence: 'Paragraph D: "paid a bounty of one pound for every adult thylacine killed".',
              coreIdeaConnection: 'A scheme paying for each carcass is a bounty.',
              paraphrasePairs: [
                { passageText: 'a bounty of one pound for every adult thylacine killed', questionText: 'a [23] that paid hunters for each carcass' }
              ],
              distractorAnalysis: '"Scheme" would fit grammatically but is not the passage word; the text names it a bounty.'
            }
          },
          {
            id: 'thy-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: 'In 1982 the species was formally declared [24].',
            correctAnswer: 'extinct',
            acceptableAnswers: ['extinct'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'the species was formally declared extinct in 1982',
            explanation: 'Paragraph E states the species was formally declared extinct in 1982. The missing word is extinct.',
            linearThinking: {
              analyzePredict: 'Grammar: an adjective after "declared". Meaning: the official status assigned in 1982.',
              locateSentence: 'Paragraph E: "the species was formally declared extinct in 1982".',
              coreIdeaConnection: 'The sentence gives the declaration word for word.',
              paraphrasePairs: [
                { passageText: 'formally declared extinct in 1982', questionText: 'formally declared [24] in 1982' }
              ],
              distractorAnalysis: '"Endangered" is a near-synonym family but is not what the declaration said; extinct is the passage term.'
            }
          },
          {
            id: 'thy-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: 'Occasional [25] are still reported.',
            correctAnswer: 'sightings',
            acceptableAnswers: ['sightings'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'thousands of unconfirmed sightings have been reported',
            explanation: 'Paragraph F says thousands of unconfirmed sightings have been reported since 1936. The missing word is sightings.',
            linearThinking: {
              analyzePredict: 'Grammar: a plural noun after "occasional". Meaning: claimed observations of the animal.',
              locateSentence: 'Paragraph F: "thousands of unconfirmed sightings have been reported".',
              coreIdeaConnection: 'Reported sightings matches "sightings are still reported".',
              paraphrasePairs: [
                { passageText: 'sightings have been reported', questionText: '[25] are still reported' }
              ],
              distractorAnalysis: '"Expeditions" are also reported, but they are the searches, not the claimed observations.'
            }
          },
          {
            id: 'thy-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: 'Genome editing would use the [26] as its living base.',
            correctAnswer: 'fat-tailed dunnart',
            acceptableAnswers: ['fat-tailed dunnart'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'using the fat-tailed dunnart, a small marsupial relative, as the living foundation',
            explanation: 'Paragraph G says the plan uses the fat-tailed dunnart, a small marsupial relative, as the living foundation. The answer is fat-tailed dunnart.',
            linearThinking: {
              analyzePredict: 'Grammar: a species name after "the". Meaning: the animal serving as the foundation.',
              locateSentence: 'Paragraph G: "using the fat-tailed dunnart, a small marsupial relative, as the living foundation".',
              coreIdeaConnection: 'Living base paraphrases living foundation; the animal named is the fat-tailed dunnart.',
              paraphrasePairs: [
                { passageText: 'as the living foundation', questionText: 'as its living base' }
              ],
              distractorAnalysis: '"Dunnart" alone is shorter but the passage species name is fat-tailed dunnart; keep within the two-word limit exactly.'
            }
          }
        ]
      }
    ]
  },

  // -------------------------------------------------------------------------
  // PASSAGE 3 (HARD) — The Satellite Age
  // -------------------------------------------------------------------------
  {
    id: 'rd-satellite-age',
    imageUrl: '/images/library/renewable-energy.webp',
    imageAlt: 'Solar arrays glinting like the panels of an orbiting satellite',
    title: 'Eyes in Orbit: How Satellites Remade the World',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Technology & Space',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 917,
    takesCount: 2360,
    paragraphs: [
      {
        label: 'A',
        text: 'Most people who use a satellite will never see one. The position that guides a car through an unfamiliar city, the forecast that warns a fishing fleet to stay in port, the phone call that crosses an ocean — all rely on machines circling far overhead, so embedded in ordinary life that their failure, rather than their existence, is what tends to be noticed. A severed cable or a jammed signal is usually all it takes to expose how much of the daily routine depends on them. There are now more than ten thousand active satellites in orbit, a figure that has roughly doubled in five years, and their number is rising faster than at any time since the Space Age began.'
      },
      {
        label: 'B',
        text: 'The age began on 4 October 1957, when the Soviet Union launched Sputnik 1, a polished sphere little larger than a beach ball whose radio beeps were picked up around the world. The shock it caused in the United States — the fear that a rival could float machinery over American soil — triggered a crash programme of spending on rockets, universities and eventually NASA. Within four years the first dedicated communications and weather satellites were aloft, and by the mid-1960s spacecraft were relaying television pictures across the Atlantic and photographing hurricane clouds from above. Sputnik itself fell from orbit after three months, but the race it had started could not be recalled.'
      },
      {
        label: 'C',
        text: 'The civilian revolution rested on an idea published in 1945 by the British writer and engineer Arthur C. Clarke, who calculated that a station parked at an altitude of about 36,000 kilometres above the equator would orbit in step with the Earth’s rotation and so appear to hang motionless in the sky. Three such stations, he argued, could relay signals between any points on the planet. The first geostationary relays arrived in the mid-1960s, and by the 1980s dishes on rooftops were pulling down television that national broadcasters had never intended to share.'
      },
      {
        label: 'D',
        text: 'Navigation proved slower to leave the military. The United States began building the Global Positioning System in the 1970s as a Cold War tool for guiding ships and weapons, and for years the signal available to civilians was deliberately degraded. A turning point came in 1983, after a Korean airliner that had strayed into Soviet airspace was shot down, when President Reagan announced that GPS would be opened to civil use once complete. Full accuracy was finally released to everyone in 2000, and rival systems — Russia’s GLONASS, Europe’s Galileo and China’s BeiDou — have since followed, partly out of commercial ambition and partly because no major power wishes to depend on another’s satellites for its position.'
      },
      {
        label: 'E',
        text: 'The third great role is watching the Earth itself. The first dedicated weather satellite, TIROS-1, sent back its first cloudy pictures in 1960; the Landsat series, begun in 1972, created an unbroken photographic record of the planet’s surface that now spans five decades. From that record came some of the defining measurements of the environmental era — the shrinking of Arctic sea ice, the advance of deserts, the clearing of forests — and today satellites monitor everything from volcanic eruptions to illegal fishing. Climate scientists rely on them so completely that the loss of the long-running series is sometimes described as flying blind. Insurers, commodity traders and city planners now buy imagery that governments once treated as a state secret.'
      },
      {
        label: 'F',
        text: 'The newest change is one of scale. Falling launch costs, driven above all by reusable rockets, have collapsed the price of reaching orbit, while the satellite itself has shrunk from a bus-sized spacecraft costing hundreds of millions to a CubeSat assembled from consumer electronics that fits in a shoebox. In 2019 the first of a new generation of "mega-constellations" began deploying thousands of small satellites in low orbit to sell broadband internet directly to households, a market once thought too thin to justify the hardware. More than half of all active satellites now belong to a single commercial system. A launch that once booked out a national space programme is today shared among dozens of paying passengers.'
      },
      {
        label: 'G',
        text: 'The boom has made the sky measurably more dangerous. Low Earth orbit is already littered with spent stages, dead satellites and fragments from past collisions, all travelling fast enough to cripple a working spacecraft. In 1978 the analyst Donald Kessler warned that beyond a certain density, collisions would produce debris faster than it could burn up, spawning further collisions in a cascade that could render whole orbits unusable — a scenario now named after him. Astronomers raise a different complaint: the new constellations cross their images as bright trails, and some radio telescopes find their measurements contaminated by transmissions the regulations were never written to foresee.'
      },
      {
        label: 'H',
        text: 'Whether orbit can be governed like the sea or the air is still unresolved. The governing treaty dates from 1967 and says almost nothing about traffic management, debris or profit; proposals for an international clean-up regime and for mandatory disposal of dead satellites advance slowly, while launches accelerate. The pattern is familiar from other shared spaces — the atmosphere, the fisheries, the internet — in which technology outruns the rules written to contain it. Humanity now depends on a shell of machinery around the planet that no single authority is charged with keeping safe. The question is not whether that dependence will grow, but whether the rules will grow faster. Insurers already price premiums around collision risk, and the operators of the largest constellations negotiate avoidance manoeuvres by email.'
      }
    ],
    vocabularyList: [
      {
        term: 'crash programme',
        partOfSpeech: 'noun phrase',
        phonetic: '/kræʃ ˈprəʊ.ɡræm/',
        definition: 'An intensive, urgent effort to achieve something quickly.',
        contextSentence: 'triggered a crash programme of spending on rockets, universities and eventually NASA'
      },
      {
        term: 'geostationary',
        partOfSpeech: 'adjective',
        phonetic: '/ˌdʒiː.əʊˈsteɪ.ʃən.ri/',
        definition: 'Orbiting at the same rate as the Earth turns, so appearing fixed above one point.',
        contextSentence: 'The first geostationary relays arrived in the mid-1960s'
      },
      {
        term: 'degraded',
        partOfSpeech: 'adjective',
        phonetic: '/dɪˈɡreɪ.dɪd/',
        definition: 'Deliberately or accidentally reduced in quality or accuracy.',
        contextSentence: 'the signal available to civilians was deliberately degraded'
      },
      {
        term: 'unbroken',
        partOfSpeech: 'adjective',
        phonetic: '/ʌnˈbrəʊ.kən/',
        definition: 'Continuous and uninterrupted.',
        contextSentence: 'created an unbroken photographic record of the planet’s surface'
      },
      {
        term: 'cascade',
        partOfSpeech: 'noun',
        phonetic: '/kæˈskeɪd/',
        definition: 'A process in which each event triggers the next in an accelerating chain.',
        contextSentence: 'spawning further collisions in a cascade that could render whole orbits unusable'
      },
      {
        term: 'debris',
        partOfSpeech: 'noun',
        phonetic: '/ˈdeb.riː/',
        definition: 'Scattered pieces of something that has been destroyed.',
        contextSentence: 'collisions would produce debris faster than it could burn up'
      },
      {
        term: 'mandatory',
        partOfSpeech: 'adjective',
        phonetic: '/ˈmæn.də.tər.i/',
        definition: 'Required by law or regulation; compulsory.',
        contextSentence: 'mandatory disposal of dead satellites'
      },
      {
        term: 'outrun',
        partOfSpeech: 'verb',
        phonetic: '/aʊtˈrʌn/',
        definition: 'To develop faster than something else can keep pace with.',
        contextSentence: 'technology outruns the rules written to contain it'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–31: Yes / No / Not Given',
        instructions: 'Questions 27–31: Do the following statements agree with the claims of the writer in the Reading Passage? In boxes 27–31 on your answer sheet, write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'sat-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: 'Users of satellite services are generally conscious of the machines involved.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'so embedded in ordinary life that their failure, rather than their existence, is what tends to be noticed',
            explanation: 'Paragraph A says satellites are so embedded that their failure, not their existence, is what gets noticed — meaning users are not conscious of the machines. The statement claims they are, so the answer is NO.',
            linearThinking: {
              analyzePredict: 'Look for the writer’s claim about public awareness of satellites.',
              locateSentence: 'Paragraph A: "their failure, rather than their existence, is what tends to be noticed".',
              coreIdeaConnection: 'If only failure is noticed, users are generally unconscious of the machines — the opposite of the statement.',
              paraphrasePairs: [
                { passageText: 'their failure, rather than their existence, is what tends to be noticed', questionText: 'generally conscious of the machines involved' },
                { passageText: 'Most people who use a satellite will never see one', questionText: 'conscious of the machines' }
              ],
              distractorAnalysis: 'The opening sentence is figurative (people cannot see satellites), but the deeper point — invisibility in daily life — is explicit and contradicts the statement.'
            }
          },
          {
            id: 'sat-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: 'Sputnik 1 was physically bigger than most people had anticipated.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph B describes Sputnik 1 as little larger than a beach ball, but it says nothing about what size people had expected. A size comparison with expectations is not addressed, so the answer is NOT GIVEN.',
            linearThinking: {
              analyzePredict: 'Look for any mention of expectations about the satellite’s size.',
              locateSentence: 'Paragraph B: "a polished sphere little larger than a beach ball".',
              coreIdeaConnection: 'A description of actual size is given, but no statement about anticipated size appears.',
              paraphrasePairs: [
                { passageText: 'little larger than a beach ball', questionText: 'physically bigger than most people had anticipated' }
              ],
              distractorAnalysis: 'The small size may tempt NO, but "bigger than anticipated" requires knowing the anticipation, which the writer never discusses.'
            }
          },
          {
            id: 'sat-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'Civil access to satellite navigation was widened partly in response to an aviation disaster.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'A turning point came in 1983, after a Korean airliner that had strayed into Soviet airspace was shot down, when President Reagan announced that GPS would be opened to civil use once complete.',
            explanation: 'Paragraph D says the downing of a strayed airliner was the turning point after which GPS was announced to be opened to civil use. The statement matches the writer’s account, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Find why and when GPS moved towards civilian availability.',
              locateSentence: 'Paragraph D: "after a Korean airliner that had strayed into Soviet airspace was shot down, ... GPS would be opened to civil use".',
              coreIdeaConnection: 'The airliner disaster is presented as the turning point that pushed GPS into civil use.',
              paraphrasePairs: [
                { passageText: 'opened to civil use', questionText: 'civil access ... was widened' },
                { passageText: 'a Korean airliner ... was shot down', questionText: 'an aviation disaster' }
              ],
              distractorAnalysis: 'Degraded signals earlier in the paragraph may distract, but the causal link between the disaster and the opening is stated plainly.'
            }
          },
          {
            id: 'sat-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'The writer indicates that Landsat produced a continuous visual record of Earth’s surface.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'created an unbroken photographic record of the planet’s surface that now spans five decades',
            explanation: 'Paragraph E says Landsat created an unbroken photographic record of the planet’s surface — a continuous visual record. The statement agrees with the writer, so the answer is YES.',
            linearThinking: {
              analyzePredict: 'Check the writer’s description of Landsat’s output.',
              locateSentence: 'Paragraph E: "created an unbroken photographic record of the planet’s surface that now spans five decades".',
              coreIdeaConnection: 'Unbroken photographic record means continuous visual record.',
              paraphrasePairs: [
                { passageText: 'an unbroken photographic record', questionText: 'a continuous visual record' },
                { passageText: 'the planet’s surface', questionText: 'Earth’s surface' }
              ],
              distractorAnalysis: 'The paragraph mixes Landsat with TIROS-1 weather images; the unbroken record belongs specifically to Landsat.'
            }
          },
          {
            id: 'sat-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'The writer believes that orbital rules are being developed faster than the technology they cover.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'in which technology outruns the rules written to contain it',
            explanation: 'Paragraph H says technology outruns the rules written to contain it — the technology is faster, not the rules. The statement reverses the writer’s claim, so the answer is NO.',
            linearThinking: {
              analyzePredict: 'Note which of the two — rules or technology — the writer says moves faster.',
              locateSentence: 'Paragraph H: "technology outruns the rules written to contain it".',
              coreIdeaConnection: 'Technology outrunning rules is the direct reverse of rules developing faster than technology.',
              paraphrasePairs: [
                { passageText: 'technology outruns the rules', questionText: 'rules are being developed faster than the technology' },
                { passageText: 'proposals ... advance slowly, while launches accelerate', questionText: 'rules ... developing faster' }
              ],
              distractorAnalysis: 'Proposals advancing "slowly" earlier in the paragraph already contradict the statement; the final comparison confirms it.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 32–36: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 32–36 on your answer sheet.',
        questions: [
          {
            id: 'sat-q32',
            questionNumber: 32,
            type: 'multiple_choice',
            prompt: 'What does the writer emphasise about the American reaction to Sputnik 1?',
            options: [
              'A. Public indifference to a Soviet achievement.',
              'B. Admiration for Soviet engineering skill.',
              'C. Alarm that a rival could operate overhead.',
              'D. Confusion about the satellite’s true purpose.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'the fear that a rival could float machinery over American soil',
            explanation: 'Paragraph B describes the shock in the United States as the fear that a rival could float machinery over American soil — alarm about a rival operating overhead. C is correct; indifference, admiration and confusion are not the point.',
            linearThinking: {
              analyzePredict: 'Find the emotional tone and cause of the American response.',
              locateSentence: 'Paragraph B: "The shock it caused in the United States — the fear that a rival could float machinery over American soil".',
              coreIdeaConnection: 'Fear of a rival overhead is alarm about an adversary operating above.',
              paraphrasePairs: [
                { passageText: 'a rival could float machinery over American soil', questionText: 'a rival could operate overhead' },
                { passageText: 'The shock it caused', questionText: 'Alarm' }
              ],
              distractorAnalysis: 'B might seem possible because the launch was impressive, but the passage frames the reaction as fear, not admiration.'
            }
          },
          {
            id: 'sat-q33',
            questionNumber: 33,
            type: 'multiple_choice',
            prompt: 'According to the passage, the significance of Clarke’s 1945 proposal was that it',
            options: [
              'A. explained how rockets could reach orbit more cheaply.',
              'B. showed how signals could be relayed globally from fixed positions.',
              'C. predicted the invention of satellite television.',
              'D. described a method of photographing the weather.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Three such stations, he argued, could relay signals between any points on the planet.',
            explanation: 'Paragraph C says Clarke’s geostationary stations could relay signals between any points on the planet — global relay from apparently fixed positions. B is correct; cheaper rockets, television and weather imaging are other topics.',
            linearThinking: {
              analyzePredict: 'Identify what Clarke calculated and what his stations would do.',
              locateSentence: 'Paragraph C: "would orbit in step with the Earth’s rotation ... could relay signals between any points on the planet".',
              coreIdeaConnection: 'Orbiting in step makes a station appear fixed; relaying between any points makes coverage global.',
              paraphrasePairs: [
                { passageText: 'appear to hang motionless in the sky', questionText: 'fixed positions' },
                { passageText: 'relay signals between any points on the planet', questionText: 'relayed globally' }
              ],
              distractorAnalysis: 'C is tempting because satellite television arrives later in the paragraph, but Clarke’s proposal was about relay geometry, not predicting TV.'
            }
          },
          {
            id: 'sat-q34',
            questionNumber: 34,
            type: 'multiple_choice',
            prompt: 'Why does the writer mention the 1983 Korean airliner incident?',
            options: [
              'A. To explain why GPS took so long to complete.',
              'B. To show that civilians once misused military signals.',
              'C. To criticise the air defences of the Soviet Union.',
              'D. To illustrate what pushed satellite navigation into civil use.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'A turning point came in 1983, after a Korean airliner that had strayed into Soviet airspace was shot down, when President Reagan announced that GPS would be opened to civil use once complete.',
            explanation: 'The writer calls the incident a turning point, after which GPS was announced for civil use — it illustrates what pushed navigation into civilian hands. D is correct; delays, misuse and criticism are not the function of the example.',
            linearThinking: {
              analyzePredict: 'Ask what the incident changed in the GPS story.',
              locateSentence: 'Paragraph D: "A turning point came in 1983 ... GPS would be opened to civil use once complete".',
              coreIdeaConnection: 'A turning point leading to civil opening is what pushed navigation into civil use.',
              paraphrasePairs: [
                { passageText: 'A turning point came in 1983', questionText: 'what pushed' },
                { passageText: 'opened to civil use', questionText: 'into civil use' }
              ],
              distractorAnalysis: 'C describes the event’s content, not its purpose in the argument; the writer uses it causally, not critically.'
            }
          },
          {
            id: 'sat-q35',
            questionNumber: 35,
            type: 'multiple_choice',
            prompt: 'The writer presents Landsat’s record as valuable chiefly because it',
            options: [
              'A. enabled the first satellite weather forecasts.',
              'B. documented long-term change to the planet’s surface.',
              'C. provided the first maps of the ocean floor.',
              'D. removed the need for measurements on the ground.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'From that record came some of the defining measurements of the environmental era — the shrinking of Arctic sea ice, the advance of deserts, the clearing of forests',
            explanation: 'Paragraph E says the unbroken record yielded defining measurements of environmental change — ice loss, desert advance, forest clearing — i.e. documented long-term surface change. B is correct; weather forecasting belongs to TIROS-1.',
            linearThinking: {
              analyzePredict: 'Find what the five-decade record made possible.',
              locateSentence: 'Paragraph E: "an unbroken photographic record ... From that record came ... the shrinking of Arctic sea ice, the advance of deserts, the clearing of forests".',
              coreIdeaConnection: 'A fifty-year record of shrinking ice and advancing deserts is documentation of long-term change.',
              paraphrasePairs: [
                { passageText: 'unbroken photographic record ... spans five decades', questionText: 'long-term' },
                { passageText: 'shrinking of Arctic sea ice, the advance of deserts', questionText: 'change to the planet’s surface' }
              ],
              distractorAnalysis: 'A belongs to TIROS-1, a different satellite named in the same paragraph; keep the missions distinct.'
            }
          },
          {
            id: 'sat-q36',
            questionNumber: 36,
            type: 'multiple_choice',
            prompt: 'Kessler’s 1978 warning concerned',
            options: [
              'A. the rising financial cost of reaching orbit.',
              'B. interference with astronomical observations.',
              'C. a self-sustaining chain of orbital collisions.',
              'D. the declining reliability of navigation signals.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'collisions would produce debris faster than it could burn up, spawning further collisions in a cascade that could render whole orbits unusable',
            explanation: 'Paragraph G describes Kessler’s warning: collisions spawn debris, which spawns further collisions in a cascade — a self-sustaining chain. C is correct; telescope interference is the separate complaint that follows.',
            linearThinking: {
              analyzePredict: 'Locate Kessler’s name and the mechanism he described.',
              locateSentence: 'Paragraph G: "collisions would produce debris faster than it could burn up, spawning further collisions in a cascade".',
              coreIdeaConnection: 'Each collision creating debris that causes more collisions is a self-sustaining chain.',
              paraphrasePairs: [
                { passageText: 'spawning further collisions in a cascade', questionText: 'a self-sustaining chain of orbital collisions' }
              ],
              distractorAnalysis: 'B is the astronomers’ complaint in the same paragraph, attributed to constellations rather than to Kessler’s cascade.'
            }
          }
        ]
      },
      {
        type: 'matching_information',
        groupTitle: 'Questions 37–40: Matching Information',
        instructions: 'The Reading Passage has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H, in boxes 37–40 on your answer sheet. NB: you may use any letter more than once.',
        questions: [
          {
            id: 'sat-q37',
            questionNumber: 37,
            type: 'matching_information',
            prompt: 'an estimate of the speed at which the satellite population is growing',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'a figure that has roughly doubled in five years, and their number is rising faster than at any time since the Space Age began',
            explanation: 'Paragraph A gives the growth estimate — the active population has roughly doubled in five years and is rising faster than ever. The answer is A.',
            linearThinking: {
              analyzePredict: 'Scan for numbers describing growth rate.',
              locateSentence: 'Paragraph A: "a figure that has roughly doubled in five years".',
              coreIdeaConnection: 'Doubling in five years is an estimate of growth speed.',
              paraphrasePairs: [
                { passageText: 'roughly doubled in five years', questionText: 'the speed at which the satellite population is growing' }
              ],
              distractorAnalysis: 'F describes the deployment of thousands of satellites but frames it as scale of one constellation, not a growth-rate estimate of the whole population.'
            }
          },
          {
            id: 'sat-q38',
            questionNumber: 38,
            type: 'matching_information',
            prompt: 'credit to the person who first described how a particular orbit could be exploited',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'an idea published in 1945 by the British writer and engineer Arthur C. Clarke',
            explanation: 'Paragraph C credits Arthur C. Clarke with the 1945 idea of exploiting the geostationary orbit. The answer is C.',
            linearThinking: {
              analyzePredict: 'Find where a named individual is credited with an orbital concept.',
              locateSentence: 'Paragraph C: "an idea published in 1945 by the British writer and engineer Arthur C. Clarke".',
              coreIdeaConnection: 'Naming Clarke and the date credits the person who first described exploiting that orbit.',
              paraphrasePairs: [
                { passageText: 'orbit in step with the Earth’s rotation', questionText: 'a particular orbit could be exploited' },
                { passageText: 'Arthur C. Clarke', questionText: 'the person who first described' }
              ],
              distractorAnalysis: 'Kessler in G is also credited with a named idea, but his concerns debris risk, not exploiting an orbit.'
            }
          },
          {
            id: 'sat-q39',
            questionNumber: 39,
            type: 'matching_information',
            prompt: 'mention of economic developments that made large-scale launches affordable',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Falling launch costs, driven above all by reusable rockets, have collapsed the price of reaching orbit',
            explanation: 'Paragraph F attributes the cheapness of reaching orbit to falling launch costs driven by reusable rockets — the economic developments behind mass launches. The answer is F.',
            linearThinking: {
              analyzePredict: 'Scan for cost, price or market language tied to launch volume.',
              locateSentence: 'Paragraph F: "Falling launch costs ... have collapsed the price of reaching orbit".',
              coreIdeaConnection: 'Collapsed launch prices are the economic development that made mass launches affordable.',
              paraphrasePairs: [
                { passageText: 'Falling launch costs', questionText: 'economic developments' },
                { passageText: 'deploying thousands of small satellites', questionText: 'large-scale launches' }
              ],
              distractorAnalysis: 'D mentions commercial ambition for rival navigation systems, but affordability of launching is F’s topic.'
            }
          },
          {
            id: 'sat-q40',
            questionNumber: 40,
            type: 'matching_information',
            prompt: 'a comparison between orbit and other domains that lack effective governance',
            correctAnswer: 'H',
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'The pattern is familiar from other shared spaces — the atmosphere, the fisheries, the internet — in which technology outruns the rules written to contain it',
            explanation: 'Paragraph H compares orbit to the atmosphere, fisheries and internet — other shared spaces where rules lag behind technology. The answer is H.',
            linearThinking: {
              analyzePredict: 'Find a list of analogous poorly governed commons.',
              locateSentence: 'Paragraph H: "the atmosphere, the fisheries, the internet — in which technology outruns the rules".',
              coreIdeaConnection: 'Shared spaces where rules lag are domains lacking effective governance, and orbit is compared to them.',
              paraphrasePairs: [
                { passageText: 'other shared spaces — the atmosphere, the fisheries, the internet', questionText: 'other domains that lack effective governance' }
              ],
              distractorAnalysis: 'G describes orbital hazards, but the explicit comparison to other ungoverned domains occurs only in H.'
            }
          }
        ]
      }
    ]
  }
];
