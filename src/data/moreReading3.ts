import { ReadingPassage } from '@/types/reading';

// Passages split out of defaultReading.ts (biomimicry, Indus Valley, hydrothermal vents, urban rewilding).
export const MORE_READING_PASSAGES_3: ReadingPassage[] = [
  // ---------------------------------------------------------------------------
  // PASSAGE 1 (EASY) — Biomimicry
  // ---------------------------------------------------------------------------
  {
    id: 'rd-biomimicry',
    imageUrl: '/images/library/biomimicry.webp',
    imageAlt: 'A high-speed train with an aerodynamic nose inspired by nature',
    title: 'Biomimicry: Engineering Inspired by Nature',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'Sustainable Engineering & Materials',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 868,
    takesCount: 2180,
    paragraphs: [
      {
        label: 'A',
        text: "For most of the twentieth century, engineers treated nature as an obstacle to be overcome. Wetlands were drained, rivers were straightened, and materials were chosen for their strength rather than their origin. Biomimicry, the practice of borrowing designs and processes from living organisms, begins from a different question: not what can be built, but what has already survived. The idea is not new. Velcro, patented in 1955, was inspired by the burrs that clung to a dog's coat, and the wings of early aircraft were modelled on those of birds. What is new is the scale of the ambition, and the willingness of investors to fund it."
      },
      {
        label: 'B',
        text: "The best-known example remains the Shinkansen, Japan's high-speed railway. In the early 1990s, engineers were struggling with a problem known as tunnel boom. When a train entered a tunnel, it pushed a wave of air ahead of it; on leaving, the wave escaped with a noise compared to a thunderclap, and residents living near tunnels complained. Eiji Nakatsu, an engineer who was also an enthusiastic birdwatcher, suggested reshaping the nose of the train on the model of a kingfisher, a bird that enters water almost without a splash. The new profile reduced air resistance and cut energy use, and the noise problem largely disappeared. The case is often presented as proof that nature holds ready-made answers. In reality, the redesign took years of testing, and the final shape was a compromise between aerodynamic performance, manufacturing cost and the need to fit existing tracks."
      },
      {
        label: 'C',
        text: "A second frequently cited project is the Eastgate Centre, an office complex in Harare, Zimbabwe, completed in 1996. Its architect, Mick Pearce, drew on the mounds built by termites, which maintain a stable internal temperature by drawing cool air through openings near the base and releasing warm air through a chimney. Eastgate uses a similar strategy, storing heat in its concrete structure during the day and flushing it out at night. The building is often said to consume ninety per cent less energy for cooling than comparable air-conditioned offices. That figure has been repeated so often that it has acquired the status of a fact, yet it is difficult to verify: the comparison depends on which buildings are chosen and on how energy use is measured. Several architectural scientists have argued that the termite analogy is looser than the popular account suggests. The principles are sound; the arithmetic is less certain."
      },
      {
        label: 'D',
        text: "Medicine has produced perhaps the most commercially significant example. Sharks swim fast without accumulating barnacles or algae, and electron microscopy reveals why: their skin is covered in microscopic, tooth-like scales called denticles, arranged in patterns that make it difficult for bacteria to settle. A company called Sharklet Technologies turned this observation into a textured adhesive film. In laboratory trials the film reduced the settlement of bacteria by more than ninety per cent, and hospitals have tested it on door handles, bed rails and other frequently touched surfaces. The attraction is obvious in an era of antibiotic resistance: a surface that discourages bacteria physically should not breed resistant strains. Independent tests, however, have produced more modest reductions, and the film cannot prevent contamination from hands or equipment. It is a useful addition to infection control, not a replacement for cleaning."
      },
      {
        label: 'E',
        text: "Other examples are less famous but equally instructive. The Namib desert beetle collects water from fog on bumps on its back, and engineers have copied the geometry for nets that harvest drinking water in dry regions. The lotus leaf, which sheds water and dirt, has inspired self-cleaning paints. Yet the assumption that copying nature is automatically sustainable deserves scrutiny. A coating that mimics the lotus leaf may repel water beautifully and still be manufactured from toxic solvents. A building modelled on a termite mound may use less electricity and more concrete, and concrete is a major source of carbon emissions. Researchers who study the field increasingly insist that biomimicry should be judged by the same life-cycle analysis as any other technology. Imitation is a method, not a guarantee."
      },
      {
        label: 'F',
        text: "There is a deeper limitation. Evolution optimises organisms for survival and reproduction, not for human convenience, and it works on timescales that no engineering project can match. A feature that looks elegant in a beetle may depend on materials or conditions that cannot be reproduced in a factory. Critics also point out that the field has produced a long list of promising prototypes and a much shorter list of products that have changed anything. One review of more than a hundred bio-inspired technologies found that most had never progressed beyond the laboratory. The problem is rarely the idea; it is the cost of scaling it up."
      },
      {
        label: 'G',
        text: "None of this makes biomimicry a fad. The Shinkansen still runs, the Eastgate Centre still stands, and the shark-skin film is in use. What the evidence suggests is more modest than the rhetoric: nature is an excellent source of hypotheses, and a poor substitute for testing. The most successful projects are those in which biologists, engineers and manufacturers work together from the beginning, rather than those in which a designer borrows a shape and hopes that the benefits will follow. Biomimicry works best when it is treated as a discipline rather than a metaphor."
      }
    ],
    vocabularyList: [
      {
        term: 'biomimicry',
        partOfSpeech: 'noun',
        phonetic: '/ˌbaɪ.əʊˈmɪm.ɪ.kri/',
        definition: 'The practice of borrowing designs and processes from living organisms in order to solve engineering problems.',
        contextSentence: 'Biomimicry, the practice of borrowing designs and processes from living organisms, begins from a different question: not what can be built, but what has already survived.'
      },
      {
        term: 'aerodynamic',
        partOfSpeech: 'adjective',
        phonetic: '/ˌeə.rəʊ.daɪˈnæm.ɪk/',
        definition: 'Relating to the way air moves around a moving object.',
        contextSentence: 'In reality, the redesign took years of testing, and the final shape was a compromise between aerodynamic performance, manufacturing cost and the need to fit existing tracks.'
      },
      {
        term: 'acquire',
        partOfSpeech: 'verb',
        phonetic: '/əˈkwaɪə/',
        definition: 'To obtain or gradually come to have a particular quality or status.',
        contextSentence: 'That figure has been repeated so often that it has acquired the status of a fact, yet it is difficult to verify'
      },
      {
        term: 'scrutiny',
        partOfSpeech: 'noun',
        phonetic: '/ˈskruː.tɪ.ni/',
        definition: 'Careful and detailed examination of something.',
        contextSentence: 'Yet the assumption that copying nature is automatically sustainable deserves scrutiny.'
      },
      {
        term: 'prototype',
        partOfSpeech: 'noun',
        phonetic: '/ˈprəʊ.tə.taɪp/',
        definition: 'An early model of a product, used for testing before it is produced in large numbers.',
        contextSentence: 'Critics also point out that the field has produced a long list of promising prototypes and a much shorter list of products that have changed anything.'
      },
      {
        term: 'rhetoric',
        partOfSpeech: 'noun',
        phonetic: '/ˈret.ər.ɪk/',
        definition: 'Impressive language that is often intended to persuade rather than to state facts accurately.',
        contextSentence: 'What the evidence suggests is more modest than the rhetoric: nature is an excellent source of hypotheses, and a poor substitute for testing.'
      },
      {
        term: 'metaphor',
        partOfSpeech: 'noun',
        phonetic: '/ˈmet.ə.fɔːr/',
        definition: 'A way of describing something by comparing it to something else, without claiming that the comparison is literally true.',
        contextSentence: 'Biomimicry works best when it is treated as a discipline rather than a metaphor.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 1–5: Matching Headings',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below.',
        optionsPool: [
          { key: 'i', label: 'i. A solution whose benefits have been exaggerated' },
          { key: 'ii', label: 'ii. Borrowing a shape to solve a noise problem' },
          { key: 'iii', label: 'iii. A technology with commercial potential in hospitals' },
          { key: 'iv', label: 'iv. The hidden environmental cost of imitation' },
          { key: 'v', label: 'v. A design inspired by insect architecture' },
          { key: 'vi', label: 'vi. A strategy for collecting water in dry regions' },
          { key: 'vii', label: 'vii. The gap between prototypes and products' },
          { key: 'viii', label: 'viii. An old idea with new ambition' }
        ],
        questions: [
          {
            id: 'bm-q1',
            questionNumber: 1,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'ii. Borrowing a shape to solve a noise problem',
            acceptableAnswers: ['ii', 'ii.', 'Borrowing a shape to solve a noise problem'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Eiji Nakatsu, an engineer who was also an enthusiastic birdwatcher, suggested reshaping the nose of the train on the model of a kingfisher, a bird that enters water almost without a splash.',
            explanation: 'Paragraph B is mainly about how the kingfisher beak inspired a new train nose that silenced tunnel boom. Heading viii describes the general history in Paragraph A, while heading i could apply to Eastgate but not to the main point of B.',
            linearThinking: {
              analyzePredict: 'Look for the paragraph that links a natural shape to the tunnel-noise problem.',
              locateSentence: 'Paragraph B: "...suggested reshaping the nose of the train on the model of a kingfisher..."',
              coreIdeaConnection: 'A kingfisher beak provides the shape; tunnel boom is the noise problem.',
              paraphrasePairs: [
                { passageText: 'reshaping the nose of the train on the model of a kingfisher', questionText: 'borrowing a shape' },
                { passageText: 'a problem known as tunnel boom', questionText: 'a noise problem' }
              ],
              distractorAnalysis: 'Heading viii belongs to Paragraph A, where the history of the idea is discussed, not to the specific engineering case in B.'
            }
          },
          {
            id: 'bm-q2',
            questionNumber: 2,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'v. A design inspired by insect architecture',
            acceptableAnswers: ['v', 'v.', 'A design inspired by insect architecture'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Its architect, Mick Pearce, drew on the mounds built by termites, which maintain a stable internal temperature by drawing cool air through openings near the base and releasing warm air through a chimney.',
            explanation: 'Paragraph C explains how termite mounds shaped the ventilation strategy of the Eastgate Centre. Heading i is tempting because the paragraph questions the energy figure, but the paragraph is primarily about the insect-inspired design.',
            linearThinking: {
              analyzePredict: 'Scan for an insect and a building.',
              locateSentence: 'Paragraph C: "...drew on the mounds built by termites..."',
              coreIdeaConnection: 'Termites are insects; their mounds are architecture; the building copies the design.',
              paraphrasePairs: [
                { passageText: 'the mounds built by termites', questionText: 'insect architecture' }
              ],
              distractorAnalysis: 'Heading vi mentions water collection, which appears in Paragraph E, not here.'
            }
          },
          {
            id: 'bm-q3',
            questionNumber: 3,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'iii. A technology with commercial potential in hospitals',
            acceptableAnswers: ['iii', 'iii.', 'A technology with commercial potential in hospitals'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'A company called Sharklet Technologies turned this observation into a textured adhesive film.',
            explanation: 'Paragraph D describes a company turning shark skin into a film that hospitals have tested. Heading iii captures both the commercial and medical dimensions.',
            linearThinking: {
              analyzePredict: 'Find the paragraph that moves from an animal surface to a product and a medical setting.',
              locateSentence: 'Paragraph D: "A company called Sharklet Technologies turned this observation into a textured adhesive film."',
              coreIdeaConnection: 'A company and a film = commercial; hospitals testing door handles and bed rails = medical application.',
              paraphrasePairs: [
                { passageText: 'Sharklet Technologies turned this observation into a textured adhesive film', questionText: 'a technology with commercial potential' },
                { passageText: 'hospitals have tested it on door handles, bed rails', questionText: 'in hospitals' }
              ],
              distractorAnalysis: 'Heading vii refers to the general gap between prototypes and products, which is the theme of Paragraph F.'
            }
          },
          {
            id: 'bm-q4',
            questionNumber: 4,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'iv. The hidden environmental cost of imitation',
            acceptableAnswers: ['iv', 'iv.', 'The hidden environmental cost of imitation'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'A coating that mimics the lotus leaf may repel water beautifully and still be manufactured from toxic solvents.',
            explanation: 'Paragraph E warns that bio-inspired products can be manufactured in damaging ways, so imitation is not automatically sustainable. Heading vi is only a detail about the desert beetle.',
            linearThinking: {
              analyzePredict: 'Look for a paragraph that questions the environmental credentials of copying nature.',
              locateSentence: 'Paragraph E: "...deserves scrutiny. A coating that mimics the lotus leaf may... still be manufactured from toxic solvents."',
              coreIdeaConnection: 'Toxic solvents and concrete emissions = hidden environmental costs; imitation = copying nature.',
              paraphrasePairs: [
                { passageText: 'copying nature', questionText: 'imitation' },
                { passageText: 'still be manufactured from toxic solvents', questionText: 'hidden environmental cost' }
              ],
              distractorAnalysis: 'Heading vi describes the beetle example in the first two sentences, but it misses the paragraph\'s critical argument about sustainability.'
            }
          },
          {
            id: 'bm-q5',
            questionNumber: 5,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'vii. The gap between prototypes and products',
            acceptableAnswers: ['vii', 'vii.', 'The gap between prototypes and products'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'One review of more than a hundred bio-inspired technologies found that most had never progressed beyond the laboratory.',
            explanation: 'Paragraph F argues that many bio-inspired ideas remain prototypes while few become useful products. Heading vii states this contrast directly.',
            linearThinking: {
              analyzePredict: 'Find the paragraph about how few inventions reach the market.',
              locateSentence: 'Paragraph F: "...most had never progressed beyond the laboratory."',
              coreIdeaConnection: 'Never progressed beyond the laboratory = prototypes; products that changed anything = products; the gap is the main idea.',
              paraphrasePairs: [
                { passageText: 'promising prototypes', questionText: 'prototypes' },
                { passageText: 'a much shorter list of products that have changed anything', questionText: 'products' }
              ],
              distractorAnalysis: 'Heading i suggests that the benefits have been exaggerated, but F is about commercial translation, not the size of the benefits.'
            }
          }
        ]
      },
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 6–10: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'bm-q6',
            questionNumber: 6,
            type: 'true_false_not_given',
            prompt: 'Velcro was invented in the middle of the twentieth century.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: "Velcro, patented in 1955, was inspired by the burrs that clung to a dog's coat",
            explanation: 'The passage states that Velcro was patented in 1955, which is the middle of the twentieth century (TRUE).',
            linearThinking: {
              analyzePredict: 'Locate the date attached to Velcro.',
              locateSentence: 'Paragraph A: "Velcro, patented in 1955..."',
              coreIdeaConnection: '1955 falls in the middle of the twentieth century.',
              paraphrasePairs: [{ passageText: 'patented in 1955', questionText: 'invented in the middle of the twentieth century' }]
            }
          },
          {
            id: 'bm-q7',
            questionNumber: 7,
            type: 'true_false_not_given',
            prompt: 'The redesigned Shinkansen nose allowed the train to travel faster than before.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The new profile reduced air resistance and cut energy use, and the noise problem largely disappeared.',
            explanation: 'The passage says the nose reduced air resistance, saved energy and reduced noise, but it never says the train became faster. A claim about speed is therefore not given.',
            linearThinking: {
              analyzePredict: 'Search for a comparison of speed before and after the redesign.',
              locateSentence: 'Paragraph B: "The new profile reduced air resistance and cut energy use..."',
              coreIdeaConnection: 'Lower air resistance sounds related to speed, but the text states only reductions in resistance, energy and noise.',
              distractorAnalysis: 'The mention of "high-speed railway" and "air resistance" tempts candidates to infer greater speed, but inference is not information.'
            }
          },
          {
            id: 'bm-q8',
            questionNumber: 8,
            type: 'true_false_not_given',
            prompt: 'The claim about Eastgate\'s energy savings is easy to confirm.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'That figure has been repeated so often that it has acquired the status of a fact, yet it is difficult to verify',
            explanation: 'The passage says the ninety per cent figure "is difficult to verify", which contradicts "easy to confirm" (FALSE).',
            linearThinking: {
              analyzePredict: 'Find the writer\'s comment on the reliability of the Eastgate figure.',
              locateSentence: 'Paragraph C: "...yet it is difficult to verify..."',
              coreIdeaConnection: 'Difficult to verify is the opposite of easy to confirm.',
              paraphrasePairs: [
                { passageText: 'difficult to verify', questionText: 'easy to confirm' },
                { passageText: 'acquired the status of a fact', questionText: 'the claim' }
              ]
            }
          },
          {
            id: 'bm-q9',
            questionNumber: 9,
            type: 'true_false_not_given',
            prompt: 'Independent tests have shown that the shark-skin film prevents all bacterial contamination.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Independent tests, however, have produced more modest reductions, and the film cannot prevent contamination from hands or equipment.',
            explanation: 'The film cannot prevent contamination, and independent tests found only modest reductions, so "prevents all" contradicts the passage (FALSE).',
            linearThinking: {
              analyzePredict: 'Check the strength of the claim against the results of independent tests.',
              locateSentence: 'Paragraph D: "...the film cannot prevent contamination from hands or equipment."',
              coreIdeaConnection: 'Cannot prevent contamination contradicts prevents all contamination.',
              paraphrasePairs: [
                { passageText: 'cannot prevent contamination', questionText: 'prevents all bacterial contamination' }
              ]
            }
          },
          {
            id: 'bm-q10',
            questionNumber: 10,
            type: 'true_false_not_given',
            prompt: 'A review found that most bio-inspired technologies had not moved beyond the laboratory.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'One review of more than a hundred bio-inspired technologies found that most had never progressed beyond the laboratory.',
            explanation: 'The review found that most had never progressed beyond the laboratory (TRUE).',
            linearThinking: {
              analyzePredict: 'Look for a review and its conclusion about commercial progress.',
              locateSentence: 'Paragraph F: "...most had never progressed beyond the laboratory."',
              coreIdeaConnection: 'Never progressed beyond the laboratory = had not moved beyond the laboratory.',
              paraphrasePairs: [{ passageText: 'never progressed beyond the laboratory', questionText: 'had not moved beyond the laboratory' }]
            }
          }
        ]
      },
      {
        type: 'fill_in_blank',
        groupTitle: 'Questions 11–13: Summary Completion',
        instructions: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
        summaryHeading: 'Three designs and their lessons',
        summaryTemplate: 'The nose of the Shinkansen was reshaped to resemble the beak of a [BLANK_11], a bird that enters water with very little disturbance. At Eastgate, cool air is drawn in near the base and warm air escapes through a [BLANK_12], following a principle observed in termite mounds. The film developed from shark skin works by making it hard for bacteria to [BLANK_13] on the surface.',
        questions: [
          {
            id: 'bm-q11',
            questionNumber: 11,
            type: 'fill_in_blank',
            prompt: '...the beak of a [11]...',
            correctAnswer: 'kingfisher',
            acceptableAnswers: ['kingfisher'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'suggested reshaping the nose of the train on the model of a kingfisher, a bird that enters water almost without a splash.',
            explanation: 'The nose was modelled on a kingfisher, a bird that enters water almost without a splash.',
            linearThinking: {
              analyzePredict: 'The summary names a bird; find the bird used as the model.',
              locateSentence: 'Paragraph B: "...on the model of a kingfisher..."',
              coreIdeaConnection: 'Kingfisher = the bird whose beak inspired the nose.',
              paraphrasePairs: [{ passageText: 'on the model of a kingfisher', questionText: 'resemble the beak of a kingfisher' }]
            }
          },
          {
            id: 'bm-q12',
            questionNumber: 12,
            type: 'fill_in_blank',
            prompt: '...warm air escapes through a [12]...',
            correctAnswer: 'chimney',
            acceptableAnswers: ['chimney'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'releasing warm air through a chimney.',
            explanation: 'Termite mounds release warm air through a chimney, and Eastgate copies this principle.',
            linearThinking: {
              analyzePredict: 'Find the opening through which warm air leaves the mound.',
              locateSentence: 'Paragraph C: "...releasing warm air through a chimney."',
              coreIdeaConnection: 'Warm air escapes through a chimney.',
              paraphrasePairs: [{ passageText: 'releasing warm air through a chimney', questionText: 'warm air escapes through a chimney' }]
            }
          },
          {
            id: 'bm-q13',
            questionNumber: 13,
            type: 'fill_in_blank',
            prompt: '...hard for bacteria to [13] on the surface.',
            correctAnswer: 'settle',
            acceptableAnswers: ['settle'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'arranged in patterns that make it difficult for bacteria to settle.',
            explanation: 'The denticle patterns make it difficult for bacteria to settle on the skin, and the film copies this effect.',
            linearThinking: {
              analyzePredict: 'Find the verb describing what bacteria try to do on shark skin.',
              locateSentence: 'Paragraph D: "...make it difficult for bacteria to settle."',
              coreIdeaConnection: 'Difficult to settle = hard to settle.',
              paraphrasePairs: [{ passageText: 'difficult for bacteria to settle', questionText: 'hard for bacteria to settle' }]
            }
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 1 (EASY) — Indus Valley
  // ---------------------------------------------------------------------------
  {
    id: 'rd-indus-valley',
    imageUrl: '/images/library/indus-valley.webp',
    imageAlt: 'An illustration of an ancient city in the Indus Valley',
    title: 'The Enigma of the Indus Valley Civilization',
    subtitle: 'IELTS Academic Practice - Passage 1',
    topic: 'Archaeology & Ancient Urban Planning',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 863,
    takesCount: 1870,
    paragraphs: [
      {
        label: 'A',
        text: "In the third millennium BCE, while Egypt was building pyramids and Mesopotamia was writing epics, a third civilization flourished along the rivers of what is now Pakistan and north-west India. The Indus, or Harappan, civilization covered an area of perhaps 1.3 million square kilometres, larger than either of its contemporaries, and its cities were laid out with a regularity that archaeologists still find striking. Yet it left no pyramids, no royal tombs and no readable literature. Its script, preserved on thousands of small seals, has never been deciphered. This combination of sophistication and silence is what makes the Indus Valley so difficult to interpret, and so vulnerable to speculation."
      },
      {
        label: 'B',
        text: "The first excavations at Harappa and Mohenjo-daro, begun in the 1920s, revealed streets aligned to the cardinal points, blocks of houses built around courtyards, and a network of covered drains that ran beneath the streets. Bricks were fired in kilns and cut to a fixed ratio of 1:2:4, and identical proportions appear at sites hundreds of kilometres apart. Stone weights, too, follow a consistent system. For early scholars, such uniformity implied a powerful central government, perhaps a priesthood or a class of administrators who imposed order on the whole region. More recent interpretations are less confident. A single authority is one explanation; shared customs, competitive city-states or a loose federation of merchant communities could produce similar patterns."
      },
      {
        label: 'C',
        text: "Water management was extraordinary. Many houses had a well or access to one, and bathrooms drained into street channels fitted with removable covers. Mohenjo-daro contains a large sunken structure known as the Great Bath, lined with bitumen and fed by wells, whose function remains uncertain: ritual purification, elite bathing and water storage have all been proposed. At Lothal, on the coast of Gujarat, excavators found a trapezoidal basin that they identified as a dockyard, although some geologists argue that it was a reservoir. Even the most enthusiastic accounts now concede that the picture was uneven. A recent survey of one neighbourhood found that several households shared a single bathing platform, and that maintenance of the drains was probably intermittent."
      },
      {
        label: 'D',
        text: "The absence of obvious palaces and royal burials has prompted a long debate about power. The British archaeologist Mortimer Wheeler, working in the 1940s, interpreted a group of skeletons at Mohenjo-daro as victims of an invading army, and pictured a society dominated by priests. Later excavations undermined his reading: the bones were not all from the same period, and there are no signs of a battle. Some archaeologists now describe Harappan society as heterarchical, meaning that authority was distributed among groups such as lineages, craft specialists and merchants rather than concentrated in a single ruler. Others point to evidence of inequality. Houses vary considerably in size, and a few burials contain ornaments of copper, shell and semi-precious stone while most contain little. The truth may be that power was exercised through ritual and kinship rather than through palaces and armies."
      },
      {
        label: 'E',
        text: "Trade connected the cities to a network that stretched from Afghanistan to the Persian Gulf. Lapis lazuli came from the mountains of Badakhshan, carnelian from Gujarat, and cotton, the earliest evidence of which comes from the Indus region, may have been exported in quantity. Indus seals have been found at Ur in Mesopotamia, and Mesopotamian texts refer to a place called Meluhha, which most scholars identify with the Indus lands. What was exchanged for these goods is less clear. Silver, tin and textiles have been suggested, but the absence of readable records means that the balance of trade, the role of intermediaries and even the identity of the traders remain matters of inference."
      },
      {
        label: 'F',
        text: "Around 1900 BCE the cities began to empty. Writing disappeared, standardized weights fell out of use, and long-distance trade contracted. For decades the favoured explanation was invasion, and the idea of an Aryan conquest entered textbooks and popular histories. It has since been rejected by most specialists. Bioarchaeological studies have found no mass graves or evidence of systematic violence, and the genetic evidence is too complex to support a simple story of replacement. Attention has shifted to climate. Stalagmite records from caves in Meghalaya show that the monsoon weakened over several centuries, and rivers that depended on glacial melt and summer rain shifted or dried up. The Ghaggar-Hakra system, once identified with the Saraswati of the Rig Veda, became seasonal. Cities that had grown dependent on irrigated agriculture could not adapt quickly enough, and populations moved east towards the Ganges plain."
      },
      {
        label: 'G',
        text: "The Indus civilization matters partly because it challenges assumptions about what a complex society should look like. It built cities without obvious kings, traded across continents without a written account of itself, and maintained standards of measurement across a region larger than Egypt. The undeciphered script remains the central obstacle. Without it, interpretations rest on pottery, bones, architecture and climate data, and each new excavation can overturn a comfortable theory. Recent DNA work has been limited by climate and by strict rules on the study of human remains, and it has not yet resolved who the Harappans were or how their society was organized. The enigma, in other words, is not a temporary gap in knowledge. It is a permanent feature of the evidence."
      }
    ],
    vocabularyList: [
      {
        term: 'decipher',
        partOfSpeech: 'verb',
        phonetic: '/dɪˈsaɪ.fər/',
        definition: 'To succeed in reading and understanding a text that is difficult to interpret.',
        contextSentence: 'Its script, preserved on thousands of small seals, has never been deciphered.'
      },
      {
        term: 'uniformity',
        partOfSpeech: 'noun',
        phonetic: '/ˌjuː.nɪˈfɔː.mə.ti/',
        definition: 'The state of being the same in all parts or places.',
        contextSentence: 'For early scholars, such uniformity implied a powerful central government, perhaps a priesthood or a class of administrators who imposed order on the whole region.'
      },
      {
        term: 'intermittent',
        partOfSpeech: 'adjective',
        phonetic: '/ˌɪn.təˈmɪt.ənt/',
        definition: 'Stopping and starting again repeatedly rather than continuing without interruption.',
        contextSentence: 'A recent survey of one neighbourhood found that several households shared a single bathing platform, and that maintenance of the drains was probably intermittent.'
      },
      {
        term: 'heterarchical',
        partOfSpeech: 'adjective',
        phonetic: '/ˌhet.əˈrɑː.kɪ.kəl/',
        definition: 'Organised so that authority is shared among several groups rather than ranked under a single leader.',
        contextSentence: 'Some archaeologists now describe Harappan society as heterarchical, meaning that authority was distributed among groups such as lineages, craft specialists and merchants rather than concentrated in a single ruler.'
      },
      {
        term: 'inference',
        partOfSpeech: 'noun',
        phonetic: '/ˈɪn.fər.əns/',
        definition: 'A conclusion reached on the basis of evidence and reasoning rather than direct statement.',
        contextSentence: 'Silver, tin and textiles have been suggested, but the absence of readable records means that the balance of trade, the role of intermediaries and even the identity of the traders remain matters of inference.'
      },
      {
        term: 'speculation',
        partOfSpeech: 'noun',
        phonetic: '/ˌspek.jəˈleɪ.ʃən/',
        definition: 'Guesses or ideas about something that are not based on firm evidence.',
        contextSentence: 'This combination of sophistication and silence is what makes the Indus Valley so difficult to interpret, and so vulnerable to speculation.'
      },
      {
        term: 'contract',
        partOfSpeech: 'verb',
        phonetic: '/kənˈtrækt/',
        definition: 'To become smaller in size, amount or extent.',
        contextSentence: 'Writing disappeared, standardized weights fell out of use, and long-distance trade contracted.'
      }
    ],
    questionGroups: [
      {
        type: 'true_false_not_given',
        groupTitle: 'Questions 1–6: True / False / Not Given',
        instructions: 'Do the following statements agree with the information given in the Reading Passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        questions: [
          {
            id: 'iv-q1',
            questionNumber: 1,
            type: 'true_false_not_given',
            prompt: 'The Indus civilization was larger than either Egypt or Mesopotamia.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'The Indus, or Harappan, civilization covered an area of perhaps 1.3 million square kilometres, larger than either of its contemporaries',
            explanation: 'The passage says the Indus civilization covered an area larger than either of its contemporaries, naming Egypt and Mesopotamia earlier in the paragraph (TRUE).',
            linearThinking: {
              analyzePredict: 'Look for a comparison of geographical size with Egypt and Mesopotamia.',
              locateSentence: 'Paragraph A: "...larger than either of its contemporaries..."',
              coreIdeaConnection: 'Its contemporaries are Egypt and Mesopotamia; larger than either means larger than both individually.',
              paraphrasePairs: [{ passageText: 'larger than either of its contemporaries', questionText: 'larger than either Egypt or Mesopotamia' }]
            }
          },
          {
            id: 'iv-q2',
            questionNumber: 2,
            type: 'true_false_not_given',
            prompt: 'Scholars have been able to read Indus writing because of seals found in Mesopotamia.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'Its script, preserved on thousands of small seals, has never been deciphered.',
            explanation: 'The script has never been deciphered, so it cannot have been read; seals found abroad do not change that (FALSE).',
            linearThinking: {
              analyzePredict: 'Check whether the Indus script has been decoded.',
              locateSentence: 'Paragraph A: "...has never been deciphered."',
              coreIdeaConnection: 'Never deciphered contradicts have been able to read.',
              paraphrasePairs: [{ passageText: 'has never been deciphered', questionText: 'have been able to read' }],
              distractorAnalysis: 'Paragraph E mentions seals found at Ur, but it does not claim that they made the script readable.'
            }
          },
          {
            id: 'iv-q3',
            questionNumber: 3,
            type: 'true_false_not_given',
            prompt: 'All archaeologists now agree that a single central government controlled the Indus cities.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'More recent interpretations are less confident. A single authority is one explanation; shared customs, competitive city-states or a loose federation of merchant communities could produce similar patterns.',
            explanation: 'Recent interpretations are "less confident", and several alternatives to a single authority are offered, which contradicts "all archaeologists now agree" (FALSE).',
            linearThinking: {
              analyzePredict: 'Look for the current level of agreement about central government.',
              locateSentence: 'Paragraph B: "More recent interpretations are less confident."',
              coreIdeaConnection: 'Less confident plus multiple explanations contradicts unanimous agreement.',
              paraphrasePairs: [{ passageText: 'less confident', questionText: 'all agree' }]
            }
          },
          {
            id: 'iv-q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'Bricks with identical proportions have been found at settlements far apart.',
            correctAnswer: 'TRUE',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Bricks were fired in kilns and cut to a fixed ratio of 1:2:4, and identical proportions appear at sites hundreds of kilometres apart.',
            explanation: 'The passage states that identical brick proportions appear at sites hundreds of kilometres apart (TRUE).',
            linearThinking: {
              analyzePredict: 'Find the sentence about brick dimensions across sites.',
              locateSentence: 'Paragraph B: "...identical proportions appear at sites hundreds of kilometres apart."',
              coreIdeaConnection: 'Sites hundreds of kilometres apart = settlements far apart; identical proportions = same proportions.',
              paraphrasePairs: [
                { passageText: 'sites hundreds of kilometres apart', questionText: 'settlements far apart' },
                { passageText: 'identical proportions', questionText: 'identical proportions' }
              ]
            }
          },
          {
            id: 'iv-q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'The purpose of the Great Bath is now established beyond dispute.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Mohenjo-daro contains a large sunken structure known as the Great Bath, lined with bitumen and fed by wells, whose function remains uncertain',
            explanation: 'The function of the Great Bath "remains uncertain", which contradicts the claim that its purpose is established beyond dispute (FALSE).',
            linearThinking: {
              analyzePredict: 'Look for the function of the Great Bath.',
              locateSentence: 'Paragraph C: "...whose function remains uncertain..."',
              coreIdeaConnection: 'Remains uncertain is the opposite of established beyond dispute.',
              paraphrasePairs: [{ passageText: 'function remains uncertain', questionText: 'purpose is established beyond dispute' }]
            }
          },
          {
            id: 'iv-q6',
            questionNumber: 6,
            type: 'true_false_not_given',
            prompt: 'The Great Bath was larger than any other building in Mohenjo-daro.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Mohenjo-daro contains a large sunken structure known as the Great Bath, lined with bitumen and fed by wells',
            explanation: 'The passage calls the Great Bath "large" but never compares its size with other buildings, so the statement is not given.',
            linearThinking: {
              analyzePredict: 'Search for a size comparison involving the Great Bath.',
              locateSentence: 'Paragraph C: "...a large sunken structure known as the Great Bath..."',
              coreIdeaConnection: 'The adjective large does not establish that it was the largest building.',
              distractorAnalysis: 'A superlative claim such as larger than any other requires explicit comparison, which the paragraph does not provide.'
            }
          }
        ]
      },
      {
        type: 'matching_information',
        groupTitle: 'Questions 7–10: Matching Information',
        instructions: 'The Reading Passage has seven paragraphs, A–G. Which paragraph contains the following information? Choose the correct letter, A–G. NB You may use any letter more than once.',
        questions: [
          {
            id: 'iv-q7',
            questionNumber: 7,
            type: 'matching_information',
            prompt: 'a reference to the way authority may have been shared among several groups',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Some archaeologists now describe Harappan society as heterarchical, meaning that authority was distributed among groups such as lineages, craft specialists and merchants rather than concentrated in a single ruler.',
            explanation: 'Paragraph D explains the heterarchical model, in which authority was distributed among several groups.',
            linearThinking: {
              analyzePredict: 'Scan for terms describing power being spread rather than centralised.',
              locateSentence: 'Paragraph D: "...authority was distributed among groups..."',
              coreIdeaConnection: 'Distributed among groups = shared among several groups.',
              paraphrasePairs: [{ passageText: 'authority was distributed among groups', questionText: 'authority may have been shared among several groups' }]
            }
          },
          {
            id: 'iv-q8',
            questionNumber: 8,
            type: 'matching_information',
            prompt: 'an example of a material obtained from a distant mountain region',
            correctAnswer: 'E',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Lapis lazuli came from the mountains of Badakhshan, carnelian from Gujarat, and cotton, the earliest evidence of which comes from the Indus region, may have been exported in quantity.',
            explanation: 'Paragraph E says lapis lazuli came from the mountains of Badakhshan, a distant region.',
            linearThinking: {
              analyzePredict: 'Look for a material and a place of origin described as mountainous and far away.',
              locateSentence: 'Paragraph E: "Lapis lazuli came from the mountains of Badakhshan..."',
              coreIdeaConnection: 'Lapis lazuli is the material; Badakhshan is a distant mountain region.',
              paraphrasePairs: [
                { passageText: 'Lapis lazuli', questionText: 'a material' },
                { passageText: 'the mountains of Badakhshan', questionText: 'a distant mountain region' }
              ]
            }
          },
          {
            id: 'iv-q9',
            questionNumber: 9,
            type: 'matching_information',
            prompt: 'a reason why the invasion explanation lost support',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Bioarchaeological studies have found no mass graves or evidence of systematic violence, and the genetic evidence is too complex to support a simple story of replacement.',
            explanation: 'Paragraph F gives the lack of mass graves, the absence of systematic violence and complex genetic evidence as reasons why the invasion theory was rejected.',
            linearThinking: {
              analyzePredict: 'Find where the invasion hypothesis is evaluated.',
              locateSentence: 'Paragraph F: "It has since been rejected by most specialists. Bioarchaeological studies have found no mass graves..."',
              coreIdeaConnection: 'No mass graves and too complex genetics = reasons for losing support.',
              paraphrasePairs: [{ passageText: 'It has since been rejected by most specialists', questionText: 'the invasion explanation lost support' }]
            }
          },
          {
            id: 'iv-q10',
            questionNumber: 10,
            type: 'matching_information',
            prompt: 'a reference to the difficulty of researching ancient human remains',
            correctAnswer: 'G',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'Recent DNA work has been limited by climate and by strict rules on the study of human remains, and it has not yet resolved who the Harappans were or how their society was organized.',
            explanation: 'Paragraph G mentions that DNA research is limited by climate and by strict rules governing the study of human remains.',
            linearThinking: {
              analyzePredict: 'Scan for DNA, bones or rules about studying bodies.',
              locateSentence: 'Paragraph G: "...limited by climate and by strict rules on the study of human remains..."',
              coreIdeaConnection: 'Strict rules on human remains = difficulty of researching ancient human remains.',
              paraphrasePairs: [{ passageText: 'strict rules on the study of human remains', questionText: 'difficulty of researching ancient human remains' }]
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 11–13: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'iv-q11',
            questionNumber: 11,
            type: 'multiple_choice',
            prompt: 'According to paragraph F, what is now the main explanation for the abandonment of the cities?',
            options: [
              'A. A decline in rainfall and changes to river systems',
              'B. An invasion by peoples from the north',
              'C. A sudden earthquake that destroyed the largest cities',
              'D. The collapse of long-distance trade with Egypt'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Stalagmite records from caves in Meghalaya show that the monsoon weakened over several centuries, and rivers that depended on glacial melt and summer rain shifted or dried up.',
            explanation: 'The passage says attention has shifted to climate, with a weakening monsoon and rivers shifting or drying up (Option A). Option B is the rejected invasion theory, while C and D are not proposed.',
            linearThinking: {
              analyzePredict: 'Find the sentence beginning "Attention has shifted to climate".',
              locateSentence: 'Paragraph F: "...the monsoon weakened over several centuries, and rivers... shifted or dried up."',
              coreIdeaConnection: 'Weakened monsoon = decline in rainfall; rivers shifted or dried up = changes to river systems.',
              paraphrasePairs: [
                { passageText: 'the monsoon weakened', questionText: 'a decline in rainfall' },
                { passageText: 'rivers... shifted or dried up', questionText: 'changes to river systems' }
              ],
              distractorAnalysis: 'B is explicitly rejected in the same paragraph; C and D have no support anywhere in the passage.'
            }
          },
          {
            id: 'iv-q12',
            questionNumber: 12,
            type: 'multiple_choice',
            prompt: 'Why does the writer say that the cities could not adapt?',
            options: [
              'A. Their rulers refused to move to higher ground.',
              'B. Their population was too small to repair the drains.',
              'C. They had no access to the sea.',
              'D. Their farming relied on water supplies that were becoming unreliable.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Cities that had grown dependent on irrigated agriculture could not adapt quickly enough, and populations moved east towards the Ganges plain.',
            explanation: 'The cities depended on irrigated agriculture, and the rivers and monsoon that supplied it were changing (Option D).',
            linearThinking: {
              analyzePredict: 'Locate the clause explaining why adaptation was too slow.',
              locateSentence: 'Paragraph F: "...dependent on irrigated agriculture could not adapt quickly enough..."',
              coreIdeaConnection: 'Dependence on irrigation plus changing water supplies = farming relied on unreliable water.',
              paraphrasePairs: [
                { passageText: 'dependent on irrigated agriculture', questionText: 'their farming relied on water supplies' },
                { passageText: 'rivers... shifted or dried up', questionText: 'becoming unreliable' }
              ],
              distractorAnalysis: 'Drain repair is discussed in Paragraph C, not as the reason for collapse; A, C and B introduce claims that the passage does not make.'
            }
          },
          {
            id: 'iv-q13',
            questionNumber: 13,
            type: 'multiple_choice',
            prompt: 'What is the writer\'s main point in the final paragraph?',
            options: [
              'A. The script is likely to be deciphered in the near future.',
              'B. DNA evidence has resolved the question of Harappan origins.',
              'C. Some uncertainty is likely to remain because the written record is missing.',
              'D. The Indus civilization was less sophisticated than Egypt.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The enigma, in other words, is not a temporary gap in knowledge. It is a permanent feature of the evidence.',
            explanation: 'The writer concludes that the enigma is permanent, because interpretations must rely on material evidence without a readable script (Option C).',
            linearThinking: {
              analyzePredict: 'Look at the final two sentences for the writer\'s conclusion.',
              locateSentence: 'Paragraph G: "...not a temporary gap in knowledge. It is a permanent feature of the evidence."',
              coreIdeaConnection: 'Permanent feature of the evidence = some uncertainty will remain.',
              paraphrasePairs: [
                { passageText: 'not a temporary gap in knowledge', questionText: 'some uncertainty is likely to remain' },
                { passageText: 'permanent feature of the evidence', questionText: 'because the written record is missing' }
              ],
              distractorAnalysis: 'A contradicts "permanent"; B contradicts "has not yet resolved"; D is the opposite of the paragraph\'s argument.'
            }
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 2 (MEDIUM) — Hydrothermal Vents
  // ---------------------------------------------------------------------------
  {
    id: 'rd-hydrothermal-vents',
    imageUrl: '/images/library/hydrothermal-vents.webp',
    imageAlt: 'An illustration of a deep-sea hydrothermal vent ecosystem',
    title: 'Deep-Sea Hydrothermal Vents and Chemosynthesis',
    subtitle: 'IELTS Academic Practice - Passage 2',
    topic: 'Oceanography & Astrobiology',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 909,
    takesCount: 1640,
    paragraphs: [
      {
        label: 'A',
        text: "In February 1977, the submersible Alvin descended to a ridge of volcanic mountains 2,500 metres beneath the Pacific, near the Galápagos Islands. The geologists on board were looking for hot springs, not life. What they found instead were clusters of clams, crabs and tube worms around fissures in the seafloor, in total darkness and under pressure more than 250 times that at the surface. The discovery overturned a principle that had seemed secure: that the energy supporting every ecosystem on Earth ultimately came from the sun. Here was a thriving community whose food supply began with chemicals dissolved in hot water."
      },
      {
        label: 'B',
        text: "The vents form where tectonic plates pull apart. Seawater seeps through cracks in the crust, is heated by magma, and reacts with the surrounding rock. By the time it returns to the ocean it may exceed 400°C, yet the enormous pressure keeps it liquid; only when it mixes with cold seawater do minerals precipitate, building the chimneys that early divers named 'black smokers'. Not all vents are alike. In 2000, explorers found a field on the Atlantis Massif where the fluid is cooler and alkaline rather than acidic. Known as Lost City, it is driven by a reaction between seawater and the mineral olivine. The distinction matters, because the chemistry of alkaline vents is closer to that expected in the earliest oceans."
      },
      {
        label: 'C',
        text: "Life at these sites is powered by chemosynthesis. Instead of capturing light, bacteria and archaea oxidise hydrogen sulfide, methane or hydrogen and use the energy released to fix carbon into organic molecules. The microbes form mats on the rock, and these are grazed by snails and shrimp; larger animals either filter them from the water or farm them internally. The giant tube worm Riftia pachyptila has no mouth, gut or anus. It obtains hydrogen sulfide and oxygen through a plume of red tissue, transports them in its blood and passes them to symbiotic bacteria housed in an organ called the trophosome. In effect, the animal is a vessel for its microbes."
      },
      {
        label: 'D',
        text: "Vent organisms have enlarged the known limits of life. Microbes from hot springs and vents have survived temperatures above 120°C in laboratory pressure vessels, and others tolerate extremes of salt, acidity and radiation. Their enzymes interest industry because they remain stable under conditions that destroy ordinary proteins. The microbiologist Samuel Okonkwo, who screens vent microbes for useful molecules, points out that enzymes from these organisms already help to copy DNA at high temperatures, a step that underpins modern genetic testing, and that others are being tested in detergents and food processing. The commercial interest has a less welcome side. Vent fields are small and isolated, and the organisms that live in them may take decades to recover from disturbance."
      },
      {
        label: 'E',
        text: "The implications extend beyond Earth. Europa and Enceladus, moons of Jupiter and Saturn, appear to contain oceans of liquid water beneath icy shells. Enceladus vents plumes of vapour and ice from its south pole, and the Cassini spacecraft detected hydrogen, silica and organic compounds in them, evidence consistent with water reacting with rock at high temperature. Europa Clipper, launched in 2024, will arrive in the 2030s to survey its target's ice and, indirectly, the ocean beneath. Astrobiologists are careful about what such findings mean. They establish that a moon has the ingredients for chemosynthesis; they do not establish that anything is alive. The planetary scientist Hannah Lindqvist has warned that the distinction between a habitable environment and an inhabited one is easily blurred in public discussion."
      },
      {
        label: 'F',
        text: "Vent chemistry has also reshaped ideas about how life began. The traditional picture, often called the primordial soup, imagined organic molecules accumulating in a warm surface pond and gradually assembling into cells. Its difficulties are considerable: it is hard to see how a membrane could form and divide without a constant supply of energy, and dilute solutions tend to disperse rather than concentrate. Alkaline vents offer an alternative. Their porous mineral structures contain tiny compartments, and the gradients between hot, alkaline fluid and cold, acidic seawater provide a continuous source of energy. The biochemist Elena Marchetti, who has modelled these systems, argues that the conditions could concentrate simple molecules and drive them to react. The hypothesis is attractive, but it is not proven; no one has yet produced a living cell from such conditions. The chemistry required is formidably complex."
      },
      {
        label: 'G',
        text: "Scientific interest has been accompanied by commercial and political pressure. The seafloor contains deposits of copper, nickel, cobalt and rare earth elements, some of which form around vents. As demand for metals rises, several companies have sought licences to mine the deep ocean, and the International Seabed Authority, which governs areas beyond national jurisdiction, has spent years negotiating a mining code. The ecologist David Chen argues that the environmental impact is too poorly understood to permit large-scale extraction, pointing out that only a fraction of the ocean floor has been surveyed and that many vent species are known from a single site. The counter-argument, advanced by some governments and industry bodies, is that deep-sea mining could supply materials needed for batteries and reduce the damage caused by mining on land."
      },
      {
        label: 'H',
        text: "What the vents have taught is not simply that life is adaptable. It is that the search for life elsewhere should be organized around energy and chemistry rather than around sunlight and surface conditions. Whether that lesson will lead to a second example of life remains unknown. It is, however, no longer a question that can be dismissed as speculation."
      }
    ],
    vocabularyList: [
      {
        term: 'submersible',
        partOfSpeech: 'noun',
        phonetic: '/səbˈmɜː.sə.bəl/',
        definition: 'A small vehicle designed to operate underwater, especially at great depth.',
        contextSentence: 'In February 1977, the submersible Alvin descended to a ridge of volcanic mountains 2,500 metres beneath the Pacific, near the Galápagos Islands.'
      },
      {
        term: 'precipitate',
        partOfSpeech: 'verb',
        phonetic: '/prɪˈsɪp.ɪ.teɪt/',
        definition: 'To form a solid substance from a solution or a gas.',
        contextSentence: "only when it mixes with cold seawater do minerals precipitate, building the chimneys that early divers named 'black smokers'."
      },
      {
        term: 'chemosynthesis',
        partOfSpeech: 'noun',
        phonetic: '/ˌkiː.məʊˈsɪn.θə.sɪs/',
        definition: 'The production of organic compounds by organisms using chemical energy rather than sunlight.',
        contextSentence: 'Life at these sites is powered by chemosynthesis.'
      },
      {
        term: 'symbiotic',
        partOfSpeech: 'adjective',
        phonetic: '/ˌsɪm.baɪˈɒt.ɪk/',
        definition: 'Living in close association with another organism, usually in a relationship that benefits both.',
        contextSentence: 'It obtains hydrogen sulfide and oxygen through a plume of red tissue, transports them in its blood and passes them to symbiotic bacteria housed in an organ called the trophosome.'
      },
      {
        term: 'gradient',
        partOfSpeech: 'noun',
        phonetic: '/ˈɡreɪ.di.ənt/',
        definition: 'A difference in the level or concentration of something between two points.',
        contextSentence: 'Their porous mineral structures contain tiny compartments, and the gradients between hot, alkaline fluid and cold, acidic seawater provide a continuous source of energy.'
      },
      {
        term: 'alkaline',
        partOfSpeech: 'adjective',
        phonetic: '/ˈæl.kə.laɪn/',
        definition: 'Having a pH greater than seven; the opposite of acidic.',
        contextSentence: 'In 2000, explorers found a field on the Atlantis Massif where the fluid is cooler and alkaline rather than acidic.'
      },
      {
        term: 'formidable',
        partOfSpeech: 'adjective',
        phonetic: '/ˈfɔː.mɪ.də.bəl/',
        definition: 'Very difficult to deal with or overcome.',
        contextSentence: 'The chemistry required is formidably complex.'
      },
      {
        term: 'speculation',
        partOfSpeech: 'noun',
        phonetic: '/ˌspek.jəˈleɪ.ʃən/',
        definition: 'Ideas or guesses about something that are not firmly established by evidence.',
        contextSentence: 'It is, however, no longer a question that can be dismissed as speculation.'
      }
    ],
    questionGroups: [
      {
        type: 'matching_headings',
        groupTitle: 'Questions 14–19: Matching Headings',
        instructions: 'The Reading Passage has eight paragraphs, A–H. Choose the correct heading for paragraphs A–F from the list of headings below.',
        optionsPool: [
          { key: 'i', label: 'i. An energy source independent of sunlight' },
          { key: 'ii', label: 'ii. The commercial value of deep-sea organisms' },
          { key: 'iii', label: 'iii. A discovery that changed a fundamental assumption' },
          { key: 'iv', label: 'iv. A proposed setting for the beginning of life' },
          { key: 'v', label: 'v. The formation of vents and the variety of their chemistry' },
          { key: 'vi', label: 'vi. The difficulty of proving that other worlds are inhabited' },
          { key: 'vii', label: 'vii. A partnership between animals and microbes' },
          { key: 'viii', label: 'viii. The legal dispute over mining the seafloor' },
          { key: 'ix', label: 'ix. How pressure changes the behaviour of water' }
        ],
        questions: [
          {
            id: 'hv-q14',
            questionNumber: 14,
            type: 'matching_headings',
            prompt: 'Paragraph A',
            correctAnswer: 'iii. A discovery that changed a fundamental assumption',
            acceptableAnswers: ['iii', 'iii.', 'A discovery that changed a fundamental assumption'],
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'The discovery overturned a principle that had seemed secure: that the energy supporting every ecosystem on Earth ultimately came from the sun.',
            explanation: 'Paragraph A describes the 1977 Alvin discovery and the principle it overturned. Heading iii captures this change of assumption.',
            linearThinking: {
              analyzePredict: 'Find the paragraph that presents the historical discovery and its significance.',
              locateSentence: 'Paragraph A: "The discovery overturned a principle that had seemed secure..."',
              coreIdeaConnection: 'Overturned a principle = changed a fundamental assumption.',
              paraphrasePairs: [
                { passageText: 'The discovery overturned a principle that had seemed secure', questionText: 'A discovery that changed a fundamental assumption' }
              ],
              distractorAnalysis: 'Heading ix is a detail from Paragraph B, where pressure is explained, and heading vii is a detail from Paragraph C.'
            }
          },
          {
            id: 'hv-q15',
            questionNumber: 15,
            type: 'matching_headings',
            prompt: 'Paragraph B',
            correctAnswer: 'v. The formation of vents and the variety of their chemistry',
            acceptableAnswers: ['v', 'v.', 'The formation of vents and the variety of their chemistry'],
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'Not all vents are alike.',
            explanation: 'Paragraph B explains how vents form and then contrasts black smokers with the alkaline Lost City field. Heading v covers both.',
            linearThinking: {
              analyzePredict: 'Look for a paragraph explaining how vents are created and how they differ.',
              locateSentence: 'Paragraph B: "The vents form where tectonic plates pull apart... Not all vents are alike."',
              coreIdeaConnection: 'Form where plates pull apart = formation; alkaline versus acidic = variety of chemistry.',
              paraphrasePairs: [
                { passageText: 'The vents form where tectonic plates pull apart', questionText: 'The formation of vents' },
                { passageText: 'Not all vents are alike', questionText: 'the variety of their chemistry' }
              ],
              distractorAnalysis: 'Heading ix mentions pressure, which appears here, but the paragraph\'s main purpose is formation and chemical variety, not pressure itself.'
            }
          },
          {
            id: 'hv-q16',
            questionNumber: 16,
            type: 'matching_headings',
            prompt: 'Paragraph C',
            correctAnswer: 'i. An energy source independent of sunlight',
            acceptableAnswers: ['i', 'i.', 'An energy source independent of sunlight'],
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Instead of capturing light, bacteria and archaea oxidise hydrogen sulfide, methane or hydrogen and use the energy released to fix carbon into organic molecules.',
            explanation: 'Paragraph C explains chemosynthesis, in which chemical reactions rather than light supply the energy. Heading vii describes the tube worm example but not the paragraph\'s main principle.',
            linearThinking: {
              analyzePredict: 'Find the paragraph explaining what replaces sunlight as the source of energy.',
              locateSentence: 'Paragraph C: "Instead of capturing light, bacteria and archaea oxidise hydrogen sulfide..."',
              coreIdeaConnection: 'Instead of light plus chemical oxidation = an energy source independent of sunlight.',
              paraphrasePairs: [
                { passageText: 'Instead of capturing light', questionText: 'independent of sunlight' },
                { passageText: 'use the energy released', questionText: 'an energy source' }
              ],
              distractorAnalysis: 'Heading vii is tempting because the tube worm and its bacteria are described, but symbiosis is one example within the broader explanation of chemosynthesis.'
            }
          },
          {
            id: 'hv-q17',
            questionNumber: 17,
            type: 'matching_headings',
            prompt: 'Paragraph D',
            correctAnswer: 'ii. The commercial value of deep-sea organisms',
            acceptableAnswers: ['ii', 'ii.', 'The commercial value of deep-sea organisms'],
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Their enzymes interest industry because they remain stable under conditions that destroy ordinary proteins.',
            explanation: 'Paragraph D discusses the industrial and commercial uses of enzymes from vent microbes. Heading ii states this main idea.',
            linearThinking: {
              analyzePredict: 'Scan for business, industry or useful products.',
              locateSentence: 'Paragraph D: "Their enzymes interest industry..."',
              coreIdeaConnection: 'Interest industry = commercial value; enzymes from vent organisms = deep-sea organisms.',
              paraphrasePairs: [
                { passageText: 'interest industry', questionText: 'commercial value' },
                { passageText: 'Vent organisms', questionText: 'deep-sea organisms' }
              ],
              distractorAnalysis: 'The paragraph begins with the limits of life, but the main development is the commercial use of enzymes.'
            }
          },
          {
            id: 'hv-q18',
            questionNumber: 18,
            type: 'matching_headings',
            prompt: 'Paragraph E',
            correctAnswer: 'vi. The difficulty of proving that other worlds are inhabited',
            acceptableAnswers: ['vi', 'vi.', 'The difficulty of proving that other worlds are inhabited'],
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'They establish that a moon has the ingredients for chemosynthesis; they do not establish that anything is alive.',
            explanation: 'Paragraph E discusses evidence from icy moons and stresses that habitable conditions do not prove that life exists. Heading vi captures this caution.',
            linearThinking: {
              analyzePredict: 'Find the paragraph that distinguishes habitable conditions from actual life.',
              locateSentence: 'Paragraph E: "...they do not establish that anything is alive."',
              coreIdeaConnection: 'Ingredients for life but no proof of life = difficulty of proving other worlds are inhabited.',
              paraphrasePairs: [
                { passageText: 'do not establish that anything is alive', questionText: 'difficulty of proving that other worlds are inhabited' }
              ],
              distractorAnalysis: 'Heading i is about chemosynthesis in general, but E is specifically about the limits of evidence from other worlds.'
            }
          },
          {
            id: 'hv-q19',
            questionNumber: 19,
            type: 'matching_headings',
            prompt: 'Paragraph F',
            correctAnswer: 'iv. A proposed setting for the beginning of life',
            acceptableAnswers: ['iv', 'iv.', 'A proposed setting for the beginning of life'],
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The hypothesis is attractive, but it is not proven; no one has yet produced a living cell from such conditions.',
            explanation: 'Paragraph F presents alkaline vents as a possible setting for the origin of life, while noting that the hypothesis remains unproven. Heading iv states this.',
            linearThinking: {
              analyzePredict: 'Look for a paragraph about how life began and where.',
              locateSentence: 'Paragraph F: "Vent chemistry has also reshaped ideas about how life began... Alkaline vents offer an alternative."',
              coreIdeaConnection: 'How life began plus alkaline vents = a proposed setting for the beginning of life.',
              paraphrasePairs: [
                { passageText: 'ideas about how life began', questionText: 'the beginning of life' },
                { passageText: 'Alkaline vents offer an alternative', questionText: 'a proposed setting' }
              ],
              distractorAnalysis: 'Heading viii belongs to Paragraph G, which deals with mining, and heading vii to Paragraph C.'
            }
          }
        ]
      },
      {
        type: 'matching_features',
        groupTitle: 'Questions 20–23: Matching Features',
        instructions: 'Look at the following statements (Questions 20–23) and the list of researchers below. Match each statement with the correct researcher, A, B, C or D. NB You may use any letter more than once.',
        optionsPool: [
          { key: 'A', label: 'A. Samuel Okonkwo' },
          { key: 'B', label: 'B. Hannah Lindqvist' },
          { key: 'C', label: 'C. Elena Marchetti' },
          { key: 'D', label: 'D. David Chen' }
        ],
        questions: [
          {
            id: 'hv-q20',
            questionNumber: 20,
            type: 'matching_features',
            prompt: 'Enzymes from vent microbes are already used in technologies that copy DNA.',
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'The microbiologist Samuel Okonkwo, who screens vent microbes for useful molecules, points out that enzymes from these organisms already help to copy DNA at high temperatures, a step that underpins modern genetic testing',
            explanation: 'Okonkwo is the microbiologist who notes that vent enzymes help to copy DNA at high temperatures.',
            linearThinking: {
              analyzePredict: 'Match the claim about DNA copying to the researcher who works on enzymes.',
              locateSentence: 'Paragraph D: "The microbiologist Samuel Okonkwo... enzymes... already help to copy DNA..."',
              coreIdeaConnection: 'Copy DNA at high temperatures = technologies that copy DNA.',
              paraphrasePairs: [{ passageText: 'already help to copy DNA at high temperatures', questionText: 'already used in technologies that copy DNA' }]
            }
          },
          {
            id: 'hv-q21',
            questionNumber: 21,
            type: 'matching_features',
            prompt: 'Public discussion tends to confuse conditions suitable for life with the existence of life.',
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'The planetary scientist Hannah Lindqvist has warned that the distinction between a habitable environment and an inhabited one is easily blurred in public discussion.',
            explanation: 'Lindqvist warns that the difference between a habitable environment and an inhabited one is easily blurred in public discussion.',
            linearThinking: {
              analyzePredict: 'Find the researcher who warns about how evidence is presented to the public.',
              locateSentence: 'Paragraph E: "...the distinction between a habitable environment and an inhabited one is easily blurred..."',
              coreIdeaConnection: 'Habitable versus inhabited = suitable for life versus life existing; blurred = confused.',
              paraphrasePairs: [
                { passageText: 'habitable environment', questionText: 'conditions suitable for life' },
                { passageText: 'inhabited one', questionText: 'the existence of life' },
                { passageText: 'easily blurred', questionText: 'tends to confuse' }
              ]
            }
          },
          {
            id: 'hv-q22',
            questionNumber: 22,
            type: 'matching_features',
            prompt: 'Chemical gradients in alkaline vents could have concentrated the molecules needed for life.',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'The biochemist Elena Marchetti, who has modelled these systems, argues that the conditions could concentrate simple molecules and drive them to react.',
            explanation: 'Marchetti argues that the conditions in alkaline vents could concentrate simple molecules and drive reactions.',
            linearThinking: {
              analyzePredict: 'Match the claim about concentration and chemical reactions to the biochemist.',
              locateSentence: 'Paragraph F: "The biochemist Elena Marchetti... could concentrate simple molecules and drive them to react."',
              coreIdeaConnection: 'Concentrate simple molecules = concentrated the molecules needed for life; drive them to react = chemical gradients.',
              paraphrasePairs: [
                { passageText: 'concentrate simple molecules', questionText: 'concentrated the molecules needed for life' },
                { passageText: 'the gradients', questionText: 'chemical gradients' }
              ]
            }
          },
          {
            id: 'hv-q23',
            questionNumber: 23,
            type: 'matching_features',
            prompt: 'Only a small proportion of the seafloor has been studied.',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The ecologist David Chen argues that the environmental impact is too poorly understood to permit large-scale extraction, pointing out that only a fraction of the ocean floor has been surveyed and that many vent species are known from a single site.',
            explanation: 'Chen points out that only a fraction of the ocean floor has been surveyed, which means only a small proportion has been studied.',
            linearThinking: {
              analyzePredict: 'Find the researcher discussing how much of the seafloor has been surveyed.',
              locateSentence: 'Paragraph G: "...only a fraction of the ocean floor has been surveyed..."',
              coreIdeaConnection: 'Only a fraction = only a small proportion; surveyed = studied.',
              paraphrasePairs: [
                { passageText: 'only a fraction of the ocean floor', questionText: 'only a small proportion of the seafloor' },
                { passageText: 'has been surveyed', questionText: 'has been studied' }
              ]
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 24–26: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'hv-q24',
            questionNumber: 24,
            type: 'multiple_choice',
            prompt: 'Why does the writer describe the Alvin expedition as significant?',
            options: [
              'A. It produced the first detailed map of the Pacific floor.',
              'B. It discovered a previously unknown kind of volcano.',
              'C. It showed that ecosystems can exist without energy from the sun.',
              'D. It proved that the ocean is older than the continents.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'The discovery overturned a principle that had seemed secure: that the energy supporting every ecosystem on Earth ultimately came from the sun.',
            explanation: 'The expedition found a thriving community whose food supply came from chemicals rather than sunlight, overturning the assumption that all ecosystems depend on the sun (Option C).',
            linearThinking: {
              analyzePredict: 'Look for the principle that the discovery overturned.',
              locateSentence: 'Paragraph A: "...the energy supporting every ecosystem on Earth ultimately came from the sun."',
              coreIdeaConnection: 'Ecosystems supported by chemicals rather than the sun = ecosystems without solar energy.',
              paraphrasePairs: [
                { passageText: 'the energy supporting every ecosystem on Earth ultimately came from the sun', questionText: 'ecosystems can exist without energy from the sun' }
              ],
              distractorAnalysis: 'A, B and D are not mentioned; the expedition was looking for hot springs and found life, not a map, a volcano or evidence about the ocean\'s age.'
            }
          },
          {
            id: 'hv-q25',
            questionNumber: 25,
            type: 'multiple_choice',
            prompt: 'According to paragraph B, why does the vent fluid remain liquid at temperatures above 400°C?',
            options: [
              'A. The pressure of the deep ocean prevents it from boiling.',
              'B. It contains unusually high concentrations of salt.',
              'C. It is cooled by seawater before it leaves the rock.',
              'D. The mineral chimneys insulate it from the cold.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'By the time it returns to the ocean it may exceed 400°C, yet the enormous pressure keeps it liquid',
            explanation: 'The passage states that enormous pressure keeps the fluid liquid even above 400°C (Option A).',
            linearThinking: {
              analyzePredict: 'Find the clause beginning "yet" after the temperature is mentioned.',
              locateSentence: 'Paragraph B: "...yet the enormous pressure keeps it liquid..."',
              coreIdeaConnection: 'Enormous pressure = pressure of the deep ocean; keeps it liquid = prevents it from boiling.',
              paraphrasePairs: [
                { passageText: 'the enormous pressure', questionText: 'the pressure of the deep ocean' },
                { passageText: 'keeps it liquid', questionText: 'prevents it from boiling' }
              ],
              distractorAnalysis: 'C reverses the process: mixing with cold seawater causes minerals to precipitate after the fluid leaves the crust.'
            }
          },
          {
            id: 'hv-q26',
            questionNumber: 26,
            type: 'multiple_choice',
            prompt: 'What does the writer emphasise about the evidence from Enceladus?',
            options: [
              'A. It proves that living organisms exist beneath the moon\'s ice.',
              'B. It demonstrates that Enceladus has an ocean identical to Earth\'s.',
              'C. It was collected by the Europa Clipper mission.',
              'D. It is consistent with conditions that could support life, but does not show that life exists.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'They establish that a moon has the ingredients for chemosynthesis; they do not establish that anything is alive.',
            explanation: 'The evidence shows that a moon has the ingredients for chemosynthesis, not that life exists there (Option D).',
            linearThinking: {
              analyzePredict: 'Find the sentence contrasting what the evidence establishes with what it does not.',
              locateSentence: 'Paragraph E: "...they do not establish that anything is alive."',
              coreIdeaConnection: 'Ingredients for chemosynthesis = conditions that could support life; do not establish life = does not show life exists.',
              paraphrasePairs: [
                { passageText: 'the ingredients for chemosynthesis', questionText: 'conditions that could support life' },
                { passageText: 'do not establish that anything is alive', questionText: 'does not show that life exists' }
              ],
              distractorAnalysis: 'A overstates the evidence; C confuses Cassini with Europa Clipper; B makes a claim of identity that the passage does not support.'
            }
          }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // PASSAGE 3 (HARD) — Urban Rewilding
  // ---------------------------------------------------------------------------
  {
    id: 'rd-urban-rewilding',
    imageUrl: '/images/library/urban-rewilding.webp',
    imageAlt: 'An illustration of lush greenery integrated into a modern city',
    title: 'The Renaissance of Urban Rewilding',
    subtitle: 'IELTS Academic Practice - Passage 3',
    topic: 'Urban Ecology & Environmental Architecture',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 1008,
    takesCount: 1420,
    paragraphs: [
      {
        label: 'A',
        text: "For most of the past two centuries, the city has been defined against nature. Rivers were buried in pipes, marshes were filled, and the results are now familiar: summer heat trapped by concrete, flash floods when drains cannot cope, and a steady loss of insects and birds. Urban rewilding is the most ambitious response to this legacy. Its advocates propose that parts of the city should be given back to ecological processes, not merely decorated with trees. The ambition is admirable. Whether the movement deserves the confidence it now attracts is a more difficult question, and one that its supporters have been slow to ask."
      },
      {
        label: 'B',
        text: "The term itself is contested. In its narrow sense, rewilding means restoring large areas to a state where natural processes, including grazing and predation, operate with minimal human interference. Applied to cities, the idea can only be partial: a rooftop meadow is not a wilderness. Most practitioners therefore use the word more loosely, to mean the replacement of intensive management with ecological succession. The distinction matters because different definitions support different claims. If rewilding means creating habitats, it can be assessed by counting species. If it means restoring autonomy, success may look like disorder, and residents may interpret the same change as neglect."
      },
      {
        label: 'C',
        text: "The most celebrated example is the Kallang River in Singapore. A concrete channel built in the 1960s was replaced in 2012 by a meandering waterway with soft banks, wetlands and planted terraces. The project was designed to improve flood capacity as well as ecology, and it appears to have done both: the river can now absorb heavier rainfall, and otters, herons and dragonflies have returned. Yet the Singapore case is unusual. The state owns most of the land, has ample funding and can coordinate planning across agencies. Researchers who have studied the park, including the urban geographer Wei Lin Tan, note that its success depended less on a clever design than on decades of consistent management. They also observe that housing near the new park became more expensive."
      },
      {
        label: 'D',
        text: "Vertical greening offers a different model. The Bosco Verticale in Milan, designed by Stefano Boeri, carries hundreds of trees and thousands of shrubs on the balconies of two residential towers. Its supporters credit it with absorbing carbon, filtering dust and cooling the apartments below. Measured evidence is thinner than the publicity suggests. The trees require irrigation, structural support and regular replacement, and a study of similar facades found that many plants died within a few years. The carbon absorbed by the vegetation is trivial compared with the emissions involved in constructing the towers. This does not make the project worthless: it demonstrably changes how residents feel about their building, and it has inspired imitations. But it is a symbol of what green design can look like, not a model of what it can achieve at scale."
      },
      {
        label: 'E',
        text: "The psychological case is often treated as settled. Under the biophilia hypothesis, associated with the biologist Edward O. Wilson, humans have an inherited tendency to respond positively to living things. Studies do find that time in parks lowers stress hormones and improves attention, and some experiments suggest that wilder, more biodiverse spaces produce larger effects than manicured lawns. The literature, however, is weaker than it is usually presented. Samples are often small, participants are rarely representative, and researchers cannot easily separate the effect of greenery from the effect of quiet, exercise or simply leaving the office. A recent review concluded that the evidence for a specific benefit of biodiversity is suggestive rather than conclusive. That is not a reason to dismiss the psychological argument; it is a reason to stop presenting it as proof."
      },
      {
        label: 'F',
        text: "The most serious objection to urban rewilding is social. Green improvements raise property values, and rising values displace the residents who benefited least from the improvement. If a neglected lot becomes a wildflower meadow, the immediate gain may be enjoyed by newcomers who can afford the rents that follow. There is also a question of whose preferences count. Wildness can look like mess: long grass may attract rats, dense shrubs may reduce visibility, and fallen leaves may block drains. Residents who complain are sometimes dismissed as hostile to nature, when they may simply be describing legitimate problems. The projects that work best tend to involve residents in decisions from the start, and to combine wild areas with maintained paths and clear sightlines. Rewilding imposed from above is likely to be resented, and resentment is a poor foundation for long-term care."
      },
      {
        label: 'G',
        text: "How much can cities contribute to conservation? Urban areas occupy a small fraction of the land surface but consume a disproportionate share of resources, and the habitats they contain are usually small and isolated. A network of gardens and parks can support pollinators and birds, and some studies show that carefully designed corridors allow species to move between patches. It cannot substitute for protected forests, wetlands or grasslands. The danger is that visible urban greening becomes an excuse for destroying biodiversity elsewhere; a city that plants wildflowers while approving the clearance of ancient woodland has not become sustainable. The idea of net gain, now written into planning policy in several countries, is meant to prevent this, but its accounting is difficult and its enforcement uneven."
      },
      {
        label: 'H',
        text: "None of this is an argument for returning to concrete and herbicides. The case for bringing ecological processes back into cities is strong: the flood protection is real, the cooling is real, and the moral claim that other species have a place in human settlements does not depend on a randomised trial. What the evidence does not support is the belief that rewilding is automatically good, or that a wilder city will be a fairer one. The movement would be more persuasive if it were more candid about costs, more careful about measurement and more serious about who gains. The strongest argument for urban rewilding is not that it restores a lost wilderness. It is that it forces the city to negotiate with the non-human world instead of pretending that the choice is between order and chaos."
      }
    ],
    vocabularyList: [
      {
        term: 'rewilding',
        partOfSpeech: 'noun',
        phonetic: '/ˌriːˈwaɪl.dɪŋ/',
        definition: 'The practice of restoring natural processes in an area while reducing human control over it.',
        contextSentence: 'Urban rewilding is the most ambitious response to this legacy.'
      },
      {
        term: 'succession',
        partOfSpeech: 'noun',
        phonetic: '/səkˈseʃ.ən/',
        definition: 'The natural process by which one community of plants or animals is gradually replaced by another over time.',
        contextSentence: 'Most practitioners therefore use the word more loosely, to mean the replacement of intensive management with ecological succession.'
      },
      {
        term: 'biophilia',
        partOfSpeech: 'noun',
        phonetic: '/ˌbaɪ.əʊˈfɪl.i.ə/',
        definition: 'The supposed innate human tendency to respond positively to living things and natural environments.',
        contextSentence: 'Under the biophilia hypothesis, associated with the biologist Edward O. Wilson, humans have an inherited tendency to respond positively to living things.'
      },
      {
        term: 'displace',
        partOfSpeech: 'verb',
        phonetic: '/dɪsˈpleɪs/',
        definition: 'To force people or animals to leave the place where they live.',
        contextSentence: 'Green improvements raise property values, and rising values displace the residents who benefited least from the improvement.'
      },
      {
        term: 'resentment',
        partOfSpeech: 'noun',
        phonetic: '/rɪˈzent.mənt/',
        definition: 'A feeling of anger caused by being treated unfairly or having something imposed on you.',
        contextSentence: 'Rewilding imposed from above is likely to be resented, and resentment is a poor foundation for long-term care.'
      },
      {
        term: 'candid',
        partOfSpeech: 'adjective',
        phonetic: '/ˈkæn.dɪd/',
        definition: 'Honest and direct, especially about something difficult or embarrassing.',
        contextSentence: 'The movement would be more persuasive if it were more candid about costs, more careful about measurement and more serious about who gains.'
      },
      {
        term: 'disproportionate',
        partOfSpeech: 'adjective',
        phonetic: '/ˌdɪs.prəˈpɔː.ʃən.ət/',
        definition: 'Too large or too small in comparison with something else.',
        contextSentence: 'Urban areas occupy a small fraction of the land surface but consume a disproportionate share of resources'
      },
      {
        term: 'negotiate',
        partOfSpeech: 'verb',
        phonetic: '/nɪˈɡəʊ.ʃi.eɪt/',
        definition: 'To discuss something with other people in order to reach an agreement or a workable arrangement.',
        contextSentence: 'It is that it forces the city to negotiate with the non-human world instead of pretending that the choice is between order and chaos.'
      }
    ],
    questionGroups: [
      {
        type: 'yes_no_not_given',
        groupTitle: 'Questions 27–32: Yes / No / Not Given',
        instructions: 'Do the following statements agree with the claims of the writer in the Reading Passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        questions: [
          {
            id: 'ur-q27',
            questionNumber: 27,
            type: 'yes_no_not_given',
            prompt: 'The writer believes that the evidence for urban rewilding is as strong as the hopes invested in it.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph A',
            evidenceSentence: 'The ambition is admirable. Whether the movement deserves the confidence it now attracts is a more difficult question, and one that its supporters have been slow to ask.',
            explanation: 'The writer calls the ambition admirable but questions whether the movement deserves its current confidence, which contradicts the idea that the evidence is equally strong (NO).',
            linearThinking: {
              analyzePredict: 'Find the writer\'s evaluation of the confidence behind urban rewilding.',
              locateSentence: 'Paragraph A: "Whether the movement deserves the confidence it now attracts is a more difficult question..."',
              coreIdeaConnection: 'A more difficult question = the evidence is not as strong as the hopes.',
              paraphrasePairs: [
                { passageText: 'the confidence it now attracts', questionText: 'the hopes invested in it' },
                { passageText: 'a more difficult question', questionText: 'not as strong' }
              ]
            }
          },
          {
            id: 'ur-q28',
            questionNumber: 28,
            type: 'yes_no_not_given',
            prompt: 'The writer thinks that disagreements about the meaning of rewilding have practical consequences.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph B',
            evidenceSentence: 'The distinction matters because different definitions support different claims.',
            explanation: 'The writer says the distinction matters because different definitions support different claims, which supports the statement (YES).',
            linearThinking: {
              analyzePredict: 'Find the sentence linking definitions to their consequences.',
              locateSentence: 'Paragraph B: "The distinction matters because different definitions support different claims."',
              coreIdeaConnection: 'Definitions supporting different claims = disagreements with practical consequences.',
              paraphrasePairs: [
                { passageText: 'The distinction matters', questionText: 'have practical consequences' },
                { passageText: 'different definitions support different claims', questionText: 'disagreements about the meaning' }
              ]
            }
          },
          {
            id: 'ur-q29',
            questionNumber: 29,
            type: 'yes_no_not_given',
            prompt: 'The writer regards the Singapore project as a model that other cities can easily reproduce.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Yet the Singapore case is unusual.',
            explanation: 'The writer stresses that Singapore is unusual because the state owns most of the land, has ample funding and can coordinate planning, so it cannot easily be reproduced (NO).',
            linearThinking: {
              analyzePredict: 'Check how the writer characterises the Singapore case.',
              locateSentence: 'Paragraph C: "Yet the Singapore case is unusual."',
              coreIdeaConnection: 'Unusual plus ample funding and state land ownership contradicts easily reproduce.',
              paraphrasePairs: [{ passageText: 'the Singapore case is unusual', questionText: 'a model that other cities can easily reproduce' }],
              distractorAnalysis: 'The project is described as successful, but success is not the same as easy transferability.'
            }
          },
          {
            id: 'ur-q30',
            questionNumber: 30,
            type: 'yes_no_not_given',
            prompt: 'The writer accepts that the environmental achievements of the Bosco Verticale have been exaggerated.',
            correctAnswer: 'YES',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Measured evidence is thinner than the publicity suggests.',
            explanation: 'The writer says measured evidence is thinner than the publicity suggests, accepting that the claims have been exaggerated (YES).',
            linearThinking: {
              analyzePredict: 'Find the writer\'s assessment of the evidence behind the vertical forest claims.',
              locateSentence: 'Paragraph D: "Measured evidence is thinner than the publicity suggests."',
              coreIdeaConnection: 'Evidence thinner than publicity = achievements exaggerated.',
              paraphrasePairs: [
                { passageText: 'Measured evidence is thinner', questionText: 'achievements have been exaggerated' },
                { passageText: 'the publicity', questionText: 'the environmental achievements' }
              ]
            }
          },
          {
            id: 'ur-q31',
            questionNumber: 31,
            type: 'yes_no_not_given',
            prompt: 'The writer believes that most city residents prefer wild spaces to manicured parks.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'There is also a question of whose preferences count.',
            explanation: 'The writer discusses whose preferences count and notes that residents may object to wildness, but never states what most residents prefer. The comparison is therefore not given.',
            linearThinking: {
              analyzePredict: 'Search for a statement about the preferences of the majority.',
              locateSentence: 'Paragraph F: "There is also a question of whose preferences count."',
              coreIdeaConnection: 'A question about whose preferences count does not reveal the preferences of most residents.',
              distractorAnalysis: 'The paragraph mentions complaints about rats and visibility, which might suggest opposition, but it never quantifies or compares preferences.'
            }
          },
          {
            id: 'ur-q32',
            questionNumber: 32,
            type: 'yes_no_not_given',
            prompt: 'The writer agrees that complaints about rats and visibility should be dismissed as hostility to nature.',
            correctAnswer: 'NO',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Residents who complain are sometimes dismissed as hostile to nature, when they may simply be describing legitimate problems.',
            explanation: 'The writer says such residents may simply be describing legitimate problems, so the complaints should not be dismissed (NO).',
            linearThinking: {
              analyzePredict: 'Find the writer\'s attitude to residents who object to wildness.',
              locateSentence: 'Paragraph F: "...when they may simply be describing legitimate problems."',
              coreIdeaConnection: 'Legitimate problems contradicts should be dismissed.',
              paraphrasePairs: [
                { passageText: 'may simply be describing legitimate problems', questionText: 'should be dismissed as hostility to nature' }
              ]
            }
          }
        ]
      },
      {
        type: 'matching_information',
        groupTitle: 'Questions 33–36: Matching Information',
        instructions: 'The Reading Passage has eight paragraphs, A–H. Which paragraph contains the following information? Choose the correct letter, A–H. NB You may use any letter more than once.',
        questions: [
          {
            id: 'ur-q33',
            questionNumber: 33,
            type: 'matching_information',
            prompt: 'a reference to a project whose success depended on reliable public funding',
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'The state owns most of the land, has ample funding and can coordinate planning across agencies.',
            explanation: 'Paragraph C explains that Singapore\'s success depended on state ownership, ample funding and coordinated planning.',
            linearThinking: {
              analyzePredict: 'Scan for money, government or public resources.',
              locateSentence: 'Paragraph C: "...has ample funding and can coordinate planning across agencies."',
              coreIdeaConnection: 'Ample funding from the state = reliable public funding.',
              paraphrasePairs: [
                { passageText: 'ample funding', questionText: 'reliable public funding' },
                { passageText: 'the state owns most of the land', questionText: 'public' }
              ]
            }
          },
          {
            id: 'ur-q34',
            questionNumber: 34,
            type: 'matching_information',
            prompt: 'an example of a green feature whose long-term performance has been questioned',
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'a study of similar facades found that many plants died within a few years.',
            explanation: 'Paragraph D questions the long-term performance of vertical greening by noting that many plants died within a few years.',
            linearThinking: {
              analyzePredict: 'Look for evidence about how well green features work over time.',
              locateSentence: 'Paragraph D: "...many plants died within a few years."',
              coreIdeaConnection: 'Plants dying within a few years = long-term performance questioned.',
              paraphrasePairs: [
                { passageText: 'many plants died within a few years', questionText: 'long-term performance has been questioned' }
              ]
            }
          },
          {
            id: 'ur-q35',
            questionNumber: 35,
            type: 'matching_information',
            prompt: 'an explanation of how environmental improvements can disadvantage existing residents',
            correctAnswer: 'F',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Green improvements raise property values, and rising values displace the residents who benefited least from the improvement.',
            explanation: 'Paragraph F explains that green improvements raise property values and displace the residents who benefited least.',
            linearThinking: {
              analyzePredict: 'Find the link between greener neighbourhoods and housing costs.',
              locateSentence: 'Paragraph F: "Green improvements raise property values, and rising values displace the residents..."',
              coreIdeaConnection: 'Rising values displacing residents = improvements disadvantage existing residents.',
              paraphrasePairs: [
                { passageText: 'raise property values', questionText: 'environmental improvements' },
                { passageText: 'displace the residents', questionText: 'disadvantage existing residents' }
              ]
            }
          },
          {
            id: 'ur-q36',
            questionNumber: 36,
            type: 'matching_information',
            prompt: 'a warning that greening one area may be used to justify damage in another',
            correctAnswer: 'G',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The danger is that visible urban greening becomes an excuse for destroying biodiversity elsewhere',
            explanation: 'Paragraph G warns that visible urban greening may become an excuse for destroying biodiversity elsewhere.',
            linearThinking: {
              analyzePredict: 'Scan for a warning about offsetting or damage somewhere else.',
              locateSentence: 'Paragraph G: "...becomes an excuse for destroying biodiversity elsewhere..."',
              coreIdeaConnection: 'Destroying biodiversity elsewhere = damage in another area; greening one area = urban greening.',
              paraphrasePairs: [
                { passageText: 'destroying biodiversity elsewhere', questionText: 'justify damage in another' },
                { passageText: 'visible urban greening', questionText: 'greening one area' }
              ]
            }
          }
        ]
      },
      {
        type: 'multiple_choice',
        groupTitle: 'Questions 37–40: Multiple Choice',
        instructions: 'Choose the correct letter, A, B, C or D.',
        questions: [
          {
            id: 'ur-q37',
            questionNumber: 37,
            type: 'multiple_choice',
            prompt: 'What is the writer\'s main criticism of research on the psychological benefits of nature?',
            options: [
              'A. It is funded by property developers.',
              'B. It ignores the views of biologists.',
              'C. It uses too many participants.',
              'D. It rarely isolates the effect of nature from other factors.'
            ],
            correctAnswer: 'D',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: 'Samples are often small, participants are rarely representative, and researchers cannot easily separate the effect of greenery from the effect of quiet, exercise or simply leaving the office.',
            explanation: 'The writer says researchers cannot easily separate the effect of greenery from quiet, exercise or leaving the office, so the effect of nature is rarely isolated (Option D).',
            linearThinking: {
              analyzePredict: 'Find the sentence listing the weaknesses of the psychological studies.',
              locateSentence: 'Paragraph E: "...cannot easily separate the effect of greenery from the effect of quiet, exercise..."',
              coreIdeaConnection: 'Cannot separate greenery from other factors = rarely isolates the effect of nature.',
              paraphrasePairs: [
                { passageText: 'cannot easily separate the effect of greenery', questionText: 'rarely isolates the effect of nature' },
                { passageText: 'the effect of quiet, exercise', questionText: 'other factors' }
              ],
              distractorAnalysis: 'C is the opposite of the passage, which says samples are often small; A and B are not mentioned.'
            }
          },
          {
            id: 'ur-q38',
            questionNumber: 38,
            type: 'multiple_choice',
            prompt: 'According to the writer, why can opposition to rewilding be legitimate?',
            options: [
              'A. Wild areas always increase crime.',
              'B. Long grass and dense shrubs can create practical problems for residents.',
              'C. Residents prefer concrete to plants.',
              'D. Rewilding projects are usually illegal.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: 'Wildness can look like mess: long grass may attract rats, dense shrubs may reduce visibility, and fallen leaves may block drains.',
            explanation: 'The writer accepts that wildness can create practical problems such as rats, reduced visibility and blocked drains (Option B).',
            linearThinking: {
              analyzePredict: 'Find the examples of problems caused by wildness.',
              locateSentence: 'Paragraph F: "...long grass may attract rats, dense shrubs may reduce visibility..."',
              coreIdeaConnection: 'Rats, visibility and drains = practical problems for residents.',
              paraphrasePairs: [
                { passageText: 'long grass may attract rats, dense shrubs may reduce visibility', questionText: 'practical problems for residents' }
              ],
              distractorAnalysis: 'A overstates the passage with "always"; C is not claimed; D is not mentioned.'
            }
          },
          {
            id: 'ur-q39',
            questionNumber: 39,
            type: 'multiple_choice',
            prompt: 'What does the writer suggest about the relationship between urban greening and conservation?',
            options: [
              'A. Urban greening should not be used to justify damage to other habitats.',
              'B. Cities can replace protected habitats if they plant enough trees.',
              'C. Protected forests are less important than city parks.',
              'D. Net gain policies have stopped all habitat loss.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph G',
            evidenceSentence: 'The danger is that visible urban greening becomes an excuse for destroying biodiversity elsewhere',
            explanation: 'The writer warns that urban greening can become an excuse for destroying biodiversity elsewhere, so it should not justify damage to other habitats (Option A).',
            linearThinking: {
              analyzePredict: 'Find the sentence warning about the misuse of urban greening.',
              locateSentence: 'Paragraph G: "...becomes an excuse for destroying biodiversity elsewhere..."',
              coreIdeaConnection: 'An excuse for destroying biodiversity elsewhere = justify damage to other habitats.',
              paraphrasePairs: [
                { passageText: 'an excuse for destroying biodiversity elsewhere', questionText: 'justify damage to other habitats' }
              ],
              distractorAnalysis: 'B and C contradict the paragraph, which says cities cannot substitute for protected areas; D overstates the effect of net gain, whose enforcement is described as uneven.'
            }
          },
          {
            id: 'ur-q40',
            questionNumber: 40,
            type: 'multiple_choice',
            prompt: 'Which of the following best describes the writer\'s overall position?',
            options: [
              'A. Urban rewilding is an expensive distraction from conservation.',
              'B. Urban rewilding has been proved to improve every aspect of city life.',
              'C. Urban rewilding is valuable but needs greater honesty about evidence and fairness.',
              'D. Urban rewilding should be abandoned until the science is settled.'
            ],
            correctAnswer: 'C',
            evidenceParagraph: 'Paragraph H',
            evidenceSentence: 'The movement would be more persuasive if it were more candid about costs, more careful about measurement and more serious about who gains.',
            explanation: 'The writer supports the case for urban rewilding but argues for more candour about costs, better measurement and greater attention to fairness (Option C).',
            linearThinking: {
              analyzePredict: 'Look at the balanced conclusion: what does the writer support, and what does he criticise?',
              locateSentence: 'Paragraph H: "...more candid about costs, more careful about measurement and more serious about who gains."',
              coreIdeaConnection: 'Candid about costs and serious about who gains = honesty about evidence and fairness; the case is still strong = valuable.',
              paraphrasePairs: [
                { passageText: 'more candid about costs', questionText: 'greater honesty' },
                { passageText: 'more serious about who gains', questionText: 'fairness' }
              ],
              distractorAnalysis: 'A and D deny the value the writer explicitly accepts; B overstates the evidence, which the writer repeatedly calls limited.'
            }
          }
        ]
      }
    ]
  }
];
