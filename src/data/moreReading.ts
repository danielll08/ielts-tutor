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
    wordCount: 690,
    takesCount: 2640,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Few inventions have combined simplicity and usefulness as successfully as the bicycle. Today there are estimated to be more than one billion bicycles in the world, roughly twice the number of cars. Yet the machine we now take for granted emerged slowly, through a series of experiments that were often uncomfortable, occasionally dangerous and frequently ridiculed.'
      },
      {
        label: 'B',
        text: 'The first recognisable ancestor of the bicycle was built in 1817 by Karl von Drais, a German civil servant. His "running machine" had two wheels in line and a steerable front wheel, but no pedals; riders pushed themselves along with their feet. Drais hoped it would replace the horse, since a series of failed harvests had made animal feed extremely expensive. The device enjoyed a brief fashion among wealthy young men, but it was banned from pavements in several cities because riders kept colliding with pedestrians.'
      },
      {
        label: 'C',
        text: 'In the 1860s, French mechanics attached pedals directly to the front wheel, creating the velocipede. Because it was built from iron and wood, it earned the nickname "boneshaker". To travel faster without pedalling more quickly, manufacturers then enlarged the front wheel, producing the high-wheeler of the 1870s. Some front wheels measured as much as 1.5 metres across. The design was fast, but a sudden stop could throw the rider over the handlebars, and it was largely restricted to athletic young men.'
      },
      {
        label: 'D',
        text: 'The breakthrough came in 1885, when John Kemp Starley produced the Rover "safety bicycle". It had two wheels of similar size, and a chain connected the pedals to the rear wheel. Three years later, John Boyd Dunlop developed a practical air-filled tyre, originally to make his son’s tricycle more comfortable. Together, these two innovations created a machine that was comfortable, stable and suitable for almost anyone.'
      },
      {
        label: 'E',
        text: 'The social effects were remarkable. In the 1890s, the bicycle gave ordinary workers the ability to travel well beyond their own neighbourhoods, and some historians argue it widened the gene pool of rural villages. It also played a role in the changing position of women. The American campaigner Susan B. Anthony remarked that the bicycle had done more to emancipate women than anything else in the world, partly because it encouraged lighter, more practical clothing.'
      },
      {
        label: 'F',
        text: 'After the Second World War, the spread of the private car pushed cycling to the margins in many Western countries. Recently, however, concerns about congestion, pollution and public health have brought it back. Cities such as Copenhagen now report that more than 40 percent of trips to work or school are made by bike, and electric bicycles are extending cycling to older and less active people.'
      }
    ],
    vocabularyList: [
      {
        term: 'ridicule',
        partOfSpeech: 'verb',
        phonetic: '/ˈrɪd.ɪ.kjuːl/',
        definition: 'To laugh at someone or something in an unkind way.',
        contextSentence: 'A series of experiments that were often uncomfortable, occasionally dangerous and frequently ridiculed.'
      },
      {
        term: 'emancipate',
        partOfSpeech: 'verb',
        phonetic: '/ɪˈmæn.sɪ.peɪt/',
        definition: 'To free a person or group from legal, social or political restrictions.',
        contextSentence: 'The bicycle had done more to emancipate women than anything else in the world.'
      },
      {
        term: 'congestion',
        partOfSpeech: 'noun',
        phonetic: '/kənˈdʒes.tʃən/',
        definition: 'A situation in which a place is too crowded with traffic or people.',
        contextSentence: 'Concerns about congestion, pollution and public health have brought it back.'
      },
      {
        term: 'margin',
        partOfSpeech: 'noun',
        phonetic: '/ˈmɑː.dʒɪn/',
        definition: 'The outer edge of an area; a position of little importance.',
        contextSentence: 'The spread of the private car pushed cycling to the margins in many Western countries.'
      }
    ],
    questionGroups: [
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 1–5: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'bk-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'There are currently more bicycles than cars in the world.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Today there are estimated to be more than one billion bicycles in the world, roughly twice the number of cars.',
            explanation: 'Paragraph A says there are roughly twice as many bicycles as cars, so there are more bicycles (TRUE).',
            linearThinking: {
              analyzePredict: 'Compare the number of bicycles with the number of cars.',
              locateSentence: 'Paragraph A: "...more than one billion bicycles in the world, roughly twice the number of cars."',
              coreIdeaConnection: '"Twice the number of cars" means bicycles outnumber cars.',
              paraphrasePairs: [{ passageText: 'roughly twice the number of cars', questionText: 'more bicycles than cars' }]
            }
          },
          {
            id: 'bk-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'Drais’s running machine was powered by pedals attached to the rear wheel.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'His "running machine" had two wheels in line and a steerable front wheel, but no pedals; riders pushed themselves along with their feet.',
            explanation: 'The running machine had "no pedals" — riders used their feet, which contradicts the statement (FALSE).',
            linearThinking: {
              analyzePredict: 'Check how the 1817 machine was moved forward.',
              locateSentence: 'Paragraph B: "...but no pedals; riders pushed themselves along with their feet."',
              coreIdeaConnection: 'No pedals at all directly contradicts "powered by pedals".',
              distractorAnalysis: 'Pedals and the rear wheel appear later (Paragraphs C and D), which is the trap.'
            }
          },
          {
            id: 'bk-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'Drais was motivated partly by the high cost of feeding horses.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Drais hoped it would replace the horse, since a series of failed harvests had made animal feed extremely expensive.',
            explanation: 'Failed harvests made animal feed expensive, and Drais hoped his machine would replace the horse (TRUE).',
            linearThinking: {
              analyzePredict: 'Look for the reason Drais built the machine.',
              locateSentence: 'Paragraph B: "...since a series of failed harvests had made animal feed extremely expensive."',
              coreIdeaConnection: 'Expensive animal feed = high cost of feeding horses.',
              paraphrasePairs: [{ passageText: 'animal feed extremely expensive', questionText: 'high cost of feeding horses' }]
            }
          },
          {
            id: 'bk-q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'The velocipede was more expensive to buy than the running machine.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Because it was built from iron and wood, it earned the nickname "boneshaker".',
            explanation: 'Paragraph C describes the materials and nickname of the velocipede but never compares prices (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Search for a price comparison between the velocipede and the running machine.',
              locateSentence: 'Paragraph C only mentions materials (iron and wood) and the nickname "boneshaker".',
              coreIdeaConnection: 'No information about cost exists anywhere in the passage.'
            }
          },
          {
            id: 'bk-q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'Dunlop first designed the air-filled tyre for a racing bicycle.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Three years later, John Boyd Dunlop developed a practical air-filled tyre, originally to make his son’s tricycle more comfortable.',
            explanation: 'The tyre was originally for his son’s tricycle, not a racing bicycle (FALSE).',
            linearThinking: {
              analyzePredict: 'Find the original purpose of the air-filled tyre.',
              locateSentence: 'Paragraph D: "...originally to make his son’s tricycle more comfortable."',
              coreIdeaConnection: 'A child’s tricycle contradicts "racing bicycle".'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 6–7: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'bk-q6',
            questionNumber: 6,
            type: 'multiple_choice',
            prompt: 'Why did manufacturers make the front wheel of the high-wheeler so large?',
            options: [
              'A. To make the bicycle safer to stop',
              'B. To allow riders to go faster without pedalling more quickly',
              'C. To make the bicycle suitable for women',
              'D. To reduce the cost of iron and wood'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'To travel faster without pedalling more quickly, manufacturers then enlarged the front wheel, producing the high-wheeler of the 1870s.',
            explanation: 'The wheel was enlarged "to travel faster without pedalling more quickly" (Option B).',
            linearThinking: {
              analyzePredict: 'Find the purpose clause before "enlarged the front wheel".',
              locateSentence: 'Paragraph C: "To travel faster without pedalling more quickly, manufacturers then enlarged the front wheel..."',
              coreIdeaConnection: 'The purpose is speed with the same pedalling rate.',
              distractorAnalysis: 'A is the opposite — sudden stops were dangerous. C is wrong: it was restricted to young men.'
            }
          },
          {
            id: 'bk-q7',
            questionNumber: 7,
            type: 'multiple_choice',
            prompt: 'According to the writer, why has cycling become popular again?',
            options: [
              'A. Cars have become more expensive since the war',
              'B. Bicycles are now made of lighter materials',
              'C. People are worried about traffic, pollution and health',
              'D. Governments have banned cars from city centres'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Recently, however, concerns about congestion, pollution and public health have brought it back.',
            explanation: 'Concerns about congestion (traffic), pollution and public health have brought cycling back (Option C).',
            linearThinking: {
              analyzePredict: 'Look for the cause of the recent revival of cycling.',
              locateSentence: 'Paragraph F: "...concerns about congestion, pollution and public health have brought it back."',
              coreIdeaConnection: '"Brought it back" = became popular again.',
              paraphrasePairs: [
                { passageText: 'concerns about', questionText: 'worried about' },
                { passageText: 'congestion', questionText: 'traffic' }
              ]
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 8–10: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
        summaryHeading: 'The safety bicycle and its impact',
        summaryTemplate: 'In 1885, Starley’s Rover had wheels of similar size and used a [BLANK_8] to drive the rear wheel. In the 1890s, bicycles let workers travel beyond their neighbourhoods, which may even have widened the [BLANK_9] of rural villages. Bicycles also encouraged women to wear lighter, more practical [BLANK_10].',
        questions: [
          {
            id: 'bk-q8',
            questionNumber: 8,
            type: 'fill_in_blank',
            prompt: '...used a [8] to drive the rear wheel.',
            correctAnswer: 'chain',
            acceptableAnswers: ['chain', 'a chain'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'It had two wheels of similar size, and a chain connected the pedals to the rear wheel.',
            explanation: 'A chain connected the pedals to the rear wheel.'
          },
          {
            id: 'bk-q9',
            questionNumber: 9,
            type: 'fill_in_blank',
            prompt: '...may even have widened the [9] of rural villages.',
            correctAnswer: 'gene pool',
            acceptableAnswers: ['gene pool', 'the gene pool'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'some historians argue it widened the gene pool of rural villages.',
            explanation: 'Historians argue the bicycle widened the gene pool of rural villages.'
          },
          {
            id: 'bk-q10',
            questionNumber: 10,
            type: 'fill_in_blank',
            prompt: '...encouraged women to wear lighter, more practical [10].',
            correctAnswer: 'clothing',
            acceptableAnswers: ['clothing', 'clothes'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'partly because it encouraged lighter, more practical clothing.',
            explanation: 'The bicycle encouraged lighter, more practical clothing.'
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
    title: 'Why the Bees Are Disappearing',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'Ecology & Agriculture',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 650,
    takesCount: 2310,
    paragraphs: [
      {
        label: 'A',
        text: 'About one third of the food we eat depends, at least partly, on pollination by animals, and the most important of these pollinators is the honeybee. Apples, almonds, blueberries and coffee are just a few of the crops that rely on bees. The economic value of this service has been estimated at more than 200 billion dollars a year worldwide.'
      },
      {
        label: 'B',
        text: 'In the winter of 2006, beekeepers in the United States began to report something strange. Hives that had seemed healthy in the autumn were suddenly empty, with the queen and a few young bees left behind but almost no adult workers. Unusually, there were no dead bodies near the hives. The phenomenon was named Colony Collapse Disorder, and in some regions beekeepers lost between 30 and 90 percent of their colonies.'
      },
      {
        label: 'C',
        text: 'Scientists now believe there is no single cause. One major factor is the Varroa mite, a parasite that feeds on bees and spreads viruses between them. Another is a group of pesticides called neonicotinoids. Even in doses too small to kill, these chemicals appear to damage the bees’ ability to find their way back to the hive. In 2018, the European Union banned the outdoor use of three common neonicotinoids.'
      },
      {
        label: 'D',
        text: 'Diet also matters. Large farms that grow a single crop over huge areas offer bees plenty of food for a few weeks, followed by long periods with almost nothing. Researchers compare this to a human eating only one type of food. Bees with a poor diet have weaker immune systems and are therefore more vulnerable to mites and disease.'
      },
      {
        label: 'E',
        text: 'There are reasons for hope. Farmers are being encouraged to plant strips of wildflowers along the edges of their fields, and city councils have started to leave grass verges unmown so that flowers can grow. In London, the number of registered beehives more than doubled in the decade after 2008, although some experts warn that too many hives in one city can leave too little food for wild bees.'
      },
      {
        label: 'F',
        text: 'Wild bees, in fact, may deserve more attention than they receive. There are around 20,000 species of bee, and many wild species are more efficient pollinators of certain crops than honeybees are. Protecting the whole community of pollinators, rather than one domesticated species, is now seen as the most reliable way to protect our food supply.'
      }
    ],
    vocabularyList: [
      {
        term: 'pollination',
        partOfSpeech: 'noun',
        phonetic: '/ˌpɒl.əˈneɪ.ʃən/',
        definition: 'The process of moving pollen from one flower to another so that the plant can produce seeds.',
        contextSentence: 'About one third of the food we eat depends, at least partly, on pollination by animals.'
      },
      {
        term: 'parasite',
        partOfSpeech: 'noun',
        phonetic: '/ˈpær.ə.saɪt/',
        definition: 'An animal or plant that lives on or in another and gets food from it.',
        contextSentence: 'The Varroa mite, a parasite that feeds on bees and spreads viruses between them.'
      },
      {
        term: 'vulnerable',
        partOfSpeech: 'adjective',
        phonetic: '/ˈvʌl.nər.ə.bəl/',
        definition: 'Able to be easily harmed or attacked.',
        contextSentence: 'Bees with a poor diet... are therefore more vulnerable to mites and disease.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        groupTitle: 'Questions 1–4: Matching Information',
        instructions: 'The Reading Passage has six paragraphs, A–F. Which paragraph contains the following information? Choose the correct letter, A–F.',
        questions: [
          {
            id: 'hb-q1',
            questionNumber: 1,
            type: 'matching_information',
            prompt: 'a comparison between the diet of bees and that of humans',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Researchers compare this to a human eating only one type of food.',
            explanation: 'Paragraph D compares single-crop farming to a human eating only one type of food.',
            linearThinking: {
              analyzePredict: 'Look for bees AND humans in the same comparison about food.',
              locateSentence: 'Paragraph D: "Researchers compare this to a human eating only one type of food."',
              coreIdeaConnection: 'Monoculture for bees is likened to a one-food human diet.'
            }
          },
          {
            id: 'hb-q2',
            questionNumber: 2,
            type: 'matching_information',
            prompt: 'a description of what beekeepers found inside affected hives',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Hives that had seemed healthy in the autumn were suddenly empty, with the queen and a few young bees left behind but almost no adult workers.',
            explanation: 'Paragraph B describes empty hives with the queen and a few young bees but almost no adult workers.'
          },
          {
            id: 'hb-q3',
            questionNumber: 3,
            type: 'matching_information',
            prompt: 'a warning about a possible negative effect of keeping bees in cities',
            correctAnswer: 'E',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'although some experts warn that too many hives in one city can leave too little food for wild bees.',
            explanation: 'Paragraph E warns that too many city hives can leave too little food for wild bees.'
          },
          {
            id: 'hb-q4',
            questionNumber: 4,
            type: 'matching_information',
            prompt: 'the financial value of pollination',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'The economic value of this service has been estimated at more than 200 billion dollars a year worldwide.',
            explanation: 'Paragraph A estimates the economic value at more than 200 billion dollars a year.',
            linearThinking: {
              analyzePredict: 'Find money or an economic figure.',
              locateSentence: 'Paragraph A: "...estimated at more than 200 billion dollars a year worldwide."',
              coreIdeaConnection: 'Economic value = financial value.',
              paraphrasePairs: [{ passageText: 'economic value of this service', questionText: 'financial value of pollination' }]
            }
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 5–8: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE, FALSE or NOT GIVEN.',
        questions: [
          {
            id: 'hb-q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'Large numbers of dead bees were found outside collapsed hives.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Unusually, there were no dead bodies near the hives.',
            explanation: 'The passage says there were no dead bodies near the hives (FALSE).'
          },
          {
            id: 'hb-q6',
            questionNumber: 6,
            type: 'true_false_not_given',
            prompt: 'Neonicotinoids can harm bees even when they do not kill them.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Even in doses too small to kill, these chemicals appear to damage the bees’ ability to find their way back to the hive.',
            explanation: 'Doses too small to kill still damage the bees’ navigation (TRUE).',
            linearThinking: {
              analyzePredict: 'Look for harm caused by non-lethal doses.',
              locateSentence: 'Paragraph C: "Even in doses too small to kill, these chemicals appear to damage..."',
              coreIdeaConnection: '"Too small to kill" + "damage" = harm without killing.'
            }
          },
          {
            id: 'hb-q7',
            questionNumber: 7,
            type: 'true_false_not_given',
            prompt: 'The United States banned neonicotinoids before the European Union did.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'In 2018, the European Union banned the outdoor use of three common neonicotinoids.',
            explanation: 'Only the EU ban is mentioned; nothing is said about a US ban (NOT GIVEN).'
          },
          {
            id: 'hb-q8',
            questionNumber: 8,
            type: 'true_false_not_given',
            prompt: 'Honeybees are the most efficient pollinators of every crop.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'many wild species are more efficient pollinators of certain crops than honeybees are.',
            explanation: 'Many wild species are more efficient than honeybees for certain crops, so honeybees are not the best for every crop (FALSE).'
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 9–11: Sentence Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        summaryHeading: 'Helping bees recover',
        summaryTemplate: 'The Varroa mite feeds on bees and spreads [BLANK_9] between them. Bees with a poor diet have weaker [BLANK_10] systems. To help, farmers plant strips of [BLANK_11] along the edges of their fields.',
        questions: [
          {
            id: 'hb-q9',
            questionNumber: 9,
            type: 'fill_in_blank',
            prompt: 'The Varroa mite... spreads [9] between them.',
            correctAnswer: 'viruses',
            acceptableAnswers: ['viruses'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'a parasite that feeds on bees and spreads viruses between them.',
            explanation: 'The mite spreads viruses between bees.'
          },
          {
            id: 'hb-q10',
            questionNumber: 10,
            type: 'fill_in_blank',
            prompt: 'Bees with a poor diet have weaker [10] systems.',
            correctAnswer: 'immune',
            acceptableAnswers: ['immune'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Bees with a poor diet have weaker immune systems',
            explanation: 'Bees with a poor diet have weaker immune systems.'
          },
          {
            id: 'hb-q11',
            questionNumber: 11,
            type: 'fill_in_blank',
            prompt: 'Farmers plant strips of [11] along the edges of their fields.',
            correctAnswer: 'wildflowers',
            acceptableAnswers: ['wildflowers', 'wild flowers'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Farmers are being encouraged to plant strips of wildflowers along the edges of their fields',
            explanation: 'Farmers plant strips of wildflowers along field edges.'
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
    wordCount: 780,
    takesCount: 2870,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'Walk down any supermarket aisle and you will be surrounded by carefully chosen colours. Companies spend enormous sums deciding whether a package should be red or green, matt or glossy. Their confidence rests on a widely quoted claim that shoppers make up their minds about a product within 90 seconds, and that up to 90 percent of that snap judgement is based on colour alone. The figure is repeated in countless marketing textbooks, although its original source is surprisingly hard to trace.'
      },
      {
        label: 'B',
        text: 'Popular guides often present colour as a kind of code: red means excitement, blue means trust, green means nature. Psychologists who study the subject are more cautious. Reviewing decades of research, Satyendra Singh concluded that while colour clearly influences mood and attention, the specific meanings people attach to colours are shaped by personal experience, culture and context. White, for instance, is associated with weddings in much of Europe but with mourning in parts of East Asia.'
      },
      {
        label: 'C',
        text: 'What seems to matter most is fit. In a series of experiments, Lauren Labrecque and George Milne found that consumers judged a brand more favourably when its colour appeared appropriate for what the product was supposed to do. A pink logo might work well for a cake shop but poorly for a firm selling power tools. In other words, colour does not carry a fixed message; it either supports or undermines the personality a brand is trying to project.'
      },
      {
        label: 'D',
        text: 'Colour can also help a product stand out. The so-called isolation effect, first described by the German psychiatrist Hedwig von Restorff in 1933, states that an item which differs from its neighbours is more likely to be remembered. Retailers exploit this when they print a single discounted item in a bright, contrasting colour. Online, designers have found that changing the colour of a "Buy now" button can noticeably alter the number of clicks, although the winning colour differs from one website to another.'
      },
      {
        label: 'E',
        text: 'There is also evidence that colour can influence how food tastes. In one study, participants rated the same hot chocolate as richer and more chocolatey when it was served in an orange or cream-coloured cup rather than a white one. Similarly, strawberry mousse was perceived as about 10 percent sweeter when eaten from a white plate than from a black one. Researchers call this "crossmodal" perception — information from one sense changing what we experience through another.'
      },
      {
        label: 'F',
        text: 'Critics warn against overstating these findings. Many studies use small groups of university students, and effects observed in a laboratory may disappear in the noise of a real shop. Nevertheless, few marketers are willing to ignore colour. As one brand consultant put it, colour may not sell a bad product, but the wrong colour can certainly stop a good one from being noticed.'
      }
    ],
    vocabularyList: [
      {
        term: 'snap judgement',
        partOfSpeech: 'noun phrase',
        phonetic: '/snæp ˈdʒʌdʒ.mənt/',
        definition: 'A decision made very quickly without careful thought.',
        contextSentence: 'Up to 90 percent of that snap judgement is based on colour alone.'
      },
      {
        term: 'undermine',
        partOfSpeech: 'verb',
        phonetic: '/ˌʌn.dəˈmaɪn/',
        definition: 'To make something weaker or less effective, often gradually.',
        contextSentence: 'It either supports or undermines the personality a brand is trying to project.'
      },
      {
        term: 'overstate',
        partOfSpeech: 'verb',
        phonetic: '/ˌəʊ.vəˈsteɪt/',
        definition: 'To describe something as more important or extreme than it really is.',
        contextSentence: 'Critics warn against overstating these findings.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 14–18: Matching Headings',
        instructions: 'The Reading Passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below.',
        optionsPool: [
          { key: 'i', label: 'i. When the senses influence each other' },
          { key: 'ii', label: 'ii. Why one colour cannot mean the same thing everywhere' },
          { key: 'iii', label: 'iii. The cost of redesigning packaging' },
          { key: 'iv', label: 'iv. Matching colour to brand character' },
          { key: 'v', label: 'v. Reasons to be careful about the evidence' },
          { key: 'vi', label: 'vi. Using difference to attract attention' },
          { key: 'vii', label: 'vii. The most popular colour in the world' }
        ],
        questions: [
          {
            id: 'cm-q14',
            questionNumber: 14,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'ii. Why one colour cannot mean the same thing everywhere',
            acceptableAnswers: ['ii', 'ii.'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'the specific meanings people attach to colours are shaped by personal experience, culture and context.',
            explanation: 'Paragraph B argues colour meanings depend on culture and context, using white (weddings vs mourning) as an example.',
            linearThinking: {
              analyzePredict: 'Main idea: colour meanings are not universal.',
              locateSentence: 'Paragraph B: "...shaped by personal experience, culture and context. White... weddings... mourning..."',
              coreIdeaConnection: 'The white example proves one colour means different things in different places.'
            }
          },
          {
            id: 'cm-q15',
            questionNumber: 15,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'iv. Matching colour to brand character',
            acceptableAnswers: ['iv', 'iv.'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'consumers judged a brand more favourably when its colour appeared appropriate for what the product was supposed to do.',
            explanation: 'Paragraph C is about "fit" — colour must suit the personality of the brand.',
            linearThinking: {
              analyzePredict: 'Key word "fit": colour should be appropriate for the brand.',
              locateSentence: 'Paragraph C: "...it either supports or undermines the personality a brand is trying to project."',
              coreIdeaConnection: 'Personality a brand projects = brand character.',
              paraphrasePairs: [{ passageText: 'personality a brand is trying to project', questionText: 'brand character' }]
            }
          },
          {
            id: 'cm-q16',
            questionNumber: 16,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'vi. Using difference to attract attention',
            acceptableAnswers: ['vi', 'vi.'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'an item which differs from its neighbours is more likely to be remembered.',
            explanation: 'Paragraph D explains the isolation effect: items that differ stand out and are remembered.'
          },
          {
            id: 'cm-q17',
            questionNumber: 17,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'i. When the senses influence each other',
            acceptableAnswers: ['i', 'i.'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'information from one sense changing what we experience through another.',
            explanation: 'Paragraph E describes crossmodal perception — sight changing taste.'
          },
          {
            id: 'cm-q18',
            questionNumber: 18,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'v. Reasons to be careful about the evidence',
            acceptableAnswers: ['v', 'v.'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Many studies use small groups of university students, and effects observed in a laboratory may disappear in the noise of a real shop.',
            explanation: 'Paragraph F lists limitations of the research (small student samples, lab vs real shops).'
          }
        ]
      },
      {
        type: 'matching_features',
        groupTitle: 'Questions 19–21: Matching Features (Researchers)',
        instructions: 'Look at the following findings (Questions 19–21) and the list of researchers below. Match each finding with the correct researcher, A, B or C.',
        optionsPool: [
          { key: 'A', label: 'A. Satyendra Singh' },
          { key: 'B', label: 'B. Labrecque and Milne' },
          { key: 'C', label: 'C. Hedwig von Restorff' }
        ],
        questions: [
          {
            id: 'cm-q19',
            questionNumber: 19,
            type: 'matching_features',
            prompt: 'Something that looks different from the items around it is easier to remember.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The so-called isolation effect, first described by the German psychiatrist Hedwig von Restorff in 1933',
            explanation: 'Von Restorff first described the isolation effect.'
          },
          {
            id: 'cm-q20',
            questionNumber: 20,
            type: 'matching_features',
            prompt: 'People’s experiences and culture affect what colours mean to them.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Reviewing decades of research, Satyendra Singh concluded that while colour clearly influences mood and attention, the specific meanings people attach to colours are shaped by personal experience, culture and context.',
            explanation: 'Singh concluded that colour meanings are shaped by experience and culture.'
          },
          {
            id: 'cm-q21',
            questionNumber: 21,
            type: 'matching_features',
            prompt: 'Brands are viewed more positively when their colour suits the product.',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Lauren Labrecque and George Milne found that consumers judged a brand more favourably when its colour appeared appropriate for what the product was supposed to do.',
            explanation: 'Labrecque and Milne found that appropriate colour made brands more favourable.'
          }
        ]
      },
      {
        type: 'multiple_choice_multi',
        groupTitle: 'Questions 22–23: Multiple Choice (Choose TWO)',
        instructions: 'Choose TWO letters, A–E.',
        questions: [
          {
            id: 'cm-q22',
            questionNumber: 22,
            type: 'multiple_choice_multi',
            prompt: 'Questions 22–23: Which TWO effects of tableware colour are mentioned in the passage?',
            options: [
              'A. Hot chocolate tasted richer in an orange or cream cup',
              'B. Coffee tasted more bitter in a black cup',
              'C. Strawberry mousse seemed sweeter on a white plate',
              'D. People ate more food from red plates',
              'E. Blue glasses made water seem colder'
            ],
            correctAnswer: 'A, C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'strawberry mousse was perceived as about 10 percent sweeter when eaten from a white plate than from a black one.',
            explanation: 'Paragraph E mentions hot chocolate in orange/cream cups (A) and strawberry mousse on white plates (C). The others are not mentioned.'
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — Vertical farming
  // ---------------------------------------------------------------------------
  {
    id: 'rd-vertical-farming',
    imageUrl: '/images/library/vertical-farming.webp',
    imageAlt: 'Potting soil, young plants and gardening tools',
    title: 'Farming Upwards: The Promise of Vertical Agriculture',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Agriculture & Technology',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 760,
    takesCount: 1980,
    paragraphs: [
      {
        label: 'A',
        text: 'By 2050, the world’s population is expected to approach ten billion, and roughly two thirds of those people will live in cities. Feeding them with conventional agriculture would require an area of new farmland roughly the size of Brazil. It was this calculation that led Dickson Despommier, a professor at Columbia University, to popularise a radical alternative in the late 1990s: growing crops indoors, in tall buildings stacked with layer upon layer of plants.'
      },
      {
        label: 'B',
        text: 'Most vertical farms do not use soil. In hydroponic systems, plant roots sit in a nutrient-rich solution of water, while in aeroponic systems they hang in the air and are sprayed with a fine mist. Light is supplied by LEDs tuned to the red and blue wavelengths that plants use most efficiently. Because every variable — temperature, humidity, light and nutrients — is controlled by computer, crops can be harvested all year round, regardless of the weather outside.'
      },
      {
        label: 'C',
        text: 'Supporters point to impressive figures. Vertical farms can use up to 95 percent less water than field agriculture, since water is recycled in a closed loop. Pests struggle to enter a sealed building, so pesticides are rarely needed. And because the farms can be located inside cities, lettuce can travel from harvest to supermarket shelf in hours rather than days, reducing both transport emissions and food waste.'
      },
      {
        label: 'D',
        text: 'The difficulty is energy. Sunlight is free; electric light is not. A study by Louis Albright of Cornell University calculated that growing a kilogram of lettuce indoors could generate several times more carbon emissions than growing it in a field, unless the electricity came from renewable sources. Rising electricity prices in 2022 pushed several well-funded vertical farming companies into bankruptcy, a reminder that high technology does not guarantee profitability.'
      },
      {
        label: 'E',
        text: 'There is also the question of what can be grown. Leafy greens and herbs are ideal: they grow quickly, are compact and sell at relatively high prices. Staple crops such as wheat and rice are another matter. According to Toby Hayes, an agricultural economist, the light needed to grow a single loaf’s worth of wheat indoors would cost far more than the price of the bread, making such crops economically unrealistic for the foreseeable future.'
      },
      {
        label: 'F',
        text: 'Few experts therefore expect vertical farms to replace traditional agriculture. A more realistic role is as a complement — providing fresh, local produce to cities, to regions with poor soil or little water, and even, according to space agencies, to future crews on long missions to Mars. As LED efficiency improves and renewable energy becomes cheaper, the economics may shift, but for now the vertical farm remains a promising specialist rather than a universal solution.'
      }
    ],
    vocabularyList: [
      {
        term: 'popularise',
        partOfSpeech: 'verb',
        phonetic: '/ˈpɒp.jə.lər.aɪz/',
        definition: 'To make something known and liked by many people.',
        contextSentence: 'Dickson Despommier... popularised a radical alternative in the late 1990s.'
      },
      {
        term: 'staple',
        partOfSpeech: 'adjective',
        phonetic: '/ˈsteɪ.pəl/',
        definition: 'Basic or main, especially of food that people eat regularly.',
        contextSentence: 'Staple crops such as wheat and rice are another matter.'
      },
      {
        term: 'complement',
        partOfSpeech: 'noun',
        phonetic: '/ˈkɒm.plɪ.mənt/',
        definition: 'Something that adds to another thing and makes it better or more complete.',
        contextSentence: 'A more realistic role is as a complement.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_features',
        groupTitle: 'Questions 14–16: Matching Features (People)',
        instructions: 'Match each statement (Questions 14–16) with the correct person, A, B or C.',
        optionsPool: [
          { key: 'A', label: 'A. Dickson Despommier' },
          { key: 'B', label: 'B. Louis Albright' },
          { key: 'C', label: 'C. Toby Hayes' }
        ],
        questions: [
          {
            id: 'vf-q14',
            questionNumber: 14,
            type: 'matching_features',
            prompt: 'Indoor farming may be worse for the climate if it relies on non-renewable electricity.',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'A study by Louis Albright of Cornell University calculated that growing a kilogram of lettuce indoors could generate several times more carbon emissions than growing it in a field, unless the electricity came from renewable sources.',
            explanation: 'Albright found indoor lettuce could produce more emissions unless powered by renewables.'
          },
          {
            id: 'vf-q15',
            questionNumber: 15,
            type: 'matching_features',
            prompt: 'Growing cereal crops indoors would not make financial sense.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'the light needed to grow a single loaf’s worth of wheat indoors would cost far more than the price of the bread',
            explanation: 'Hayes argues the lighting cost for indoor wheat would exceed the price of bread.'
          },
          {
            id: 'vf-q16',
            questionNumber: 16,
            type: 'matching_features',
            prompt: 'Concern about the amount of land needed for food led to a new idea.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'It was this calculation that led Dickson Despommier, a professor at Columbia University, to popularise a radical alternative in the late 1990s',
            explanation: 'The calculation about Brazil-sized farmland led Despommier to popularise vertical farming.'
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 17–21: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE, FALSE or NOT GIVEN.',
        questions: [
          {
            id: 'vf-q17',
            questionNumber: 17,
            type: 'true_false_not_given',
            prompt: 'In aeroponic systems, plant roots are kept in a liquid solution.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'while in aeroponic systems they hang in the air and are sprayed with a fine mist.',
            explanation: 'Aeroponic roots hang in the air; it is hydroponic roots that sit in a solution (FALSE).',
            linearThinking: {
              analyzePredict: 'Distinguish hydroponic from aeroponic.',
              locateSentence: 'Paragraph B: "In hydroponic systems, plant roots sit in a nutrient-rich solution... in aeroponic systems they hang in the air..."',
              coreIdeaConnection: 'The statement swaps the two systems.',
              distractorAnalysis: 'Classic swap trap: the description belongs to hydroponics.'
            }
          },
          {
            id: 'vf-q18',
            questionNumber: 18,
            type: 'true_false_not_given',
            prompt: 'Vertical farms are not affected by outdoor weather conditions.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'crops can be harvested all year round, regardless of the weather outside.',
            explanation: '"Regardless of the weather outside" means weather does not affect them (TRUE).'
          },
          {
            id: 'vf-q19',
            questionNumber: 19,
            type: 'true_false_not_given',
            prompt: 'Vertical farms never need to use any pesticides.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Pests struggle to enter a sealed building, so pesticides are rarely needed.',
            explanation: '"Rarely needed" is not the same as "never" (FALSE).',
            linearThinking: {
              analyzePredict: 'Watch the absolute word "never".',
              locateSentence: 'Paragraph C: "...so pesticides are rarely needed."',
              coreIdeaConnection: 'Rarely ≠ never, so the statement contradicts the text.'
            }
          },
          {
            id: 'vf-q20',
            questionNumber: 20,
            type: 'true_false_not_given',
            prompt: 'Some vertical farming companies failed because of higher energy costs.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Rising electricity prices in 2022 pushed several well-funded vertical farming companies into bankruptcy',
            explanation: 'Rising electricity prices pushed several companies into bankruptcy (TRUE).'
          },
          {
            id: 'vf-q21',
            questionNumber: 21,
            type: 'true_false_not_given',
            prompt: 'Lettuce grown in vertical farms contains more vitamins than field-grown lettuce.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'lettuce can travel from harvest to supermarket shelf in hours rather than days',
            explanation: 'The passage discusses transport time, not vitamin content (NOT GIVEN).'
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 22–24: Summary Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        summaryHeading: 'The future of vertical farms',
        summaryTemplate: 'Crops such as leafy greens and [BLANK_22] are well suited to vertical farms. Most experts see vertical farms as a [BLANK_23] to traditional farming rather than a replacement. Space agencies even think they could feed crews travelling to [BLANK_24].',
        questions: [
          {
            id: 'vf-q22',
            questionNumber: 22,
            type: 'fill_in_blank',
            prompt: 'Crops such as leafy greens and [22] are well suited...',
            correctAnswer: 'herbs',
            acceptableAnswers: ['herbs'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Leafy greens and herbs are ideal',
            explanation: 'Leafy greens and herbs are ideal for vertical farms.'
          },
          {
            id: 'vf-q23',
            questionNumber: 23,
            type: 'fill_in_blank',
            prompt: '...see vertical farms as a [23] to traditional farming...',
            correctAnswer: 'complement',
            acceptableAnswers: ['complement'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'A more realistic role is as a complement',
            explanation: 'Vertical farms are described as a complement to traditional agriculture.'
          },
          {
            id: 'vf-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: '...feed crews travelling to [24].',
            correctAnswer: 'Mars',
            acceptableAnswers: ['mars'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'to future crews on long missions to Mars.',
            explanation: 'Space agencies mention crews on long missions to Mars.'
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 3 (HARD) — AI in medicine
  // ---------------------------------------------------------------------------
  {
    id: 'rd-ai-medicine',
    imageUrl: '/images/library/ai-medicine.webp',
    imageAlt: 'A medical professional consulting a handheld device',
    title: 'Machines at the Bedside: Artificial Intelligence in Diagnosis',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Medicine & Artificial Intelligence',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 900,
    takesCount: 3120,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: 'In 2016, the computer scientist Geoffrey Hinton made a provocative suggestion: hospitals should stop training radiologists, because within five years machine-learning systems would read medical scans better than humans. Nearly a decade later, the number of radiologists has not fallen; if anything, demand has risen. Yet Hinton’s prediction was not simply wrong. It misjudged not the capability of the technology but the complexity of the institutions into which it would have to fit.'
      },
      {
        label: 'B',
        text: 'The technical achievements are genuine. Algorithms trained on hundreds of thousands of labelled images can now identify certain skin cancers, diabetic eye disease and some lung tumours with an accuracy comparable to that of experienced specialists. Crucially, they do not tire at the end of a long shift, and they apply the same criteria to the thousandth image as to the first. In regions with few trained doctors, such systems could provide screening that would otherwise not exist at all.'
      },
      {
        label: 'C',
        text: 'The difficulty lies in what happens outside the laboratory. A system that performs brilliantly on the data it was trained on may falter when confronted with images from a different hospital, taken with different equipment or from a different population. In one widely discussed case, an algorithm for detecting pneumonia appeared to be learning not from the lungs themselves but from small markers that indicated which hospital — and therefore which type of patient — an X-ray had come from. The machine had found a shortcut that happened to work on its training data but had nothing to do with medicine.'
      },
      {
        label: 'D',
        text: 'Bias is a related concern. If the images used to train a system come mainly from one ethnic group, its performance on others may be poorer. Studies of dermatology datasets have found that darker skin tones are often severely under-represented. The danger is not merely that such systems would be less useful for some patients, but that their apparent objectivity could lend authority to errors which would be questioned if they came from a human.'
      },
      {
        label: 'E',
        text: 'Then there is the problem of explanation. Many of the most powerful systems are, in the phrase often used, "black boxes": they produce an answer without being able to say why. For the ethicist Alex John London, this is less troubling than it first appears. Medicine, he argues, has always used treatments whose mechanisms were not understood, provided they had been shown to work in rigorous trials. What matters is not that a system can explain itself, but that its accuracy has been properly tested. Others disagree, insisting that doctors cannot take responsibility for decisions they cannot interrogate.'
      },
      {
        label: 'F',
        text: 'Responsibility, indeed, may prove to be the decisive issue. If a doctor follows an algorithm’s advice and the patient is harmed, who is at fault — the doctor, the hospital or the software company? Legal systems have not yet settled the question. The physician and writer Eric Topol has suggested that the real promise of AI is not to replace doctors but to free them from routine tasks, such as writing notes, so that they can spend more time actually talking to patients. On this view, the technology’s greatest contribution might be to make medicine more human, not less.'
      }
    ],
    vocabularyList: [
      {
        term: 'provocative',
        partOfSpeech: 'adjective',
        phonetic: '/prəˈvɒk.ə.tɪv/',
        definition: 'Intended to cause a strong reaction, especially disagreement.',
        contextSentence: 'Geoffrey Hinton made a provocative suggestion.'
      },
      {
        term: 'falter',
        partOfSpeech: 'verb',
        phonetic: '/ˈfɒl.tər/',
        definition: 'To lose strength or effectiveness; to stop working well.',
        contextSentence: 'A system that performs brilliantly... may falter when confronted with images from a different hospital.'
      },
      {
        term: 'interrogate',
        partOfSpeech: 'verb',
        phonetic: '/ɪnˈter.ə.ɡeɪt/',
        definition: 'To examine or question something carefully in order to understand it.',
        contextSentence: 'Doctors cannot take responsibility for decisions they cannot interrogate.'
      },
      {
        term: 'under-represented',
        partOfSpeech: 'adjective',
        phonetic: '/ˌʌn.də.rep.rɪˈzen.tɪd/',
        definition: 'Present in smaller numbers than would be fair or expected.',
        contextSentence: 'Darker skin tones are often severely under-represented.'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–31: Yes / No / Not Given',
        instructions: 'Do the following statements agree with the claims of the writer in the Reading Passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'ai-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: 'Hinton’s prediction failed mainly because the technology was less capable than he expected.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'It misjudged not the capability of the technology but the complexity of the institutions into which it would have to fit.',
            explanation: 'The writer says Hinton misjudged institutions, NOT the capability of the technology (NO).',
            linearThinking: {
              analyzePredict: 'Find the writer’s view on WHY the prediction failed.',
              locateSentence: 'Paragraph A: "It misjudged not the capability of the technology but the complexity of the institutions..."',
              coreIdeaConnection: '"Not X but Y" structure — the writer explicitly rejects X (capability).',
              distractorAnalysis: 'The statement chooses the option the writer rejected.'
            }
          },
          {
            id: 'ai-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: 'AI systems can offer an advantage in consistency over human doctors.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'they apply the same criteria to the thousandth image as to the first.',
            explanation: 'Machines do not tire and apply the same criteria every time — a consistency advantage (YES).'
          },
          {
            id: 'ai-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'AI screening tools are already widely used in regions with few doctors.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'In regions with few trained doctors, such systems could provide screening that would otherwise not exist at all.',
            explanation: '"Could provide" describes a possibility; the writer does not say whether they are already widely used (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Is this current reality or potential?',
              locateSentence: 'Paragraph B: "...such systems could provide screening..."',
              coreIdeaConnection: 'Modal "could" signals possibility, not present widespread use.'
            }
          },
          {
            id: 'ai-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'Errors made by biased AI systems might be accepted more easily than human errors.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'their apparent objectivity could lend authority to errors which would be questioned if they came from a human.',
            explanation: 'The apparent objectivity of machines could make people question their errors less than human errors (YES).'
          },
          {
            id: 'ai-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'The law clearly states that software companies are responsible when AI advice harms patients.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Legal systems have not yet settled the question.',
            explanation: 'The question of responsibility has not yet been settled by legal systems (NO).'
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 32–34: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'ai-q32',
            questionNumber: 32,
            type: 'multiple_choice',
            prompt: 'The pneumonia example in Paragraph C is used to show that',
            options: [
              'A. AI systems are better at detecting pneumonia than other diseases.',
              'B. an algorithm may succeed for reasons unrelated to the medical problem.',
              'C. hospitals should use the same X-ray equipment.',
              'D. doctors often miss small markers on X-rays.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The machine had found a shortcut that happened to work on its training data but had nothing to do with medicine.',
            explanation: 'The algorithm learned hospital markers — a shortcut unrelated to medicine (Option B).',
            linearThinking: {
              analyzePredict: 'Purpose question: what point does the example support?',
              locateSentence: 'Paragraph C: "...found a shortcut that happened to work on its training data but had nothing to do with medicine."',
              coreIdeaConnection: 'Success on training data for non-medical reasons = Option B.',
              paraphrasePairs: [{ passageText: 'had nothing to do with medicine', questionText: 'unrelated to the medical problem' }]
            }
          },
          {
            id: 'ai-q33',
            questionNumber: 33,
            type: 'multiple_choice',
            prompt: 'What is Alex John London’s view of "black box" systems?',
            options: [
              'A. They should be banned until they can explain their decisions.',
              'B. They are acceptable if their accuracy has been rigorously tested.',
              'C. They are more dangerous than traditional treatments.',
              'D. They will soon be replaced by systems that explain themselves.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'What matters is not that a system can explain itself, but that its accuracy has been properly tested.',
            explanation: 'London argues proper testing of accuracy matters more than explanation (Option B).'
          },
          {
            id: 'ai-q34',
            questionNumber: 34,
            type: 'multiple_choice',
            prompt: 'According to Eric Topol, the main benefit of AI could be that it',
            options: [
              'A. reduces the cost of training doctors.',
              'B. replaces doctors in routine diagnosis.',
              'C. allows doctors more time with patients.',
              'D. settles legal questions about responsibility.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'so that they can spend more time actually talking to patients.',
            explanation: 'Topol says AI could free doctors from routine tasks so they can spend more time with patients (Option C).',
            linearThinking: {
              analyzePredict: 'Find Topol’s idea of the "real promise" of AI.',
              locateSentence: 'Paragraph F: "...not to replace doctors but to free them from routine tasks... spend more time actually talking to patients."',
              coreIdeaConnection: 'More time talking to patients = more time with patients.',
              distractorAnalysis: 'B is explicitly rejected: "not to replace doctors".'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 35–37: Summary Completion',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        summaryHeading: 'Limitations of medical AI',
        summaryTemplate: 'An AI system may perform poorly on images taken with different [BLANK_35] or from a different population. If training data come mainly from one ethnic group, the system may show [BLANK_36]; for example, darker skin tones are often under-represented in [BLANK_37] datasets.',
        questions: [
          {
            id: 'ai-q35',
            questionNumber: 35,
            type: 'fill_in_blank',
            prompt: '...images taken with different [35]...',
            correctAnswer: 'equipment',
            acceptableAnswers: ['equipment'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'taken with different equipment or from a different population.',
            explanation: 'Images taken with different equipment can make the system falter.'
          },
          {
            id: 'ai-q36',
            questionNumber: 36,
            type: 'fill_in_blank',
            prompt: '...the system may show [36]...',
            correctAnswer: 'bias',
            acceptableAnswers: ['bias'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Bias is a related concern.',
            explanation: 'Paragraph D introduces bias as the related concern.'
          },
          {
            id: 'ai-q37',
            questionNumber: 37,
            type: 'fill_in_blank',
            prompt: '...under-represented in [37] datasets.',
            correctAnswer: 'dermatology',
            acceptableAnswers: ['dermatology'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Studies of dermatology datasets have found that darker skin tones are often severely under-represented.',
            explanation: 'Dermatology datasets under-represent darker skin tones.'
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 3 (HARD) — Endangered languages
  // ---------------------------------------------------------------------------
  {
    id: 'rd-language-extinction',
    imageUrl: '/images/library/language-extinction.webp',
    imageAlt: 'Bookshelves preserving a rich collection of written language',
    title: 'When a Language Dies',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Linguistics & Culture',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 870,
    takesCount: 1760,
    paragraphs: [
      {
        label: 'A',
        text: 'Of the roughly 7,000 languages spoken today, around 40 percent are considered endangered, and linguists estimate that one disappears approximately every few months. The distribution is strikingly unequal: more than half of the world’s population speaks one of just 23 languages, while thousands of others are kept alive by communities of a few hundred or even a few dozen speakers. When the last fluent speaker of such a language dies, a unique system of thought is lost with them.'
      },
      {
        label: 'B',
        text: 'Languages rarely die because their speakers die. Far more commonly, a community gradually shifts to a more dominant language that offers better access to education, employment and political power. The process often takes three generations: grandparents speak only the old language, parents are bilingual, and children understand the heritage language but answer in the new one. Once children stop acquiring a language at home, its survival becomes precarious regardless of how many adults still speak it.'
      },
      {
        label: 'C',
        text: 'Why should this matter to anyone outside the communities concerned? One answer concerns knowledge. Many small languages encode detailed information about local plants, animals and environments that has never been written down. The Tofa people of Siberia, for example, have words that distinguish reindeer by age, sex, fertility and whether they can be ridden, a vocabulary that reflects centuries of herding experience. When the language goes, much of this practical knowledge is likely to go with it.'
      },
      {
        label: 'D',
        text: 'A second argument is scientific. Linguists seeking to understand the limits of human language — what all languages share and how widely they can differ — depend on as broad a sample as possible. Some features once assumed to be universal have turned out to be absent in particular languages. Guugu Yimithirr, an Aboriginal language of northern Australia, has no words for "left" or "right"; speakers describe locations using compass directions instead, even when referring to objects on a table. Each lost language narrows the evidence on which theories of the human mind can be built.'
      },
      {
        label: 'E',
        text: 'Not everyone accepts that preservation is always desirable. Some economists have argued that a smaller number of shared languages lowers the costs of trade and communication, and that it is not the role of outsiders to decide which language parents should pass on to their children. Linguist Peter Ladefoged warned against assuming that speakers who abandon their language are necessarily victims; in many cases, he suggested, they have made a rational choice about their own futures.'
      },
      {
        label: 'F',
        text: 'Revival, however, is possible where communities want it. Hebrew, which for centuries was used mainly in religious texts, became the everyday language of millions within a few generations. In New Zealand, "language nests" — preschools in which young children are surrounded entirely by Māori — helped reverse a steep decline that began in the twentieth century. Digital tools are now assisting smaller efforts: recordings, online dictionaries and even social media allow scattered speakers to stay in contact. The lesson of these successes is that technology and funding help, but no revival succeeds unless the language is once again spoken to children.'
      }
    ],
    vocabularyList: [
      {
        term: 'precarious',
        partOfSpeech: 'adjective',
        phonetic: '/prɪˈkeə.ri.əs/',
        definition: 'In a dangerous state because not safe or not firmly fixed.',
        contextSentence: 'Its survival becomes precarious regardless of how many adults still speak it.'
      },
      {
        term: 'encode',
        partOfSpeech: 'verb',
        phonetic: '/ɪnˈkəʊd/',
        definition: 'To express or store information in a particular form.',
        contextSentence: 'Many small languages encode detailed information about local plants, animals and environments.'
      },
      {
        term: 'heritage',
        partOfSpeech: 'noun',
        phonetic: '/ˈher.ɪ.tɪdʒ/',
        definition: 'Features belonging to the culture of a society that come from the past.',
        contextSentence: 'Children understand the heritage language but answer in the new one.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 27–31: Matching Headings',
        instructions: 'Choose the correct heading for paragraphs B–F from the list of headings below.',
        optionsPool: [
          { key: 'i', label: 'i. Lessons from languages brought back to life' },
          { key: 'ii', label: 'ii. How a language is gradually abandoned' },
          { key: 'iii', label: 'iii. The case against saving every language' },
          { key: 'iv', label: 'iv. Records of the natural world at risk' },
          { key: 'v', label: 'v. Government policies that ban minority languages' },
          { key: 'vi', label: 'vi. Testing ideas about what all languages share' },
          { key: 'vii', label: 'vii. The first writing systems' }
        ],
        questions: [
          {
            id: 'le-q27',
            questionNumber: 27,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'ii. How a language is gradually abandoned',
            acceptableAnswers: ['ii', 'ii.'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The process often takes three generations',
            explanation: 'Paragraph B describes the three-generation process of language shift.',
            linearThinking: {
              analyzePredict: 'Main idea: the process by which communities shift language.',
              locateSentence: 'Paragraph B: "...a community gradually shifts to a more dominant language... The process often takes three generations."',
              coreIdeaConnection: 'Gradually shifts = gradually abandoned.',
              distractorAnalysis: 'Heading v (government bans) is never mentioned — the shift is voluntary.'
            }
          },
          {
            id: 'le-q28',
            questionNumber: 28,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'iv. Records of the natural world at risk',
            acceptableAnswers: ['iv', 'iv.'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Many small languages encode detailed information about local plants, animals and environments that has never been written down.',
            explanation: 'Paragraph C is about knowledge of plants, animals and environments being lost with languages.'
          },
          {
            id: 'le-q29',
            questionNumber: 29,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'vi. Testing ideas about what all languages share',
            acceptableAnswers: ['vi', 'vi.'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Some features once assumed to be universal have turned out to be absent in particular languages.',
            explanation: 'Paragraph D explains that linguists need many languages to test which features are universal.'
          },
          {
            id: 'le-q30',
            questionNumber: 30,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'iii. The case against saving every language',
            acceptableAnswers: ['iii', 'iii.'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Not everyone accepts that preservation is always desirable.',
            explanation: 'Paragraph E presents arguments against always preserving languages.'
          },
          {
            id: 'le-q31',
            questionNumber: 31,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'i. Lessons from languages brought back to life',
            acceptableAnswers: ['i', 'i.'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The lesson of these successes is that technology and funding help, but no revival succeeds unless the language is once again spoken to children.',
            explanation: 'Paragraph F describes revivals (Hebrew, Māori) and the lesson learned from them.'
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 32–35: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'le-q32',
            questionNumber: 32,
            type: 'multiple_choice',
            prompt: 'According to Paragraph B, a language is most at risk when',
            options: [
              'A. its adult speakers move to cities.',
              'B. children no longer learn it at home.',
              'C. it is not used in schools.',
              'D. its speakers are fewer than one hundred.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Once children stop acquiring a language at home, its survival becomes precarious regardless of how many adults still speak it.',
            explanation: 'Survival becomes precarious once children stop acquiring the language at home (Option B).',
            linearThinking: {
              analyzePredict: 'Find the condition that makes survival precarious.',
              locateSentence: 'Paragraph B: "Once children stop acquiring a language at home, its survival becomes precarious..."',
              coreIdeaConnection: 'Stop acquiring at home = no longer learn it at home.',
              distractorAnalysis: 'D is a trap: the text says "regardless of how many adults still speak it".'
            }
          },
          {
            id: 'le-q33',
            questionNumber: 33,
            type: 'multiple_choice',
            prompt: 'The writer mentions the Tofa language in order to illustrate',
            options: [
              'A. how quickly small languages can disappear.',
              'B. the difficulty of learning herding vocabulary.',
              'C. specialised knowledge contained in a language.',
              'D. the influence of Russian on Siberian languages.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'a vocabulary that reflects centuries of herding experience.',
            explanation: 'Tofa’s detailed reindeer vocabulary illustrates specialised knowledge encoded in a language (Option C).'
          },
          {
            id: 'le-q34',
            questionNumber: 34,
            type: 'multiple_choice',
            prompt: 'What is unusual about Guugu Yimithirr?',
            options: [
              'A. It has no written form.',
              'B. Its speakers use compass directions rather than "left" and "right".',
              'C. It has more words for directions than any other language.',
              'D. It is spoken by only a few dozen people.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Guugu Yimithirr, an Aboriginal language of northern Australia, has no words for "left" or "right"; speakers describe locations using compass directions instead',
            explanation: 'Speakers use compass directions instead of left and right (Option B).'
          },
          {
            id: 'le-q35',
            questionNumber: 35,
            type: 'multiple_choice',
            prompt: 'Peter Ladefoged suggested that people who stop speaking their language',
            options: [
              'A. are usually forced to do so by governments.',
              'B. later regret their decision.',
              'C. may have made a sensible decision.',
              'D. should be helped by outside experts.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'in many cases, he suggested, they have made a rational choice about their own futures.',
            explanation: 'Ladefoged said they often made a rational choice (Option C).',
            linearThinking: {
              analyzePredict: 'Find Ladefoged’s view on speakers who abandon their language.',
              locateSentence: 'Paragraph E: "...they have made a rational choice about their own futures."',
              coreIdeaConnection: 'Rational choice = sensible decision.',
              paraphrasePairs: [{ passageText: 'rational choice', questionText: 'sensible decision' }]
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 36–38: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
        summaryHeading: 'Reviving a language',
        summaryTemplate: 'Hebrew had for centuries been used mostly in [BLANK_36] before becoming an everyday language again. In New Zealand, preschools called [BLANK_37] immerse young children in Māori. Although technology and [BLANK_38] are helpful, a revival only works if the language is spoken to children.',
        questions: [
          {
            id: 'le-q36',
            questionNumber: 36,
            type: 'fill_in_blank',
            prompt: '...used mostly in [36]...',
            correctAnswer: 'religious texts',
            acceptableAnswers: ['religious texts'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Hebrew, which for centuries was used mainly in religious texts',
            explanation: 'Hebrew was used mainly in religious texts.'
          },
          {
            id: 'le-q37',
            questionNumber: 37,
            type: 'fill_in_blank',
            prompt: '...preschools called [37]...',
            correctAnswer: 'language nests',
            acceptableAnswers: ['language nests'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: '"language nests" — preschools in which young children are surrounded entirely by Māori',
            explanation: 'The preschools are called "language nests".'
          },
          {
            id: 'le-q38',
            questionNumber: 38,
            type: 'fill_in_blank',
            prompt: 'Although technology and [38] are helpful...',
            correctAnswer: 'funding',
            acceptableAnswers: ['funding'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'technology and funding help',
            explanation: 'Technology and funding help, but children must hear the language.'
          }
        ]
      }
    ]
  }
];
