import { ReadingPassage } from '@/types/reading';

// Passages split out of moreReading.ts (vertical farming, AI in medicine, language extinction).
export const MORE_READING_PASSAGES_4: ReadingPassage[] = [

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
    wordCount: 881,
    takesCount: 1980,
    paragraphs: [
      {
        label: 'A',
        text: "By 2050, the world's population is expected to approach ten billion, and roughly two thirds of those people will live in cities. Feeding them with conventional agriculture would require an area of new farmland comparable in size to Brazil. It was a calculation of this kind that led Dickson Despommier, then a professor of public health at Columbia University, to promote a radical alternative in the late 1990s: growing crops indoors, in tall buildings fitted with layer upon layer of plants. His students' early designs were widely dismissed as science fiction, yet the idea took hold, and by the 2010s investors were describing indoor agriculture as the future of food. The proposition was simple: if cities cannot expand outwards, they might farm upwards."
      },
      {
        label: 'B',
        text: "Most vertical farms dispense with soil altogether. In hydroponic systems, roots rest in a nutrient-rich solution of water; in aeroponic systems they hang in the air and are misted at intervals. Light is supplied by light-emitting diodes tuned to the red and blue wavelengths that plants absorb most efficiently, while temperature, humidity, carbon dioxide and nutrients are regulated by computer. Because the environment is artificial, crops can be harvested every week of the year, irrespective of the weather outside. The approach also borrows from the greenhouse industry of the Netherlands and from the 'plant factories' that have operated in Japan since the 1980s, though neither of those systems stacked crops as densely as the newer designs."
      },
      {
        label: 'C',
        text: "Supporters cite figures that appear compelling. Water use can be up to 95 per cent lower than in field agriculture, since the same water is recirculated through a closed loop. Because the growing areas are sealed, insects find it difficult to enter, and chemical sprays are seldom required. Yields per hectare can be ten to twenty times those of an open field, and because a farm can sit inside a city, lettuce may travel from harvest to supermarket shelf in hours rather than days, reducing both transport emissions and spoilage. For investors in search of a rapidly growing market, such numbers were difficult to ignore."
      },
      {
        label: 'D',
        text: "The difficulty is energy. Sunlight is free; electric light is not. A study by Priya Raman, an engineer at the Institute for Controlled Environment Agriculture in Delft, calculated that a kilogram of indoor lettuce could be responsible for several times more carbon emissions than the same quantity grown in a field, unless the power came from renewable sources. The problem is not only environmental. Lighting and cooling together account for the largest share of a vertical farm's operating costs, and those costs are unusually sensitive to the price of electricity. Investors who had been attracted by the promise of year-round production discovered that the business model depended on assumptions about energy prices that were rarely stated in their promotional material."
      },
      {
        label: 'E',
        text: "There is also the question of what can be grown. Leafy greens and herbs are close to ideal: they grow quickly, remain compact and command relatively high prices. Staple cereals are another matter. According to Marcus Reilly, an agricultural economist at the University of East Anglia, the electricity needed to illuminate a single loaf's worth of wheat would cost more than the loaf itself, which makes such crops economically unrealistic for the foreseeable future. Wheat also grows tall and heavy, so stacking it would require stronger structures than those used for salad. Rice, which requires flooded fields, is harder still. Fruit and vegetables that depend on insects or wind for pollination present a further obstacle, because pollinating them by hand inside a sealed building is laborious and expensive."
      },
      {
        label: 'F',
        text: "The sector's difficulties have been financial as much as biological. Rising electricity prices in 2022 pushed several well-funded companies into bankruptcy, among them firms that had raised hundreds of millions of dollars from venture capital. Investment came overwhelmingly from private venture capital rather than from governments. Analysts noted a familiar pattern: ambitious projections of rapid expansion, followed by delays, cost overruns and, in some cases, allegations that yields had been exaggerated. Few of the failures could be attributed to a single technical flaw. Rather, the companies had built factories at a scale that assumed demand, and prices, that did not yet exist. Consolidation has since produced a smaller number of operators, most of them focused on a narrow range of high-value crops. Even so, the sector retains powerful advocates, who point out that the failures were concentrated among firms pursuing scale rather than efficiency."
      },
      {
        label: 'G',
        text: "Few specialists therefore expect vertical farms to replace traditional agriculture. A more realistic role is as a complement to it, supplying fresh produce to cities, to regions with poor soil or little water, and even, according to space agencies, to future crews on long missions to Mars. Some governments have begun to treat the technology as an instrument of policy: Singapore has incorporated indoor farms into a national strategy for food security, with the aim of producing a substantial share of its own vegetables by 2030. Whether such schemes can survive without subsidy remains disputed. As LED efficiency improves and renewable energy becomes cheaper, the economics may shift, but for now the vertical farm is best understood as a promising specialist rather than a universal solution. The most plausible outcome is a patchwork: high-value crops grown indoors in wealthy cities, and conventional farming everywhere else."
      }
    ],
    vocabularyList: [
      {
        term: 'dispense with',
        partOfSpeech: 'phrasal verb',
        phonetic: '/dɪˈspens wɪð/',
        definition: 'To manage without something that is usually needed or used.',
        contextSentence: 'Most vertical farms dispense with soil altogether.'
      },
      {
        term: 'recirculate',
        partOfSpeech: 'verb',
        phonetic: '/ˌriːˈsɜː.kjə.leɪt/',
        definition: 'To send a substance through a system again so that it can be reused.',
        contextSentence: 'the same water is recirculated through a closed loop'
      },
      {
        term: 'spoilage',
        partOfSpeech: 'noun',
        phonetic: '/ˈspɔɪ.lɪdʒ/',
        definition: 'The process by which food becomes unfit to eat.',
        contextSentence: 'reducing both transport emissions and spoilage'
      },
      {
        term: 'compelling',
        partOfSpeech: 'adjective',
        phonetic: '/kəmˈpel.ɪŋ/',
        definition: 'So convincing that it makes you believe or accept something.',
        contextSentence: 'Supporters cite figures that appear compelling.'
      },
      {
        term: 'consolidation',
        partOfSpeech: 'noun',
        phonetic: '/kənˌsɒl.ɪˈdeɪ.ʃən/',
        definition: 'The process of combining several companies or organisations into fewer, larger ones.',
        contextSentence: 'Consolidation has since produced a smaller number of operators'
      },
      {
        term: 'subsidy',
        partOfSpeech: 'noun',
        phonetic: '/ˈsʌb.sə.di/',
        definition: 'Money paid by a government to reduce the cost of a service or product.',
        contextSentence: 'Whether such schemes can survive without subsidy remains disputed.'
      },
      {
        term: 'laborious',
        partOfSpeech: 'adjective',
        phonetic: '/ləˈbɔː.ri.əs/',
        definition: 'Needing a lot of time and effort.',
        contextSentence: 'pollinating them by hand inside a sealed building is laborious and expensive'
      },
      {
        term: 'patchwork',
        partOfSpeech: 'noun',
        phonetic: '/ˈpætʃ.wɜːk/',
        definition: 'A collection of different things mixed together without a single pattern.',
        contextSentence: 'The most plausible outcome is a patchwork'
      }
    ],
    questionGroups: [
      {
        type: 'matching_information',
        groupTitle: 'Questions 14–17: Matching Information',
        instructions: 'Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G, in boxes 14–17 on your answer sheet.',
        note: 'You may use any letter more than once.',
        questions: [
          {
            id: 'vf-q14',
            questionNumber: 14,
            type: 'matching_information',
            prompt: 'a comparison between the productivity of indoor farms and that of conventional fields',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Yields per hectare can be ten to twenty times those of an open field',
            explanation: 'Paragraph C states that yields per hectare indoors can be ten to twenty times those of an open field, which is a direct comparison of productivity.',
            linearThinking: {
              analyzePredict: 'Look for a paragraph that quantifies output per unit of land and compares it with field farming.',
              locateSentence: 'Paragraph C: "Yields per hectare can be ten to twenty times those of an open field..."',
              coreIdeaConnection: 'Productivity per hectare = yield per hectare; conventional fields = an open field.',
              paraphrasePairs: [
                { passageText: 'Yields per hectare can be ten to twenty times those of an open field', questionText: 'productivity of indoor farms and that of conventional fields' }
              ],
              distractorAnalysis: 'Paragraph A discusses the area of land needed globally, not productivity per hectare, so A is a trap.'
            }
          },
          {
            id: 'vf-q15',
            questionNumber: 15,
            type: 'matching_information',
            prompt: 'an explanation of why cereals are unsuitable for indoor cultivation',
            correctAnswer: 'E',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: "the electricity needed to illuminate a single loaf's worth of wheat would cost more than the loaf itself",
            explanation: 'Paragraph E explains that lighting wheat indoors costs more than the bread it would produce, making cereals economically unrealistic.',
            linearThinking: {
              analyzePredict: 'Scan for a crop category that is rejected and a reason given for the rejection.',
              locateSentence: 'Paragraph E: "Staple cereals are another matter... the electricity needed to illuminate a single loaf\'s worth of wheat..."',
              coreIdeaConnection: 'Cereals = staple cereals such as wheat and rice; unsuitable = economically unrealistic.',
              paraphrasePairs: [
                { passageText: 'economically unrealistic for the foreseeable future', questionText: 'unsuitable for indoor cultivation' }
              ],
              distractorAnalysis: 'Paragraph B mentions LEDs and controlled conditions but deals with technology generally, not with a crop category.'
            }
          },
          {
            id: 'vf-q16',
            questionNumber: 16,
            type: 'matching_information',
            prompt: 'a reference to businesses that collapsed when energy became more expensive',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Rising electricity prices in 2022 pushed several well-funded companies into bankruptcy',
            explanation: 'Paragraph F reports that rising electricity prices in 2022 pushed several well-funded companies into bankruptcy, which is a business collapse caused by energy costs.',
            linearThinking: {
              analyzePredict: 'Find a paragraph linking a rise in energy prices with business failure.',
              locateSentence: 'Paragraph F: "Rising electricity prices in 2022 pushed several well-funded companies into bankruptcy..."',
              coreIdeaConnection: 'Companies = businesses; bankruptcy = collapsed; rising electricity prices = energy became more expensive.',
              paraphrasePairs: [
                { passageText: 'Rising electricity prices', questionText: 'energy became more expensive' },
                { passageText: 'pushed several well-funded companies into bankruptcy', questionText: 'businesses that collapsed' }
              ],
              distractorAnalysis: 'Paragraph D discusses the cost of energy in general but does not mention any company failing.'
            }
          },
          {
            id: 'vf-q17',
            questionNumber: 17,
            type: 'matching_information',
            prompt: 'an example of a government using indoor farming as part of a national food policy',
            correctAnswer: 'G',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Singapore has incorporated indoor farms into a national strategy for food security',
            explanation: 'Paragraph G gives Singapore as an example of a state that has built indoor farms into a national strategy for food security.',
            linearThinking: {
              analyzePredict: 'Look for a named country and a policy objective such as food security.',
              locateSentence: 'Paragraph G: "Singapore has incorporated indoor farms into a national strategy for food security..."',
              coreIdeaConnection: 'National strategy for food security = national food policy; Singapore = a government.',
              paraphrasePairs: [
                { passageText: 'a national strategy for food security', questionText: 'a national food policy' }
              ],
              distractorAnalysis: 'Paragraph G also mentions space agencies and Mars, but these are not governments or food policy.'
            }
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 18–22: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? In boxes 18–22 on your answer sheet, write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'vf-q18',
            questionNumber: 18,
            type: 'true_false_not_given',
            prompt: 'Vertical farms can use far less water than field agriculture because the water is recirculated.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Water use can be up to 95 per cent lower than in field agriculture, since the same water is recirculated through a closed loop.',
            explanation: 'The passage says water use can be up to 95 per cent lower "since the same water is recirculated through a closed loop", which matches both the claim and its cause (TRUE).',
            linearThinking: {
              analyzePredict: 'Check both parts of the statement: the water saving and the reason given for it.',
              locateSentence: 'Paragraph C: "Water use can be up to 95 per cent lower than in field agriculture, since the same water is recirculated through a closed loop."',
              coreIdeaConnection: 'Up to 95 per cent lower = far less; "since" introduces exactly the reason in the statement.',
              paraphrasePairs: [
                { passageText: 'the same water is recirculated through a closed loop', questionText: 'the water is recirculated' }
              ],
              distractorAnalysis: 'The 95 per cent figure is a maximum, not a guarantee, but the statement says "can use", which preserves that qualification.'
            }
          },
          {
            id: 'vf-q19',
            questionNumber: 19,
            type: 'true_false_not_given',
            prompt: 'Chemical pesticides are never used in vertical farms.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'chemical sprays are seldom required',
            explanation: '"Seldom required" means they are rarely needed, not that they are never used; the absolute "never" contradicts the passage (FALSE).',
            linearThinking: {
              analyzePredict: 'Watch for absolute words such as "never" in the statement.',
              locateSentence: 'Paragraph C: "...insects find it difficult to enter, and chemical sprays are seldom required."',
              coreIdeaConnection: 'Seldom = rarely, which is weaker than never.',
              paraphrasePairs: [
                { passageText: 'chemical sprays are seldom required', questionText: 'Chemical pesticides are never used' }
              ],
              distractorAnalysis: 'The sealed building reduces the need for sprays but does not eliminate it entirely.'
            }
          },
          {
            id: 'vf-q20',
            questionNumber: 20,
            type: 'true_false_not_given',
            prompt: 'Indoor lettuce always has a larger carbon footprint than lettuce grown in a field.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'could be responsible for several times more carbon emissions than the same quantity grown in a field, unless the power came from renewable sources',
            explanation: 'The study says indoor lettuce could produce more emissions "unless the power came from renewable sources", so the unconditional "always" is wrong (FALSE).',
            linearThinking: {
              analyzePredict: 'Check whether the comparison in the text is conditional or unconditional.',
              locateSentence: 'Paragraph D: "...several times more carbon emissions... unless the power came from renewable sources."',
              coreIdeaConnection: 'The "unless" clause creates an exception, which contradicts "always".',
              paraphrasePairs: [
                { passageText: 'unless the power came from renewable sources', questionText: 'always has a larger carbon footprint' }
              ],
              distractorAnalysis: '"Could be" also signals possibility rather than certainty, reinforcing that the statement overgeneralises.'
            }
          },
          {
            id: 'vf-q21',
            questionNumber: 21,
            type: 'true_false_not_given',
            prompt: 'Consumers are willing to pay more for vegetables grown indoors.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'they grow quickly, remain compact and command relatively high prices',
            explanation: 'The passage says leafy greens command relatively high prices, but it says nothing about consumers\' willingness to pay more for indoor produce specifically (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Look for information about consumer preferences or willingness to pay.',
              locateSentence: 'Paragraph E mentions that leafy greens "command relatively high prices" but gives no evidence about shoppers\' attitudes.',
              coreIdeaConnection: 'High prices are a market outcome, not proof of what consumers are willing to pay for indoor produce.',
              paraphrasePairs: [
                { passageText: 'command relatively high prices', questionText: 'Consumers are willing to pay more' }
              ],
              distractorAnalysis: 'Paragraph C mentions investors finding the numbers attractive, which is about investment, not consumer behaviour.'
            }
          },
          {
            id: 'vf-q22',
            questionNumber: 22,
            type: 'true_false_not_given',
            prompt: 'The companies that failed had attracted substantial private investment.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'among them firms that had raised hundreds of millions of dollars from venture capital',
            explanation: 'The passage identifies the failed companies as firms that had raised hundreds of millions of dollars from venture capital, which is substantial private investment (TRUE).',
            linearThinking: {
              analyzePredict: 'Find the description of the companies that went bankrupt.',
              locateSentence: 'Paragraph F: "...among them firms that had raised hundreds of millions of dollars from venture capital."',
              coreIdeaConnection: 'Venture capital = private investment; hundreds of millions of dollars = substantial.',
              paraphrasePairs: [
                { passageText: 'had raised hundreds of millions of dollars from venture capital', questionText: 'had attracted substantial private investment' }
              ],
              distractorAnalysis: 'The next sentence contrasts this with government funding, but that does not weaken the claim about private money.'
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 23–26: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 23–26 on your answer sheet.',
        summaryHeading: 'The costs and the future of vertical farming',
        summaryTemplate: 'A kilogram of indoor lettuce may generate more carbon emissions than field-grown lettuce unless its electricity comes from [BLANK_23]. Staple cereals such as wheat remain uneconomic because the [BLANK_24] needed to grow them indoors would cost more than the crop is worth. Several companies went bankrupt when [BLANK_25] rose sharply. Most specialists therefore see vertical farming as a [BLANK_26] to conventional agriculture rather than a replacement.',
        questions: [
          {
            id: 'vf-q23',
            questionNumber: 23,
            type: 'fill_in_blank',
            prompt: '...unless its electricity comes from [23].',
            correctAnswer: 'renewable sources',
            acceptableAnswers: ['renewable sources'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'unless the power came from renewable sources',
            explanation: 'The comparison only holds unless the power comes from renewable sources; "power" is paraphrased as "electricity" in the summary.',
            linearThinking: {
              analyzePredict: 'Locate the exception attached to the carbon-emissions comparison.',
              locateSentence: 'Paragraph D: "...unless the power came from renewable sources."',
              coreIdeaConnection: 'Power = electricity; renewable sources is copied directly.',
              paraphrasePairs: [
                { passageText: 'the power', questionText: 'its electricity' }
              ],
              distractorAnalysis: 'The answer is two words; a single word such as "renewables" is tempting but is not the exact phrase used in the passage.'
            }
          },
          {
            id: 'vf-q24',
            questionNumber: 24,
            type: 'fill_in_blank',
            prompt: '...because the [24] needed to grow them indoors would cost more than the crop is worth.',
            correctAnswer: 'electricity',
            acceptableAnswers: ['electricity'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: "the electricity needed to illuminate a single loaf's worth of wheat would cost more than the loaf itself",
            explanation: 'The economist argues that the electricity needed to illuminate wheat costs more than the loaf, making cereals uneconomic.',
            linearThinking: {
              analyzePredict: 'Find the input whose cost makes indoor wheat uneconomic.',
              locateSentence: 'Paragraph E: "the electricity needed to illuminate a single loaf\'s worth of wheat would cost more than the loaf itself"',
              coreIdeaConnection: 'Illuminate = grow indoors with light; cost more than the loaf = cost more than the crop is worth.',
              paraphrasePairs: [
                { passageText: 'illuminate', questionText: 'grow them indoors' }
              ],
              distractorAnalysis: 'Water and nutrients are also inputs, but the passage specifically blames the cost of electricity.'
            }
          },
          {
            id: 'vf-q25',
            questionNumber: 25,
            type: 'fill_in_blank',
            prompt: 'Several companies went bankrupt when [25] rose sharply.',
            correctAnswer: 'electricity prices',
            acceptableAnswers: ['electricity prices'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Rising electricity prices in 2022 pushed several well-funded companies into bankruptcy',
            explanation: 'Rising electricity prices in 2022 pushed several well-funded companies into bankruptcy.',
            linearThinking: {
              analyzePredict: 'Look for the external change that triggered the bankruptcies.',
              locateSentence: 'Paragraph F: "Rising electricity prices in 2022 pushed several well-funded companies into bankruptcy..."',
              coreIdeaConnection: 'Rising = rose sharply; electricity prices is a two-word phrase copied verbatim.',
              paraphrasePairs: [
                { passageText: 'Rising electricity prices', questionText: 'when electricity prices rose sharply' }
              ],
              distractorAnalysis: 'The sentence also mentions venture capital, but investment is not what rose sharply.'
            }
          },
          {
            id: 'vf-q26',
            questionNumber: 26,
            type: 'fill_in_blank',
            prompt: 'Most specialists therefore see vertical farming as a [26] to conventional agriculture...',
            correctAnswer: 'complement',
            acceptableAnswers: ['complement'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'A more realistic role is as a complement to it',
            explanation: 'The passage describes vertical farming as a complement to conventional agriculture rather than a replacement.',
            linearThinking: {
              analyzePredict: 'Find the word that describes the relationship between vertical farms and traditional agriculture.',
              locateSentence: 'Paragraph G: "A more realistic role is as a complement to it..."',
              coreIdeaConnection: '"It" refers to traditional agriculture; complement contrasts with replacement in the next clause.',
              paraphrasePairs: [
                { passageText: 'a complement to it', questionText: 'a complement to conventional agriculture' }
              ],
              distractorAnalysis: '"Complement" is often confused with "compliment"; only complement fits the meaning of adding to something.'
            }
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
    wordCount: 1017,
    takesCount: 3120,
    isFeatured: true,
    paragraphs: [
      {
        label: 'A',
        text: "In 2016 the computer scientist Geoffrey Hinton made a provocative suggestion: hospitals should stop training radiologists, because within five years machine-learning systems would read medical scans better than humans. A decade later the number of radiologists has not fallen; if anything, demand has risen. It is tempting to conclude that Hinton was simply wrong. A more careful reading suggests something different. His forecast misjudged not the capability of the systems but the complexity of the institutions into which they would have to fit, and it is in those institutions — professional routines, legal liability, patterns of training and payment — that the real obstacles now lie. It is also tempting to blame the slow uptake on conservatism among clinicians, but that explanation is too comfortable: the obstacles are structural, and they will not be removed by persuading doctors to trust the software."
      },
      {
        label: 'B',
        text: "The technical achievements are nevertheless genuine. Algorithms trained on hundreds of thousands of labelled images can identify certain skin cancers, diabetic eye disease and some lung tumours with an accuracy comparable to that of experienced specialists. In a large screening trial, one system detected diabetic retinopathy with a sensitivity of 87 per cent, against 81 per cent for human graders. Crucially, such systems do not tire at the end of a long shift, and they apply the same criteria to the thousandth image as to the first. In regions with few trained doctors, they could provide screening that would otherwise not exist at all."
      },
      {
        label: 'C',
        text: "The difficulty begins outside the laboratory. A system that performs brilliantly on the data it was trained on may falter when confronted with images from a different hospital, taken with different equipment or drawn from a different population. In one widely discussed case, an algorithm designed to detect pneumonia appeared to be learning not from the lungs but from small markers that indicated which hospital an X-ray had come from — information that happened to predict the diagnosis in its training data and had nothing to do with medicine. A review of published studies found that only a small minority had tested their systems on data from more than one hospital. The result is a literature full of impressive results whose reliability elsewhere is largely unknown."
      },
      {
        label: 'D',
        text: "Bias is a related concern. If the images used to train a system come mainly from one ethnic group, its performance on others may be poorer; studies of dermatology datasets have found that darker skin tones are often severely under-represented. The same problem has been documented outside radiology, in devices calibrated mainly on light-skinned volunteers. For Daniel Osei, a public-health researcher who studies screening programmes, the danger is not merely that such systems will be less useful for some patients, but that their apparent objectivity will lend authority to errors that would be questioned if they came from a human. A number, he observes, is often treated as though it were neutral."
      },
      {
        label: 'E',
        text: "Then there is the problem of explanation. Many of the most powerful systems are, in the phrase usually employed, black boxes: they produce an answer without being able to say why. For the ethicist Alex John London, this is less troubling than it first appears. Medicine, he argues, has long used treatments whose mechanisms were imperfectly understood, provided that they had been shown to work in rigorous trials; what matters is not that a system can explain itself but that its accuracy has been properly established. Others are unpersuaded. Sofia Lindqvist, a philosopher of science, replies that the analogy is flawed, because a drug does not normally change its behaviour once it is licensed, whereas a machine-learning system may encounter a population unlike the one on which it was trained. If clinicians cannot inspect its reasoning, they may not notice that it has begun to fail. Accountability, she adds, presupposes intelligibility: a clinician cannot answer for a decision that neither he nor the machine can explain."
      },
      {
        label: 'F',
        text: "The writer's own view is that London is right about the past and wrong about the future. The history of medicine does indeed contain many effective treatments whose workings were obscure, but those treatments were fixed objects: their effects could be studied, replicated and, when necessary, withdrawn. A diagnostic algorithm is closer to a moving target, since it may be updated, fine-tuned on local data or subtly altered by changes in hospital practice. What is required is therefore not only proof of accuracy before approval but continuous monitoring afterwards, of a kind that few regulators are equipped to conduct."
      },
      {
        label: 'G',
        text: "Responsibility may prove to be the decisive issue. If a doctor follows an algorithm's advice and a patient is harmed, who is at fault — the doctor, the hospital or the software company? Legal systems have not settled the question, and existing rules were designed for drugs and devices rather than for software that is revised continuously. Nor is the answer purely legal. A clinician who overrides a system that is usually right bears a heavy burden if the patient suffers; one who defers to it shares the blame if it errs. The physician and writer Eric Topol has suggested that the real promise of AI is not to replace doctors but to free them from routine tasks, such as writing notes, so that they can spend more time talking to patients. That may be its most valuable contribution; it is also the one least likely to be captured in a clinical trial."
      },
      {
        label: 'H',
        text: "Automation bias deserves more attention than it usually receives. Studies of computer-aided detection in mammography found that radiologists assisted by software did not improve their performance, and in some settings did slightly worse, because they became less inclined to disagree with the machine. The lesson is not that the technology is worthless but that its value depends on the habits of the people using it. The decisive question, then, is not whether machines can diagnose but whether institutions can be redesigned to use them honestly. On present evidence, the greatest danger is not that doctors will be replaced by algorithms; it is that they will stop exercising the judgement that makes their expertise worth having."
      }
    ],
    vocabularyList: [
      {
        term: 'provocative',
        partOfSpeech: 'adjective',
        phonetic: '/prəˈvɒk.ə.tɪv/',
        definition: 'Intended to cause a strong reaction, especially disagreement.',
        contextSentence: 'the computer scientist Geoffrey Hinton made a provocative suggestion'
      },
      {
        term: 'falter',
        partOfSpeech: 'verb',
        phonetic: '/ˈfɒl.tər/',
        definition: 'To lose strength or effectiveness; to stop working well.',
        contextSentence: 'may falter when confronted with images from a different hospital'
      },
      {
        term: 'liability',
        partOfSpeech: 'noun',
        phonetic: '/ˌlaɪ.əˈbɪl.ə.ti/',
        definition: 'Legal responsibility for something, especially for damage or harm.',
        contextSentence: 'professional routines, legal liability, patterns of training and payment'
      },
      {
        term: 'under-represented',
        partOfSpeech: 'adjective',
        phonetic: '/ˌʌn.də.rep.rɪˈzen.tɪd/',
        definition: 'Present in smaller numbers than would be fair or expected.',
        contextSentence: 'darker skin tones are often severely under-represented'
      },
      {
        term: 'presuppose',
        partOfSpeech: 'verb',
        phonetic: '/ˌpriː.səˈpəʊz/',
        definition: 'To depend on something being true or existing first.',
        contextSentence: 'Accountability, she adds, presupposes intelligibility'
      },
      {
        term: 'intelligibility',
        partOfSpeech: 'noun',
        phonetic: '/ɪnˌtel.ɪ.dʒəˈbɪl.ə.ti/',
        definition: 'The quality of being possible to understand.',
        contextSentence: 'Accountability, she adds, presupposes intelligibility'
      },
      {
        term: 'defer to',
        partOfSpeech: 'phrasal verb',
        phonetic: '/dɪˈfɜː tuː/',
        definition: 'To accept the authority or judgement of someone or something else.',
        contextSentence: 'one who defers to it shares the blame if it errs'
      },
      {
        term: 'automation bias',
        partOfSpeech: 'noun phrase',
        phonetic: '/ˌɔː.təˈmeɪ.ʃən ˈbaɪ.əs/',
        definition: 'The tendency to trust the output of an automated system too readily.',
        contextSentence: 'Automation bias deserves more attention than it usually receives.'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–32: Yes / No / Not Given',
        instructions: 'Do the following statements agree with the claims of the writer in the Reading Passage? In boxes 27–32 on your answer sheet, write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'ai-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: "Hinton's forecast failed mainly because the technology proved less capable than he had assumed.",
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'His forecast misjudged not the capability of the systems but the complexity of the institutions into which they would have to fit',
            explanation: 'The writer explicitly says the forecast misjudged institutions, NOT capability; the statement attributes the failure to precisely the factor the writer rejects (NO).',
            linearThinking: {
              analyzePredict: 'Look for the writer\'s explanation of why Hinton was wrong.',
              locateSentence: 'Paragraph A: "His forecast misjudged not the capability of the systems but the complexity of the institutions..."',
              coreIdeaConnection: 'The "not X but Y" construction rules out capability as the cause.',
              paraphrasePairs: [
                { passageText: 'not the capability of the systems but the complexity of the institutions', questionText: 'failed mainly because the technology proved less capable' }
              ],
              distractorAnalysis: 'The statement uses "less capable" because the text discusses capability, but the writer denies that capability was the problem.'
            }
          },
          {
            id: 'ai-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: "The writer identifies clinicians' distrust of computers as the main reason for the slow adoption of medical AI.",
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'It is also tempting to blame the slow uptake on conservatism among clinicians, but that explanation is too comfortable',
            explanation: 'The writer calls the clinicians\' reluctance explanation "too comfortable" and insists the obstacles are structural, so it is not the main reason (NO).',
            linearThinking: {
              analyzePredict: 'Find the writer\'s verdict on the popular explanation that doctors resist new technology.',
              locateSentence: 'Paragraph A: "...tempting to blame the slow uptake on conservatism among clinicians, but that explanation is too comfortable..."',
              coreIdeaConnection: 'Distrust = conservatism; the writer rejects this as the real explanation.',
              paraphrasePairs: [
                { passageText: 'the slow uptake', questionText: 'the slow adoption' },
                { passageText: 'conservatism among clinicians', questionText: 'clinicians\' distrust of computers' }
              ],
              distractorAnalysis: 'The sentence acknowledges the explanation is tempting, which may attract a YES, but the concession is immediately overturned by "but".'
            }
          },
          {
            id: 'ai-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'The shortage of radiologists is the strongest argument in favour of adopting AI.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'the number of radiologists has not fallen; if anything, demand has risen',
            explanation: 'The passage notes rising demand for radiologists but never ranks the arguments for AI or calls any of them the strongest (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Search for an explicit comparison or ranking of reasons to adopt AI.',
              locateSentence: 'Paragraph A records that demand for radiologists has risen, but no ranking of arguments follows.',
              coreIdeaConnection: 'Mentioning radiologist numbers is not the same as claiming that shortage is the strongest argument.',
              paraphrasePairs: [
                { passageText: 'the number of radiologists has not fallen; if anything, demand has risen', questionText: 'The shortage of radiologists is the strongest argument' }
              ],
              distractorAnalysis: 'Paragraph B discusses screening where doctors are scarce, which may tempt readers to infer the claim, but no comparison with other arguments is made.'
            }
          },
          {
            id: 'ai-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'Machine-learning systems apply identical standards to every image they assess.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'they apply the same criteria to the thousandth image as to the first',
            explanation: 'The writer states that the systems apply the same criteria to the thousandth image as to the first, which is exactly consistency of standards (YES).',
            linearThinking: {
              analyzePredict: 'Find a claim about consistency or reliability over time.',
              locateSentence: 'Paragraph B: "...they apply the same criteria to the thousandth image as to the first."',
              coreIdeaConnection: 'Same criteria = identical standards; thousandth image as to the first = every image.',
              paraphrasePairs: [
                { passageText: 'the same criteria', questionText: 'identical standards' }
              ],
              distractorAnalysis: 'The human graders in the trial are not described as inconsistent, so the statement concerns machines only.'
            }
          },
          {
            id: 'ai-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'AI diagnostic tools are now widely used in countries with few trained doctors.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'In regions with few trained doctors, they could provide screening that would otherwise not exist at all.',
            explanation: 'The passage says such systems "could provide" screening, which describes a possibility, not current widespread use (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Distinguish between a possibility and a description of present practice.',
              locateSentence: 'Paragraph B: "...they could provide screening that would otherwise not exist at all."',
              coreIdeaConnection: 'The modal "could" signals potential, not actual deployment.',
              paraphrasePairs: [
                { passageText: 'they could provide screening that would otherwise not exist at all', questionText: 'AI diagnostic tools are now widely used' }
              ],
              distractorAnalysis: 'The nearby words "regions with few trained doctors" make the statement look familiar, but no claim is made about how widely the tools are used.'
            }
          },
          {
            id: 'ai-q32',
            questionNumber: 32,
            type: 'yes_no_not_given',
            prompt: 'An algorithm that performs well in one hospital may perform less well in another.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'A system that performs brilliantly on the data it was trained on may falter when confronted with images from a different hospital, taken with different equipment or drawn from a different population.',
            explanation: 'The passage says a system that performs brilliantly may falter with images from a different hospital, which supports the statement (YES).',
            linearThinking: {
              analyzePredict: 'Look for a contrast between performance in the original setting and elsewhere.',
              locateSentence: 'Paragraph C: "...may falter when confronted with images from a different hospital..."',
              coreIdeaConnection: 'Performs brilliantly = performs well; falter = perform less well.',
              paraphrasePairs: [
                { passageText: 'performs brilliantly on the data it was trained on', questionText: 'performs well in one hospital' },
                { passageText: 'may falter', questionText: 'may perform less well' }
              ],
              distractorAnalysis: 'The statement is deliberately modest ("may"), matching the hedged language of the passage.'
            }
          }
        ]
      },
      {
        type: 'matching_features',
        groupTitle: 'Questions 33–36: Matching Features (People)',
        instructions: 'Look at the following statements (Questions 33–36) and the list of people below. Match each statement with the correct person, A–E. Write the correct letter, A–E, in boxes 33–36 on your answer sheet. NB You may use any letter more than once.',
        optionsPool: [
          { key: 'A', label: 'A. Geoffrey Hinton' },
          { key: 'B', label: 'B. Alex John London' },
          { key: 'C', label: 'C. Eric Topol' },
          { key: 'D', label: 'D. Sofia Lindqvist' },
          { key: 'E', label: 'E. Daniel Osei' }
        ],
        questions: [
          {
            id: 'ai-q33',
            questionNumber: 33,
            type: 'matching_features',
            prompt: "Accuracy demonstrated in trials matters more than a system's ability to justify its output.",
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'what matters is not that a system can explain itself but that its accuracy has been properly established',
            explanation: 'London argues that proper establishment of accuracy matters more than a system explaining itself.',
            linearThinking: {
              analyzePredict: 'Find the person who weighs tested accuracy against explainability.',
              locateSentence: 'Paragraph E: "For the ethicist Alex John London... what matters is not that a system can explain itself but that its accuracy has been properly established."',
              coreIdeaConnection: 'Explain itself = justify its output; properly established = demonstrated in trials.',
              paraphrasePairs: [
                { passageText: 'its accuracy has been properly established', questionText: 'accuracy demonstrated in trials' }
              ],
              distractorAnalysis: 'Lindqvist also discusses explanation, but she takes the opposite view, so D is a trap.'
            }
          },
          {
            id: 'ai-q34',
            questionNumber: 34,
            type: 'matching_features',
            prompt: 'AI could give clinicians more time to attend to their patients.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'so that they can spend more time talking to patients',
            explanation: 'Topol suggests that AI could free doctors from routine tasks so that they can spend more time talking to patients.',
            linearThinking: {
              analyzePredict: 'Look for the writer or researcher who emphasises doctors\' time with patients.',
              locateSentence: 'Paragraph G: "...free them from routine tasks, such as writing notes, so that they can spend more time talking to patients."',
              coreIdeaConnection: 'Spend more time talking to patients = attend to their patients.',
              paraphrasePairs: [
                { passageText: 'spend more time talking to patients', questionText: 'more time to attend to their patients' }
              ],
              distractorAnalysis: 'London and Lindqvist discuss explanation, not the use of doctors\' time.'
            }
          },
          {
            id: 'ai-q35',
            questionNumber: 35,
            type: 'matching_features',
            prompt: 'A system whose reasoning cannot be examined is incompatible with professional accountability.',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Accountability, she adds, presupposes intelligibility: a clinician cannot answer for a decision that neither he nor the machine can explain.',
            explanation: 'Lindqvist argues that accountability presupposes intelligibility, so a clinician cannot answer for a decision neither he nor the machine can explain.',
            linearThinking: {
              analyzePredict: 'Find the person who links explanation to responsibility.',
              locateSentence: 'Paragraph E: "Accountability, she adds, presupposes intelligibility..."',
              coreIdeaConnection: 'Reasoning cannot be examined = lacks intelligibility; professional accountability = clinician must answer for decisions.',
              paraphrasePairs: [
                { passageText: 'presupposes intelligibility', questionText: 'is incompatible with a system whose reasoning cannot be examined' }
              ],
              distractorAnalysis: 'London discusses explanation too, but he treats it as less important than tested accuracy.'
            }
          },
          {
            id: 'ai-q36',
            questionNumber: 36,
            type: 'matching_features',
            prompt: 'Trust in numerical output can make biased results harder to challenge.',
            correctAnswer: 'E',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'their apparent objectivity will lend authority to errors that would be questioned if they came from a human',
            explanation: 'Osei warns that the apparent objectivity of these systems lends authority to errors that would be questioned if a human made them.',
            linearThinking: {
              analyzePredict: 'Find the researcher concerned with bias and the authority of numbers.',
              locateSentence: 'Paragraph D: "For Daniel Osei... their apparent objectivity will lend authority to errors..."',
              coreIdeaConnection: 'Apparent objectivity = trust in numerical output; lend authority = harder to challenge.',
              paraphrasePairs: [
                { passageText: 'apparent objectivity will lend authority to errors', questionText: 'trust in numerical output can make biased results harder to challenge' }
              ],
              distractorAnalysis: 'The paragraph also mentions dermatology datasets, but the claim about authority belongs to Osei.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 37–40: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 37–40 on your answer sheet.',
        questions: [
          {
            id: 'ai-q37',
            questionNumber: 37,
            type: 'multiple_choice',
            prompt: 'The example of the pneumonia algorithm is used to show that',
            options: [
              'A. hospitals often use X-ray equipment of poor quality.',
              'B. doctors frequently overlook small markers on scans.',
              'C. pneumonia is more difficult to diagnose than other diseases.',
              'D. an algorithm may achieve accuracy for reasons unrelated to the medical problem.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'information that happened to predict the diagnosis in its training data and had nothing to do with medicine',
            explanation: 'The algorithm learned hospital markers that predicted its training data but had nothing to do with medicine, so its success was unrelated to the medical problem (Option D).',
            linearThinking: {
              analyzePredict: 'Purpose question: what general point does the example support?',
              locateSentence: 'Paragraph C: "...information that happened to predict the diagnosis in its training data and had nothing to do with medicine."',
              coreIdeaConnection: 'Success for non-medical reasons = accuracy unrelated to the medical problem.',
              paraphrasePairs: [
                { passageText: 'had nothing to do with medicine', questionText: 'unrelated to the medical problem' }
              ],
              distractorAnalysis: 'A and B turn a flaw in the algorithm into a flaw in hospitals or doctors; C is never claimed.'
            }
          },
          {
            id: 'ai-q38',
            questionNumber: 38,
            type: 'multiple_choice',
            prompt: "What is the writer's main criticism of London's position?",
            options: [
              'A. It ignores the fact that deployed systems may change after they have been tested.',
              'B. It underestimates the importance of clinical trials.',
              'C. It relies on evidence drawn from only one hospital.',
              'D. It confuses the accuracy of a system with its speed.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'A diagnostic algorithm is closer to a moving target, since it may be updated, fine-tuned on local data or subtly altered by changes in hospital practice.',
            explanation: 'The writer argues that unlike fixed treatments, algorithms are moving targets that may be updated or altered after testing (Option A).',
            linearThinking: {
              analyzePredict: 'Locate the writer\'s own verdict in the paragraph beginning "The writer\'s own view".',
              locateSentence: 'Paragraph F: "A diagnostic algorithm is closer to a moving target, since it may be updated, fine-tuned on local data or subtly altered..."',
              coreIdeaConnection: 'Moving target = may change after it has been tested.',
              paraphrasePairs: [
                { passageText: 'may be updated, fine-tuned on local data or subtly altered by changes in hospital practice', questionText: 'may change after they have been tested' }
              ],
              distractorAnalysis: 'B is the opposite: London actually stresses rigorous trials, and the writer agrees that testing matters.'
            }
          },
          {
            id: 'ai-q39',
            questionNumber: 39,
            type: 'multiple_choice',
            prompt: 'According to the passage, why do existing regulations fit medical AI poorly?',
            options: [
              'A. They require proof of accuracy that AI systems cannot provide.',
              'B. They place too much responsibility on software companies.',
              'C. They were designed for products that remain unchanged after approval.',
              'D. They are applied only to devices used in hospitals.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'existing rules were designed for drugs and devices rather than for software that is revised continuously',
            explanation: 'The passage says existing rules were designed for drugs and devices, not for software that is revised continuously — that is, products that change after approval (Option C).',
            linearThinking: {
              analyzePredict: 'Find the contrast between traditional medical products and continuously revised software.',
              locateSentence: 'Paragraph G: "...existing rules were designed for drugs and devices rather than for software that is revised continuously."',
              coreIdeaConnection: 'Revised continuously = does not remain unchanged after approval.',
              paraphrasePairs: [
                { passageText: 'software that is revised continuously', questionText: 'products that remain unchanged after approval' }
              ],
              distractorAnalysis: 'A misstates the problem: the passage asks for proof of accuracy, not saying AI cannot provide it.'
            }
          },
          {
            id: 'ai-q40',
            questionNumber: 40,
            type: 'multiple_choice',
            prompt: "Which statement best summarises the writer's conclusion?",
            options: [
              'A. Doctors should refuse to use diagnostic software until it can explain itself.',
              'B. The most serious risk is that clinicians will cease to exercise their own judgement.',
              'C. Machines will eventually replace radiologists in most hospitals.',
              'D. Legal reform is unlikely to resolve the question of responsibility.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'the greatest danger is not that doctors will be replaced by algorithms; it is that they will stop exercising the judgement that makes their expertise worth having',
            explanation: 'The final paragraph states that the greatest danger is not replacement but that doctors will stop exercising their judgement (Option B).',
            linearThinking: {
              analyzePredict: 'Read the closing sentences for the writer\'s overall warning.',
              locateSentence: 'Paragraph H: "the greatest danger is not that doctors will be replaced by algorithms; it is that they will stop exercising the judgement..."',
              coreIdeaConnection: 'Stop exercising judgement = cease to exercise their own judgement; greatest danger = most serious risk.',
              paraphrasePairs: [
                { passageText: 'the greatest danger', questionText: 'the most serious risk' }
              ],
              distractorAnalysis: 'A overstates the explanation argument; C is explicitly rejected; D is a detail from Paragraph G, not the conclusion.'
            }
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
    wordCount: 1000,
    takesCount: 1760,
    paragraphs: [
      {
        label: 'A',
        text: "Of the roughly 7,000 languages spoken today, about 40 per cent are considered endangered, and linguists estimate that one disappears every few months. The distribution is strikingly unequal: more than half of the world's population speaks one of just 23 languages, while thousands of others are sustained by communities of a few hundred or even a few dozen speakers. It is often said that when the last fluent speaker dies, a unique way of seeing the world dies with them. The claim contains truth, but it also contains a picture of language death that is, at best, incomplete. Linguists distinguish between a language that is merely small and one that is no longer being transmitted, a distinction that headline figures tend to obscure."
      },
      {
        label: 'B',
        text: "Languages rarely die because their speakers die. Far more commonly, a community gradually shifts to a more dominant language that offers better access to education, employment and political power. The process often takes three generations: grandparents speak only the old language, parents are bilingual, and children understand the heritage language but answer in the new one. Once children stop acquiring a language at home, its survival becomes precarious regardless of how many adults still speak it. Schools, marriage patterns and the labour market can accelerate or slow the shift, which is why the fate of a language is never simply a matter of speaker numbers. In many cases the shift is voluntary, or at least experienced as an improvement: parents who adopt the dominant language are often trying to spare their children the disadvantages they themselves endured."
      },
      {
        label: 'C',
        text: "Why should this matter to anyone outside the communities concerned? One answer concerns knowledge. Many small languages encode detailed information about local plants, animals and environments that has never been written down. The Tofa people of Siberia, for example, have words that distinguish reindeer by age, sex, fertility and whether they can be ridden, a vocabulary that reflects centuries of herding experience. Yet the knowledge argument is easily overstretched. Much of this information can be recorded by ethnobotanists and anthropologists while the language is still spoken, and speakers themselves may have pressing reasons to want other things. To insist that a community is valuable chiefly as a repository of data is, at least implicitly, to treat its members as specimens."
      },
      {
        label: 'D',
        text: "A second argument is scientific. Linguists seeking to understand the limits of human language — what all languages share and how widely they can differ — depend on as broad a sample as possible. Some features once assumed to be universal have turned out to be absent in particular languages. Guugu Yimithirr, an Aboriginal language of northern Australia, has no words for left or right; speakers describe locations using compass directions instead, even when referring to objects on a table. Colour terminology shows a similar pattern. The linguist Elena Marsh has argued that the value of diversity lies less in any single exotic feature than in the cumulative weight of many small differences, none of which is decisive on its own. Each lost language narrows the evidence on which theories of the human mind can be built, and the languages disappearing fastest are often those about which the least is known. Comparative work has also become more urgent as the number of documented languages grows more slowly than the number of speakers declines."
      },
      {
        label: 'E',
        text: "Not everyone accepts that preservation is always desirable. Some economists have argued that a smaller number of shared languages lowers the costs of trade and communication, and that it is not the role of outsiders to decide which language parents should pass on to their children. The linguist Peter Ladefoged warned against assuming that speakers who abandon their language are necessarily victims; in many cases, he suggested, they have made a rational choice about their own futures. The anthropologist Kofi Mensah goes further, insisting that the choice is rarely as free as it appears: it is usually made under pressure from schools, employers and the state. The concession is important, and it should make campaigners cautious. But the economic case treats language as a tool of communication and little else. It has nothing to say about the grief that people often report when a language disappears from their family, or about the way a language carries memories that cannot be translated without loss."
      },
      {
        label: 'F',
        text: "Revival is possible where communities want it. Hebrew, which for centuries was used mainly in religious texts, became the everyday language of millions within a few generations. In New Zealand, language nests — preschools in which young children are surrounded entirely by Māori — helped reverse a steep decline that began in the twentieth century, and the Welsh language has been strengthened by official status, broadcasting and bilingual schooling. Digital tools now assist smaller efforts: recordings, online dictionaries and social media allow scattered speakers to stay in contact. The lesson of these successes is that technology and funding help, but no revival succeeds unless the language is once again spoken to children. Nor does revival restore exactly what was lost: a revived language is a new creation as much as a recovery."
      },
      {
        label: 'G',
        text: "The question, then, is not whether every language can be saved. It cannot. The question is whether communities are given the conditions in which their languages can be maintained if they wish, and whether the rest of us are honest about what is being lost when they are not. Documentation has real value, but a grammar and a dictionary are not a living language; they are, at best, an incomplete record that makes future revival conceivable. The romantic image of the last speaker, treasured by journalists and filmmakers, is also a distraction, because it locates the tragedy at the end of a long process rather than in the political and economic arrangements that produced it. What deserves attention is not the final moment but the generations of decisions that make it inevitable. That may be a less satisfying conclusion than a call to save everything, but it is a more defensible one."
      }
    ],
    vocabularyList: [
      {
        term: 'precarious',
        partOfSpeech: 'adjective',
        phonetic: '/prɪˈkeə.ri.əs/',
        definition: 'In a dangerous state because not safe or not firmly fixed.',
        contextSentence: 'its survival becomes precarious regardless of how many adults still speak it'
      },
      {
        term: 'repository',
        partOfSpeech: 'noun',
        phonetic: '/rɪˈpɒz.ɪ.tri/',
        definition: 'A place or source where a large amount of something is kept.',
        contextSentence: 'To insist that a community is valuable chiefly as a repository of data'
      },
      {
        term: 'implicitly',
        partOfSpeech: 'adverb',
        phonetic: '/ɪmˈplɪs.ɪt.li/',
        definition: 'In a way that is suggested but not stated directly.',
        contextSentence: 'at least implicitly, to treat its members as specimens'
      },
      {
        term: 'specimen',
        partOfSpeech: 'noun',
        phonetic: '/ˈspes.ɪ.mən/',
        definition: 'A person or thing used as a typical example for study.',
        contextSentence: 'to treat its members as specimens'
      },
      {
        term: 'terminology',
        partOfSpeech: 'noun',
        phonetic: '/ˌtɜː.mɪˈnɒl.ə.dʒi/',
        definition: 'The set of words used in a particular subject or activity.',
        contextSentence: 'Colour terminology shows a similar pattern.'
      },
      {
        term: 'concession',
        partOfSpeech: 'noun',
        phonetic: '/kənˈseʃ.ən/',
        definition: 'Something that you accept as true in order to end an argument, often reluctantly.',
        contextSentence: 'The concession is important, and it should make campaigners cautious.'
      },
      {
        term: 'revival',
        partOfSpeech: 'noun',
        phonetic: '/rɪˈvaɪ.vəl/',
        definition: 'The process of becoming popular, active or successful again.',
        contextSentence: 'Revival is possible where communities want it.'
      },
      {
        term: 'defensible',
        partOfSpeech: 'adjective',
        phonetic: '/dɪˈfens.ə.bəl/',
        definition: 'Able to be supported or justified by argument.',
        contextSentence: 'That may be a less satisfying conclusion than a call to save everything, but it is a more defensible one.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 27–32: Matching Headings',
        instructions: 'Reading Passage 3 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G from the list of headings below. Write the correct number, i–ix, in boxes 27–32 on your answer sheet.',
        optionsPool: [
          { key: 'i', label: 'i. A process driven by gradual social change' },
          { key: 'ii', label: 'ii. The value and the limits of a knowledge-based case' },
          { key: 'iii', label: 'iii. What linguistic theory loses when a language vanishes' },
          { key: 'iv', label: 'iv. The case for accepting language loss, and its limits' },
          { key: 'v', label: 'v. The conditions that make revival succeed' },
          { key: 'vi', label: 'vi. Moving beyond the romantic image of loss' },
          { key: 'vii', label: 'vii. The earliest attempts to write down spoken languages' },
          { key: 'viii', label: 'viii. Why children reject their parents\' language' },
          { key: 'ix', label: 'ix. The economic benefits of bilingual education' }
        ],
        questions: [
          {
            id: 'le-q27',
            questionNumber: 27,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'i. A process driven by gradual social change',
            acceptableAnswers: ['i', 'i.'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The process often takes three generations',
            explanation: 'Paragraph B explains how communities gradually shift to a dominant language over three generations, driven by education, employment and social pressures.',
            linearThinking: {
              analyzePredict: 'Identify the main idea of the paragraph rather than a single detail.',
              locateSentence: 'Paragraph B: "...a community gradually shifts to a more dominant language... The process often takes three generations."',
              coreIdeaConnection: 'Gradual shift over generations = a process driven by gradual social change.',
              paraphrasePairs: [
                { passageText: 'a community gradually shifts to a more dominant language', questionText: 'A process driven by gradual social change' }
              ],
              distractorAnalysis: 'Heading viii mentions children, who appear in B, but the paragraph is not about rejection: children answer in the new language because of broader social pressures.'
            }
          },
          {
            id: 'le-q28',
            questionNumber: 28,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'ii. The value and the limits of a knowledge-based case',
            acceptableAnswers: ['ii', 'ii.'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Yet the knowledge argument is easily overstretched.',
            explanation: 'Paragraph C presents the knowledge argument for preserving languages and then warns that it is easily overstretched.',
            linearThinking: {
              analyzePredict: 'Notice the pivot "Yet", which signals both a case and its limitation.',
              locateSentence: 'Paragraph C: "...Yet the knowledge argument is easily overstretched."',
              coreIdeaConnection: 'Value of knowledge = the Tofa example; limits = overstretching the argument.',
              paraphrasePairs: [
                { passageText: 'the knowledge argument is easily overstretched', questionText: 'The value and the limits of a knowledge-based case' }
              ],
              distractorAnalysis: 'Heading vii concerns writing down languages, and the paragraph mentions information "never written down", but documentation methods are not its main topic.'
            }
          },
          {
            id: 'le-q29',
            questionNumber: 29,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'iii. What linguistic theory loses when a language vanishes',
            acceptableAnswers: ['iii', 'iii.'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Each lost language narrows the evidence on which theories of the human mind can be built',
            explanation: 'Paragraph D argues that linguists need a broad sample of languages, so each loss narrows the evidence available for theories of language and mind.',
            linearThinking: {
              analyzePredict: 'Look for the paragraph about scientific research and universals.',
              locateSentence: 'Paragraph D: "Each lost language narrows the evidence on which theories of the human mind can be built..."',
              coreIdeaConnection: 'Narrows the evidence = what linguistic theory loses.',
              paraphrasePairs: [
                { passageText: 'Each lost language narrows the evidence on which theories of the human mind can be built', questionText: 'What linguistic theory loses when a language vanishes' }
              ],
              distractorAnalysis: 'Heading ix mentions economics, which belongs to Paragraph E, not D.'
            }
          },
          {
            id: 'le-q30',
            questionNumber: 30,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'iv. The case for accepting language loss, and its limits',
            acceptableAnswers: ['iv', 'iv.'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Some economists have argued that a smaller number of shared languages lowers the costs of trade and communication',
            explanation: 'Paragraph E sets out economic and individual-choice arguments for accepting language loss, then criticises their narrow view of what language is for.',
            linearThinking: {
              analyzePredict: 'Look for arguments in favour of language loss followed by the writer\'s qualification.',
              locateSentence: 'Paragraph E: "Some economists have argued that a smaller number of shared languages lowers the costs of trade..." followed by "But the economic case treats language as a tool..."',
              coreIdeaConnection: 'Arguments for accepting loss = economists and Ladefoged; limits = the "But" sentence.',
              paraphrasePairs: [
                { passageText: 'a smaller number of shared languages lowers the costs of trade and communication', questionText: 'The case for accepting language loss' }
              ],
              distractorAnalysis: 'Heading ix sounds economic but refers to bilingual education, which Paragraph E never discusses.'
            }
          },
          {
            id: 'le-q31',
            questionNumber: 31,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'v. The conditions that make revival succeed',
            acceptableAnswers: ['v', 'v.'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'no revival succeeds unless the language is once again spoken to children',
            explanation: 'Paragraph F describes successful revivals and concludes that they depend on children speaking the language again.',
            linearThinking: {
              analyzePredict: 'Find the paragraph that draws a lesson from successful examples.',
              locateSentence: 'Paragraph F: "The lesson of these successes is that technology and funding help, but no revival succeeds unless the language is once again spoken to children."',
              coreIdeaConnection: 'The lesson of successes = the conditions that make revival succeed.',
              paraphrasePairs: [
                { passageText: 'no revival succeeds unless the language is once again spoken to children', questionText: 'The conditions that make revival succeed' }
              ],
              distractorAnalysis: 'The paragraph mentions digital tools, which may attract heading vii or ix, but these are supporting details.'
            }
          },
          {
            id: 'le-q32',
            questionNumber: 32,
            type: 'matching_headings',
            prompt: 'Paragraph G',
            correctAnswer: 'vi. Moving beyond the romantic image of loss',
            acceptableAnswers: ['vi', 'vi.'],
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The romantic image of the last speaker, treasured by journalists and filmmakers, is also a distraction',
            explanation: 'Paragraph G argues that the romantic image of the last speaker distracts attention from the long political and economic process of language loss.',
            linearThinking: {
              analyzePredict: 'Identify the paragraph that evaluates how language loss is usually portrayed.',
              locateSentence: 'Paragraph G: "The romantic image of the last speaker... is also a distraction, because it locates the tragedy at the end of a long process..."',
              coreIdeaConnection: 'A distraction that locates the tragedy at the end = moving beyond the romantic image.',
              paraphrasePairs: [
                { passageText: 'locates the tragedy at the end of a long process rather than in the political and economic arrangements that produced it', questionText: 'Moving beyond the romantic image of loss' }
              ],
              distractorAnalysis: 'Heading vii concerns early writing systems; the paragraph mentions grammars and dictionaries but not historical attempts to write languages down.'
            }
          }
        ]
      },
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 33–37: Yes / No / Not Given',
        instructions: 'Do the following statements agree with the claims of the writer in the Reading Passage? In boxes 33–37 on your answer sheet, write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'le-q33',
            questionNumber: 33,
            type: 'yes_no_not_given',
            prompt: 'A language is unlikely to survive once children stop learning it at home.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Once children stop acquiring a language at home, its survival becomes precarious regardless of how many adults still speak it.',
            explanation: 'The writer says survival becomes precarious once children stop acquiring the language at home, which matches the statement (YES).',
            linearThinking: {
              analyzePredict: 'Find the point at which the writer believes a language becomes endangered.',
              locateSentence: 'Paragraph B: "Once children stop acquiring a language at home, its survival becomes precarious..."',
              coreIdeaConnection: 'Stop acquiring at home = stop learning it at home; precarious = unlikely to survive.',
              paraphrasePairs: [
                { passageText: 'stop acquiring a language at home', questionText: 'stop learning it at home' },
                { passageText: 'its survival becomes precarious', questionText: 'unlikely to survive' }
              ],
              distractorAnalysis: 'The same sentence says "regardless of how many adults still speak it", so adult speaker numbers do not weaken the claim.'
            }
          },
          {
            id: 'le-q34',
            questionNumber: 34,
            type: 'yes_no_not_given',
            prompt: 'Some of the knowledge held by small languages can be preserved without keeping the language alive.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Much of this information can be recorded by ethnobotanists and anthropologists while the language is still spoken',
            explanation: 'The writer concedes that much of the information can be recorded by specialists while the language is still spoken, so knowledge can survive separately from the language (YES).',
            linearThinking: {
              analyzePredict: 'Look for a concession about documentation or recording.',
              locateSentence: 'Paragraph C: "Much of this information can be recorded by ethnobotanists and anthropologists while the language is still spoken..."',
              coreIdeaConnection: 'Recorded by specialists = preserved; without keeping the language alive = a separate record.',
              paraphrasePairs: [
                { passageText: 'Much of this information can be recorded', questionText: 'Some of the knowledge... can be preserved' }
              ],
              distractorAnalysis: 'The statement says "some", which is deliberately weaker than "all", matching the writer\'s qualified concession.'
            }
          },
          {
            id: 'le-q35',
            questionNumber: 35,
            type: 'yes_no_not_given',
            prompt: "The writer believes that outsiders should be entitled to overrule a community's decision to abandon its language.",
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'it is not the role of outsiders to decide which language parents should pass on to their children',
            explanation: 'The writer reports with approval the argument that outsiders should not decide which language parents transmit, so the statement contradicts this (NO).',
            linearThinking: {
              analyzePredict: 'Check whether the writer supports or rejects outside intervention.',
              locateSentence: 'Paragraph E: "...it is not the role of outsiders to decide which language parents should pass on to their children."',
              coreIdeaConnection: 'Not the role of outsiders = outsiders should not be entitled to overrule.',
              paraphrasePairs: [
                { passageText: 'it is not the role of outsiders to decide', questionText: 'outsiders should be entitled to overrule' }
              ],
              distractorAnalysis: 'The sentence is presented as part of the case the writer partly accepts, and the writer never endorses overriding communities.'
            }
          },
          {
            id: 'le-q36',
            questionNumber: 36,
            type: 'yes_no_not_given',
            prompt: 'Revived languages are generally identical to the forms that disappeared.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Nor does revival restore exactly what was lost: a revived language is a new creation as much as a recovery.',
            explanation: 'The writer says revival does not restore exactly what was lost and that a revived language is a new creation, which contradicts the statement (NO).',
            linearThinking: {
              analyzePredict: 'Look for the writer\'s qualification after the success stories.',
              locateSentence: 'Paragraph F: "Nor does revival restore exactly what was lost: a revived language is a new creation as much as a recovery."',
              coreIdeaConnection: 'Not exactly what was lost = not identical to the forms that disappeared.',
              paraphrasePairs: [
                { passageText: 'does not restore exactly what was lost', questionText: 'not identical to the forms that disappeared' }
              ],
              distractorAnalysis: 'The paragraph is largely positive about revival, so readers may assume full restoration; the final sentence corrects that assumption.'
            }
          },
          {
            id: 'le-q37',
            questionNumber: 37,
            type: 'yes_no_not_given',
            prompt: 'International funding for documenting endangered languages has risen sharply in recent years.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Documentation has real value, but a grammar and a dictionary are not a living language',
            explanation: 'The passage mentions documentation and says that technology and funding help revival, but it gives no information about international funding levels or trends (NOT GIVEN).',
            linearThinking: {
              analyzePredict: 'Search specifically for figures or trends in funding for documentation.',
              locateSentence: 'Paragraph G discusses the value of documentation but makes no claim about how much money is spent on it.',
              coreIdeaConnection: 'Funding is mentioned in Paragraph F only as a general help, not as a rising international trend.',
              paraphrasePairs: [
                { passageText: 'technology and funding help', questionText: 'International funding... has risen sharply' }
              ],
              distractorAnalysis: 'The presence of the words "funding" and "documentation" makes the statement feel familiar, but neither is linked to a recent increase.'
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 38–40: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 38–40 on your answer sheet.',
        questions: [
          {
            id: 'le-q38',
            questionNumber: 38,
            type: 'multiple_choice',
            prompt: "What is the writer's attitude towards the 'knowledge argument' for preserving languages?",
            options: [
              'A. It is the strongest available reason for intervention.',
              'B. It misunderstands how practical knowledge is passed on.',
              'C. It is valid but can be carried too far.',
              'D. It is irrelevant to the communities who speak these languages.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Yet the knowledge argument is easily overstretched.',
            explanation: 'The writer accepts that languages encode knowledge but warns that the argument is easily overstretched, so it is valid but can be carried too far (Option C).',
            linearThinking: {
              analyzePredict: 'Look for the writer\'s evaluation, not just a description of the argument.',
              locateSentence: 'Paragraph C: "Yet the knowledge argument is easily overstretched."',
              coreIdeaConnection: 'Easily overstretched = can be carried too far; the "Yet" follows genuine examples, so it is valid.',
              paraphrasePairs: [
                { passageText: 'easily overstretched', questionText: 'can be carried too far' }
              ],
              distractorAnalysis: 'A overstates the writer\'s support; D is wrong because the writer says the knowledge does matter to outsiders.'
            }
          },
          {
            id: 'le-q39',
            questionNumber: 39,
            type: 'multiple_choice',
            prompt: 'The writer suggests that the economic case against linguistic diversity is inadequate because it',
            options: [
              'A. ignores the cost of translation between languages.',
              'B. reduces language to a means of communication.',
              'C. relies on evidence from a single country.',
              'D. assumes that trade always requires a common language.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'But the economic case treats language as a tool of communication and little else.',
            explanation: 'The writer says the economic case treats language as a tool of communication and little else, so it reduces language to communication (Option B).',
            linearThinking: {
              analyzePredict: 'Find the writer\'s direct criticism of the economists\' position.',
              locateSentence: 'Paragraph E: "But the economic case treats language as a tool of communication and little else."',
              coreIdeaConnection: 'A tool of communication and little else = reduces language to a means of communication.',
              paraphrasePairs: [
                { passageText: 'treats language as a tool of communication and little else', questionText: 'reduces language to a means of communication' }
              ],
              distractorAnalysis: 'A, C and D introduce costs, countries and trade assumptions that the paragraph never mentions.'
            }
          },
          {
            id: 'le-q40',
            questionNumber: 40,
            type: 'multiple_choice',
            prompt: "Which statement best summarises the writer's conclusion?",
            options: [
              'A. Every endangered language can be saved if enough funding is provided.',
              'B. Documentation is more valuable than attempts at revival.',
              'C. The disappearance of a language is chiefly the responsibility of its speakers.',
              'D. Communities should be enabled to keep their languages, and the causes of loss should be acknowledged.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The question is whether communities are given the conditions in which their languages can be maintained if they wish',
            explanation: 'The conclusion focuses on giving communities the conditions to maintain their languages if they wish, rather than promising to save every language (Option D).',
            linearThinking: {
              analyzePredict: 'Read the final paragraph for the writer\'s recommended focus.',
              locateSentence: 'Paragraph G: "The question is whether communities are given the conditions in which their languages can be maintained if they wish..."',
              coreIdeaConnection: 'Given the conditions... if they wish = should be enabled to keep their languages.',
              paraphrasePairs: [
                { passageText: 'given the conditions in which their languages can be maintained if they wish', questionText: 'enabled to keep their languages' }
              ],
              distractorAnalysis: 'A is explicitly denied ("It cannot"), B reverses the paragraph\'s view that documentation is only an incomplete record, and C blames speakers rather than political and economic arrangements.'
            }
          }
        ]
      }
    ]
  }
];
