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
    title: 'Biomimicry: Engineering Inspired by Nature',
    topic: 'Sustainable Engineering & Materials',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 710,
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
    title: 'The Enigma of the Indus Valley Civilization',
    topic: 'Archaeology & Ancient Urban Planning',
    difficulty: 'Passage 1 (Easy)',
    recommendedTimeMinutes: 20,
    wordCount: 810,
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
    title: 'Deep-Sea Hydrothermal Vents and Chemosynthesis',
    topic: 'Oceanography & Astrobiology',
    difficulty: 'Passage 2 (Medium)',
    recommendedTimeMinutes: 20,
    wordCount: 830,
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
    title: 'The Renaissance of Urban Rewilding',
    topic: 'Urban Ecology & Environmental Architecture',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 880,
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
  {
    id: 'rd-decision-making',
    title: 'Heuristics and the Dual-Process Theory of Cognition',
    topic: 'Behavioral Economics & Cognitive Psychology',
    difficulty: 'Passage 3 (Hard)',
    recommendedTimeMinutes: 20,
    wordCount: 860,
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
            evidenceParagraph: 'Paragraph B and C',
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
  }
];
