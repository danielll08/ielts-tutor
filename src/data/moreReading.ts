import { ReadingPassage } from '@/types/reading';

export const MORE_READING_PASSAGES: ReadingPassage[] = [
  // ---------------------------------------------------------------------------
  // PASSAGE 1 (EASY) — The Bicycle
  // ---------------------------------------------------------------------------
  {
    id: 'rd-bicycle-history',
    imageUrl: '/images/library/bicycle.webp',
    imageAlt: 'A bicycle parked beside a dark wall',
    title: 'The Long Road of the Bicycle',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'History of Technology',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 799,
    takesCount: 2660,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Few machines are as familiar as the bicycle, yet the story of how it acquired its present form is less straightforward than popular accounts suggest. There are now thought to be more than a billion bicycles in the world, roughly twice the number of cars, and in several European cities they account for a substantial share of all journeys to work. For much of the twentieth century, however, historians preferred to present the machine as the product of a few dramatic breakthroughs, each associated with a single inventor. More recent scholarship has challenged this view, arguing that the bicycle was shaped by a long process of small adjustments, many of them made in response to the demands of riders rather than the ambitions of designers.'
      },
      {
        label: 'B',
        text: 'The first recognisable ancestor appeared in 1817, when Karl von Drais, a German civil servant, demonstrated a two-wheeled machine with a steerable front wheel but no pedals. Riders propelled themselves by pushing against the ground with their feet, a technique that required considerable balance and a good pair of boots. Drais was motivated partly by economy: a series of failed harvests had pushed up the price of oats, and he hoped his device might reduce dependence on horses. It briefly became fashionable among wealthy young men in several European cities, but it was also banned from pavements after riders collided with pedestrians, and its popularity faded almost as quickly as it had grown.'
      },
      {
        label: 'C',
        text: 'During the 1860s, French manufacturers attached pedals directly to the front wheel, creating the velocipede. Its iron frame and wooden wheels earned it the nickname “boneshaker”, and the absence of any effective suspension made long journeys deeply uncomfortable. In an attempt to increase speed without forcing riders to pedal faster, makers then enlarged the front wheel, producing the high-wheeler of the 1870s. Some examples measured more than 1.5 metres across. The design was fast on smooth surfaces, but a small obstacle could throw the rider over the handlebars, and the machine was effectively restricted to athletic young men with the confidence to manage its height.'
      },
      {
        label: 'D',
        text: 'The decisive change came in 1885, when John Kemp Starley introduced the Rover, a “safety” bicycle with two wheels of similar size and a chain connecting the pedals to the rear wheel. Three years later, John Boyd Dunlop devised a practical air-filled tyre, originally to make his son’s tricycle more comfortable. The combination of these features produced a machine that was stable, relatively comfortable and within the reach of ordinary riders. It would be a mistake, though, to treat the Rover as an overnight success. As the historian Marta Kellner has shown, its sales grew only once improved steel tubing and mass-production techniques had brought the price within the means of clerks and factory workers; the design, in her words, “was necessary but not sufficient”.'
      },
      {
        label: 'E',
        text: 'The social consequences were considerable. In the 1890s, the bicycle allowed workers to travel beyond the narrow districts in which they lived and worked, and it gave rural families a means of visiting neighbouring towns. Some historians have gone further, claiming that greater mobility widened the marriage networks of isolated villages, although the evidence for this is indirect and disputed. The machine also became entangled with the campaign for women’s rights. The American reformer Susan B. Anthony observed that cycling had done more to emancipate women than any other single development, a judgement that reflected not only the freedom of movement it offered but also the practical clothing it encouraged.'
      },
      {
        label: 'F',
        text: 'After the Second World War, rising car ownership pushed cycling to the margins of daily life in most Western countries. The pattern was not universal. In the Netherlands and Denmark, cycling remained a normal way of getting to school or work, and visitors often attribute this to the flat landscape. The transport scholar Ingrid Halvorsen is unconvinced: comparing towns with similar topography, she finds that the decisive difference lay in planning decisions taken from the 1970s onwards, which restricted car access to city centres and provided separated cycle tracks. High fuel taxes, other researchers add, reinforced the effect. Recently, concerns about congestion, pollution and public health have prompted a modest revival elsewhere, while electric bicycles have extended cycling to older and less active people.'
      },
      {
        label: 'G',
        text: 'What, then, does the history of the bicycle reveal? It suggests that technological change is rarely the work of a single heroic inventor. The machine succeeded because a series of individuals, firms and users adjusted it to particular needs, and because the wider economy eventually made it affordable. The same lesson applies to its present revival. Whether electric bicycles represent a genuine continuation of that tradition or a different kind of vehicle altogether is a question that historians will no doubt continue to debate; what is clear is that the bicycle has survived by being constantly redefined.'
      }
    ],
    vocabularyList: [
      {
        term: 'scholarship',
        partOfSpeech: 'noun',
        phonetic: '/ˈskɒl.ə.ʃɪp/',
        definition: 'Serious academic study or the body of academic work on a subject.',
        contextSentence: 'More recent scholarship has challenged this view, arguing that the bicycle was shaped by a long process of small adjustments'
      },
      {
        term: 'propel',
        partOfSpeech: 'verb',
        phonetic: '/prəˈpel/',
        definition: 'To push or move something forcefully forward.',
        contextSentence: 'Riders propelled themselves by pushing against the ground with their feet'
      },
      {
        term: 'suspension',
        partOfSpeech: 'noun',
        phonetic: '/səˈspen.ʃən/',
        definition: 'The system of springs and other parts that reduces the effect of bumps on a vehicle.',
        contextSentence: 'the absence of any effective suspension made long journeys deeply uncomfortable'
      },
      {
        term: 'devise',
        partOfSpeech: 'verb',
        phonetic: '/dɪˈvaɪz/',
        definition: 'To invent or design something new.',
        contextSentence: 'John Boyd Dunlop devised a practical air-filled tyre'
      },
      {
        term: 'topography',
        partOfSpeech: 'noun',
        phonetic: '/təˈpɒɡ.rə.fi/',
        definition: 'The physical features of an area of land, such as its hills and valleys.',
        contextSentence: 'comparing towns with similar topography'
      },
      {
        term: 'emancipate',
        partOfSpeech: 'verb',
        phonetic: '/ɪˈmæn.sɪ.peɪt/',
        definition: 'To free a person or group from legal, social or political restrictions.',
        contextSentence: 'cycling had done more to emancipate women than any other single development'
      },
      {
        term: 'congestion',
        partOfSpeech: 'noun',
        phonetic: '/kənˈdʒes.tʃən/',
        definition: 'A situation in which a place is too crowded with traffic or people.',
        contextSentence: 'concerns about congestion, pollution and public health'
      },
      {
        term: 'redefine',
        partOfSpeech: 'verb',
        phonetic: '/ˌriː.dɪˈfaɪn/',
        definition: 'To change the meaning or purpose of something.',
        contextSentence: 'the bicycle has survived by being constantly redefined'
      }
    ],
    questionGroups: [
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 1–6: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? In boxes 1–6 on your answer sheet, write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'bike-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'Drais’s machine was banned from pavements in several cities after riders collided with pedestrians.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'but it was also banned from pavements after riders collided with pedestrians',
            explanation: 'Paragraph B states that the machine was banned from pavements “after riders collided with pedestrians”, so the statement agrees with the text (TRUE). The detail that it was fashionable among wealthy young men is a separate point and does not contradict the ban.',
            linearThinking: {
              analyzePredict: 'Look for a restriction on where the 1817 machine could be used and the reason given for it.',
              locateSentence: 'Paragraph B: "but it was also banned from pavements after riders collided with pedestrians"',
              coreIdeaConnection: 'The ban and its cause are both stated, so the statement agrees with the information.',
              paraphrasePairs: [{ passageText: 'banned from pavements after riders collided with pedestrians', questionText: 'banned from pavements in several cities after riders collided with pedestrians' }],
              distractorAnalysis: 'The passage says the machine was fashionable among wealthy young men, which might tempt a FALSE answer, but fashion and legality are different issues.'
            }
          },
          {
            id: 'bike-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'Drais’s machine was more successful in Germany than in Britain.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'It briefly became fashionable among wealthy young men in several European cities',
            explanation: 'Paragraph B mentions a German inventor and “several European cities” but never compares Germany with Britain or says where the machine was most successful (NOT GIVEN). The word “German” is a trap: nationality is not evidence of comparative success.',
            linearThinking: {
              analyzePredict: 'Search for an explicit comparison between Germany and Britain, or any ranking of countries.',
              locateSentence: 'Paragraph B mentions Germany only through Drais’s nationality and refers vaguely to "several European cities".',
              coreIdeaConnection: 'No information about relative success in different countries is provided.',
              paraphrasePairs: [{ passageText: 'several European cities', questionText: 'Germany and Britain' }],
              distractorAnalysis: 'The mention of a German civil servant may suggest German success, but nationality alone cannot support a comparison.'
            }
          },
          {
            id: 'bike-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'The front wheel of the high-wheeler was enlarged so that riders could go faster without pedalling more quickly.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In an attempt to increase speed without forcing riders to pedal faster, makers then enlarged the front wheel, producing the high-wheeler of the 1870s.',
            explanation: 'Paragraph C says makers enlarged the front wheel “in an attempt to increase speed without forcing riders to pedal faster”, which expresses exactly the relationship in the statement (TRUE). The 1.5-metre measurement is a detail about size, not a different purpose.',
            linearThinking: {
              analyzePredict: 'Identify the purpose clause linked to enlarging the front wheel.',
              locateSentence: 'Paragraph C: "In an attempt to increase speed without forcing riders to pedal faster, makers then enlarged the front wheel..."',
              coreIdeaConnection: 'Greater speed at the same pedalling rate is the stated purpose of the larger wheel.',
              paraphrasePairs: [
                { passageText: 'increase speed without forcing riders to pedal faster', questionText: 'go faster without pedalling more quickly' },
                { passageText: 'enlarged the front wheel', questionText: 'The front wheel ... was enlarged' }
              ],
              distractorAnalysis: 'The design was fast but dangerous, which may tempt a FALSE answer; however, danger concerns stopping, not the purpose of the wheel size.'
            }
          },
          {
            id: 'bike-q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'The high-wheeler was regarded as suitable for most women.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'the machine was effectively restricted to athletic young men with the confidence to manage its height.',
            explanation: 'The passage says the high-wheeler was “effectively restricted to athletic young men”, which contradicts the claim that it suited most women (FALSE). Women are mentioned later in connection with emancipation, but that paragraph concerns a later machine, not the high-wheeler.',
            linearThinking: {
              analyzePredict: 'Look for who could realistically ride the high-wheeler.',
              locateSentence: 'Paragraph C: "the machine was effectively restricted to athletic young men with the confidence to manage its height."',
              coreIdeaConnection: 'Restricted to athletic young men excludes most women, so the statement is the opposite of the text.',
              paraphrasePairs: [{ passageText: 'restricted to athletic young men', questionText: 'suitable for most women' }],
              distractorAnalysis: 'The later paragraph on women’s emancipation may tempt a TRUE answer, but it discusses the safety bicycle of the 1890s, not the high-wheeler.'
            }
          },
          {
            id: 'bike-q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'Dunlop developed the air-filled tyre specifically for racing bicycles.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Three years later, John Boyd Dunlop devised a practical air-filled tyre, originally to make his son’s tricycle more comfortable.',
            explanation: 'The tyre was devised “originally to make his son’s tricycle more comfortable”, not for racing bicycles (FALSE). The word “originally” is decisive: no later use in racing is mentioned.',
            linearThinking: {
              analyzePredict: 'Find the original purpose of Dunlop’s tyre.',
              locateSentence: 'Paragraph D: "...originally to make his son’s tricycle more comfortable."',
              coreIdeaConnection: 'A child’s tricycle is not a racing bicycle, so the statement contradicts the text.',
              paraphrasePairs: [{ passageText: 'originally to make his son’s tricycle more comfortable', questionText: 'specifically for racing bicycles' }],
              distractorAnalysis: 'The tyre later became part of a fast, successful design, which may make "racing" seem plausible, but the passage gives a domestic purpose for the invention.'
            }
          },
          {
            id: 'bike-q6',
            questionNumber: 6,
            type: 'true_false_not_given',
            prompt: 'Susan B. Anthony believed that cycling had contributed more to women’s freedom than any other single development.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'The American reformer Susan B. Anthony observed that cycling had done more to emancipate women than any other single development',
            explanation: 'Anthony “observed that cycling had done more to emancipate women than any other single development”, which matches the statement (TRUE). “Contributed to women’s freedom” is a paraphrase of “done ... to emancipate women”.',
            linearThinking: {
              analyzePredict: 'Look for a named campaigner and a comparison involving women.',
              locateSentence: 'Paragraph E: "The American reformer Susan B. Anthony observed that cycling had done more to emancipate women than any other single development..."',
              coreIdeaConnection: 'Emancipate women means contribute to women’s freedom; "more than any other" matches the comparison.',
              paraphrasePairs: [
                { passageText: 'done more to emancipate women', questionText: 'contributed more to women’s freedom' },
                { passageText: 'any other single development', questionText: 'any other single development' }
              ],
              distractorAnalysis: 'The passage also mentions practical clothing, which might make the statement seem narrower than the text; but the statement preserves Anthony’s comparison correctly.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 7–10: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 7–10 on your answer sheet.',
        questions: [
          {
            id: 'bike-q7',
            questionNumber: 7,
            type: 'multiple_choice',
            prompt: 'Why does the writer refer to Marta Kellner’s research on the Rover?',
            options: [
              'A. To explain why a strong design did not immediately guarantee commercial success.',
              'B. To show that Starley copied an earlier French design.',
              'C. To argue that the pneumatic tyre mattered more than the frame.',
              'D. To suggest that mass production lowered the quality of bicycles.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'its sales grew only once improved steel tubing and mass-production techniques had brought the price within the means of clerks and factory workers',
            explanation: 'Kellner shows that sales grew only after improved tubing and mass production brought the price within ordinary workers’ means, so the design alone was “necessary but not sufficient” (A). B is wrong because no copying is mentioned; C reverses the passage’s point that the features worked in combination; D is wrong because mass production is presented as widening access, not reducing quality.',
            linearThinking: {
              analyzePredict: 'Ask what Kellner’s evidence adds to the claim that the Rover was a breakthrough.',
              locateSentence: 'Paragraph D: "its sales grew only once improved steel tubing and mass-production techniques had brought the price within the means of clerks and factory workers"',
              coreIdeaConnection: 'A good design needed manufacturing and price changes before it succeeded commercially.',
              paraphrasePairs: [
                { passageText: 'was necessary but not sufficient', questionText: 'did not immediately guarantee commercial success' },
                { passageText: 'brought the price within the means of clerks and factory workers', questionText: 'made the bicycle affordable to ordinary people' }
              ],
              distractorAnalysis: 'B and C introduce comparisons the passage never makes; D turns "mass production" into a negative, whereas the text treats it as the condition for wider ownership.'
            }
          },
          {
            id: 'bike-q8',
            questionNumber: 8,
            type: 'multiple_choice',
            prompt: 'What does the writer suggest about the idea that cycling allowed people in remote rural communities to find partners further afield?',
            options: [
              'A. It is supported by detailed parish records.',
              'B. It has been accepted without question by all historians.',
              'C. It applies only to women who moved to cities.',
              'D. The evidence for it is indirect and disputed.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'although the evidence for this is indirect and disputed.',
            explanation: 'The writer reports the claim but immediately adds that the evidence is “indirect and disputed” (D). A invents parish records; B overstates acceptance, since the claim is attributed only to “some historians”; C is not stated and confuses marriage networks with migration to cities.',
            linearThinking: {
              analyzePredict: 'Look for the writer’s evaluation of the marriage-network claim.',
              locateSentence: 'Paragraph E: "although the evidence for this is indirect and disputed."',
              coreIdeaConnection: 'If the evidence is indirect and disputed, the claim is not firmly established.',
              paraphrasePairs: [
                { passageText: 'indirect and disputed', questionText: 'indirect and disputed' },
                { passageText: 'Some historians have gone further, claiming', questionText: 'the claim that' }
              ],
              distractorAnalysis: 'The phrase "some historians" is crucial: it blocks the absolute wording of B. A and C add details about records and migration that never appear.'
            }
          },
          {
            id: 'bike-q9',
            questionNumber: 9,
            type: 'multiple_choice',
            prompt: 'According to the passage, what best explains why cycling remained common in the Netherlands and Denmark?',
            options: [
              'A. Their unusually flat terrain',
              'B. Planning decisions that restricted cars and separated cyclists from traffic',
              'C. The high price of imported cars',
              'D. A cultural preference for outdoor exercise'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'the decisive difference lay in planning decisions taken from the 1970s onwards, which restricted car access to city centres and provided separated cycle tracks.',
            explanation: 'Halvorsen rejects the flat-land explanation and points to planning decisions from the 1970s that restricted car access and provided separated cycle tracks (B). A is the explanation offered by visitors, which the scholar challenges; C is not mentioned; D is a plausible generalisation but not the reason given.',
            linearThinking: {
              analyzePredict: 'Distinguish the popular explanation for Dutch and Danish cycling from the researcher’s explanation.',
              locateSentence: 'Paragraph F: "the decisive difference lay in planning decisions taken from the 1970s onwards, which restricted car access to city centres and provided separated cycle tracks."',
              coreIdeaConnection: 'Deliberate policy, not landscape or culture, is the decisive factor.',
              paraphrasePairs: [
                { passageText: 'planning decisions ... which restricted car access to city centres and provided separated cycle tracks', questionText: 'Planning decisions that restricted cars and separated cyclists from traffic' },
                { passageText: 'The transport scholar Ingrid Halvorsen is unconvinced', questionText: 'According to the passage, what best explains' }
              ],
              distractorAnalysis: 'Option A is a detail present in the text ("flat landscape") but explicitly rejected as the cause; C and D are plausible outside knowledge but unsupported.'
            }
          },
          {
            id: 'bike-q10',
            questionNumber: 10,
            type: 'multiple_choice',
            prompt: 'What is the writer’s main point in the final paragraph?',
            options: [
              'A. Electric bicycles should not be classified as bicycles.',
              'B. Historians exaggerate the role of individual inventors.',
              'C. The bicycle has endured because its purpose has been repeatedly redefined.',
              'D. The bicycle’s revival is unlikely to last.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'what is clear is that the bicycle has survived by being constantly redefined.',
            explanation: 'The paragraph concludes that the bicycle “has survived by being constantly redefined”, which is C. B is a supporting observation in the paragraph, not its main point; A is raised only as an open question; D contradicts the hopeful tone of the final sentence.',
            linearThinking: {
              analyzePredict: 'Identify the conclusion the writer draws from the whole history.',
              locateSentence: 'Paragraph G: "what is clear is that the bicycle has survived by being constantly redefined."',
              coreIdeaConnection: 'Survival through redefinition is the paragraph’s closing claim and therefore its main point.',
              paraphrasePairs: [
                { passageText: 'has survived by being constantly redefined', questionText: 'has endured because its purpose has been repeatedly redefined' },
                { passageText: 'technological change is rarely the work of a single heroic inventor', questionText: 'Historians exaggerate the role of individual inventors.' }
              ],
              distractorAnalysis: 'B is true but not the paragraph’s main point; A is a question the writer leaves open; D reverses the positive ending about survival.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 11–13: Summary Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 11–13 on your answer sheet.',
        summaryHeading: 'From marginalisation to revival',
        summaryTemplate: 'Once the Second World War was over, the spread of private cars left the bicycle sidelined across most of the West. In the Netherlands and Denmark, however, it remained normal, a pattern that Ingrid Halvorsen links to deliberate [BLANK_11] rather than to landscape. In recent decades, anxiety about congestion, pollution and public health has produced a modest [BLANK_12], and electric bicycles have made cycling accessible to older and less [BLANK_13] people.',
        questions: [
          {
            id: 'bike-q11',
            questionNumber: 11,
            type: 'fill_in_blank',
            prompt: '...links to deliberate [11] rather than to landscape.',
            correctAnswer: 'planning',
            acceptableAnswers: ['planning'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'the decisive difference lay in planning decisions taken from the 1970s onwards',
            explanation: 'Halvorsen links the pattern to “planning decisions”, so the noun needed is planning. “Topography” belongs to the landscape explanation she rejects and would not express deliberate policy.',
            linearThinking: {
              analyzePredict: 'Find the abstract noun that describes what Halvorsen believes made the difference.',
              locateSentence: 'Paragraph F: "the decisive difference lay in planning decisions taken from the 1970s onwards"',
              coreIdeaConnection: 'Planning decisions are deliberate policy choices, contrasting with the landscape explanation.',
              paraphrasePairs: [{ passageText: 'planning decisions', questionText: 'deliberate planning' }],
              distractorAnalysis: 'The nearby words "topography" and "landscape" fit the rejected explanation, not Halvorsen’s conclusion.'
            }
          },
          {
            id: 'bike-q12',
            questionNumber: 12,
            type: 'fill_in_blank',
            prompt: '...has produced a modest [12], and electric bicycles have made cycling accessible...',
            correctAnswer: 'revival',
            acceptableAnswers: ['revival'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Recently, concerns about congestion, pollution and public health have prompted a modest revival elsewhere',
            explanation: 'The passage says these concerns “have prompted a modest revival elsewhere”; revival is the noun that means cycling becoming popular again. “Effect” is grammatically possible but loses the specific meaning and is not the word used in the text.',
            linearThinking: {
              analyzePredict: 'Look for a noun describing the renewed popularity of cycling.',
              locateSentence: 'Paragraph F: "Recently, concerns about congestion, pollution and public health have prompted a modest revival elsewhere"',
              coreIdeaConnection: 'A modest revival is a limited return to popularity.',
              paraphrasePairs: [{ passageText: 'prompted a modest revival', questionText: 'has produced a modest revival' }],
              distractorAnalysis: 'Words such as "concerns" and "health" are close by and grammatically plausible in some slots, but only revival names the renewed use of bicycles.'
            }
          },
          {
            id: 'bike-q13',
            questionNumber: 13,
            type: 'fill_in_blank',
            prompt: '...accessible to older and less [13] people.',
            correctAnswer: 'active',
            acceptableAnswers: ['active'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'while electric bicycles have extended cycling to older and less active people.',
            explanation: 'The text refers to “older and less active people”, so active is the adjective required. “Able” might fit the general meaning but is not the word used, and the instruction requires a word from the passage.',
            linearThinking: {
              analyzePredict: 'Find the adjective that describes the new group of riders reached by electric bicycles.',
              locateSentence: 'Paragraph F: "while electric bicycles have extended cycling to older and less active people."',
              coreIdeaConnection: 'Electric assistance helps people who are older and less physically active.',
              paraphrasePairs: [{ passageText: 'older and less active people', questionText: 'older and less active people' }],
              distractorAnalysis: '"Older" is already in the summary, so the missing word must be the other adjective; "extended" describes the reach, not the people.'
            }
          }
        ]
      }
    ]
  },
  // ---------------------------------------------------------------------------
  // PASSAGE 1 (EASY) — Honeybees
  // ---------------------------------------------------------------------------
  {
    id: 'rd-honeybees',
    imageUrl: '/images/library/honeybees.webp',
    imageAlt: 'A beekeeper tending honeybee hives in a garden',
    title: 'The Vanishing Hive',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'Ecology & Agriculture',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 794,
    takesCount: 2640,
    paragraphs: [
      {
        label: 'A',
        text: 'Pollinating insects are essential to a large share of global food production. Roughly one third of the crops people eat depend, at least in part, on animal pollination, and the annual value of the service has been estimated at more than 200 billion dollars. The honeybee, a domesticated species managed in hives, is the pollinator most often discussed, partly because it can be moved in large numbers to wherever a crop is about to flower. Yet honeybees are only one element of a much wider community of insects, and a growing body of research suggests that the health of that community matters more than the condition of any single species. That shift of emphasis has consequences both for how the problem is studied and for what should count as a solution.'
      },
      {
        label: 'B',
        text: 'In the winter of 2006, beekeepers in the United States began reporting a disturbing pattern. Hives that had appeared healthy in autumn were found almost empty, with the queen and a small number of young workers remaining but few or no adult foragers. There were, unusually, no dead bees lying near the entrances, and no sign of the pests or diseases that normally accompany a collapsing colony. The phenomenon was named Colony Collapse Disorder, and in some regions beekeepers lost between 30 and 90 per cent of their hives. The condition has never been reproduced reliably under controlled conditions, which has made it unusually difficult to identify a cause.'
      },
      {
        label: 'C',
        text: 'Most researchers now reject the idea of a single culprit. The Varroa mite, a parasite that feeds on the fat bodies of bees, is widely regarded as the most serious threat; by weakening the insects’ immune systems it allows viruses such as deformed wing virus to spread through a hive. A second factor is the family of pesticides known as neonicotinoids. Laboratory work has shown that doses too low to kill can impair the bees’ ability to navigate back to the hive. Field studies, however, have produced more mixed results, and the ecotoxicologist Elena Marchetti argues that laboratory exposures often exceed the concentrations insects encounter in farmland. In 2018, the European Union responded to the accumulating evidence by banning outdoor use of three common neonicotinoids.'
      },
      {
        label: 'D',
        text: 'Nutrition is a further complication. Intensive farms that grow a single crop across large areas offer bees an enormous quantity of food for a few weeks and then very little for the rest of the season. The ecologist Daniel Okafor likens this to a person who is given a month of unlimited meals followed by several months of near-starvation. Colonies suffering this kind of feast-and-famine cycle raise fewer young and are more vulnerable to infection. Long-distance transport of hives, common in commercial pollination, adds to the strain: journeying between distant crops exposes bees to unfamiliar pathogens and disrupts the social organisation of the colony.'
      },
      {
        label: 'E',
        text: 'Weather and climate introduce another layer of uncertainty. Bees emerge from winter at a time determined largely by temperature, while the plants they depend on begin flowering in response to a combination of warmth and day length. When the two fall out of step, as they increasingly do in years with an unusually mild spring, a colony may emerge before or after the flowers it needs. Drought can reduce the amount of nectar in individual flowers, and heavy rain can keep foragers inside the hive for days. Such effects are difficult to measure across whole landscapes, but they help to explain why colony losses vary so widely from one year to the next.'
      },
      {
        label: 'F',
        text: 'Attempts to help have focused on the landscape. Farmers are encouraged to sow strips of wildflowers along field edges, and some city councils have stopped mowing roadside verges so that native plants can flower. Urban beekeeping has expanded rapidly: in London, the number of registered hives more than doubled in the decade after 2008. This enthusiasm is not without risk. Some ecologists warn that too many hives in a city can leave insufficient food for wild bees, which compete with honeybees for the same limited supply of nectar, and that keeping honeybees is not the same as conserving pollinators.'
      },
      {
        label: 'G',
        text: 'Wild bees deserve more attention than they receive. There are around 20,000 described species, and many of them are more efficient pollinators of particular crops than honeybees: bumblebees, for example, can shake pollen loose from tomato flowers in a way that honeybees cannot. Some are active at lower temperatures or at different times of day, so a diverse community can keep pollinating when a single species cannot. The implication is that protecting the whole community of pollinators, rather than one domesticated species, is the most reliable way to safeguard food production. Narrowing conservation to a single managed insect, however useful it may be to farmers, therefore misses much of what makes pollination resilient.'
      }
    ],
    vocabularyList: [
      {
        term: 'pollination',
        partOfSpeech: 'noun',
        phonetic: '/ˌpɒl.əˈneɪ.ʃən/',
        definition: 'The process of moving pollen from one flower to another so that a plant can produce seeds.',
        contextSentence: 'Roughly one third of the crops people eat depend, at least in part, on animal pollination'
      },
      {
        term: 'domesticated',
        partOfSpeech: 'adjective',
        phonetic: '/dəˈmes.tɪ.keɪ.tɪd/',
        definition: 'Kept and bred by humans rather than living wild.',
        contextSentence: 'The honeybee, a domesticated species managed in hives, is the pollinator most often discussed'
      },
      {
        term: 'forager',
        partOfSpeech: 'noun',
        phonetic: '/ˈfɒr.ɪ.dʒər/',
        definition: 'An animal that searches for food.',
        contextSentence: 'few or no adult foragers'
      },
      {
        term: 'parasite',
        partOfSpeech: 'noun',
        phonetic: '/ˈpær.ə.saɪt/',
        definition: 'An animal or plant that lives on or in another and gets food from it.',
        contextSentence: 'The Varroa mite, a parasite that feeds on the fat bodies of bees, is widely regarded as the most serious threat'
      },
      {
        term: 'ecotoxicologist',
        partOfSpeech: 'noun',
        phonetic: '/ˌiː.kəʊ.tɒk.sɪˈkɒl.ə.dʒɪst/',
        definition: 'A scientist who studies the harmful effects of chemicals on living organisms and ecosystems.',
        contextSentence: 'the ecotoxicologist Elena Marchetti argues that laboratory exposures often exceed the concentrations insects encounter in farmland'
      },
      {
        term: 'vulnerable',
        partOfSpeech: 'adjective',
        phonetic: '/ˈvʌl.nər.ə.bəl/',
        definition: 'Able to be easily harmed or attacked.',
        contextSentence: 'Colonies suffering this kind of feast-and-famine cycle raise fewer young and are more vulnerable to infection.'
      },
      {
        term: 'nectar',
        partOfSpeech: 'noun',
        phonetic: '/ˈnek.tər/',
        definition: 'A sweet liquid produced by flowers that attracts insects and birds.',
        contextSentence: 'which compete with honeybees for the same limited supply of nectar'
      },
      {
        term: 'diverse',
        partOfSpeech: 'adjective',
        phonetic: '/daɪˈvɜːs/',
        definition: 'Including many different types of people or things.',
        contextSentence: 'so a diverse community can keep pollinating when a single species cannot.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        groupTitle: 'Questions 1–5: Matching Information',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G, in boxes 1–5 on your answer sheet.',
        questions: [
          {
            id: 'bee-q1',
            questionNumber: 1,
            type: 'matching_information',
            prompt: 'an estimate of the financial value of pollination',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'the annual value of the service has been estimated at more than 200 billion dollars.',
            explanation: 'Paragraph A gives a dollar estimate for the “service” of animal pollination, which is its financial value (A). Paragraph B discusses colony losses, not money.',
            linearThinking: {
              analyzePredict: 'Search for a sum of money or an economic estimate linked to pollination.',
              locateSentence: 'Paragraph A: "the annual value of the service has been estimated at more than 200 billion dollars."',
              coreIdeaConnection: 'A dollar value per year is exactly an estimate of financial value.',
              paraphrasePairs: [
                { passageText: 'the annual value of the service', questionText: 'the financial value of pollination' },
                { passageText: 'estimated at more than 200 billion dollars', questionText: 'an estimate' }
              ],
              distractorAnalysis: 'Paragraph B contains figures (30 to 90 per cent), but these are losses of hives rather than a monetary value.'
            }
          },
          {
            id: 'bee-q2',
            questionNumber: 2,
            type: 'matching_information',
            prompt: 'a description of the state of hives affected by colony collapse',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Hives that had appeared healthy in autumn were found almost empty, with the queen and a small number of young workers remaining but few or no adult foragers.',
            explanation: 'Paragraph B describes exactly what beekeepers found inside the affected hives: almost empty, with the queen and a few young workers but almost no adult foragers (B). Paragraph C explains possible causes rather than describing the hives.',
            linearThinking: {
              analyzePredict: 'Look for the physical condition of hives after the collapse.',
              locateSentence: 'Paragraph B: "Hives that had appeared healthy in autumn were found almost empty..."',
              coreIdeaConnection: 'The empty hive with only the queen and young workers is the state described.',
              paraphrasePairs: [
                { passageText: 'almost empty, with the queen and a small number of young workers remaining', questionText: 'the state of hives affected by colony collapse' },
                { passageText: 'few or no adult foragers', questionText: 'the state of hives affected by colony collapse' }
              ],
              distractorAnalysis: 'Paragraph B also mentions the absence of dead bees, but that is a detail within the description, not a separate topic.'
            }
          },
          {
            id: 'bee-q3',
            questionNumber: 3,
            type: 'matching_information',
            prompt: 'a reference to the way a parasite makes bees more susceptible to viral infection',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'by weakening the insects’ immune systems it allows viruses such as deformed wing virus to spread through a hive.',
            explanation: 'Paragraph C explains that the Varroa mite weakens bees’ immune systems, allowing viruses to spread (C). Paragraph D mentions infection, but it links it to poor nutrition rather than to a parasite.',
            linearThinking: {
              analyzePredict: 'Find a parasite and a link between weakened immunity and viruses.',
              locateSentence: 'Paragraph C: "by weakening the insects’ immune systems it allows viruses such as deformed wing virus to spread through a hive."',
              coreIdeaConnection: 'Weakened immune systems make the bees more susceptible, and viruses then spread.',
              paraphrasePairs: [
                { passageText: 'weakening the insects’ immune systems', questionText: 'makes bees more susceptible' },
                { passageText: 'allows viruses ... to spread', questionText: 'viral infection' }
              ],
              distractorAnalysis: 'The word "infection" also appears in Paragraph D, which is about diet; the parasite detail belongs firmly to C.'
            }
          },
          {
            id: 'bee-q4',
            questionNumber: 4,
            type: 'matching_information',
            prompt: 'a warning about competition between urban hives and wild pollinators',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Some ecologists warn that too many hives in a city can leave insufficient food for wild bees, which compete with honeybees for the same limited supply of nectar',
            explanation: 'Paragraph F reports ecologists’ warning that too many city hives can leave too little food for wild bees, which compete for the same nectar (F). Paragraph E discusses weather rather than urban hives.',
            linearThinking: {
              analyzePredict: 'Look for city beekeeping plus a negative consequence for other bees.',
              locateSentence: 'Paragraph F: "Some ecologists warn that too many hives in a city can leave insufficient food for wild bees..."',
              coreIdeaConnection: 'Insufficient food and competition for nectar describe the negative effect.',
              paraphrasePairs: [
                { passageText: 'too many hives in a city', questionText: 'urban hives' },
                { passageText: 'compete with honeybees for the same limited supply of nectar', questionText: 'competition between urban hives and wild pollinators' }
              ],
              distractorAnalysis: 'The same paragraph praises wildflower strips, which may tempt an answer of support rather than warning; the question asks specifically for the warning.'
            }
          },
          {
            id: 'bee-q5',
            questionNumber: 5,
            type: 'matching_information',
            prompt: 'an example of a crop that wild bees pollinate more effectively than honeybees',
            correctAnswer: 'G',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'bumblebees, for example, can shake pollen loose from tomato flowers in a way that honeybees cannot.',
            explanation: 'Paragraph G gives tomatoes as an example: bumblebees can shake pollen loose from tomato flowers in a way honeybees cannot (G). Paragraph F mentions wildflower strips, not a specific crop.',
            linearThinking: {
              analyzePredict: 'Find a named crop and a comparison between wild bees and honeybees.',
              locateSentence: 'Paragraph G: "bumblebees, for example, can shake pollen loose from tomato flowers in a way that honeybees cannot."',
              coreIdeaConnection: 'Tomatoes are the crop; bumblebees outperform honeybees at releasing their pollen.',
              paraphrasePairs: [
                { passageText: 'bumblebees ... can shake pollen loose from tomato flowers', questionText: 'wild bees pollinate more effectively' },
                { passageText: 'in a way that honeybees cannot', questionText: 'than honeybees' }
              ],
              distractorAnalysis: 'Paragraph A lists crops that depend on pollination, but it does not compare wild bees with honeybees.'
            }
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 6–10: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? In boxes 6–10 on your answer sheet, write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'bee-q6',
            questionNumber: 6,
            type: 'true_false_not_given',
            prompt: 'Colony Collapse Disorder has been successfully reproduced in laboratory experiments.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The condition has never been reproduced reliably under controlled conditions, which has made it unusually difficult to identify a cause.',
            explanation: 'The passage says the condition has “never been reproduced reliably under controlled conditions”, which directly contradicts the statement (FALSE). “Reliably” is important: a vague similarity in a laboratory would not count as successful reproduction.',
            linearThinking: {
              analyzePredict: 'Look for evidence about attempts to recreate colony collapse in the laboratory.',
              locateSentence: 'Paragraph B: "The condition has never been reproduced reliably under controlled conditions..."',
              coreIdeaConnection: '"Never ... reliably" is the opposite of "successfully reproduced".',
              paraphrasePairs: [
                { passageText: 'never been reproduced reliably', questionText: 'has been successfully reproduced' },
                { passageText: 'under controlled conditions', questionText: 'in laboratory experiments' }
              ],
              distractorAnalysis: 'The passage says the failure to reproduce the condition makes the cause hard to identify; that difficulty is the consequence, not evidence of success.'
            }
          },
          {
            id: 'bee-q7',
            questionNumber: 7,
            type: 'true_false_not_given',
            prompt: 'In some parts of the United States, beekeepers lost more than a quarter of their colonies in the winter of 2006.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'in some regions beekeepers lost between 30 and 90 per cent of their hives.',
            explanation: 'Losses of 30 to 90 per cent are all greater than a quarter, or 25 per cent, so the statement agrees (TRUE). The passage specifies “some regions”, which matches “some parts of the United States”.',
            linearThinking: {
              analyzePredict: 'Compare the reported loss figures with one quarter.',
              locateSentence: 'Paragraph B: "in some regions beekeepers lost between 30 and 90 per cent of their hives."',
              coreIdeaConnection: 'Every figure in the 30–90 per cent range exceeds 25 per cent.',
              paraphrasePairs: [
                { passageText: 'between 30 and 90 per cent', questionText: 'more than a quarter' },
                { passageText: 'in some regions', questionText: 'in some parts of the United States' }
              ],
              distractorAnalysis: 'The phrase "some regions" prevents the statement from being about the whole country, so it does not overgeneralise.'
            }
          },
          {
            id: 'bee-q8',
            questionNumber: 8,
            type: 'true_false_not_given',
            prompt: 'The European Union banned neonicotinoids earlier than the United States did.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In 2018, the European Union responded to the accumulating evidence by banning outdoor use of three common neonicotinoids.',
            explanation: 'The passage gives the date of the EU ban but says nothing about any American ban, so the comparison cannot be checked (NOT GIVEN). The year 2018 and the mention of the European Union are traps: they make the statement look supported, but no US action is described.',
            linearThinking: {
              analyzePredict: 'Search for information about both the EU and the United States, including dates.',
              locateSentence: 'Paragraph C mentions only the EU ban in 2018; no American ban is mentioned anywhere in the passage.',
              coreIdeaConnection: 'A comparison requires information about both sides, and the US side is absent.',
              paraphrasePairs: [
                { passageText: 'In 2018, the European Union ... banning outdoor use of three common neonicotinoids', questionText: 'The European Union banned neonicotinoids earlier than the United States' },
                { passageText: 'the European Union', questionText: 'the United States' }
              ],
              distractorAnalysis: 'The precise year makes the EU half of the comparison look solid, which is exactly how NOT GIVEN statements are disguised; the missing US half is what makes the comparison unanswerable.'
            }
          },
          {
            id: 'bee-q9',
            questionNumber: 9,
            type: 'true_false_not_given',
            prompt: 'Field studies have consistently shown that neonicotinoids do more damage than laboratory experiments suggest.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Field studies, however, have produced more mixed results, and the ecotoxicologist Elena Marchetti argues that laboratory exposures often exceed the concentrations insects encounter in farmland.',
            explanation: 'The passage says field studies produced “more mixed results” and that laboratory exposures often exceed real farmland concentrations, which suggests the opposite of a consistent field verdict (FALSE). “Consistently” is the qualifier that collapses.',
            linearThinking: {
              analyzePredict: 'Compare the certainty of field studies with the claim that they always show greater harm.',
              locateSentence: 'Paragraph C: "Field studies, however, have produced more mixed results..."',
              coreIdeaConnection: 'Mixed results and lower real-world exposure contradict a consistent finding of greater damage.',
              paraphrasePairs: [
                { passageText: 'more mixed results', questionText: 'consistently shown' },
                { passageText: 'laboratory exposures often exceed the concentrations insects encounter in farmland', questionText: 'do more damage than laboratory experiments suggest' }
              ],
              distractorAnalysis: 'The sentence begins with laboratory evidence of harm, which may tempt TRUE, but the word "however" signals that field evidence is weaker and less consistent.'
            }
          },
          {
            id: 'bee-q10',
            questionNumber: 10,
            type: 'true_false_not_given',
            prompt: 'Some wild bee species pollinate particular crops more effectively than honeybees do.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'many of them are more efficient pollinators of particular crops than honeybees',
            explanation: 'Paragraph G states that many wild species are “more efficient pollinators of particular crops than honeybees”, which matches the statement (TRUE). “Some” is a safe paraphrase of “many”, and “particular crops” preserves the limited comparison.',
            linearThinking: {
              analyzePredict: 'Look for a comparison between wild bee species and honeybees in relation to crops.',
              locateSentence: 'Paragraph G: "many of them are more efficient pollinators of particular crops than honeybees"',
              coreIdeaConnection: 'More efficient pollinators of particular crops means more effective for some crops.',
              paraphrasePairs: [
                { passageText: 'many of them', questionText: 'Some wild bee species' },
                { passageText: 'more efficient pollinators of particular crops', questionText: 'pollinate particular crops more effectively' }
              ],
              distractorAnalysis: 'The passage does not say wild bees are better for all crops, so the limited wording "particular crops" is essential to the TRUE answer.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 11–13: Summary Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 11–13 on your answer sheet.',
        summaryHeading: 'The causes of colony loss',
        summaryTemplate: 'Researchers now believe that colony collapse has no single cause. The Varroa mite feeds on bees and, by weakening their immune systems, allows [BLANK_11] to spread through the hive. Certain pesticides can interfere with the ability of foragers to [BLANK_12] their way back to the nest. Intensive farming, meanwhile, gives bees abundant food for only a short period, leaving them more vulnerable to [BLANK_13].',
        questions: [
          {
            id: 'bee-q11',
            questionNumber: 11,
            type: 'fill_in_blank',
            prompt: '...allows [11] to spread through the hive.',
            correctAnswer: 'viruses',
            acceptableAnswers: ['viruses', 'virus'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'by weakening the insects’ immune systems it allows viruses such as deformed wing virus to spread through a hive.',
            explanation: 'The mite weakens the bees’ immune systems and allows “viruses such as deformed wing virus” to spread, so the answer is viruses. “Pathogens” appears in Paragraph D, but the specific word used for what spreads through the hive here is viruses.',
            linearThinking: {
              analyzePredict: 'Find the plural noun that the weakened immune system allows to spread.',
              locateSentence: 'Paragraph C: "it allows viruses such as deformed wing virus to spread through a hive."',
              coreIdeaConnection: 'The Varroa mite indirectly enables viruses to spread.',
              paraphrasePairs: [{ passageText: 'allows viruses ... to spread', questionText: 'allows viruses to spread' }],
              distractorAnalysis: '"Pathogens" in Paragraph D is a broader term and describes a different mechanism (transport between crops); it does not fit the Varroa sentence.'
            }
          },
          {
            id: 'bee-q12',
            questionNumber: 12,
            type: 'fill_in_blank',
            prompt: '...the ability of foragers to [12] their way back to the nest.',
            correctAnswer: 'navigate',
            acceptableAnswers: ['navigate'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Laboratory work has shown that doses too low to kill can impair the bees’ ability to navigate back to the hive.',
            explanation: 'Laboratory work shows that low doses impair the bees’ ability “to navigate back to the hive”; navigate fits the summary and means find their way. “Return” is not in the passage, and the instruction requires a word from the text.',
            linearThinking: {
              analyzePredict: 'Find the verb describing how bees find their way home.',
              locateSentence: 'Paragraph C: "...can impair the bees’ ability to navigate back to the hive."',
              coreIdeaConnection: 'Navigate back to the hive is the ability that pesticides impair.',
              paraphrasePairs: [
                { passageText: 'navigate back to the hive', questionText: 'navigate their way back to the nest' },
                { passageText: 'doses too low to kill', questionText: 'Certain pesticides' }
              ],
              distractorAnalysis: 'The nearby word "impair" describes the damage, not the action the bees perform; "navigate" is the verb needed after "to".'
            }
          },
          {
            id: 'bee-q13',
            questionNumber: 13,
            type: 'fill_in_blank',
            prompt: '...leaving them more vulnerable to [13].',
            correctAnswer: 'infection',
            acceptableAnswers: ['infection', 'infections'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Colonies suffering this kind of feast-and-famine cycle raise fewer young and are more vulnerable to infection.',
            explanation: 'Paragraph D says colonies suffering the feast-and-famine cycle are “more vulnerable to infection”, so infection is the answer. “Starvation” is used to illustrate the cycle but is not the consequence stated at the end of the sentence.',
            linearThinking: {
              analyzePredict: 'Find what poor nutrition makes colonies more vulnerable to.',
              locateSentence: 'Paragraph D: "...raise fewer young and are more vulnerable to infection."',
              coreIdeaConnection: 'The consequence of the feast-and-famine cycle is greater vulnerability to infection.',
              paraphrasePairs: [{ passageText: 'more vulnerable to infection', questionText: 'more vulnerable to infection' }],
              distractorAnalysis: '"Starvation" appears in Okafor’s analogy and fits the general topic, but it is the human comparison, not the stated consequence for the colonies.'
            }
          }
        ]
      }
    ]
  },
  // ---------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — Colour psychology
  // ---------------------------------------------------------------------------
  {
    id: 'rd-colour-marketing',
    imageUrl: '/images/library/colour-marketing.webp',
    imageAlt: 'Swirling pigments in vivid contrasting colours',
    title: 'The Colour of Persuasion',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Marketing & Consumer Psychology',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 866,
    takesCount: 2900,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Walk through the packaging aisle of any supermarket and you enter a carefully designed visual environment. Manufacturers devote considerable resources to choosing whether a box should be red or green, matt or glossy, and their confidence is often justified by a striking statistic: that shoppers form an opinion of a product within 90 seconds, and that as much as 90 per cent of that judgement is based on colour alone. The claim appears in numerous marketing textbooks and presentations. Yet when researchers have attempted to trace it to its origin, they have found not a controlled study but a chain of citations leading back to a promotional pamphlet. The figure, in other words, has acquired authority through repetition rather than evidence.'
      },
      {
        label: 'B',
        text: 'Colour clearly affects attention and mood, but the meanings attached to particular hues are neither fixed nor universal. The marketing scholar Nadia Farouk, reviewing studies from more than twenty countries, found that the associations reported for a single colour often contradicted one another. White is associated with weddings in much of Europe and North America, yet with mourning in parts of East Asia; red signals danger in some contexts and good fortune in others. Farouk concludes that colour meanings are learned and context-dependent, which makes the notion of a universal colour code difficult to sustain. Multinational companies that apply the same palette everywhere therefore risk sending unintended messages.'
      },
      {
        label: 'C',
        text: 'If colour has no fixed meaning, what determines whether a particular choice works? One answer is congruence: consumers tend to respond more favourably when a colour seems appropriate to the product and to the personality the brand wishes to project. In a series of experiments, Farouk asked participants to rate fictional brands that varied only in colour. A soft pink was judged suitable for a cake shop but inappropriate for a firm selling power tools, while dark blue produced the opposite pattern. Elias Brandt, a colleague of Farouk’s, takes the argument further. He accepts that congruence helps in established categories, but argues that in crowded markets a colour that clashes with expectations can be more memorable, provided the brand has the confidence to explain the choice. Fit and distinctiveness, on this account, are not alternatives but competing pressures that marketers must balance.'
      },
      {
        label: 'D',
        text: 'A related principle is the isolation effect, first described by the psychiatrist Hedwig von Restorff in 1933. An item that differs from its neighbours is more likely to be noticed and remembered than one that blends in, which is why a single discounted product may be printed in a contrasting colour. The principle has obvious applications online, where the colour of a “Buy now” button can be changed at almost no cost. The results of such tests are frequently presented as proof that one colour reliably outperforms another. Priya Raman’s review of several hundred commercial experiments tells a more sober story: average effects were small, the winning colour differed from one site to another, and in many cases the advantage diminished as customers grew accustomed to the new design.'
      },
      {
        label: 'E',
        text: 'Colour can also alter perception across the senses. In one well-known study, participants rated the same hot chocolate as richer and more chocolatey when it was served in an orange or cream-coloured cup rather than a white one. In another, strawberry mousse was perceived as roughly 10 per cent sweeter when eaten from a white plate than from a black one. Tomás Ferreira argues that these findings are best explained by expectation rather than by any direct effect of light on the taste buds: the colour of the container creates a prediction about flavour, and the prediction shapes the experience. The effect is real, but it depends on what the consumer has learned to expect from a given colour.'
      },
      {
        label: 'F',
        text: 'Individual differences complicate the picture further. Hannah Weiss compared responses to identical packaging among consumers of different ages and cultural backgrounds and found substantial variation in both preference and emotional response. Age was a stronger predictor than nationality in some categories, while in others the reverse was true. Weiss also notes that the same colour may carry opposing associations within a single country, depending on whether it appears on food, clothing or financial products. Generalisations about colour, she suggests, are therefore most useful when they are treated as hypotheses to be tested for a specific product and audience rather than as rules.'
      },
      {
        label: 'G',
        text: 'None of this means that colour is unimportant. The critic’s target is not the use of colour but the exaggerated claims made on its behalf. Much of the experimental evidence comes from small groups of university students working in laboratories, where attention is focused and competing stimuli are removed; a shopper in a real store is distracted, in a hurry and influenced by price, habit and the presence of rivals. Publication bias may also inflate the apparent strength of successful colour manipulations, since experiments that find no effect are less likely to be published. When these problems are taken together, the reasonable conclusion is that colour is one cue among many, capable of tipping a decision at the margin but rarely of reversing a strong preference. The marketing industry’s faith in colour is not entirely misplaced; it is simply more confident than the evidence permits.'
      }
    ],
    vocabularyList: [
      {
        term: 'hue',
        partOfSpeech: 'noun',
        phonetic: '/hjuː/',
        definition: 'A particular shade or type of colour.',
        contextSentence: 'the meanings attached to particular hues are neither fixed nor universal'
      },
      {
        term: 'congruence',
        partOfSpeech: 'noun',
        phonetic: '/ˈkɒŋ.ɡru.əns/',
        definition: 'The quality of being in agreement or harmony with something else.',
        contextSentence: 'One answer is congruence: consumers tend to respond more favourably when a colour seems appropriate to the product'
      },
      {
        term: 'distinctiveness',
        partOfSpeech: 'noun',
        phonetic: '/dɪˈstɪŋk.tɪv.nəs/',
        definition: 'The quality of being easy to notice because of being different.',
        contextSentence: 'Fit and distinctiveness, on this account, are not alternatives but competing pressures that marketers must balance.'
      },
      {
        term: 'sober',
        partOfSpeech: 'adjective',
        phonetic: '/ˈsəʊ.bər/',
        definition: 'Serious and realistic rather than exaggerated or emotional.',
        contextSentence: 'Priya Raman’s review of several hundred commercial experiments tells a more sober story'
      },
      {
        term: 'expectation',
        partOfSpeech: 'noun',
        phonetic: '/ˌek.spekˈteɪ.ʃən/',
        definition: 'A belief that something will happen or be a particular way.',
        contextSentence: 'these findings are best explained by expectation rather than by any direct effect of light on the taste buds'
      },
      {
        term: 'stimuli',
        partOfSpeech: 'noun',
        phonetic: '/ˈstɪm.jə.laɪ/',
        definition: 'Things that produce a reaction in a person or animal; the plural of stimulus.',
        contextSentence: 'competing stimuli are removed'
      },
      {
        term: 'publication bias',
        partOfSpeech: 'noun phrase',
        phonetic: '/ˌpʌb.lɪˈkeɪ.ʃən ˈbaɪ.əs/',
        definition: 'The tendency for studies with positive results to be published more often than studies with no effect.',
        contextSentence: 'Publication bias may also inflate the apparent strength of successful colour manipulations'
      },
      {
        term: 'margin',
        partOfSpeech: 'noun',
        phonetic: '/ˈmɑː.dʒɪn/',
        definition: 'A small amount by which something is won or lost.',
        contextSentence: 'capable of tipping a decision at the margin but rarely of reversing a strong preference'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 14–18: Matching Headings',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below. Write the correct number, i–ix, in boxes 14–18 on your answer sheet.',
        optionsPool: [
          { key: 'i', label: 'i. When one sense changes another' },
          { key: 'ii', label: 'ii. The learned and changeable nature of colour meanings' },
          { key: 'iii', label: 'iii. The expense of changing a brand’s colours' },
          { key: 'iv', label: 'iv. Balancing appropriateness against standing out' },
          { key: 'v', label: 'v. Using contrast to attract attention' },
          { key: 'vi', label: 'vi. How personal characteristics affect responses to colour' },
          { key: 'vii', label: 'vii. The weakness of evidence from outside the laboratory' },
          { key: 'viii', label: 'viii. Why green is favoured for environmental products' },
          { key: 'ix', label: 'ix. The relationship between colour and price' }
        ],
        questions: [
          {
            id: 'colour-q14',
            questionNumber: 14,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'ii. The learned and changeable nature of colour meanings',
            acceptableAnswers: ['ii', 'ii.'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Farouk concludes that colour meanings are learned and context-dependent, which makes the notion of a universal colour code difficult to sustain.',
            explanation: 'Paragraph B’s main idea is that colour meanings are learned and context-dependent, so no colour code is universal; the white and red examples support this (ii). Heading iii (the expense of rebranding) is never discussed, and the examples are details rather than the main idea.',
            linearThinking: {
              analyzePredict: 'Identify the general claim about colour meanings, not the individual examples.',
              locateSentence: 'Paragraph B: "Farouk concludes that colour meanings are learned and context-dependent..."',
              coreIdeaConnection: 'Learned and context-dependent meanings are the opposite of a fixed, universal code.',
              paraphrasePairs: [
                { passageText: 'colour meanings are learned and context-dependent', questionText: 'The learned and changeable nature of colour meanings' },
                { passageText: 'neither fixed nor universal', questionText: 'changeable' }
              ],
              distractorAnalysis: 'iii is a plausible marketing topic but is absent from the paragraph; the wedding and mourning examples are evidence for the main idea, not headings in themselves.'
            }
          },
          {
            id: 'colour-q15',
            questionNumber: 15,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'iv. Balancing appropriateness against standing out',
            acceptableAnswers: ['iv', 'iv.'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Fit and distinctiveness, on this account, are not alternatives but competing pressures that marketers must balance.',
            explanation: 'Paragraph C weighs congruence, or fit, against Brandt’s argument for distinctiveness and concludes that marketers must balance the two (iv). Heading ii is tempting because Farouk is mentioned, but her culture work belongs to Paragraph B.',
            linearThinking: {
              analyzePredict: 'Look for two competing ideas about colour choice and a conclusion about balancing them.',
              locateSentence: 'Paragraph C: "Fit and distinctiveness ... are not alternatives but competing pressures that marketers must balance."',
              coreIdeaConnection: 'Appropriateness and standing out are the two pressures being balanced.',
              paraphrasePairs: [
                { passageText: 'Fit', questionText: 'appropriateness' },
                { passageText: 'distinctiveness', questionText: 'standing out' },
                { passageText: 'competing pressures that marketers must balance', questionText: 'Balancing' }
              ],
              distractorAnalysis: 'Heading ii belongs to B: Farouk’s general point about learned meanings is background here, while the paragraph’s focus is the fit-versus-distinctiveness tension.'
            }
          },
          {
            id: 'colour-q16',
            questionNumber: 16,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'v. Using contrast to attract attention',
            acceptableAnswers: ['v', 'v.'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'An item that differs from its neighbours is more likely to be noticed and remembered than one that blends in',
            explanation: 'Paragraph D explains the isolation effect: items that differ from their neighbours are noticed and remembered, which is the principle of using contrast (v). Raman’s caution about online tests is a qualification within the paragraph, not its main idea.',
            linearThinking: {
              analyzePredict: 'Summarise the principle behind the isolation effect and its retail applications.',
              locateSentence: 'Paragraph D: "An item that differs from its neighbours is more likely to be noticed and remembered than one that blends in..."',
              coreIdeaConnection: 'Differing from neighbours is contrast, and being noticed is the purpose.',
              paraphrasePairs: [
                { passageText: 'differs from its neighbours', questionText: 'contrast' },
                { passageText: 'more likely to be noticed and remembered', questionText: 'attract attention' }
              ],
              distractorAnalysis: 'Heading vii (weak evidence outside the laboratory) is suggested by Raman’s review, but that is a secondary caution; the paragraph’s main idea is the isolation effect.'
            }
          },
          {
            id: 'colour-q17',
            questionNumber: 17,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'i. When one sense changes another',
            acceptableAnswers: ['i', 'i.'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Colour can also alter perception across the senses.',
            explanation: 'Paragraph E describes crossmodal perception: the colour of a container changes the perceived taste of food, so one sense alters another (i). Heading vii belongs to the critique in Paragraph G, not to E.',
            linearThinking: {
              analyzePredict: 'Find the sentence that names the phenomenon before the examples.',
              locateSentence: 'Paragraph E: "Colour can also alter perception across the senses."',
              coreIdeaConnection: 'Perception across the senses means one sense influencing another.',
              paraphrasePairs: [
                { passageText: 'alter perception across the senses', questionText: 'one sense changes another' },
                { passageText: 'the colour of the container creates a prediction about flavour', questionText: 'When one sense changes another' }
              ],
              distractorAnalysis: 'The examples involve taste and colour, which could suggest a heading about food; heading i is broader and captures the mechanism the paragraph names.'
            }
          },
          {
            id: 'colour-q18',
            questionNumber: 18,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'vi. How personal characteristics affect responses to colour',
            acceptableAnswers: ['vi', 'vi.'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Generalisations about colour, she suggests, are therefore most useful when they are treated as hypotheses to be tested for a specific product and audience rather than as rules.',
            explanation: 'Paragraph F reports Weiss’s findings that age, cultural background and product category shape responses, so personal characteristics are the main idea (vi). Heading vii is about the general limits of evidence, which is Paragraph G’s topic rather than F’s.',
            linearThinking: {
              analyzePredict: 'Identify what Weiss’s comparison varied and what conclusion she draws.',
              locateSentence: 'Paragraph F: "Hannah Weiss compared responses ... among consumers of different ages and cultural backgrounds..."',
              coreIdeaConnection: 'Age and cultural background are personal characteristics that change responses.',
              paraphrasePairs: [
                { passageText: 'consumers of different ages and cultural backgrounds', questionText: 'personal characteristics' },
                { passageText: 'substantial variation in both preference and emotional response', questionText: 'affect responses to colour' }
              ],
              distractorAnalysis: 'Heading vii is a strong decoy because the passage does criticise evidence, but that criticism is concentrated in G; F is specifically about differences among consumers.'
            }
          }
        ]
      },
      {
        type: 'matching_features',
        groupTitle: 'Questions 19–22: Matching Features (Researchers)',
        instructions: 'Look at the following statements (Questions 19–22) and the list of researchers below. Match each statement with the correct researcher, A–E. Write the correct letter, A–E, in boxes 19–22 on your answer sheet.',
        optionsPool: [
          { key: 'A', label: 'A. Nadia Farouk' },
          { key: 'B', label: 'B. Elias Brandt' },
          { key: 'C', label: 'C. Priya Raman' },
          { key: 'D', label: 'D. Tomás Ferreira' },
          { key: 'E', label: 'E. Hannah Weiss' }
        ],
        questions: [
          {
            id: 'colour-q19',
            questionNumber: 19,
            type: 'matching_features',
            prompt: 'Consumers respond more positively to a brand colour that appears to suit what the product is for.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'consumers tend to respond more favourably when a colour seems appropriate to the product and to the personality the brand wishes to project.',
            explanation: 'Farouk’s experiments found that consumers respond more favourably when a colour seems appropriate to the product and the brand’s personality (A). Brandt also appears in Paragraph C, but his argument concerns deliberate incongruence, not this finding.',
            linearThinking: {
              analyzePredict: 'Look for the researcher associated with the idea of fit or congruence.',
              locateSentence: 'Paragraph C: "consumers tend to respond more favourably when a colour seems appropriate to the product..."',
              coreIdeaConnection: 'A colour appropriate to the product is a colour that suits what the product is for.',
              paraphrasePairs: [
                { passageText: 'appropriate to the product', questionText: 'suit what the product is for' },
                { passageText: 'respond more favourably', questionText: 'respond more positively' }
              ],
              distractorAnalysis: 'Brandt accepts that congruence helps, but the experimental finding is attributed to Farouk; attributing it to Brandt would ignore the contrast between their positions.'
            }
          },
          {
            id: 'colour-q20',
            questionNumber: 20,
            type: 'matching_features',
            prompt: 'A colour that contradicts expectations can make a brand more memorable.',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'in crowded markets a colour that clashes with expectations can be more memorable',
            explanation: 'Brandt argues that in crowded markets a colour that clashes with expectations can be more memorable (B). Farouk’s work is about congruence, so she is the main distractor here.',
            linearThinking: {
              analyzePredict: 'Find the researcher who defends incongruence or surprise.',
              locateSentence: 'Paragraph C: "...a colour that clashes with expectations can be more memorable..."',
              coreIdeaConnection: 'Clashing with expectations is contradicting them, and being memorable is the benefit.',
              paraphrasePairs: [
                { passageText: 'a colour that clashes with expectations', questionText: 'A colour that contradicts expectations' },
                { passageText: 'can be more memorable', questionText: 'can make a brand more memorable' }
              ],
              distractorAnalysis: 'Farouk and Brandt share a paragraph, but only Brandt takes the "argument further" by defending colours that do not fit.'
            }
          },
          {
            id: 'colour-q21',
            questionNumber: 21,
            type: 'matching_features',
            prompt: 'The benefits of changing an online button’s colour are usually modest and may fade.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'average effects were small, the winning colour differed from one site to another, and in many cases the advantage diminished as customers grew accustomed to the new design.',
            explanation: 'Raman’s review found average effects were small, varied between sites, and often diminished as customers grew used to the design (C). The paragraph’s earlier claim that one colour “reliably outperforms another” is the marketing view she challenges.',
            linearThinking: {
              analyzePredict: 'Look for a researcher reviewing commercial colour tests and reporting their typical size.',
              locateSentence: 'Paragraph D: "Priya Raman’s review ... average effects were small ... the advantage diminished..."',
              coreIdeaConnection: 'Small average effects and diminishing advantage mean modest benefits that may fade.',
              paraphrasePairs: [
                { passageText: 'average effects were small', questionText: 'usually modest' },
                { passageText: 'the advantage diminished as customers grew accustomed', questionText: 'may fade' }
              ],
              distractorAnalysis: 'The isolation effect is also discussed in D, but von Restorff is not in the options and the specific review finding belongs to Raman.'
            }
          },
          {
            id: 'colour-q22',
            questionNumber: 22,
            type: 'matching_features',
            prompt: 'Colour influences taste because consumers anticipate a particular flavour.',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'the colour of the container creates a prediction about flavour, and the prediction shapes the experience.',
            explanation: 'Ferreira explains crossmodal taste effects through expectation: the container’s colour creates a prediction about flavour, which then shapes the experience (D). The paragraph reports the hot chocolate and mousse studies, but the expectation explanation is his.',
            linearThinking: {
              analyzePredict: 'Find the researcher who explains, rather than merely reports, the taste effect.',
              locateSentence: 'Paragraph E: "Tomás Ferreira argues that these findings are best explained by expectation..."',
              coreIdeaConnection: 'A prediction about flavour is an expectation, and it shapes the experience.',
              paraphrasePairs: [
                { passageText: 'creates a prediction about flavour', questionText: 'consumers anticipate a particular flavour' },
                { passageText: 'the prediction shapes the experience', questionText: 'Colour influences taste' }
              ],
              distractorAnalysis: 'Weiss also studies perception, but her work concerns individual differences in colour response, not the taste mechanism.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 23–26: Summary Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 23–26 on your answer sheet.',
        summaryHeading: 'The limits of colour research',
        summaryTemplate: 'Colour is undoubtedly used to influence shoppers, but the evidence behind some marketing claims is weaker than it appears. The familiar claim that most snap judgements rest on colour cannot be traced to a reliable [BLANK_23]. Even where a genuine effect exists, its average size is usually [BLANK_24]. Many experiments have also been conducted on small groups of [BLANK_25], whose behaviour may differ from that of shoppers in a busy store, and unsuccessful studies are less likely to be published. Colour should therefore be regarded as one [BLANK_26] among many rather than as a guarantee of success.',
        questions: [
          {
            id: 'colour-q23',
            questionNumber: 23,
            type: 'fill_in_blank',
            prompt: '...cannot be traced to a reliable [23].',
            correctAnswer: 'study',
            acceptableAnswers: ['study'],
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Yet when researchers have attempted to trace it to its origin, they have found not a controlled study but a chain of citations leading back to a promotional pamphlet.',
            explanation: 'The passage says the claim traces back not to a controlled study but to a promotional pamphlet, so study is the missing noun (A). “Pamphlet” is the opposite of a reliable source and would contradict the summary.',
            linearThinking: {
              analyzePredict: 'Find what the 90 per cent claim lacks as a source.',
              locateSentence: 'Paragraph A: "...they have found not a controlled study but a chain of citations leading back to a promotional pamphlet."',
              coreIdeaConnection: 'A controlled study is the reliable source that the claim lacks.',
              paraphrasePairs: [
                { passageText: 'not a controlled study', questionText: 'cannot be traced to a reliable study' },
                { passageText: 'a chain of citations leading back to a promotional pamphlet', questionText: 'weaker than it appears' }
              ],
              distractorAnalysis: '"Pamphlet" is mentioned near the answer and is a source of sorts, but it is precisely what makes the evidence unreliable, so it cannot fill "a reliable ___".'
            }
          },
          {
            id: 'colour-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: '...its average size is usually [24]...',
            correctAnswer: 'small',
            acceptableAnswers: ['small'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'average effects were small',
            explanation: 'Raman’s review found that “average effects were small”, so small is the required adjective (D). “Mixed” describes the results but does not fit the phrase “average size is usually ___” as precisely.',
            linearThinking: {
              analyzePredict: 'Find the adjective describing the typical magnitude of the effects.',
              locateSentence: 'Paragraph D: "average effects were small"',
              coreIdeaConnection: 'Average effects were small means the average size was small.',
              paraphrasePairs: [{ passageText: 'average effects were small', questionText: 'its average size is usually small' }],
              distractorAnalysis: '"Mixed" appears earlier in the passage about field studies, but it describes consistency, not size, and would not fit "average size".'
            }
          },
          {
            id: 'colour-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: '...small groups of [25], whose behaviour may differ...',
            correctAnswer: 'students',
            acceptableAnswers: ['students'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Much of the experimental evidence comes from small groups of university students working in laboratories',
            explanation: 'The passage says much of the evidence comes from small groups of university students, so students is the answer (G). “Shoppers” appears in the same sentence but describes the real-world group the students are compared with.',
            linearThinking: {
              analyzePredict: 'Identify who usually takes part in the laboratory experiments.',
              locateSentence: 'Paragraph G: "Much of the experimental evidence comes from small groups of university students working in laboratories..."',
              coreIdeaConnection: 'University students are the typical participants whose behaviour may not match real shoppers.',
              paraphrasePairs: [
                { passageText: 'small groups of university students', questionText: 'small groups of students' },
                { passageText: 'a shopper in a real store is distracted', questionText: 'shoppers in a busy store' }
              ],
              distractorAnalysis: '"Shoppers" is close by and fits the contrast, but it is the group the students are compared with, not the group in the experiments.'
            }
          },
          {
            id: 'colour-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: '...regarded as one [26] among many...',
            correctAnswer: 'cue',
            acceptableAnswers: ['cue'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'the reasonable conclusion is that colour is one cue among many',
            explanation: 'The writer concludes that colour is “one cue among many”, so cue is the answer (G). “Factor” would fit the meaning but is not the word used, and the instruction requires a word from the passage.',
            linearThinking: {
              analyzePredict: 'Find the noun the writer uses for colour as a single signal among other influences.',
              locateSentence: 'Paragraph G: "the reasonable conclusion is that colour is one cue among many"',
              coreIdeaConnection: 'One cue among many means a single signal acting alongside price, habit and rivals.',
              paraphrasePairs: [
                { passageText: 'colour is one cue among many', questionText: 'one cue among many' },
                { passageText: 'capable of tipping a decision at the margin', questionText: 'rather than as a guarantee of success' }
              ],
              distractorAnalysis: '"Factor" is a plausible synonym but does not appear in the passage; "cue" is the exact word and preserves the writer’s metaphor.'
            }
          }
        ]
      }
    ]
  }
];
