import { ReadingPassage } from '@/types/reading';

export const DEFAULT_READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'rd-sleep-memory',
    title: 'The Architecture of Sleep and Memory Consolidation',
    topic: 'Cognitive Neuroscience',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 780,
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
            prompt: 'Acetylcholine concentrations increase significantly during slow-wave sleep.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph C',
            evidenceSentence: 'Levels of acetylcholine, a neurotransmitter linked with sensory perception and encoding, plunge drastically.',
            explanation: 'Paragraph C notes that acetylcholine levels "plunge drastically" (drop steeply), directly contradicting the claim that they "increase significantly" (FALSE).'
          },
          {
            id: 'q4',
            questionNumber: 4,
            type: 'true_false_not_given',
            prompt: 'Researchers have identified the exact dietary factors that regulate REM sleep duration.',
            correctAnswer: 'NOT GIVEN',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: '',
            explanation: 'While Paragraph D discusses REM sleep and its impact on creative associations, the text makes no mention of dietary or nutritional factors regulating its duration (NOT GIVEN).'
          },
          {
            id: 'q5',
            questionNumber: 5,
            type: 'true_false_not_given',
            prompt: 'Targeted memory reactivation (TMR) has already been approved as an official medical cure for dementia.',
            correctAnswer: 'FALSE',
            evidenceParagraph: 'Paragraph F',
            evidenceSentence: '...inaugurating an era where therapeutic sleep interventions might help patients recovering from stroke or decelerate cognitive decline in early-stage dementia.',
            explanation: 'Paragraph F notes that TMR is in "Early trials" and "might help" decelerate decline, not that it is an approved official medical cure (FALSE).'
          }
        ]
      },
      {
        instructions: 'Choose the correct letter, A, B, C or D.',
        type: 'multiple_choice',
        questions: [
          {
            id: 'q6',
            questionNumber: 6,
            type: 'multiple_choice',
            prompt: 'According to Paragraph D, what is the primary cognitive benefit of REM sleep?',
            options: [
              'A. Transferring factual lists directly into short-term storage.',
              'B. Facilitating creative problem-solving and abstract associations.',
              'C. Reducing the total amount of acetylcholine in the neural pathway.',
              'D. Repairing physical cellular damage in the muscular system.'
            ],
            correctAnswer: 'B',
            evidenceParagraph: 'Paragraph D',
            evidenceSentence: 'Rather than reinforcing concrete facts, REM sleep facilitates the extraction of overarching concepts, associative connections, and creative problem-solving.',
            explanation: 'The passage directly states: "REM sleep facilitates the extraction of overarching concepts, associative connections, and creative problem-solving." (Option B).'
          },
          {
            id: 'q7',
            questionNumber: 7,
            type: 'multiple_choice',
            prompt: 'In Paragraph E, restricting sleep to under six hours following study resulted in:',
            options: [
              'A. A loss of up to 40% of newly memorized vocabulary.',
              'B. Permanent irreversible damage to the neocortex.',
              'C. An immediate 30% increase in sensory perception.',
              'D. A complete elimination of sharp-wave ripples.'
            ],
            correctAnswer: 'A',
            evidenceParagraph: 'Paragraph E',
            evidenceSentence: '...demonstrate that up to 40% of newly learned vocabulary is irrevocably lost if sleep is truncated to less than six hours...',
            explanation: 'Paragraph E confirms that "up to 40% of newly learned vocabulary is irrevocably lost if sleep is truncated to less than six hours" (Option A).'
          }
        ]
      }
    ]
  },
  {
    id: 'rd-biomimicry',
    title: 'Biomimicry: Engineering Solutions Inspired by Natural Selection',
    topic: 'Evolutionary Engineering',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 650,
    paragraphs: [
      {
        label: 'A',
        text: 'For roughly 3.8 billion years, biological organisms on Earth have undergone relentless trial and error under the unforgiving scrutiny of natural selection. The resulting flora and fauna represent billions of masterclasses in structural efficiency, aerodynamic optimization, and sustainable resource management. Biomimicry — the design discipline that borrows time-tested models, systems, and elements from nature to resolve complex human challenges — has rapidly evolved from a fringe scientific curiosity into a dominant paradigm in modern architecture, transportation, and materials science.'
      },
      {
        label: 'B',
        text: 'One of the most celebrated archetypes of biomimetic engineering is the high-speed Shinkansen bullet train in Japan. In the 1990s, early iterations of the 500-Series train were plagued by severe acoustic issues: upon exiting tunnels at speeds exceeding 300 kilometres per hour, the abrupt displacement of pressurized air generated an explosive sonic boom that rattled residential windows kilometres away. Eiji Nakatsu, the chief engineer and an avid birdwatcher, observed how the kingfisher plunged effortlessly from low-density air into dense water to catch fish with scarcely a splash. By redesigning the train nose to replicate the kingfisher beak, engineers eliminated the boom, reduced drag by 30%, and increased energy efficiency by 15%.'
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
  }
];
