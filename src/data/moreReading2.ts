import { ReadingPassage } from '@/types/reading';

export const MORE_READING_PASSAGES_2: ReadingPassage[] = [
  // ---------------------------------------------------------------------------
  // PASSAGE 1 (EASY) — The Coffee Trade
  // ---------------------------------------------------------------------------
  {
    id: 'rd-coffee-trade',
    imageUrl: '/images/library/coffee-trade.webp',
    imageAlt: 'A close-up of freshly roasted coffee beans',
    title: 'From Hillside Shrub to Global Cup',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'History & Trade',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 790,
    takesCount: 1840,
    paragraphs: [
      {
        label: 'A',
        text: 'Every day, people around the world drink an estimated two billion cups of coffee, making it one of the most widely consumed beverages on the planet. Yet for most of human history the coffee plant was known only to a small number of people in the highlands of north-east Africa. The journey that transformed a wild shrub into a global commodity involved traders, religious scholars, smugglers and scientists, and it continues to shape the economies of more than fifty countries today. The story of how this happened is partly one of human curiosity and partly one of commercial ambition.'
      },
      {
        label: 'B',
        text: 'According to a popular legend, coffee was discovered by an Ethiopian goat herder named Kaldi, who noticed that his animals became unusually lively after eating red berries from a certain bush. Historians treat this story with caution, since it was first written down several centuries after the events it describes. Early users did not always drink coffee in the form we know today; some chewed the berries or mixed them with animal fat to make a kind of energy food for long journeys. What is more certain is that by the fifteenth century coffee was being cultivated across the Red Sea in Yemen, where members of Sufi religious communities drank it to stay awake during night-time prayers.'
      },
      {
        label: 'C',
        text: 'From Yemen, the drink spread quickly through the Islamic world. Coffee houses opened in Mecca, Cairo and Istanbul, and they soon became important centres of social life where men gathered to listen to music, play chess and discuss the news. Not everyone welcomed them. Some rulers feared that coffee houses encouraged political criticism, and on several occasions authorities attempted to close them. These bans were rarely successful for long, as the drink had already become too popular to suppress. When coffee reached Europe in the seventeenth century, a similar pattern emerged: in London, coffee houses were nicknamed "penny universities", because for the price of a cup anyone could join the conversation.'
      },
      {
        label: 'D',
        text: 'For around two hundred years, Yemen controlled almost the entire world supply of coffee. Its port of Mocha gave its name to a style of the drink that is still sold today. Exporters reportedly took care to boil or roast beans before they left the country so that they could not be planted elsewhere. This monopoly ended in the late seventeenth century, when Dutch traders obtained living plants and began growing them in their colony on the island of Java. Within a few decades, coffee plantations had been established in the Caribbean and South America, and by the nineteenth century Brazil had become the largest producer in the world, a position it still holds.'
      },
      {
        label: 'E',
        text: 'The expansion of coffee production had a darker side. Many of the early plantations in the Americas depended on the labour of enslaved people, and the profits of the trade flowed largely to European merchants rather than to the workers who grew and harvested the crop. Even today, the price of coffee is notoriously unstable. Because the plant takes three to four years to produce its first harvest, farmers cannot quickly adjust their output when prices change, and a single frost in a major growing region can cause world prices to double within months. In recent decades, certification schemes such as fair trade have tried to guarantee growers a minimum price, although critics argue that only a small share of the extra money paid by consumers actually reaches farmers.'
      },
      {
        label: 'F',
        text: 'Science has helped to explain why coffee has such a powerful effect. Its main active ingredient, caffeine, works by blocking adenosine, a chemical that builds up in the brain during waking hours and makes us feel tired. By preventing adenosine from attaching to its receptors, caffeine temporarily reduces feelings of fatigue and can improve alertness and reaction time. The effects vary considerably between individuals, however, partly because of genetic differences in how quickly the liver breaks caffeine down. The plant itself is thought to produce caffeine as a natural pesticide, since the substance is toxic to many insects that might otherwise feed on its leaves and seeds.'
      },
      {
        label: 'G',
        text: 'The future of coffee is now uncertain because of climate change. Arabica, the species that accounts for around 60 percent of global production, grows best within a narrow range of temperatures and is highly sensitive to heat and drought. One widely cited study has predicted that the area suitable for growing coffee could be halved by 2050. In response, researchers are searching for wild coffee species that can tolerate warmer conditions, and some farmers have begun planting trees to shade their crops from the sun. Others are moving their farms to higher altitudes, where temperatures remain cooler, although this often means clearing forests that are themselves important for the climate.'
      }
    ],
    vocabularyList: [
      {
        term: 'commodity',
        partOfSpeech: 'noun',
        phonetic: '/kəˈmɒd.ə.ti/',
        definition: 'A raw material or product that can be bought and sold, especially in large quantities.',
        contextSentence: 'The journey that transformed a wild shrub into a global commodity involved traders, religious scholars, smugglers and scientists.'
      },
      {
        term: 'suppress',
        partOfSpeech: 'verb',
        phonetic: '/səˈpres/',
        definition: 'To stop something from happening or continuing, often by using force or authority.',
        contextSentence: 'These bans were rarely successful for long, as the drink had already become too popular to suppress.'
      },
      {
        term: 'monopoly',
        partOfSpeech: 'noun',
        phonetic: '/məˈnɒp.əl.i/',
        definition: 'Complete control of the supply of a product or service by one group or country.',
        contextSentence: 'This monopoly ended in the late seventeenth century, when Dutch traders obtained living plants.'
      },
      {
        term: 'tolerate',
        partOfSpeech: 'verb',
        phonetic: '/ˈtɒl.ər.eɪt/',
        definition: 'To be able to survive or exist in difficult conditions without being harmed.',
        contextSentence: 'Researchers are searching for wild coffee species that can tolerate warmer conditions.'
      }
    ],
    questionGroups: [
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 1–6: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'cf-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'The story of Kaldi was written down at the time the events took place.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Historians treat this story with caution, since it was first written down several centuries after the events it describes.',
            explanation: 'The legend was first recorded "several centuries after the events", which contradicts the statement (FALSE).',
            linearThinking: {
              analyzePredict: 'Find out when the Kaldi legend was first recorded.',
              locateSentence: 'Paragraph B: "...it was first written down several centuries after the events it describes."',
              coreIdeaConnection: '"Several centuries after" is the opposite of "at the time".',
              paraphrasePairs: [{ passageText: 'first written down', questionText: 'was written down' }]
            }
          },
          {
            id: 'cf-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'Members of religious groups in Yemen used coffee to help them remain awake.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'where members of Sufi religious communities drank it to stay awake during night-time prayers.',
            explanation: 'Sufi religious communities drank coffee to stay awake during night-time prayers (TRUE).',
            linearThinking: {
              analyzePredict: 'Look for who drank coffee in Yemen and why.',
              locateSentence: 'Paragraph B: "...members of Sufi religious communities drank it to stay awake during night-time prayers."',
              coreIdeaConnection: 'Sufi religious communities = religious groups; stay awake = remain awake.',
              paraphrasePairs: [
                { passageText: 'Sufi religious communities', questionText: 'religious groups' },
                { passageText: 'stay awake', questionText: 'remain awake' }
              ]
            }
          },
          {
            id: 'cf-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Coffee houses in the Islamic world were open only to wealthy customers.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Coffee houses opened in Mecca, Cairo and Istanbul, and they soon became important centres of social life where men gathered to listen to music, play chess and discuss the news.',
            explanation: 'Paragraph C describes what people did in coffee houses but says nothing about the wealth of their customers (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Search for any restriction on who could enter Islamic coffee houses.',
              locateSentence: 'Paragraph C lists activities (music, chess, news) but no information about customers’ wealth.',
              coreIdeaConnection: 'No mention of money or social class for Islamic coffee houses.',
              distractorAnalysis: 'The "price of a cup" detail refers to London, not the Islamic world, and suggests openness rather than exclusivity.'
            }
          },
          {
            id: 'cf-q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'Attempts to close coffee houses usually had a lasting effect.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'These bans were rarely successful for long, as the drink had already become too popular to suppress.',
            explanation: 'The bans were "rarely successful for long", which contradicts "lasting effect" (FALSE).',
            linearThinking: {
              analyzePredict: 'Check how effective the bans on coffee houses were.',
              locateSentence: 'Paragraph C: "These bans were rarely successful for long..."',
              coreIdeaConnection: '"Rarely successful for long" contradicts "usually had a lasting effect".'
            }
          },
          {
            id: 'cf-q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'Yemeni exporters treated coffee beans to prevent them being grown in other countries.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Exporters reportedly took care to boil or roast beans before they left the country so that they could not be planted elsewhere.',
            explanation: 'Beans were boiled or roasted so that they could not be planted elsewhere (TRUE).',
            linearThinking: {
              analyzePredict: 'Look for what exporters did to beans before they left Yemen.',
              locateSentence: 'Paragraph D: "...boil or roast beans... so that they could not be planted elsewhere."',
              coreIdeaConnection: 'Boil or roast = treated; could not be planted elsewhere = prevent them being grown in other countries.',
              paraphrasePairs: [{ passageText: 'could not be planted elsewhere', questionText: 'prevent them being grown in other countries' }]
            }
          },
          {
            id: 'cf-q6',
            questionNumber: 6,
            type: 'true_false_not_given',
            prompt: 'The Dutch paid a high price to obtain living coffee plants.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'This monopoly ended in the late seventeenth century, when Dutch traders obtained living plants and began growing them in their colony on the island of Java.',
            explanation: 'The passage says Dutch traders obtained plants but not how, or what they paid (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Search for the cost or method of obtaining the plants.',
              locateSentence: 'Paragraph D: "...Dutch traders obtained living plants and began growing them..."',
              coreIdeaConnection: '"Obtained" gives no information about price.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 7–9: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'cf-q7',
            questionNumber: 7,
            type: 'multiple_choice',
            prompt: 'According to paragraph E, why is it difficult for coffee farmers to respond to changes in price?',
            options: [
              'A. They have little access to international markets.',
              'B. New plants take several years to produce a crop.',
              'C. Certification schemes fix the price they receive.',
              'D. Frost destroys most harvests every year.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Because the plant takes three to four years to produce its first harvest, farmers cannot quickly adjust their output when prices change',
            explanation: 'Farmers cannot adjust output quickly because a plant needs three to four years to produce its first harvest (Option B).',
            linearThinking: {
              analyzePredict: 'Find the reason (because...) linked to adjusting output.',
              locateSentence: 'Paragraph E: "Because the plant takes three to four years to produce its first harvest, farmers cannot quickly adjust..."',
              coreIdeaConnection: 'Three to four years = several years; first harvest = produce a crop.',
              distractorAnalysis: 'D exaggerates: a single frost can raise prices, but the passage never says frost destroys most harvests every year. C is wrong: schemes only try to guarantee a minimum.'
            }
          },
          {
            id: 'cf-q8',
            questionNumber: 8,
            type: 'multiple_choice',
            prompt: 'What do critics say about certification schemes such as fair trade?',
            options: [
              'A. They have caused world prices to double.',
              'B. They are only available to large plantations.',
              'C. Farmers receive little of the additional money consumers pay.',
              'D. They have replaced the need for a minimum price.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'although critics argue that only a small share of the extra money paid by consumers actually reaches farmers.',
            explanation: 'Critics argue only a small share of the extra money reaches farmers (Option C).',
            linearThinking: {
              analyzePredict: 'Locate "critics" near "fair trade".',
              locateSentence: 'Paragraph E: "...critics argue that only a small share of the extra money paid by consumers actually reaches farmers."',
              coreIdeaConnection: 'Small share of extra money = little of the additional money.',
              paraphrasePairs: [{ passageText: 'extra money paid by consumers', questionText: 'additional money consumers pay' }]
            }
          },
          {
            id: 'cf-q9',
            questionNumber: 9,
            type: 'multiple_choice',
            prompt: 'According to paragraph F, why is the coffee plant thought to produce caffeine?',
            options: [
              'A. To attract insects that spread its pollen',
              'B. To help its seeds survive dry weather',
              'C. To protect itself from insects',
              'D. To make its leaves grow more quickly'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The plant itself is thought to produce caffeine as a natural pesticide, since the substance is toxic to many insects that might otherwise feed on its leaves and seeds.',
            explanation: 'Caffeine acts as a natural pesticide that is toxic to insects that would feed on the plant (Option C).',
            linearThinking: {
              analyzePredict: 'Look for the plant’s own reason for making caffeine.',
              locateSentence: 'Paragraph F: "...produce caffeine as a natural pesticide..."',
              coreIdeaConnection: 'A pesticide protects the plant from insects.',
              distractorAnalysis: 'A is the opposite — caffeine is toxic to insects rather than attracting them.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 10–13: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
        summaryHeading: 'Caffeine and the future of coffee',
        summaryTemplate: 'Caffeine reduces tiredness by blocking a chemical called [BLANK_10], which accumulates in the brain while we are awake. People respond to caffeine differently, partly because of differences in how fast the [BLANK_11] breaks it down. Arabica coffee, which makes up around 60 percent of world production, is very sensitive to heat and [BLANK_12]. To protect their crops from the sun, some farmers are planting trees to provide [BLANK_13], while others are moving to higher altitudes.',
        questions: [
          {
            id: 'cf-q10',
            questionNumber: 10,
            type: 'fill_in_blank',
            prompt: '...blocking a chemical called [10]...',
            correctAnswer: 'adenosine',
            acceptableAnswers: ['adenosine'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Its main active ingredient, caffeine, works by blocking adenosine, a chemical that builds up in the brain during waking hours and makes us feel tired.',
            explanation: 'Caffeine blocks adenosine, a chemical that builds up in the brain during waking hours.'
          },
          {
            id: 'cf-q11',
            questionNumber: 11,
            type: 'fill_in_blank',
            prompt: '...how fast the [11] breaks it down.',
            correctAnswer: 'liver',
            acceptableAnswers: ['liver', 'the liver'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'partly because of genetic differences in how quickly the liver breaks caffeine down.',
            explanation: 'Individual differences come from how quickly the liver breaks caffeine down.'
          },
          {
            id: 'cf-q12',
            questionNumber: 12,
            type: 'fill_in_blank',
            prompt: '...very sensitive to heat and [12].',
            correctAnswer: 'drought',
            acceptableAnswers: ['drought'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'grows best within a narrow range of temperatures and is highly sensitive to heat and drought.',
            explanation: 'Arabica is highly sensitive to heat and drought.'
          },
          {
            id: 'cf-q13',
            questionNumber: 13,
            type: 'fill_in_blank',
            prompt: '...planting trees to provide [13]...',
            correctAnswer: 'shade',
            acceptableAnswers: ['shade'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'some farmers have begun planting trees to shade their crops from the sun.',
            explanation: 'Farmers plant trees to shade their crops from the sun, i.e. to provide shade.'
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — Microplastics
  // ---------------------------------------------------------------------------
  {
    id: 'rd-microplastics',
    imageUrl: '/images/library/microplastics.webp',
    imageAlt: 'Ocean waves beneath an evening sky',
    title: 'The Invisible Tide',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Environment & Oceans',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 800,
    takesCount: 1520,
    paragraphs: [
      {
        label: 'A',
        text: 'Plastic is one of the defining materials of the modern age. Since large-scale production began in the 1950s, humans have manufactured more than eight billion tonnes of it, and only a small fraction has ever been recycled. Much of the rest has ended up in landfill or in the natural environment, where it may persist for centuries. In recent years, however, scientists have become less concerned with the bottles and bags that wash up on beaches than with something far harder to see: fragments of plastic smaller than five millimetres, known as microplastics. Because they are so small, these particles can be swallowed by animals of almost every size, from tiny plankton to great whales, and they cannot be collected by the nets and beach clean-ups that remove larger waste.'
      },
      {
        label: 'B',
        text: 'The term was introduced in 2004 by the marine biologist Richard Thompson, who had noticed tiny coloured particles in sediment samples collected from British beaches. Microplastics come from two main sources. Primary microplastics are manufactured at a small size, such as the beads once added to facial scrubs and toothpaste, or the pellets used as raw material in factories. Secondary microplastics, which make up the great majority, form when larger items break down under the influence of sunlight, waves and temperature changes. Synthetic clothing is a surprisingly important source: a single wash of a fleece jacket can release hundreds of thousands of fibres into waste water.'
      },
      {
        label: 'C',
        text: 'Once in the ocean, microplastics travel remarkable distances. They have been found in Arctic sea ice, in the deepest parts of the Mariana Trench and in remote islands thousands of kilometres from the nearest city. The oceanographer Lena Okafor has argued that the familiar image of floating "garbage patches" is misleading, because most plastic does not stay at the surface. Her surveys suggest that the majority of particles eventually sink, becoming trapped in seabed sediments where they are almost impossible to remove. Ocean currents and wind carry lighter particles across entire ocean basins, while some fibres are even transported through the atmosphere and fall back to earth with rain or snow.'
      },
      {
        label: 'D',
        text: 'The effects on marine life are still being investigated. Small animals such as zooplankton, which form the base of the ocean food web, regularly mistake microplastics for food. Laboratory experiments have shown that when these creatures fill their stomachs with plastic, they eat less real food and produce fewer offspring. A further concern is that plastic particles act like sponges for pollutants already present in seawater. The toxicologist Marco Ventura found that the concentration of certain industrial chemicals on the surface of microplastics could be up to a million times higher than in the surrounding water. Larger animals that eat contaminated prey may in turn accumulate these chemicals in their bodies, although scientists are still debating how significant this route is compared with other sources of pollution.'
      },
      {
        label: 'E',
        text: 'Whether microplastics pose a danger to human health is a more controversial question. Particles have been detected in seafood, drinking water, salt and even the air inside homes, and one estimate suggests that an average person may consume tens of thousands of particles each year. However, the public health researcher Aiko Tanaka has cautioned that detection is not the same as harm. In her view, most ingested particles probably pass through the digestive system without being absorbed, and there is not yet enough evidence to say whether the smallest particles, known as nanoplastics, can enter human tissue in significant quantities. Tanaka argues that research funding should therefore focus on the smallest particles, rather than on simply counting how many larger fragments are present in food.'
      },
      {
        label: 'F',
        text: 'Measuring the problem accurately is itself a challenge. Different laboratories use different methods to collect and count particles, which makes their results difficult to compare. Samples are also easily contaminated, since the researchers’ own clothing and equipment can shed fibres. Some teams now work in specially filtered rooms and wear cotton clothing to reduce this risk, and international organisations have begun to develop standard procedures so that studies conducted in different countries can be combined.'
      },
      {
        label: 'G',
        text: 'Solutions are being pursued at several levels. A number of countries, including the United Kingdom and Canada, have banned microbeads in cosmetics, and some washing machine manufacturers are testing filters that capture fibres before they leave the home. Yet most experts agree that the only lasting answer is to reduce the amount of plastic entering the environment in the first place. As Thompson has pointed out, once microplastics are dispersed across the ocean, cleaning them up is practically impossible, so prevention is far more effective than any attempt at removal. Some researchers also hope that new materials, designed to break down completely in seawater, could eventually replace conventional plastics in products that are especially likely to be lost at sea, such as fishing nets.'
      }
    ],
    vocabularyList: [
      {
        term: 'persist',
        partOfSpeech: 'verb',
        phonetic: '/pəˈsɪst/',
        definition: 'To continue to exist for a long time.',
        contextSentence: 'Much of the rest has ended up in landfill or in the natural environment, where it may persist for centuries.'
      },
      {
        term: 'sediment',
        partOfSpeech: 'noun',
        phonetic: '/ˈsed.ɪ.mənt/',
        definition: 'Sand, mud or small stones that settle at the bottom of a sea, lake or river.',
        contextSentence: 'Her surveys suggest that the majority of particles eventually sink, becoming trapped in seabed sediments.'
      },
      {
        term: 'contaminated',
        partOfSpeech: 'adjective',
        phonetic: '/kənˈtæm.ɪ.neɪ.tɪd/',
        definition: 'Made impure or less accurate by the addition of an unwanted substance.',
        contextSentence: 'Samples are also easily contaminated, since the researchers’ own clothing and equipment can shed fibres.'
      },
      {
        term: 'disperse',
        partOfSpeech: 'verb',
        phonetic: '/dɪˈspɜːs/',
        definition: 'To spread over a wide area.',
        contextSentence: 'Once microplastics are dispersed across the ocean, cleaning them up is practically impossible.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        groupTitle: 'Questions 14–17: Matching Information',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Which paragraph contains the following information? Choose the correct letter, A–G.',
        questions: [
          {
            id: 'mp-q14',
            questionNumber: 14,
            type: 'matching_information',
            prompt: 'a reason why the findings of different studies cannot easily be compared',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Different laboratories use different methods to collect and count particles, which makes their results difficult to compare.',
            explanation: 'Paragraph F says laboratories use different methods, making results difficult to compare.',
            linearThinking: {
              analyzePredict: 'Look for research methods and comparison of results.',
              locateSentence: 'Paragraph F: "Different laboratories use different methods... which makes their results difficult to compare."',
              coreIdeaConnection: 'Different methods = the reason; difficult to compare = cannot easily be compared.',
              paraphrasePairs: [{ passageText: 'results difficult to compare', questionText: 'findings cannot easily be compared' }]
            }
          },
          {
            id: 'mp-q15',
            questionNumber: 15,
            type: 'matching_information',
            prompt: 'examples of isolated places where microplastics have been discovered',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'They have been found in Arctic sea ice, in the deepest parts of the Mariana Trench and in remote islands thousands of kilometres from the nearest city.',
            explanation: 'Paragraph C lists Arctic sea ice, the Mariana Trench and remote islands.',
            linearThinking: {
              analyzePredict: 'Scan for place names that are far from human activity.',
              locateSentence: 'Paragraph C: "...Arctic sea ice... Mariana Trench... remote islands..."',
              coreIdeaConnection: 'Remote islands far from cities = isolated places.',
              distractorAnalysis: 'Paragraph B mentions British beaches, but beaches are not presented as isolated.'
            }
          },
          {
            id: 'mp-q16',
            questionNumber: 16,
            type: 'matching_information',
            prompt: 'a reference to an everyday garment that releases plastic',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Synthetic clothing is a surprisingly important source: a single wash of a fleece jacket can release hundreds of thousands of fibres into waste water.',
            explanation: 'Paragraph B mentions a fleece jacket releasing fibres during washing.'
          },
          {
            id: 'mp-q17',
            questionNumber: 17,
            type: 'matching_information',
            prompt: 'the total amount of plastic made since the middle of the twentieth century',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Since large-scale production began in the 1950s, humans have manufactured more than eight billion tonnes of it, and only a small fraction has ever been recycled.',
            explanation: 'Paragraph A gives the figure of more than eight billion tonnes since the 1950s.',
            linearThinking: {
              analyzePredict: 'Look for a large number and a date around 1950.',
              locateSentence: 'Paragraph A: "Since large-scale production began in the 1950s, humans have manufactured more than eight billion tonnes..."',
              coreIdeaConnection: 'The 1950s = the middle of the twentieth century; eight billion tonnes = the total amount.'
            }
          }
        ]
      },
      {
        type: 'matching_features',
        groupTitle: 'Questions 18–22: Matching Features (Researchers)',
        instructions: 'Look at the following statements (Questions 18–22) and the list of researchers below. Match each statement with the correct researcher, A, B, C or D. You may use any letter more than once.',
        optionsPool: [
          { key: 'A', label: 'A. Richard Thompson' },
          { key: 'B', label: 'B. Lena Okafor' },
          { key: 'C', label: 'C. Marco Ventura' },
          { key: 'D', label: 'D. Aiko Tanaka' }
        ],
        questions: [
          {
            id: 'mp-q18',
            questionNumber: 18,
            type: 'matching_features',
            prompt: 'Microplastics collect harmful substances from the water around them.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The toxicologist Marco Ventura found that the concentration of certain industrial chemicals on the surface of microplastics could be up to a million times higher than in the surrounding water.',
            explanation: 'Ventura found chemical concentrations on microplastics far higher than in the surrounding water.',
            linearThinking: {
              analyzePredict: 'Look for a researcher linked to pollutants or chemicals.',
              locateSentence: 'Paragraph D: "Marco Ventura found that the concentration of certain industrial chemicals on the surface of microplastics..."',
              coreIdeaConnection: 'Industrial chemicals = harmful substances; surrounding water = water around them.',
              paraphrasePairs: [{ passageText: 'surrounding water', questionText: 'the water around them' }]
            }
          },
          {
            id: 'mp-q19',
            questionNumber: 19,
            type: 'matching_features',
            prompt: 'Removing microplastics once they have spread is not a realistic option.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'As Thompson has pointed out, once microplastics are dispersed across the ocean, cleaning them up is practically impossible, so prevention is far more effective than any attempt at removal.',
            explanation: 'Thompson says cleaning up dispersed microplastics is practically impossible.',
            linearThinking: {
              analyzePredict: 'Find a researcher who comments on cleaning up or removal.',
              locateSentence: 'Paragraph G: "As Thompson has pointed out... cleaning them up is practically impossible..."',
              coreIdeaConnection: 'Practically impossible = not a realistic option; dispersed = spread.',
              distractorAnalysis: 'Okafor also says particles are "almost impossible to remove", but only those trapped in seabed sediments — her main point is where particles end up.'
            }
          },
          {
            id: 'mp-q20',
            questionNumber: 20,
            type: 'matching_features',
            prompt: 'Finding microplastics in the body does not necessarily mean they cause damage.',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'However, the public health researcher Aiko Tanaka has cautioned that detection is not the same as harm.',
            explanation: 'Tanaka cautions that detection is not the same as harm.',
            linearThinking: {
              analyzePredict: 'Look for a researcher discussing human health.',
              locateSentence: 'Paragraph E: "...Aiko Tanaka has cautioned that detection is not the same as harm."',
              coreIdeaConnection: 'Detection = finding; harm = damage.',
              paraphrasePairs: [{ passageText: 'detection is not the same as harm', questionText: 'finding... does not necessarily mean... damage' }]
            }
          },
          {
            id: 'mp-q21',
            questionNumber: 21,
            type: 'matching_features',
            prompt: 'Most plastic particles finish up on the ocean floor.',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Her surveys suggest that the majority of particles eventually sink, becoming trapped in seabed sediments where they are almost impossible to remove.',
            explanation: 'Okafor’s surveys suggest most particles sink into seabed sediments.',
            linearThinking: {
              analyzePredict: 'Look for where plastic ends up in the ocean.',
              locateSentence: 'Paragraph C: "...the majority of particles eventually sink, becoming trapped in seabed sediments..."',
              coreIdeaConnection: 'Majority = most; seabed = ocean floor.'
            }
          },
          {
            id: 'mp-q22',
            questionNumber: 22,
            type: 'matching_features',
            prompt: 'Tiny particles were first noticed in material taken from the coast.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The term was introduced in 2004 by the marine biologist Richard Thompson, who had noticed tiny coloured particles in sediment samples collected from British beaches.',
            explanation: 'Thompson noticed particles in sediment samples from British beaches.'
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 23–26: Summary Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        summaryHeading: 'Studying the effects of microplastics',
        summaryTemplate: 'Tiny animals called [BLANK_23], which are at the base of the ocean food web, often confuse microplastics with food. In laboratory tests, animals that swallowed plastic ate less real food and had fewer [BLANK_24]. Studying microplastics is difficult because samples can easily be contaminated by fibres from researchers’ clothing and [BLANK_25]. To reduce this problem, some teams work in filtered rooms and wear clothes made of [BLANK_26].',
        questions: [
          {
            id: 'mp-q23',
            questionNumber: 23,
            type: 'fill_in_blank',
            prompt: 'Tiny animals called [23]...',
            correctAnswer: 'zooplankton',
            acceptableAnswers: ['zooplankton'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Small animals such as zooplankton, which form the base of the ocean food web, regularly mistake microplastics for food.',
            explanation: 'Zooplankton form the base of the food web and mistake microplastics for food.'
          },
          {
            id: 'mp-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: '...had fewer [24].',
            correctAnswer: 'offspring',
            acceptableAnswers: ['offspring'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'they eat less real food and produce fewer offspring.',
            explanation: 'Creatures that fill their stomachs with plastic produce fewer offspring.'
          },
          {
            id: 'mp-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: '...fibres from researchers’ clothing and [25].',
            correctAnswer: 'equipment',
            acceptableAnswers: ['equipment'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Samples are also easily contaminated, since the researchers’ own clothing and equipment can shed fibres.',
            explanation: 'Researchers’ clothing and equipment can shed fibres into samples.'
          },
          {
            id: 'mp-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: '...wear clothes made of [26].',
            correctAnswer: 'cotton',
            acceptableAnswers: ['cotton'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Some teams now work in specially filtered rooms and wear cotton clothing to reduce this risk',
            explanation: 'Teams wear cotton clothing to reduce contamination.'
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — Timekeeping
  // ---------------------------------------------------------------------------
  {
    id: 'rd-timekeeping',
    imageUrl: '/images/library/timekeeping.webp',
    imageAlt: 'An hourglass measuring the passage of time',
    title: 'Measuring the Hours',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'History of Science',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 810,
    takesCount: 1360,
    paragraphs: [
      {
        label: 'A',
        text: 'For most of human history, people organised their lives around natural cycles rather than precise hours. The rising and setting of the sun, the phases of the moon and the changing seasons provided all the information needed to plant crops, hold festivals and arrange meetings. The idea that a day should be divided into equal units, each one measured exactly, is a relatively recent invention, and the story of how it came about reveals as much about society as it does about engineering. Even the word "hour" was used loosely in many early societies, referring to a rough portion of the day rather than a fixed length of time.'
      },
      {
        label: 'B',
        text: 'The earliest known timekeeping devices were shadow clocks, used in Egypt more than three thousand years ago. A vertical stick or pillar cast a shadow whose length and direction changed as the sun moved across the sky, allowing observers to estimate the time of day. These instruments had an obvious weakness: they were useless at night and on cloudy days. Moreover, the Egyptians divided daylight into twelve parts regardless of the season, which meant that an hour in summer was considerably longer than an hour in winter.'
      },
      {
        label: 'C',
        text: 'To overcome the limitations of the sun, ancient engineers turned to water. The water clock, or clepsydra, measured time by the steady flow of water from one container into another. In Athens, water clocks were used in law courts to limit the length of speeches, ensuring that each side in a dispute had an equal opportunity to speak. In China, the eleventh-century official Su Song built an astronomical clock tower more than ten metres tall, driven by a water wheel, which displayed the hours and tracked the movement of the stars.'
      },
      {
        label: 'D',
        text: 'Mechanical clocks appeared in Europe towards the end of the thirteenth century. Their key component was the escapement, a device that releases the energy of a falling weight in small, regular steps. The first of these clocks were installed in church towers and monasteries, where monks needed to know when to gather for prayers at fixed times throughout the day and night. Early mechanical clocks were far from accurate, often gaining or losing fifteen minutes a day, and many had no minute hand at all. Nevertheless, the sound of their bells gradually imposed a shared rhythm on the life of entire towns. In many places, people began to arrange their working day according to the clock rather than the sun.'
      },
      {
        label: 'E',
        text: 'A dramatic improvement in accuracy came in 1656, when the Dutch scientist Christiaan Huygens built the first pendulum clock. Drawing on Galileo’s earlier observation that a pendulum of a given length always takes the same time to complete a swing, Huygens reduced the error of the best clocks to less than a minute a day. Within a few decades, minute hands became standard, and later improvements brought errors down to a matter of seconds. Huygens also designed a balance spring for pocket watches, which made portable timepieces far more reliable than before.'
      },
      {
        label: 'F',
        text: 'Accurate clocks were not merely a convenience; they solved one of the greatest practical problems of the age. Sailors could calculate their latitude from the position of the sun, but finding longitude required knowing the exact time at a reference point while at sea. Pendulum clocks did not work on a rolling ship. In 1714 the British government offered a large reward for a solution, and after decades of work the carpenter John Harrison produced a series of marine clocks, the fourth of which lost only a few seconds during a voyage to Jamaica in 1761. Harrison’s success, however, was not immediately rewarded; the committee responsible for the prize doubted his results, and he received most of the money only late in his life.'
      },
      {
        label: 'G',
        text: 'The spread of railways in the nineteenth century created a new demand for standardised time. Previously, each town set its clocks by the local position of the sun, so that noon in Bristol occurred about ten minutes later than noon in London. This was manageable when travel was slow, but it caused confusion for railway timetables. British railway companies therefore adopted London time across their networks in the 1840s, and in 1884 an international conference established the system of time zones based on the meridian at Greenwich that is still used today.'
      },
      {
        label: 'H',
        text: 'Today the most precise clocks do not depend on mechanical motion at all. Atomic clocks measure the extremely regular vibrations of caesium atoms, and the best of them would neither gain nor lose a second in millions of years. Such precision may seem excessive, but it underpins technologies that many people use every day, including satellite navigation, which calculates a user’s position from tiny differences in the time signals sent by satellites. Since 1967, the official definition of the second has been based on these atomic vibrations rather than on the rotation of the Earth.'
      }
    ],
    vocabularyList: [
      {
        term: 'impose',
        partOfSpeech: 'verb',
        phonetic: '/ɪmˈpəʊz/',
        definition: 'To force something such as a rule or pattern to be accepted by others.',
        contextSentence: 'Nevertheless, the sound of their bells gradually imposed a shared rhythm on the life of entire towns.'
      },
      {
        term: 'longitude',
        partOfSpeech: 'noun',
        phonetic: '/ˈlɒŋ.ɡɪ.tjuːd/',
        definition: 'The distance of a place east or west of an imaginary line through Greenwich, measured in degrees.',
        contextSentence: 'Finding longitude required knowing the exact time at a reference point while at sea.'
      },
      {
        term: 'standardised',
        partOfSpeech: 'adjective',
        phonetic: '/ˈstæn.də.daɪzd/',
        definition: 'Made the same everywhere so that it follows one fixed system.',
        contextSentence: 'The spread of railways in the nineteenth century created a new demand for standardised time.'
      },
      {
        term: 'underpin',
        partOfSpeech: 'verb',
        phonetic: '/ˌʌn.dəˈpɪn/',
        definition: 'To support or form the basis of something.',
        contextSentence: 'Such precision may seem excessive, but it underpins technologies that many people use every day.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 14–19: Matching Headings',
        instructions: 'The Reading Passage has eight paragraphs, A–H. Choose the correct heading for paragraphs B–G from the list of headings below.',
        optionsPool: [
          { key: 'i', label: 'i. Religious routine and the first machines' },
          { key: 'ii', label: 'ii. A scientific principle that transformed precision' },
          { key: 'iii', label: 'iii. Devices that depended on sunlight' },
          { key: 'iv', label: 'iv. Why ancient people ignored time' },
          { key: 'v', label: 'v. Solving a problem of navigation' },
          { key: 'vi', label: 'vi. Using a flowing liquid to measure time' },
          { key: 'vii', label: 'vii. Transport and the need for a common time' },
          { key: 'viii', label: 'viii. The high cost of early clocks' },
          { key: 'ix', label: 'ix. Clocks as symbols of national wealth' }
        ],
        questions: [
          {
            id: 'tk-q14',
            questionNumber: 14,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'iii. Devices that depended on sunlight',
            acceptableAnswers: ['iii', 'iii.'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'These instruments had an obvious weakness: they were useless at night and on cloudy days.',
            explanation: 'Paragraph B describes shadow clocks, which needed the sun and failed at night or in cloudy weather.',
            linearThinking: {
              analyzePredict: 'Main idea: the earliest devices and how they worked.',
              locateSentence: 'Paragraph B: "...shadow clocks... useless at night and on cloudy days."',
              coreIdeaConnection: 'Shadow clocks only work with the sun = depended on sunlight.'
            }
          },
          {
            id: 'tk-q15',
            questionNumber: 15,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'vi. Using a flowing liquid to measure time',
            acceptableAnswers: ['vi', 'vi.'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The water clock, or clepsydra, measured time by the steady flow of water from one container into another.',
            explanation: 'Paragraph C is about water clocks in Athens and China.',
            linearThinking: {
              analyzePredict: 'The topic sentence says engineers "turned to water".',
              locateSentence: 'Paragraph C: "...measured time by the steady flow of water..."',
              coreIdeaConnection: 'Flow of water = a flowing liquid.',
              paraphrasePairs: [{ passageText: 'steady flow of water', questionText: 'flowing liquid' }]
            }
          },
          {
            id: 'tk-q16',
            questionNumber: 16,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'i. Religious routine and the first machines',
            acceptableAnswers: ['i', 'i.'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The first of these clocks were installed in church towers and monasteries, where monks needed to know when to gather for prayers at fixed times throughout the day and night.',
            explanation: 'Paragraph D links the first mechanical clocks to monks’ fixed prayer times.',
            linearThinking: {
              analyzePredict: 'Paragraph D introduces mechanical clocks — look for why they were first used.',
              locateSentence: 'Paragraph D: "...church towers and monasteries, where monks needed to know when to gather for prayers..."',
              coreIdeaConnection: 'Prayers at fixed times = religious routine; mechanical clocks = the first machines.',
              distractorAnalysis: 'viii is tempting because early clocks had weaknesses, but the paragraph discusses accuracy, not cost.'
            }
          },
          {
            id: 'tk-q17',
            questionNumber: 17,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'ii. A scientific principle that transformed precision',
            acceptableAnswers: ['ii', 'ii.'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Drawing on Galileo’s earlier observation that a pendulum of a given length always takes the same time to complete a swing, Huygens reduced the error of the best clocks to less than a minute a day.',
            explanation: 'Galileo’s observation about pendulums allowed Huygens to improve accuracy dramatically.'
          },
          {
            id: 'tk-q18',
            questionNumber: 18,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'v. Solving a problem of navigation',
            acceptableAnswers: ['v', 'v.'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Sailors could calculate their latitude from the position of the sun, but finding longitude required knowing the exact time at a reference point while at sea.',
            explanation: 'Paragraph F explains how accurate marine clocks solved the longitude problem for sailors.',
            linearThinking: {
              analyzePredict: 'Paragraph F mentions sailors, longitude and marine clocks.',
              locateSentence: 'Paragraph F: "...finding longitude required knowing the exact time... while at sea."',
              coreIdeaConnection: 'Finding longitude at sea = a problem of navigation.'
            }
          },
          {
            id: 'tk-q19',
            questionNumber: 19,
            type: 'matching_headings',
            prompt: 'Paragraph G',
            correctAnswer: 'vii. Transport and the need for a common time',
            acceptableAnswers: ['vii', 'vii.'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The spread of railways in the nineteenth century created a new demand for standardised time.',
            explanation: 'Railways created a demand for standardised time across towns.'
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 20–23: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'tk-q20',
            questionNumber: 20,
            type: 'true_false_not_given',
            prompt: 'In ancient Egypt, the length of an hour changed according to the time of year.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'which meant that an hour in summer was considerably longer than an hour in winter.',
            explanation: 'Because daylight was always divided into twelve parts, summer hours were longer than winter hours (TRUE).',
            linearThinking: {
              analyzePredict: 'Check whether Egyptian hours were fixed or variable.',
              locateSentence: 'Paragraph B: "...an hour in summer was considerably longer than an hour in winter."',
              coreIdeaConnection: 'Summer vs winter = time of year; longer = changed in length.'
            }
          },
          {
            id: 'tk-q21',
            questionNumber: 21,
            type: 'true_false_not_given',
            prompt: 'Su Song’s clock tower was the first water clock to be built in China.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In China, the eleventh-century official Su Song built an astronomical clock tower more than ten metres tall, driven by a water wheel, which displayed the hours and tracked the movement of the stars.',
            explanation: 'The passage describes Su Song’s tower but does not say whether it was the first in China (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Look for any word like "first" connected with Su Song.',
              locateSentence: 'Paragraph C describes the size and functions of the tower only.',
              coreIdeaConnection: 'No comparison with earlier Chinese water clocks is made.'
            }
          },
          {
            id: 'tk-q22',
            questionNumber: 22,
            type: 'true_false_not_given',
            prompt: 'The earliest European mechanical clocks all had a minute hand.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Early mechanical clocks were far from accurate, often gaining or losing fifteen minutes a day, and many had no minute hand at all.',
            explanation: '"Many had no minute hand at all" contradicts the statement (FALSE).',
            linearThinking: {
              analyzePredict: 'Find a description of the hands on early clocks.',
              locateSentence: 'Paragraph D: "...many had no minute hand at all."',
              coreIdeaConnection: '"Many had no minute hand" contradicts "all had a minute hand".',
              distractorAnalysis: 'Paragraph E says minute hands became standard later, after the pendulum clock.'
            }
          },
          {
            id: 'tk-q23',
            questionNumber: 23,
            type: 'true_false_not_given',
            prompt: 'Pendulum clocks kept accurate time on board ships.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Pendulum clocks did not work on a rolling ship.',
            explanation: 'Pendulum clocks did not work on a rolling ship (FALSE).'
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 24–26: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'tk-q24',
            questionNumber: 24,
            type: 'multiple_choice',
            prompt: 'In Athens, water clocks were used to',
            options: [
              'A. time athletic competitions.',
              'B. give both sides in a court case the same time to speak.',
              'C. tell priests when to begin religious ceremonies.',
              'D. record the movement of the stars.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In Athens, water clocks were used in law courts to limit the length of speeches, ensuring that each side in a dispute had an equal opportunity to speak.',
            explanation: 'Water clocks limited speeches in law courts so each side had an equal opportunity (Option B).',
            linearThinking: {
              analyzePredict: 'Scan for "Athens" and read the purpose.',
              locateSentence: 'Paragraph C: "In Athens, water clocks were used in law courts..."',
              coreIdeaConnection: 'Each side in a dispute had an equal opportunity = both sides... the same time.',
              distractorAnalysis: 'D refers to Su Song’s tower in China, not Athens.'
            }
          },
          {
            id: 'tk-q25',
            questionNumber: 25,
            type: 'multiple_choice',
            prompt: 'Why did British railway companies adopt London time?',
            options: [
              'A. Differences in local time made timetables confusing.',
              'B. An international conference required them to do so.',
              'C. The clocks in Bristol were less accurate than those in London.',
              'D. Trains travelled too slowly to keep to local times.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'This was manageable when travel was slow, but it caused confusion for railway timetables.',
            explanation: 'Each town having its own local time caused confusion for railway timetables (Option A).',
            linearThinking: {
              analyzePredict: 'Find the cause before "therefore adopted London time".',
              locateSentence: 'Paragraph G: "...it caused confusion for railway timetables. British railway companies therefore adopted London time..."',
              coreIdeaConnection: '"Therefore" links the confusion to the decision.',
              distractorAnalysis: 'B is wrong on timing: the conference was in 1884, decades after the 1840s change.'
            }
          },
          {
            id: 'tk-q26',
            questionNumber: 26,
            type: 'multiple_choice',
            prompt: 'The writer mentions satellite navigation in order to show that',
            options: [
              'A. atomic clocks are too precise to be useful.',
              'B. extremely accurate timekeeping has everyday practical value.',
              'C. satellites still rely on mechanical clocks.',
              'D. caesium atoms are difficult to obtain.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'Such precision may seem excessive, but it underpins technologies that many people use every day',
            explanation: 'Satellite navigation is an example of everyday technology that depends on atomic-clock precision (Option B).'
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 3 (HARD) — Ethics of gene editing
  // ---------------------------------------------------------------------------
  {
    id: 'rd-gene-editing-ethics',
    imageUrl: '/images/library/gene-editing.webp',
    imageAlt: 'A pipette dispensing liquid into laboratory sample tubes',
    title: 'Rewriting the Code of Life',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Science & Ethics',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 800,
    takesCount: 1210,
    paragraphs: [
      {
        label: 'A',
        text: 'In 2012, a scientific paper described a technique that would rapidly transform molecular biology. Adapted from a defence system that bacteria use against viruses, CRISPR-Cas9 allows researchers to cut DNA at a chosen location with unprecedented ease and at a fraction of the previous cost. Experiments that once required years of specialised work can now be performed by a graduate student in a matter of weeks. Within a few years, laboratories around the world were using it to modify crops, livestock and human cells grown in culture. It is hardly surprising, then, that the technique has provoked not only excitement but also a profound unease about what it might eventually be used for.'
      },
      {
        label: 'B',
        text: 'It is essential to distinguish between two kinds of intervention. Somatic editing alters the cells of a single patient, and its effects end with that individual. Germline editing, by contrast, modifies embryos, eggs or sperm, so that the changes are inherited by all future generations. The first category raises questions that are familiar from other areas of medicine, such as safety, consent and cost. These are serious but, on balance, manageable, and the recent approval of a gene-editing treatment for sickle cell disease suggests that regulators are capable of handling them responsibly. It is the second category that represents a genuinely new ethical frontier.'
      },
      {
        label: 'C',
        text: 'Those who defend germline editing often begin with the suffering caused by inherited disease. If both members of a couple carry the gene for a devastating condition, editing an embryo could, in principle, spare all of their descendants. The philosopher Julian Savulescu has gone further, arguing that parents have a moral reason to choose, among the possible children they could have, the one expected to have the best life. On this view, refusing a safe technology that could prevent suffering is not neutral caution but a choice with its own moral costs. This argument deserves to be taken more seriously than its critics usually allow, although it rests heavily on the assumption that the technology will one day be safe.'
      },
      {
        label: 'D',
        text: 'That assumption is far from guaranteed. Editing tools can produce "off-target" changes at unintended sites in the genome, and even intended changes may have consequences that are difficult to predict, because many genes influence several traits at once. The danger was illustrated in 2018, when the researcher He Jiankui announced the birth of twin girls whose embryos he had edited in an attempt to make them resistant to HIV. The announcement was condemned almost universally, not least because the risk of the father passing the virus to his children could already be avoided by established means, and He was later sentenced to three years in prison. The episode demonstrated that existing professional norms were insufficient to stop a determined individual. Such cases suggest that regulation cannot rely on the good judgement of individual scientists alone.'
      },
      {
        label: 'E',
        text: 'Critics raise objections that go beyond safety. The political philosopher Michael Sandel argues that the desire to engineer our children reflects a drive towards mastery that threatens to erode our appreciation of life as a gift, along with the humility and solidarity that this appreciation supports. Jürgen Habermas has expressed a related concern from a different angle: a person whose genetic characteristics were deliberately chosen by others might no longer regard themselves as the sole author of their own life. Neither argument is easy to test empirically, but it would be a mistake to dismiss them simply because they cannot be measured.'
      },
      {
        label: 'F',
        text: 'There is also the question of fairness. If enhancements such as greater resistance to disease or improved memory became available, they would almost certainly be expensive at first, and access would be limited to the wealthy. Some commentators fear that this could translate economic inequality into biological inequality, creating advantages that are passed down through families. Others reply that many medical innovations begin as luxuries before becoming widely affordable. Both predictions are speculative; the honest answer is that nobody knows how the market for such technologies would develop. There is also a less obvious concern: if certain traits came to be widely regarded as defects to be corrected, people already living with those conditions might feel that their lives were being judged as less valuable.'
      },
      {
        label: 'G',
        text: 'Who, then, should decide? The bioethicist Françoise Baylis has argued that because heritable editing would affect humanity as a whole, decisions about it cannot be left to scientists or individual countries alone, and must instead involve broad public deliberation. This position is surely correct, even if it is difficult to put into practice. International summits have so far concluded that clinical germline editing would be irresponsible under current conditions, but they have stopped short of an outright ban. Whether that balance can hold as the technology improves remains one of the most important questions of the century.'
      }
    ],
    vocabularyList: [
      {
        term: 'unprecedented',
        partOfSpeech: 'adjective',
        phonetic: '/ʌnˈpres.ɪ.den.tɪd/',
        definition: 'Never having happened or existed before.',
        contextSentence: 'CRISPR-Cas9 allows researchers to cut DNA at a chosen location with unprecedented ease and at a fraction of the previous cost.'
      },
      {
        term: 'erode',
        partOfSpeech: 'verb',
        phonetic: '/ɪˈrəʊd/',
        definition: 'To gradually weaken or destroy something.',
        contextSentence: 'A drive towards mastery that threatens to erode our appreciation of life as a gift.'
      },
      {
        term: 'speculative',
        partOfSpeech: 'adjective',
        phonetic: '/ˈspek.jə.lə.tɪv/',
        definition: 'Based on guesses or possibilities rather than on firm evidence.',
        contextSentence: 'Both predictions are speculative; the honest answer is that nobody knows how the market for such technologies would develop.'
      },
      {
        term: 'deliberation',
        partOfSpeech: 'noun',
        phonetic: '/dɪˌlɪb.əˈreɪ.ʃən/',
        definition: 'Careful discussion and consideration before a decision is made.',
        contextSentence: 'Decisions about it cannot be left to scientists or individual countries alone, and must instead involve broad public deliberation.'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–31: Yes / No / Not Given',
        instructions: 'Do the following statements agree with the claims of the writer in the Reading Passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'ge-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: 'The ethical problems raised by somatic editing are impossible to resolve.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'These are serious but, on balance, manageable, and the recent approval of a gene-editing treatment for sickle cell disease suggests that regulators are capable of handling them responsibly.',
            explanation: 'The writer calls these issues "serious but, on balance, manageable", which contradicts "impossible to resolve" (NO).',
            linearThinking: {
              analyzePredict: 'Find the writer’s evaluation of somatic editing (the "first category").',
              locateSentence: 'Paragraph B: "These are serious but, on balance, manageable..."',
              coreIdeaConnection: 'Manageable is the opposite of impossible to resolve.',
              distractorAnalysis: '"Serious" might suggest agreement, but the key evaluative word is "manageable".'
            }
          },
          {
            id: 'ge-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: 'Opponents of Savulescu’s argument generally give it less attention than it deserves.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'This argument deserves to be taken more seriously than its critics usually allow',
            explanation: 'The writer says the argument deserves to be taken more seriously than critics allow (YES).',
            linearThinking: {
              analyzePredict: 'Look for the writer’s comment on Savulescu’s position.',
              locateSentence: 'Paragraph C: "This argument deserves to be taken more seriously than its critics usually allow..."',
              coreIdeaConnection: 'Critics = opponents; taken more seriously than they allow = they give it less attention than it deserves.',
              paraphrasePairs: [{ passageText: 'its critics usually allow', questionText: 'opponents generally give it' }]
            }
          },
          {
            id: 'ge-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'Arguments that cannot be tested scientifically should be disregarded.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Neither argument is easy to test empirically, but it would be a mistake to dismiss them simply because they cannot be measured.',
            explanation: 'The writer says it would be a mistake to dismiss such arguments (NO).',
            linearThinking: {
              analyzePredict: 'Find the writer’s view on Sandel’s and Habermas’s untestable arguments.',
              locateSentence: 'Paragraph E: "...it would be a mistake to dismiss them simply because they cannot be measured."',
              coreIdeaConnection: 'Dismiss = disregard; "a mistake" shows the writer disagrees.',
              paraphrasePairs: [
                { passageText: 'dismiss', questionText: 'disregarded' },
                { passageText: 'test empirically', questionText: 'tested scientifically' }
              ]
            }
          },
          {
            id: 'ge-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'The cost of CRISPR experiments is likely to rise in the coming years.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Adapted from a defence system that bacteria use against viruses, CRISPR-Cas9 allows researchers to cut DNA at a chosen location with unprecedented ease and at a fraction of the previous cost.',
            explanation: 'The writer compares CRISPR’s cost with earlier methods but makes no prediction about future costs (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Search for any prediction about future research costs.',
              locateSentence: 'Paragraph A only says CRISPR costs "a fraction of the previous cost".',
              coreIdeaConnection: 'A comparison with the past is not a forecast about the future.',
              distractorAnalysis: 'Paragraph F discusses the price of enhancements for consumers, not the cost of experiments.'
            }
          },
          {
            id: 'ge-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'Decisions about inheritable genetic changes should include the wider public.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'This position is surely correct, even if it is difficult to put into practice.',
            explanation: 'The writer says Baylis’s call for broad public deliberation is "surely correct" (YES).',
            linearThinking: {
              analyzePredict: 'Find the writer’s response to Baylis’s position.',
              locateSentence: 'Paragraph G: "This position is surely correct..."',
              coreIdeaConnection: '"This position" refers to involving broad public deliberation; "surely correct" shows agreement.'
            }
          }
        ]
      },
      {
        type: 'matching_features',
        groupTitle: 'Questions 32–35: Matching Features (Thinkers)',
        instructions: 'Look at the following ideas (Questions 32–35) and the list of thinkers below. Match each idea with the correct thinker, A, B, C or D.',
        optionsPool: [
          { key: 'A', label: 'A. Julian Savulescu' },
          { key: 'B', label: 'B. Michael Sandel' },
          { key: 'C', label: 'C. Jürgen Habermas' },
          { key: 'D', label: 'D. Françoise Baylis' }
        ],
        questions: [
          {
            id: 'ge-q32',
            questionNumber: 32,
            type: 'matching_features',
            prompt: 'Having one’s genes selected by others could affect a person’s sense of independence.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'a person whose genetic characteristics were deliberately chosen by others might no longer regard themselves as the sole author of their own life.',
            explanation: 'Habermas worries that a genetically designed person may not see themselves as the sole author of their own life.',
            linearThinking: {
              analyzePredict: 'Look for genes "chosen by others" and the effect on the person.',
              locateSentence: 'Paragraph E: "Jürgen Habermas... a person whose genetic characteristics were deliberately chosen by others..."',
              coreIdeaConnection: 'Sole author of their own life = sense of independence.',
              distractorAnalysis: 'Sandel is also in Paragraph E, but his focus is mastery and humility, not the individual’s self-understanding.'
            }
          },
          {
            id: 'ge-q33',
            questionNumber: 33,
            type: 'matching_features',
            prompt: 'Prospective parents should aim for the child with the most promising future.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The philosopher Julian Savulescu has gone further, arguing that parents have a moral reason to choose, among the possible children they could have, the one expected to have the best life.',
            explanation: 'Savulescu argues parents should choose the child expected to have the best life.',
            linearThinking: {
              analyzePredict: 'Look for parents choosing between possible children.',
              locateSentence: 'Paragraph C: "...the one expected to have the best life."',
              coreIdeaConnection: 'Expected to have the best life = most promising future.'
            }
          },
          {
            id: 'ge-q34',
            questionNumber: 34,
            type: 'matching_features',
            prompt: 'The wish to control children’s characteristics may weaken important human values.',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'The political philosopher Michael Sandel argues that the desire to engineer our children reflects a drive towards mastery that threatens to erode our appreciation of life as a gift, along with the humility and solidarity that this appreciation supports.',
            explanation: 'Sandel argues that engineering children threatens humility and solidarity.'
          },
          {
            id: 'ge-q35',
            questionNumber: 35,
            type: 'matching_features',
            prompt: 'Specialists should not be the only ones to decide on inherited changes.',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The bioethicist Françoise Baylis has argued that because heritable editing would affect humanity as a whole, decisions about it cannot be left to scientists or individual countries alone',
            explanation: 'Baylis says decisions cannot be left to scientists alone.'
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 36–39: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'ge-q36',
            questionNumber: 36,
            type: 'multiple_choice',
            prompt: 'Why does the writer refer to the case of He Jiankui?',
            options: [
              'A. To show that gene editing can successfully prevent HIV',
              'B. To demonstrate that professional rules failed to prevent a risky experiment',
              'C. To argue that germline editing is now safe enough for clinical use',
              'D. To criticise the length of the prison sentence he received'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The episode demonstrated that existing professional norms were insufficient to stop a determined individual.',
            explanation: 'The writer uses the case to show that professional norms could not stop a determined individual (Option B).',
            linearThinking: {
              analyzePredict: 'Look for the conclusion the writer draws from the episode.',
              locateSentence: 'Paragraph D: "The episode demonstrated that existing professional norms were insufficient..."',
              coreIdeaConnection: 'Professional norms = professional rules; insufficient to stop = failed to prevent.',
              distractorAnalysis: 'A is not stated — the passage only says he attempted to make the girls resistant. C contradicts "That assumption is far from guaranteed."'
            }
          },
          {
            id: 'ge-q37',
            questionNumber: 37,
            type: 'multiple_choice',
            prompt: 'According to paragraph D, why are the effects of intended genetic changes hard to predict?',
            options: [
              'A. Many genes affect more than one characteristic.',
              'B. Editing tools are too expensive to test properly.',
              'C. Embryos react differently from adult cells.',
              'D. Researchers rarely publish their results.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'even intended changes may have consequences that are difficult to predict, because many genes influence several traits at once.',
            explanation: 'Consequences are hard to predict because many genes influence several traits at once (Option A).',
            linearThinking: {
              analyzePredict: 'Find "difficult to predict" and the reason after "because".',
              locateSentence: 'Paragraph D: "...because many genes influence several traits at once."',
              coreIdeaConnection: 'Several traits = more than one characteristic.',
              paraphrasePairs: [{ passageText: 'influence several traits at once', questionText: 'affect more than one characteristic' }]
            }
          },
          {
            id: 'ge-q38',
            questionNumber: 38,
            type: 'multiple_choice',
            prompt: 'What is the writer’s view of predictions about access to genetic enhancements?',
            options: [
              'A. The pessimistic prediction is more likely to be correct.',
              'B. The optimistic prediction is supported by past experience.',
              'C. Neither prediction can be made with confidence.',
              'D. Biological inequality is unavoidable.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Both predictions are speculative; the honest answer is that nobody knows how the market for such technologies would develop.',
            explanation: 'The writer says both predictions are speculative and nobody knows (Option C).',
            linearThinking: {
              analyzePredict: 'Look for the writer’s own judgement after the two opposing views.',
              locateSentence: 'Paragraph F: "Both predictions are speculative..."',
              coreIdeaConnection: 'Speculative / nobody knows = cannot be made with confidence.',
              distractorAnalysis: 'A and B each report one side’s view, not the writer’s; D overstates the fear expressed by "some commentators".'
            }
          },
          {
            id: 'ge-q39',
            questionNumber: 39,
            type: 'multiple_choice',
            prompt: 'What does the writer say about international summits on gene editing?',
            options: [
              'A. They have banned all research on human embryos.',
              'B. They have judged clinical germline editing irresponsible without prohibiting it.',
              'C. They have approved germline editing for serious diseases.',
              'D. They have left all decisions to individual countries.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'International summits have so far concluded that clinical germline editing would be irresponsible under current conditions, but they have stopped short of an outright ban.',
            explanation: 'The summits called clinical germline editing irresponsible but stopped short of a ban (Option B).'
          }
        ]
      }
    ]
  }
];
