// Learner-facing enrichment for vocabulary items (English only).
// For each word: a simple definition, the real-life situations where it is the
// preferred choice and why, what to avoid, and how to use it in IELTS.

export interface VocabUsageSituation {
  situation: string; // e.g. "Academic essays about the environment"
  why: string; // why this word is the best choice in this situation
  register: 'formal' | 'neutral' | 'informal';
  example: string; // natural English example sentence for that situation
}

export interface VocabEnrichment {
  definition_simple: string; // plain-English learner definition, one sentence
  cefr: 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  collocations: string[]; // 4–6 common collocations / patterns
  word_family: string[]; // related forms; [] if none
  usage: VocabUsageSituation[]; // 2–3 situations, most to least typical
  avoid_when: string; // when NOT to use it / a more natural alternative
  common_mistake?: { wrong: string; right: string; why: string };
  ielts_tip: string; // which IELTS task/topic it suits and how to use it
}

// Keys are the term in lower case
export const VOCAB_ENRICHMENT: Record<string, VocabEnrichment> = {
  condolence: {
    definition_simple: "An expression of sympathy to someone whose family member or friend has died.",
    cefr: "C1",
    collocations: ["offer your condolences", "express condolences", "deepest condolences", "a letter of condolence", "send condolences to"],
    word_family: ["condole (v, rare)"],
    usage: [
      {
        situation: "Cards, letters and messages to someone who is grieving",
        why: "It is the most polite and standard word to use when writing a card or message to someone who has just lost a family member.",
        register: "formal",
        example: "Please accept my deepest condolences on the loss of your father.",
      },
      {
        situation: "Official statements by governments, companies or organisations",
        why: "It is the expected word in official statements after a disaster or accident in which people have died.",
        register: "formal",
        example: "The prime minister offered his condolences to the families of the victims.",
      },
      {
        situation: "Speaking to a colleague or acquaintance after a death",
        why: "In speech the short phrase 'my condolences' works, although people more often say 'I'm so sorry for your loss'.",
        register: "neutral",
        example: "I heard about your grandmother. My condolences.",
      },
    ],
    avoid_when: "Do not use it for small disappointments such as failing a test or losing a phone; just say 'I'm sorry to hear that'.",
    common_mistake: {
      wrong: "Please accept my condolence.",
      right: "Please accept my condolences.",
      why: "When expressing sympathy, the word is almost always plural: 'condolences'.",
    },
    ielts_tip: "It is rarely needed in Writing Task 2, but it is useful in General Training Task 1 for a letter of sympathy, or in Speaking when you describe a sad event.",
  },

  intuitively: {
    definition_simple: "In a way that is based on feelings or instinct rather than on careful reasoning or facts.",
    cefr: "C1",
    collocations: ["intuitively obvious", "intuitively appealing", "know intuitively", "intuitively understand", "seem intuitively right"],
    word_family: ["intuition (n)", "intuitive (adj)", "counter-intuitive (adj)", "counter-intuitively (adv)"],
    usage: [
      {
        situation: "Academic writing about ideas that seem true before evidence is checked",
        why: "Use it to say an idea 'feels right' before you present evidence that supports or challenges it.",
        register: "formal",
        example: "Intuitively, more homework should lead to better results, but the research suggests otherwise.",
      },
      {
        situation: "Describing technology or design that is easy to use without instructions",
        why: "It is very common when praising an app or device that is easy to use without any instructions.",
        register: "neutral",
        example: "The app is intuitively designed, so even my grandparents can use it.",
      },
      {
        situation: "Talking about personal decisions and gut feelings",
        why: "Use it when you describe feeling that something is right or wrong without being able to explain why.",
        register: "neutral",
        example: "I intuitively knew that the job wasn't right for me.",
      },
    ],
    avoid_when: "Do not use it when you have actually analysed something carefully; in everyday speech, 'I just felt' or 'my gut told me' is simpler.",
    ielts_tip: "In Writing Task 2, starting a counter-argument with 'Intuitively, ... However, ...' shows analytical thinking; in Speaking, use 'intuitive' to describe technology.",
  },

  compelling: {
    definition_simple: "So strong, convincing or interesting that you have to believe it or pay attention to it.",
    cefr: "C1",
    collocations: ["compelling evidence", "a compelling argument", "a compelling reason", "make a compelling case", "a compelling story"],
    word_family: ["compel (v)", "compellingly (adv)", "compulsion (n)", "compulsory (adj)"],
    usage: [
      {
        situation: "Academic essays evaluating evidence or arguments",
        why: "It is an ideal word for judging an argument or piece of evidence as very convincing, instead of 'very good' or 'strong'.",
        register: "formal",
        example: "There is compelling evidence that air pollution shortens life expectancy.",
      },
      {
        situation: "Reviews of books, films and stories",
        why: "Use it to praise a story or film that is so gripping you cannot stop watching.",
        register: "neutral",
        example: "The documentary tells a compelling story about life in the Arctic.",
      },
      {
        situation: "Business and job applications",
        why: "Use it for a reason or proposal that is strong enough to make other people accept it.",
        register: "neutral",
        example: "Your cover letter needs to give a compelling reason why they should hire you.",
      },
    ],
    avoid_when: "Do not use it for things that are only 'quite good'; for simple ideas, use 'convincing' or 'interesting'.",
    common_mistake: {
      wrong: "The scientists found compelled evidence.",
      right: "The scientists found compelling evidence.",
      why: "'Compelled' means 'forced' (I felt compelled to help); the adjective for convincing evidence is 'compelling'.",
    },
    ielts_tip: "Examiners value 'compelling evidence/argument' in Writing Task 2, especially in body paragraphs when giving examples or in the conclusion.",
  },

  profound: {
    definition_simple: "Very great or strong in effect, or showing deep knowledge and understanding.",
    cefr: "C1",
    collocations: ["a profound impact on", "profound changes", "a profound influence", "profoundly affect", "profound implications"],
    word_family: ["profoundly (adv)", "profundity (n)"],
    usage: [
      {
        situation: "Essays about the effects of technology, globalisation or social change",
        why: "Use it to stress a very large and long-lasting effect, instead of 'big' or 'huge'.",
        register: "formal",
        example: "The internet has had a profound impact on the way young people form friendships.",
      },
      {
        situation: "Describing deep thoughts, ideas or emotional experiences",
        why: "Use it for an idea, saying or experience that is deep and makes you reflect.",
        register: "neutral",
        example: "Living abroad for a year was a profound experience for me.",
      },
    ],
    avoid_when: "Do not use it for small effects or trivial things ('a profound lunch' is wrong); for ordinary cases, use 'significant' or 'big'.",
    ielts_tip: "Replace 'have a big effect on' with 'have a profound impact on' in Writing Task 2 (technology, education, globalisation) to raise your Lexical Resource score.",
  },

  constrained: {
    definition_simple: "Limited or restricted by something such as money, time, rules or circumstances.",
    cefr: "C1",
    collocations: ["constrained by", "financially constrained", "severely constrained", "time-constrained", "budget-constrained"],
    word_family: ["constrain (v)", "constraint (n)", "unconstrained (adj)"],
    usage: [
      {
        situation: "Academic and policy writing about limited resources",
        why: "Use it to say that governments, schools or organisations are limited by budgets or resources.",
        register: "formal",
        example: "Many rural schools are constrained by tight budgets and a shortage of teachers.",
      },
      {
        situation: "Work and project planning",
        why: "Use it to describe a project that is limited by time or staff.",
        register: "neutral",
        example: "We were constrained by the deadline, so we had to simplify the design.",
      },
      {
        situation: "Describing feelings of not being free to act naturally",
        why: "Use it when someone feels restricted and cannot express themselves freely.",
        register: "neutral",
        example: "She felt constrained by the strict dress code at her new office.",
      },
    ],
    avoid_when: "In everyday conversation, 'limited' or 'restricted' sounds more natural; there is no need for 'constrained' with small matters.",
    common_mistake: {
      wrong: "The project was constrained from a small budget.",
      right: "The project was constrained by a small budget.",
      why: "The preposition that shows the cause of the limit is 'by', not 'from'.",
    },
    ielts_tip: "Use 'financially constrained' or 'constrained by limited resources' in Writing Task 2 essays on education, public healthcare or developing countries.",
  },

  affiliation: {
    definition_simple: "A connection or link with a political party, religion, organisation or institution.",
    cefr: "C1",
    collocations: ["political affiliation", "religious affiliation", "party affiliation", "affiliation with", "institutional affiliation"],
    word_family: ["affiliate (v)", "affiliate (n)", "affiliated (adj)"],
    usage: [
      {
        situation: "Discussing politics, religion and identity",
        why: "Use it for the party or religion someone belongs to, usually in formal writing or the news.",
        register: "formal",
        example: "Employers should not ask candidates about their political affiliation.",
      },
      {
        situation: "Academic papers and university connections",
        why: "Use it to state which university or institute a researcher works for.",
        register: "formal",
        example: "Each author's institutional affiliation is listed below the title.",
      },
    ],
    avoid_when: "Do not use it for personal relationships such as friends or family; in everyday speech, 'connection' or 'link' is simpler.",
    ielts_tip: "It is useful in Writing Task 2 on politics, religion or discrimination, for example 'regardless of their religious affiliation'.",
  },

  hardwired: {
    definition_simple: "Describes a behaviour or ability that is natural and automatic because it is built into the brain or genes.",
    cefr: "C1",
    collocations: ["hardwired into the brain", "be hardwired to do something", "genetically hardwired", "hardwired behaviour", "a hardwired response"],
    word_family: ["hardwire (v)"],
    usage: [
      {
        situation: "Psychology and science writing about human nature",
        why: "Use it for behaviour that is innate and comes from evolution rather than from learning.",
        register: "neutral",
        example: "Humans seem to be hardwired to notice faces from the moment they are born.",
      },
      {
        situation: "Casual explanations of personal habits",
        why: "Use it, often humorously, to explain a personal habit that is hard to break.",
        register: "informal",
        example: "I'm just hardwired to worry before exams.",
      },
      {
        situation: "Technology and electrical connections (literal sense)",
        why: "This is the original technical meaning: a device is connected by fixed wires rather than wirelessly.",
        register: "neutral",
        example: "The security cameras are hardwired into the building's power supply.",
      },
    ],
    avoid_when: "Do not use it for habits created by learning or culture; say 'learned' or 'deeply ingrained' instead.",
    common_mistake: {
      wrong: "Babies are hardwired with recognising their mother's voice.",
      right: "Babies are hardwired to recognise their mother's voice.",
      why: "The standard pattern is 'be hardwired to + base verb'.",
    },
    ielts_tip: "Use it in Writing Task 2 or Speaking Part 3 on human nature, children's behaviour or the 'nature vs nurture' debate.",
  },

  symmetries: {
    definition_simple: "Symmetry is the quality of having two halves or parts that match each other exactly; 'symmetries' refers to several such matching patterns.",
    cefr: "C1",
    collocations: ["perfect symmetry", "bilateral symmetry", "radial symmetry", "a sense of symmetry", "lack of symmetry", "symmetries in nature"],
    word_family: ["symmetry (n)", "symmetrical (adj)", "symmetric (adj)", "symmetrically (adv)", "asymmetry (n)", "asymmetrical (adj)"],
    usage: [
      {
        situation: "Biology, mathematics and science texts",
        why: "Use it to describe the body shapes of living things, geometry or patterns in nature.",
        register: "formal",
        example: "Most animals, including humans, show bilateral symmetry.",
      },
      {
        situation: "Architecture, art and design",
        why: "Use it to praise the balance and harmony of a building or work of art.",
        register: "neutral",
        example: "Visitors admire the perfect symmetry of the temple's design.",
      },
      {
        situation: "Academic comparisons of two situations",
        why: "In a figurative sense, it means matching or parallel features between two events or periods.",
        register: "formal",
        example: "Historians have noted striking symmetries between the two economic crises.",
      },
    ],
    avoid_when: "In everyday conversation, 'both sides look the same' or 'balanced' is more natural; the plural 'symmetries' appears mainly in academic texts.",
    ielts_tip: "It is useful in Speaking Part 2 when describing a building or work of art; in Reading, watch for 'symmetrical/asymmetry' in passages on biology or architecture.",
  },

  "co-evolution": {
    definition_simple: "The process in which two or more species, or things, change over time in response to each other.",
    cefr: "C2",
    collocations: ["the co-evolution of", "co-evolution between", "a process of co-evolution", "co-evolve with", "long-term co-evolution"],
    word_family: ["co-evolve (v)", "co-evolutionary (adj)", "evolution (n)", "evolve (v)"],
    usage: [
      {
        situation: "Biology texts about species that influence each other",
        why: "It is the precise term for two species changing over time to adapt to each other, such as flowers and the insects that pollinate them.",
        register: "formal",
        example: "The co-evolution of flowers and bees has produced remarkable shapes and colours.",
      },
      {
        situation: "Human–animal relationships, such as dogs and people",
        why: "Use it in reading passages about the history of animal domestication.",
        register: "formal",
        example: "Some researchers argue that dogs and humans went through thousands of years of co-evolution.",
      },
      {
        situation: "Figurative use for technology and society",
        why: "In a figurative, academic sense, it describes two fields that develop side by side and influence each other.",
        register: "formal",
        example: "The book examines the co-evolution of smartphones and social media habits.",
      },
    ],
    avoid_when: "This is a technical term that is almost never used in daily conversation; you can simply say 'developed together'.",
    ielts_tip: "It appears mainly in IELTS Reading (biology and animal passages); knowing its meaning helps you answer True/False/Not Given questions faster.",
  },

  "companion animals": {
    definition_simple: "Animals such as dogs and cats that people keep at home for company rather than for work or food.",
    cefr: "C1",
    collocations: ["keep companion animals", "owners of companion animals", "the welfare of companion animals", "companion animal ownership", "the benefits of companion animals"],
    word_family: ["companion (n)", "companionship (n)"],
    usage: [
      {
        situation: "Academic and scientific writing about pets",
        why: "It is a formal term used instead of 'pets' in research and in medical or veterinary reports.",
        register: "formal",
        example: "Studies suggest that companion animals can reduce stress in elderly people.",
      },
      {
        situation: "Animal welfare policies and laws",
        why: "Use it in laws or animal-protection policies to stress the animal's role as a companion.",
        register: "formal",
        example: "The new law sets minimum standards for the care of companion animals.",
      },
    ],
    avoid_when: "In everyday conversation, use 'pets'; saying 'my companion animal' sounds very stiff and strange.",
    ielts_tip: "Use it in Writing Task 2 on animals or mental health as an alternative to 'pets' to avoid repetition.",
  },

  sanctuary: {
    definition_simple: "A protected place for wild animals, or a safe and peaceful place where people can escape danger or stress.",
    cefr: "C1",
    collocations: ["a wildlife sanctuary", "a bird sanctuary", "seek sanctuary", "find sanctuary in", "a sanctuary for", "offer sanctuary"],
    word_family: [],
    usage: [
      {
        situation: "Conservation and wildlife protection",
        why: "Use it for a protected area where animals can live safely without being hunted.",
        register: "neutral",
        example: "The elephants were moved to a sanctuary where they are protected from poachers.",
      },
      {
        situation: "Describing a peaceful personal place",
        why: "In a figurative sense, it is a place where you find peace and escape from stress.",
        register: "neutral",
        example: "My grandmother's garden was my sanctuary when I was a teenager.",
      },
      {
        situation: "News and legal contexts about refugees and protection",
        why: "Use it when people seek a place of refuge to escape danger or persecution.",
        register: "formal",
        example: "Thousands of families sought sanctuary across the border.",
      },
    ],
    avoid_when: "Do not use it for a place that is simply pleasant, like an ordinary cafe; for a general protected area, 'nature reserve' or 'protected area' also works.",
    ielts_tip: "Use 'wildlife sanctuary' in Writing Task 2 on animal conservation; in Speaking Part 2 ('Describe a place where you relax'), 'It's my sanctuary' sounds very natural.",
  },

  camaraderie: {
    definition_simple: "A feeling of friendship and trust among people who work, play or spend a lot of time together.",
    cefr: "C2",
    collocations: ["a sense of camaraderie", "build camaraderie", "camaraderie among", "team camaraderie", "foster camaraderie"],
    word_family: ["comrade (n)", "comradeship (n)"],
    usage: [
      {
        situation: "Workplaces and teams",
        why: "Use it to describe the strong team spirit between colleagues or team members.",
        register: "neutral",
        example: "The best part of my first job was the camaraderie among the staff.",
      },
      {
        situation: "Sport, the military and shared hardship",
        why: "It fits perfectly when talking about the bond that forms when people go through difficulties together.",
        register: "neutral",
        example: "Training together every morning created a strong sense of camaraderie in the team.",
      },
    ],
    avoid_when: "Do not use it for a close friendship between two people or for romance; say 'close friendship' instead. It is uncountable, so do not say 'a camaraderie'.",
    ielts_tip: "It scores well in Speaking Parts 2 and 3 when you talk about teamwork, team sports or school memories.",
  },

  catastrophic: {
    definition_simple: "Causing a sudden disaster or very serious damage and suffering.",
    cefr: "C1",
    collocations: ["catastrophic consequences", "catastrophic effects", "catastrophic failure", "catastrophic flooding", "potentially catastrophic"],
    word_family: ["catastrophe (n)", "catastrophically (adv)"],
    usage: [
      {
        situation: "Essays about climate change and natural disasters",
        why: "Use it to stress the extremely serious, large-scale consequences of climate change or natural disasters.",
        register: "formal",
        example: "Rising sea levels could have catastrophic consequences for coastal cities.",
      },
      {
        situation: "News reports on accidents and technical failures",
        why: "News reports use it when a system, bridge or aircraft fails in a very serious way.",
        register: "neutral",
        example: "Investigators believe a catastrophic engine failure caused the crash.",
      },
    ],
    avoid_when: "Do not use it for small problems like forgetting your homework (unless you are joking); for moderate problems, use 'serious' or 'severe'.",
    ielts_tip: "Use 'catastrophic consequences/effects' in Writing Task 2 on the environment, war or disease, but only when the situation is truly serious.",
  },

  deacidification: {
    definition_simple: "A process that removes or neutralises acid in materials such as old paper and books so that they last longer.",
    cefr: "C2",
    collocations: ["mass deacidification", "paper deacidification", "the deacidification process", "deacidification treatment", "the deacidification of documents"],
    word_family: ["deacidify (v)", "acid (n)", "acidic (adj)", "acidification (n)"],
    usage: [
      {
        situation: "Conservation of books, archives and historical documents",
        why: "It is the technical conservation term for treating old acidic paper so that it does not become brittle and yellow.",
        register: "formal",
        example: "The library sent its oldest newspapers for mass deacidification to stop the paper from crumbling.",
      },
      {
        situation: "Winemaking and food science",
        why: "Winemakers use it when they need to reduce the sourness of the grapes.",
        register: "formal",
        example: "In cold years, winemakers may use deacidification to balance the taste of the wine.",
      },
    ],
    avoid_when: "It is a technical term that you will almost never need in daily conversation or Speaking; you only need to recognise it when reading.",
    ielts_tip: "It appears mainly in IELTS Reading (heritage conservation, libraries, Antarctica); knowing that the prefix 'de-' means 'remove' helps you guess the meaning quickly.",
  },

  katabatic: {
    definition_simple: "Describes a wind that blows down a slope, usually cold, heavy air flowing from high ground such as an ice sheet.",
    cefr: "C2",
    collocations: ["katabatic winds", "strong katabatic winds", "katabatic flow", "katabatic winds sweep down", "fierce katabatic gusts"],
    word_family: ["anabatic (adj, opposite: wind blowing up a slope)"],
    usage: [
      {
        situation: "Polar science and meteorology",
        why: "It is the precise meteorological term for strong, cold winds blowing down from the ice plateaus of Antarctica or Greenland to the coast.",
        register: "formal",
        example: "Katabatic winds can reach more than 200 km per hour along the coast of Antarctica.",
      },
      {
        situation: "Geography textbooks and nature documentaries",
        why: "Use it to explain why a mountain area or valley has cold winds at night.",
        register: "neutral",
        example: "At night, cold katabatic air drains into the valley and the temperature drops sharply.",
      },
    ],
    avoid_when: "It is a very technical term that is almost never used in daily life; in conversation, 'strong, cold winds' is enough.",
    ielts_tip: "It often appears in IELTS Reading passages on Antarctica or weather; you do not need it in Writing or Speaking, but knowing it stops you being confused when reading.",
  },

  rookery: {
    definition_simple: "A place where large numbers of certain birds or animals, such as penguins, seals or rooks, gather to breed.",
    cefr: "C2",
    collocations: ["a penguin rookery", "a breeding rookery", "a seal rookery", "a large rookery", "visit the rookery"],
    word_family: ["rook (n)"],
    usage: [
      {
        situation: "Wildlife and Antarctic conservation",
        why: "It is the precise term for a crowded breeding area of penguins or seals.",
        register: "neutral",
        example: "Scientists count the nests in the penguin rookery every summer.",
      },
      {
        situation: "Nature documentaries and news reports",
        why: "News reports use it when describing how humans or the climate affect animal breeding areas.",
        register: "neutral",
        example: "Tourists must keep a safe distance from the rookery during the breeding season.",
      },
    ],
    avoid_when: "It is a specialist word that is rarely needed in everyday conversation; you can say 'breeding colony' or 'breeding ground' instead.",
    ielts_tip: "It appears mainly in IELTS Reading on wildlife and Antarctica; use 'breeding ground' when you need a similar idea in Writing.",
  },

  ridicule: {
    definition_simple: "Unkind words or laughter that make someone or something look stupid; as a verb, to laugh at someone in this way.",
    cefr: "C1",
    collocations: ["face ridicule", "an object of ridicule", "open to ridicule", "public ridicule", "fear of ridicule", "be ridiculed for"],
    word_family: ["ridicule (v)", "ridiculous (adj)", "ridiculously (adv)"],
    usage: [
      {
        situation: "Essays about bullying, innovation or social pressure",
        why: "Use it when discussing people who are laughed at for being different or for having new ideas.",
        register: "formal",
        example: "Many great inventors faced ridicule before their ideas were accepted.",
      },
      {
        situation: "Describing personal experiences at school or work",
        why: "Use it when telling how someone was mocked or humiliated.",
        register: "neutral",
        example: "He was ridiculed by his classmates for his strong accent.",
      },
    ],
    avoid_when: "For gentle joking between friends, 'tease' or 'make fun of' is more natural; 'ridicule' is strong and unkind.",
    common_mistake: {
      wrong: "They ridiculed at his idea.",
      right: "They ridiculed his idea.",
      why: "The verb 'ridicule' is transitive and takes a direct object without 'at' (unlike 'laugh at').",
    },
    ielts_tip: "Use 'fear of ridicule' or 'face ridicule' in Writing Task 2 on education, bullying, peer pressure or creativity.",
  },

  emancipate: {
    definition_simple: "To give people freedom from legal, social or political control or restrictions.",
    cefr: "C2",
    collocations: ["emancipate slaves", "emancipate women", "emancipate from", "be emancipated from", "economically emancipated"],
    word_family: ["emancipation (n)", "emancipated (adj)", "emancipatory (adj)"],
    usage: [
      {
        situation: "History and politics",
        why: "Use it for freeing slaves or giving legal rights to an oppressed group.",
        register: "formal",
        example: "The law emancipated thousands of enslaved people in the colony.",
      },
      {
        situation: "Gender equality and social change",
        why: "Use it when discussing women or another group being freed from traditional social restrictions.",
        register: "formal",
        example: "Access to education helped to emancipate women from traditional roles.",
      },
    ],
    avoid_when: "Do not use it for small things like 'escaping homework'; in everyday style, use 'free' or 'liberate'.",
    common_mistake: {
      wrong: "Technology has emancipated people of boring work.",
      right: "Technology has emancipated people from boring work.",
      why: "The correct pattern is 'emancipate somebody from something'.",
    },
    ielts_tip: "Use the noun phrase 'the emancipation of women' in Writing Task 2 on gender equality or changing family roles.",
  },

  congestion: {
    definition_simple: "A situation in which a place is too crowded or blocked, especially with traffic.",
    cefr: "B2",
    collocations: ["traffic congestion", "ease congestion", "reduce congestion", "a congestion charge", "severe congestion", "nasal congestion"],
    word_family: ["congested (adj)", "decongestant (n)"],
    usage: [
      {
        situation: "Essays and reports about urban transport",
        why: "It is the most standard word for writing about traffic jams in big cities and transport solutions.",
        register: "formal",
        example: "Expanding public transport is the most effective way to ease congestion in Hanoi.",
      },
      {
        situation: "Health and medicine",
        why: "Use it to describe a blocked nose or a blockage in a medical sense.",
        register: "neutral",
        example: "This medicine relieves nasal congestion caused by a cold.",
      },
      {
        situation: "Internet and network traffic",
        why: "Use it when a network slows down because too many people are using it at the same time.",
        register: "neutral",
        example: "Network congestion in the evening makes video calls unstable.",
      },
    ],
    avoid_when: "When telling a story in Speaking, 'I got stuck in a traffic jam' is more natural than 'I experienced congestion'.",
    common_mistake: {
      wrong: "There was a big congestion on the way to work.",
      right: "There was heavy congestion on the way to work.",
      why: "'Congestion' is uncountable, so do not use 'a'; if you need a countable noun, use 'a traffic jam'.",
    },
    ielts_tip: "'Ease/alleviate traffic congestion' is almost essential in Writing Task 2 essays on transport and urbanisation.",
  },

  margin: {
    definition_simple: "The space at the edge of a page, the amount by which one thing is bigger than another, or the outer edge of a group or society.",
    cefr: "C1",
    collocations: ["by a narrow margin", "by a wide margin", "on the margins of society", "profit margin", "margin of error", "margin for error"],
    word_family: ["marginal (adj)", "marginally (adv)", "marginalise (v)", "marginalised (adj)", "marginalisation (n)"],
    usage: [
      {
        situation: "Elections, competitions and statistics",
        why: "Use 'by a narrow/wide margin' to say someone won or lost by a small or large difference; it is very common in the news and when describing data.",
        register: "neutral",
        example: "The proposal was approved by a narrow margin of just three votes.",
      },
      {
        situation: "Social issues and inequality",
        why: "The figurative phrase 'on the margins (of society)' describes people who are pushed aside and receive little attention or few benefits.",
        register: "formal",
        example: "Many elderly migrants live on the margins of society, with little access to healthcare.",
      },
      {
        situation: "Business and finance",
        why: "Use 'profit margin' when talking about how much profit a business makes.",
        register: "neutral",
        example: "Small cafes often operate on very thin profit margins.",
      },
    ],
    avoid_when: "Do not use 'margin' for a geographical border or the edge of a road; use 'border' or 'edge' instead.",
    common_mistake: {
      wrong: "Online sales overtook in-store sales with a narrow margin.",
      right: "Online sales overtook in-store sales by a narrow margin.",
      why: "The fixed phrase is 'by a narrow/wide margin', and the preposition is always 'by'.",
    },
    ielts_tip: "In Writing Task 1, 'by a narrow/wide margin' helps you compare figures precisely; in Task 2, 'people on the margins of society' works well for topics on poverty and inequality.",
  },

  pollination: {
    definition_simple: "The process of moving pollen from one flower to another so that plants can produce seeds and fruit.",
    cefr: "C1",
    collocations: ["insect pollination", "wind pollination", "pollination of crops", "pollination services", "cross-pollination"],
    word_family: ["pollinate (v)", "pollinator (n)", "pollen (n)", "cross-pollinate (v)"],
    usage: [
      {
        situation: "Environmental essays about bees and biodiversity",
        why: "Use it when discussing the role of bees and insects in ecosystems and food security.",
        register: "formal",
        example: "The decline of bees threatens the pollination of many important food crops.",
      },
      {
        situation: "Agriculture and farming",
        why: "Use it when talking about how crop yields depend on pollination.",
        register: "neutral",
        example: "Some farmers rent beehives to improve pollination in their orchards.",
      },
      {
        situation: "Figurative 'cross-pollination' of ideas",
        why: "In a figurative sense, 'cross-pollination' means the exchange and mixing of ideas between different fields or cultures.",
        register: "formal",
        example: "The project encourages the cross-pollination of ideas between artists and engineers.",
      },
    ],
    avoid_when: "Outside plants, farming and the environment, it is almost never used; in daily life you can just say 'bees help flowers make fruit'.",
    ielts_tip: "Use it in Writing Task 2 on biodiversity or pesticides, and in Writing Task 1 process diagrams about plant life cycles.",
  },

  parasite: {
    definition_simple: "A plant or animal that lives on or inside another living thing and takes food from it; also used for a person who takes from others without giving anything back.",
    cefr: "B2",
    collocations: ["an intestinal parasite", "host and parasite", "carry parasites", "a parasite infection", "a parasite on society"],
    word_family: ["parasitic (adj)", "parasitism (n)", "parasitise (v)"],
    usage: [
      {
        situation: "Biology and health",
        why: "This is the original meaning, used for organisms that live on people or animals and cause disease.",
        register: "neutral",
        example: "Drinking untreated water can expose people to dangerous parasites.",
      },
      {
        situation: "Criticising people who live off others",
        why: "This figurative meaning is insulting and is used to criticise people who take advantage of others.",
        register: "informal",
        example: "He called the landlord a parasite who did nothing but collect rent.",
      },
    ],
    avoid_when: "Avoid using the figurative meaning to describe a particular group of people in academic writing because it is offensive; use 'rely on' or 'depend on' for a neutral tone.",
    ielts_tip: "Use the literal meaning in Writing Task 2 on clean water and public health in developing countries; the word also often appears in IELTS Reading on biology.",
  },

  vulnerable: {
    definition_simple: "Easily hurt, harmed or influenced, physically, emotionally or financially.",
    cefr: "B2",
    collocations: ["vulnerable to", "vulnerable groups", "the most vulnerable", "highly vulnerable", "feel vulnerable"],
    word_family: ["vulnerability (n)", "invulnerable (adj)"],
    usage: [
      {
        situation: "Essays about social welfare and protection",
        why: "It is the standard word for disadvantaged groups such as the elderly, children and the poor who need protection.",
        register: "formal",
        example: "Governments must protect vulnerable groups such as the elderly and the disabled.",
      },
      {
        situation: "Environment, health and technology risks",
        why: "Use it with 'to' to say what something is easily affected by.",
        register: "neutral",
        example: "Low-lying coastal areas are particularly vulnerable to flooding.",
      },
      {
        situation: "Talking about emotions",
        why: "Use it to describe feeling easily hurt or emotionally exposed.",
        register: "neutral",
        example: "I felt vulnerable when I first moved to a new country alone.",
      },
    ],
    avoid_when: "Do not use it for objects that simply break easily (use 'fragile'); for general weakness without a specific risk, use 'weak'.",
    common_mistake: {
      wrong: "Children are vulnerable with online scams.",
      right: "Children are vulnerable to online scams.",
      why: "The standard preposition is 'vulnerable to + danger'.",
    },
    ielts_tip: "'The most vulnerable members of society' and 'vulnerable to + hazard' are very useful in Writing Task 2 on health, the environment and social welfare.",
  },

  "snap judgement": {
    definition_simple: "A quick decision or opinion formed immediately, without careful thought or full information.",
    cefr: "C1",
    collocations: ["make a snap judgement", "snap judgements about people", "avoid snap judgements", "based on a snap judgement", "a snap decision"],
    word_family: ["judge (v)", "judgemental (adj)", "snap decision (n)"],
    usage: [
      {
        situation: "Discussions of first impressions and job interviews",
        why: "Use it when people judge others within seconds based on appearance or the way they speak.",
        register: "neutral",
        example: "Interviewers often make snap judgements in the first few minutes.",
      },
      {
        situation: "Psychology and decision-making",
        why: "Use it in psychology texts that compare quick, instinctive decisions with careful ones.",
        register: "neutral",
        example: "Our snap judgements are shaped by stereotypes we may not even notice.",
      },
      {
        situation: "Everyday advice",
        why: "Use it when advising someone not to judge too quickly.",
        register: "informal",
        example: "Don't make a snap judgement about her; she's just shy.",
      },
    ],
    avoid_when: "Do not use it for a decision that was carefully considered; in very formal writing, 'hasty judgement' also works. Note that American English spells it 'judgment' and British English 'judgement'.",
    ielts_tip: "It suits Speaking Part 3 on first impressions, appearance and job interviews; use 'make snap judgements about' instead of 'judge quickly'.",
  },

  undermine: {
    definition_simple: "To gradually make something such as confidence, authority or a plan weaker or less effective.",
    cefr: "C1",
    collocations: ["undermine confidence", "seriously undermine", "undermine efforts to", "undermine authority", "undermine trust", "undermine the credibility of"],
    word_family: ["undermining (n)"],
    usage: [
      {
        situation: "Academic essays about policies and their side effects",
        why: "It is an ideal word for an action that causes hidden damage and makes a policy or effort less effective.",
        register: "formal",
        example: "Corruption seriously undermines efforts to reduce poverty.",
      },
      {
        situation: "Relationships, teaching and parenting",
        why: "Use it when words or behaviour make someone lose confidence or authority.",
        register: "neutral",
        example: "Constant criticism can undermine a child's confidence.",
      },
    ],
    avoid_when: "Do not use it for sudden, direct destruction (use 'destroy'); in everyday conversation, 'weaken' or 'hurt' is fine.",
    common_mistake: {
      wrong: "Fake news undermines to public trust.",
      right: "Fake news undermines public trust.",
      why: "'Undermine' is transitive and takes a direct object without a preposition.",
    },
    ielts_tip: "It is one of the highest-scoring verbs for Writing Task 2: 'undermine trust/confidence/efforts' expresses harm in an academic way.",
  },

  overstate: {
    definition_simple: "To describe something as bigger, more important or more serious than it really is.",
    cefr: "C1",
    collocations: ["cannot be overstated", "overstate the importance of", "overstate the case", "grossly overstate", "it is hard to overstate", "overstate the risk"],
    word_family: ["overstatement (n)", "understate (v)", "understatement (n)"],
    usage: [
      {
        situation: "Emphasising importance in essays",
        why: "The phrase 'cannot be overstated' stresses that something is extremely important (it is impossible to exaggerate it).",
        register: "formal",
        example: "The importance of early childhood education cannot be overstated.",
      },
      {
        situation: "Critically evaluating claims in research or the media",
        why: "Use it when you argue that a claim, risk or benefit has been exaggerated.",
        register: "formal",
        example: "Some critics argue that the dangers of video games have been overstated.",
      },
    ],
    avoid_when: "In everyday conversation, 'exaggerate' is more natural; 'overstate' suits writing and serious discussion.",
    common_mistake: {
      wrong: "The media overstated about the risks of the vaccine.",
      right: "The media overstated the risks of the vaccine.",
      why: "'Overstate' takes a direct object; do not add 'about'.",
    },
    ielts_tip: "Use 'It is hard to overstate the importance of...' to open or conclude a Writing Task 2 essay, and 'the risks have been overstated' to argue against a view.",
  },

  popularise: {
    definition_simple: "To make something known, liked or understood by many ordinary people.",
    cefr: "C1",
    collocations: ["popularise science", "help to popularise", "be popularised by", "popularise a trend", "widely popularised"],
    word_family: ["popularisation (n)", "popular (adj)", "popularity (n)", "popularize (v, US spelling)"],
    usage: [
      {
        situation: "Writing about the media, celebrities and trends",
        why: "Use it when a person, programme or platform makes a trend, food or style widely popular.",
        register: "neutral",
        example: "Social media influencers have popularised plant-based diets among young people.",
      },
      {
        situation: "Education and science communication",
        why: "Use it for making specialist knowledge easy for the general public to understand.",
        register: "formal",
        example: "Television documentaries have done a great deal to popularise science.",
      },
    ],
    avoid_when: "Do not use it when you only mean that something 'is popular' (use 'be popular'); in Speaking, 'make something popular' is simpler.",
    ielts_tip: "Use it in Writing Task 2 on the media and cultural globalisation, e.g. 'Hollywood films have popularised Western lifestyles'; keep British (-ise) or American (-ize) spelling consistent.",
  },

  staple: {
    definition_simple: "Used to describe the most basic and important foods or products that people use regularly.",
    cefr: "C1",
    collocations: ["staple food(s)", "staple crops", "a staple diet", "a staple ingredient", "a staple of", "dietary staple"],
    word_family: ["staple (n) – a basic food or product", "staple (n, v) – a small wire fastener for paper / to fasten with one (unrelated meaning)"],
    usage: [
      {
        situation: "Essays about food security and agriculture",
        why: "It is the standard word for main foods such as rice, wheat and maize in essays about agriculture and hunger.",
        register: "formal",
        example: "Rice remains the staple food for more than half of the world's population.",
      },
      {
        situation: "Describing charts on food consumption or production",
        why: "Use it when describing charts on the production or consumption of food crops.",
        register: "neutral",
        example: "Production of staple crops such as wheat and maize rose steadily over the period.",
      },
      {
        situation: "Talking about culture and cuisine",
        why: "Use it to introduce a familiar, essential food of a region.",
        register: "neutral",
        example: "Fish sauce is a staple ingredient in Vietnamese cooking.",
      },
    ],
    avoid_when: "Do not use it for special dishes eaten only on holidays; use 'traditional' or 'special' instead.",
    ielts_tip: "Use 'staple foods/crops' in Writing Task 1 (food charts) and Task 2 (food security); in Speaking Part 1 about food, 'Rice is our staple food' sounds very natural.",
  },

  complement: {
    definition_simple: "Something that goes well with something else and makes it better or more complete.",
    cefr: "C1",
    collocations: ["a perfect complement to", "an ideal complement", "a complement to", "a useful complement", "a full complement of"],
    word_family: ["complement (v)", "complementary (adj)", "complementarity (n)"],
    usage: [
      {
        situation: "Essays comparing two approaches that work together",
        why: "Use it to say that two things support each other rather than replace each other, for example online and classroom learning.",
        register: "formal",
        example: "Online courses should be seen as a complement to, not a replacement for, classroom teaching.",
      },
      {
        situation: "Food, fashion and design",
        why: "Use it when two dishes, colours or items go together very well.",
        register: "neutral",
        example: "A glass of white wine is the perfect complement to this fish dish.",
      },
    ],
    avoid_when: "Do not use it when you mean praise (that is 'compliment'); in everyday conversation, 'go well with' is simpler than 'be a complement to'.",
    common_mistake: {
      wrong: "She gave me a nice complement on my presentation.",
      right: "She gave me a nice compliment on my presentation.",
      why: "'Compliment' (with i) means praise; 'complement' (with e) means something that completes. They sound the same, so they are easy to confuse in writing.",
    },
    ielts_tip: "The structure 'X is a complement to, rather than a substitute for, Y' is very strong in Writing Task 2 on technology in education or traditional versus modern medicine.",
  },

  provocative: {
    definition_simple: "Intended to cause a strong reaction such as anger, debate or interest.",
    cefr: "C1",
    collocations: ["a provocative question", "provocative remarks", "deliberately provocative", "a provocative title", "provocative behaviour"],
    word_family: ["provoke (v)", "provocation (n)", "provocatively (adv)", "thought-provoking (adj)"],
    usage: [
      {
        situation: "Discussing the media, art and public debate",
        why: "Use it when an article, artwork or statement is made to cause debate or a strong reaction.",
        register: "neutral",
        example: "The artist is known for provocative works that challenge social norms.",
      },
      {
        situation: "Politics and international relations",
        why: "Use it when the actions of a country or politician are seen as deliberately provoking others.",
        register: "formal",
        example: "The military exercises were seen as a provocative act by neighbouring countries.",
      },
    ],
    avoid_when: "To praise a book or lecture that makes you think, use 'thought-provoking'; 'provocative' can be negative, or suggest sexual attractiveness when describing clothing.",
    common_mistake: {
      wrong: "It was a very provocative lecture, and I learned a lot.",
      right: "It was a very thought-provoking lecture, and I learned a lot.",
      why: "'Thought-provoking' is praise (it makes you think deeply), while 'provocative' usually suggests provoking or upsetting people.",
    },
    ielts_tip: "Use it in Writing Task 2 on free speech, advertising or art; in Speaking Part 2, when describing a book, use 'thought-provoking'.",
  },

  falter: {
    definition_simple: "To become weaker or less effective, or to hesitate and lose confidence.",
    cefr: "C2",
    collocations: ["the economy falters", "begin to falter", "falter under pressure", "never falter", "a faltering economy", "her voice faltered"],
    word_family: ["faltering (adj)", "unfaltering (adj)", "falteringly (adv)"],
    usage: [
      {
        situation: "Economics and business news",
        why: "Use it when an economy, sales or growth begins to slow down and weaken.",
        register: "formal",
        example: "Consumer spending began to falter after interest rates rose.",
      },
      {
        situation: "Sport and performance under pressure",
        why: "Use it when an athlete, team or candidate loses momentum under pressure.",
        register: "neutral",
        example: "The team led for most of the match but faltered in the final minutes.",
      },
      {
        situation: "Describing emotional speech",
        why: "Use it when a voice shakes or hesitates because of emotion or nerves.",
        register: "neutral",
        example: "Her voice faltered as she thanked her parents.",
      },
    ],
    avoid_when: "Do not use it for a complete collapse (use 'collapse'); in everyday conversation, 'slow down' or 'struggle' works.",
    ielts_tip: "Use 'a faltering economy' in Writing Task 2 on unemployment and the economy; in Writing Task 1, 'growth faltered in 2015' adds variety to trend descriptions.",
  },

  interrogate: {
    definition_simple: "To ask someone many questions in a formal or aggressive way, or to examine ideas or information very carefully.",
    cefr: "C1",
    collocations: ["interrogate a suspect", "be interrogated by police", "critically interrogate", "interrogate assumptions", "interrogate the data"],
    word_family: ["interrogation (n)", "interrogator (n)", "interrogative (adj, n)"],
    usage: [
      {
        situation: "Police, crime and legal contexts",
        why: "This is the original meaning: police or the military question a suspect for a long time.",
        register: "formal",
        example: "The suspect was interrogated for twelve hours before being released.",
      },
      {
        situation: "Academic and critical thinking",
        why: "In academic use, it means questioning and examining an assumption or data carefully instead of accepting it immediately.",
        register: "formal",
        example: "Students should learn to interrogate the sources they find online.",
      },
    ],
    avoid_when: "Do not use it for normal questioning (use 'ask' or 'question'); 'my mum interrogated me' is only a humorous exaggeration.",
    ielts_tip: "Use 'critically interrogate information' in Writing Task 2 on education, fake news or the media to show academic vocabulary.",
  },

  "under-represented": {
    definition_simple: "Present in smaller numbers than would be fair or expected in a group, job or area.",
    cefr: "C1",
    collocations: ["under-represented groups", "be under-represented in", "remain under-represented", "significantly under-represented", "historically under-represented"],
    word_family: ["represent (v)", "representation (n)", "under-representation (n)", "over-represented (adj)"],
    usage: [
      {
        situation: "Essays about gender and equality at work",
        why: "It is the standard word for saying that women or minority groups make up a small share of an industry or of leadership roles.",
        register: "formal",
        example: "Women are still under-represented in senior management and engineering.",
      },
      {
        situation: "Media, politics and education reports",
        why: "Use it when a group rarely appears in the media, in parliament or at university.",
        register: "formal",
        example: "Students from rural areas are under-represented at top universities.",
      },
    ],
    avoid_when: "Do not use it for objects or figures unrelated to people or groups; in everyday speech, say 'there aren't many ... in ...'.",
    common_mistake: {
      wrong: "Women are under-represented on the technology industry.",
      right: "Women are under-represented in the technology industry.",
      why: "The preposition is 'in' + field or organisation.",
    },
    ielts_tip: "It is extremely useful for Writing Task 2 on gender equality, quotas or higher education, and also in Task 1 when comparing male and female percentages.",
  },

  precarious: {
    definition_simple: "Not safe, stable or secure, and likely to get worse or fall.",
    cefr: "C1",
    collocations: ["a precarious position", "a precarious situation", "precarious employment", "financially precarious", "a precarious balance", "precariously balanced"],
    word_family: ["precariously (adv)", "precariousness (n)", "precarity (n)"],
    usage: [
      {
        situation: "Essays about jobs, the gig economy and poverty",
        why: "Use it for temporary jobs with unstable income and no insurance or benefits.",
        register: "formal",
        example: "Many delivery drivers work in precarious jobs with no sick pay.",
      },
      {
        situation: "Describing unsafe physical positions",
        why: "Use it when an object or person is in a position where they could easily fall.",
        register: "neutral",
        example: "A pile of books was balanced precariously on the edge of the desk.",
      },
      {
        situation: "Politics, the environment and ecosystems",
        why: "Use it when a political situation or ecosystem is in a fragile state.",
        register: "formal",
        example: "The peace agreement remains precarious.",
      },
    ],
    avoid_when: "In everyday conversation, 'unstable' or 'risky' is simpler; do not use it for small, temporary risks.",
    ielts_tip: "Use 'precarious employment' or 'financially precarious' in Writing Task 2 on jobs, automation replacing workers, or the cost of living.",
  },

  encode: {
    definition_simple: "To change information into a code or system so that it can be stored or sent, or to contain information in a coded form.",
    cefr: "C1",
    collocations: ["encode information", "be encoded in DNA", "genetically encoded", "encode data", "encode memories"],
    word_family: ["encoding (n)", "encoder (n)", "decode (v)", "code (n)"],
    usage: [
      {
        situation: "Biology and genetics",
        why: "Use it to say that genetic information is 'written' in genes or DNA.",
        register: "formal",
        example: "The instructions for building a protein are encoded in our genes.",
      },
      {
        situation: "Psychology of memory and learning",
        why: "Use it to explain how the brain stores information in memory.",
        register: "formal",
        example: "Sleep helps the brain encode new information into long-term memory.",
      },
      {
        situation: "Computing and digital media",
        why: "Use it when converting data, video or audio into another format.",
        register: "neutral",
        example: "The video is encoded in a format that works on most phones.",
      },
    ],
    avoid_when: "For securing passwords or messages, the correct word is usually 'encrypt'; 'encode' is rarely needed in daily conversation.",
    ielts_tip: "It appears often in IELTS Reading on genes, memory and language; in Writing Task 2 on learning, you can use 'encode information more effectively'.",
  },

  heritage: {
    definition_simple: "The traditions, buildings, beliefs and history that a country or community has had for a long time and passes on.",
    cefr: "B2",
    collocations: ["cultural heritage", "a heritage site", "a World Heritage Site", "preserve our heritage", "national heritage", "architectural heritage"],
    word_family: ["inherit (v)", "inheritance (n)", "heir (n)"],
    usage: [
      {
        situation: "Essays about tourism, culture and conservation",
        why: "It is an essential word for writing about cultural conservation, historic sites and the effects of tourism.",
        register: "formal",
        example: "Mass tourism can damage the cultural heritage it is supposed to celebrate.",
      },
      {
        situation: "Talking about identity and family background",
        why: "Use it to talk about a person's origins and ethnic or cultural identity.",
        register: "neutral",
        example: "She is proud of her Vietnamese heritage, even though she grew up in Canada.",
      },
    ],
    avoid_when: "Do not use it for money or property that an individual inherits; use 'inheritance' instead.",
    common_mistake: {
      wrong: "He received a large heritage from his grandfather.",
      right: "He received a large inheritance from his grandfather.",
      why: "'Heritage' is the shared culture of a community; money or property passed to an individual is an 'inheritance'.",
    },
    ielts_tip: "Use 'preserve cultural heritage' and 'heritage sites' in Writing Task 2 on tourism, urbanisation or old buildings, and in Speaking Part 2 when describing a historic place such as Hoi An Ancient Town.",
  },

  commodity: {
    definition_simple: "A product or raw material that can be bought and sold, or something useful or valuable.",
    cefr: "C1",
    collocations: ["commodity prices", "basic commodities", "a valuable commodity", "a scarce commodity", "commodity markets", "a precious commodity"],
    word_family: ["commodify (v)", "commodification (n)"],
    usage: [
      {
        situation: "Economics, trade and the news",
        why: "Use it for raw materials that are traded, such as oil, rice, coffee and metals.",
        register: "formal",
        example: "Vietnam's economy is affected by changes in global commodity prices such as rice and coffee.",
      },
      {
        situation: "Figurative use for valuable resources like time or water",
        why: "In a figurative sense, it means something scarce and valuable that must be used carefully.",
        register: "neutral",
        example: "In big cities, free time has become a precious commodity.",
      },
    ],
    avoid_when: "Do not use it for a specific everyday purchase such as a shirt; use 'product' or 'item' instead.",
    ielts_tip: "Use 'water is becoming a scarce commodity' in Writing Task 2 on the environment, or 'commodity prices' when discussing the economy and globalisation.",
  },

  suppress: {
    definition_simple: "To stop something by force, or to stop yourself from showing a feeling or reaction.",
    cefr: "C1",
    collocations: ["suppress dissent", "suppress a protest", "suppress information", "suppress a smile", "suppress the immune system", "brutally suppress"],
    word_family: ["suppression (n)", "suppressant (n)", "suppressor (n)"],
    usage: [
      {
        situation: "Politics, history and human rights",
        why: "Use it when authorities use force or the law to stop protests or opposition.",
        register: "formal",
        example: "The government used the army to suppress the protests.",
      },
      {
        situation: "Emotions and behaviour",
        why: "Use it when someone tries to hold back a feeling such as laughter, anger or tears.",
        register: "neutral",
        example: "She tried to suppress a smile when he made the mistake.",
      },
      {
        situation: "Medicine and science",
        why: "Use it when a drug or substance reduces the activity of a system in the body.",
        register: "formal",
        example: "Long-term stress can suppress the immune system.",
      },
    ],
    avoid_when: "For long-term cruel treatment of a group, 'oppress' is more accurate; in everyday conversation, 'hold back' works for emotions.",
    common_mistake: {
      wrong: "The regime suppressed the minority for decades.",
      right: "The regime oppressed the minority for decades.",
      why: "'Suppress' means stopping a specific action or piece of information (a protest, news); 'oppress' means treating a group of people cruelly over a long time.",
    },
    ielts_tip: "Use 'suppress freedom of speech/information' in Writing Task 2 on censorship and the media, and 'suppress emotions' in Speaking Part 3 on mental health.",
  },

  monopoly: {
    definition_simple: "Complete control of a market, product or service by one company or group, so that others cannot compete.",
    cefr: "C1",
    collocations: ["have a monopoly on", "hold a monopoly", "a state monopoly", "a near monopoly", "break up a monopoly", "monopoly power"],
    word_family: ["monopolise (v)", "monopolistic (adj)", "monopolisation (n)"],
    usage: [
      {
        situation: "Economics and technology essays",
        why: "Use it when discussing large corporations that control a market and harm consumers.",
        register: "formal",
        example: "When one company has a monopoly, consumers often pay higher prices.",
      },
      {
        situation: "Figurative use for ideas or qualities",
        why: "In a figurative sense, it means no person or group 'owns' a quality or idea.",
        register: "neutral",
        example: "No country has a monopoly on good ideas.",
      },
    ],
    avoid_when: "Do not use it when a company is simply large or popular but still has competitors; say 'market leader' or 'dominant' instead.",
    common_mistake: {
      wrong: "A few companies monopoly the market.",
      right: "A few companies monopolise the market.",
      why: "'Monopoly' is a noun; the verb is 'monopolise' (US: monopolize).",
    },
    ielts_tip: "Use it in Writing Task 2 on big tech companies, globalisation, or public services (electricity, water) controlled by the state.",
  },

  tolerate: {
    definition_simple: "To accept or allow something you do not like or agree with, or to be able to bear unpleasant conditions.",
    cefr: "B2",
    collocations: ["refuse to tolerate", "will not be tolerated", "tolerate behaviour", "tolerate different opinions", "tolerate high temperatures"],
    word_family: ["tolerance (n)", "tolerant (adj)", "tolerable (adj)", "intolerable (adj)", "intolerance (n)"],
    usage: [
      {
        situation: "Rules, schools and workplaces",
        why: "Use it in rules to say which behaviour will not be accepted.",
        register: "formal",
        example: "Bullying of any kind will not be tolerated at this school.",
      },
      {
        situation: "Essays about diversity and society",
        why: "Use it when discussing the acceptance of different opinions and cultures.",
        register: "neutral",
        example: "A healthy democracy must tolerate opinions that some people find offensive.",
      },
      {
        situation: "Biology and physical conditions",
        why: "Use it when plants, animals or the body can survive harsh conditions.",
        register: "neutral",
        example: "This variety of rice can tolerate salty water.",
      },
    ],
    avoid_when: "To mean 'accept happily', use 'accept' or 'welcome'; 'tolerate' implies you dislike something but put up with it. In informal speech, use 'put up with'.",
    common_mistake: {
      wrong: "I can't tolerate to hear loud music at night.",
      right: "I can't tolerate hearing loud music at night.",
      why: "After 'tolerate', use a noun or an -ing form, not 'to + verb'.",
    },
    ielts_tip: "Use 'zero tolerance' and 'will not be tolerated' in Writing Task 2 on crime or school discipline; the noun 'tolerance' is very useful for multicultural topics.",
  },

  persist: {
    definition_simple: "To continue to exist or happen for a long time, or to keep trying to do something although it is difficult.",
    cefr: "C1",
    collocations: ["problems persist", "persist in doing", "persist with", "if symptoms persist", "inequality persists"],
    word_family: ["persistence (n)", "persistent (adj)", "persistently (adv)"],
    usage: [
      {
        situation: "Academic essays about ongoing social problems",
        why: "Use it to say that a problem continues even though people have tried to solve it.",
        register: "formal",
        example: "Despite economic growth, inequality between rural and urban areas persists.",
      },
      {
        situation: "Medical advice",
        why: "It is very common on medicine labels: if symptoms continue, see a doctor.",
        register: "neutral",
        example: "If the symptoms persist for more than three days, see a doctor.",
      },
      {
        situation: "Describing determination",
        why: "Use it to praise someone who keeps pursuing a goal despite difficulties.",
        register: "neutral",
        example: "She persisted with her studies even while working full-time.",
      },
    ],
    avoid_when: "In everyday conversation, 'continue' or 'keep going' is more natural; 'persist in' can sound negative (stubbornly doing something wrong).",
    common_mistake: {
      wrong: "He persisted to ask the same question.",
      right: "He persisted in asking the same question.",
      why: "The standard patterns are 'persist in + -ing' or 'persist with + noun', not 'persist to + verb'.",
    },
    ielts_tip: "Use 'the problem persists' or 'persistent inequality' in Writing Task 2 for unsolved social problems; in Speaking, use 'persistence' to describe personality.",
  },

  sediment: {
    definition_simple: "Sand, mud, stones or other solid material that is carried by water or wind and settles at the bottom of a river, lake or sea.",
    cefr: "C1",
    collocations: ["layers of sediment", "deposit sediment", "river sediment", "sediment build-up", "ocean-floor sediments", "sediment transport"],
    word_family: ["sedimentary (adj)", "sedimentation (n)"],
    usage: [
      {
        situation: "Geography and geology",
        why: "It is the precise term for describing how deltas, sedimentary rock or the seabed are formed.",
        register: "formal",
        example: "Over thousands of years, the river deposited sediment that formed a fertile delta.",
      },
      {
        situation: "Environmental issues such as dams and rivers",
        why: "Use it when discussing how hydroelectric dams trap sediment and cause deltas to erode.",
        register: "formal",
        example: "Dams upstream trap sediment, so the Mekong Delta is slowly shrinking.",
      },
      {
        situation: "Everyday liquids such as wine or coffee",
        why: "Use it for the deposit at the bottom of a bottle or cup.",
        register: "neutral",
        example: "There is a little sediment at the bottom of the bottle, so pour slowly.",
      },
    ],
    avoid_when: "It is a scientific term rarely needed in daily conversation; for the bits in a cup, you can say 'bits at the bottom'.",
    ielts_tip: "It appears often in IELTS Reading on geology and in Writing Task 1 process diagrams (rock or delta formation); use it with 'deposit' and 'erode' to describe the process.",
  },

  contaminated: {
    definition_simple: "Made dirty, harmful or poisonous by a substance such as chemicals, bacteria or radiation.",
    cefr: "B2",
    collocations: ["contaminated water", "contaminated food", "contaminated with", "heavily contaminated", "contaminated soil", "become contaminated"],
    word_family: ["contaminate (v)", "contamination (n)", "contaminant (n)", "uncontaminated (adj)"],
    usage: [
      {
        situation: "Public health and food safety",
        why: "It is the standard word for food or drinking water infected with bacteria or chemicals that cause illness.",
        register: "neutral",
        example: "Hundreds of people became ill after eating contaminated seafood.",
      },
      {
        situation: "Environmental reports on industry and pollution",
        why: "Use it when soil or water is polluted with heavy metals or industrial waste.",
        register: "formal",
        example: "The soil near the factory was heavily contaminated with lead.",
      },
    ],
    avoid_when: "For air or the environment in general, 'polluted' is more natural; 'contaminated' stresses a specific harmful substance.",
    common_mistake: {
      wrong: "Many people got sick from polluted food.",
      right: "Many people got sick from contaminated food.",
      why: "For food and drinking water containing bacteria, native speakers say 'contaminated'; 'polluted' is usually used for air, rivers and seas.",
    },
    ielts_tip: "Use 'contaminated water supplies' in Writing Task 2 on public health, clean water or industrialisation; use the noun 'contamination' to avoid repetition.",
  },

  disperse: {
    definition_simple: "To spread over a wide area, or to make a group of people or things go in different directions.",
    cefr: "C1",
    collocations: ["disperse a crowd", "police dispersed", "seeds are dispersed", "widely dispersed", "disperse pollutants", "the fog dispersed"],
    word_family: ["dispersal (n)", "dispersion (n)", "dispersed (adj)"],
    usage: [
      {
        situation: "News about protests and crowds",
        why: "Use it when police break up a crowd or a crowd leaves in different directions.",
        register: "formal",
        example: "Police used water cannons to disperse the crowd.",
      },
      {
        situation: "Science: seeds, animals and pollution",
        why: "Use it to describe seeds, animals, smoke or dust spreading over a wide area.",
        register: "formal",
        example: "Birds help to disperse the seeds of many tropical plants.",
      },
      {
        situation: "Weather and everyday scenes",
        why: "Use it when fog, clouds or smoke gradually clear.",
        register: "neutral",
        example: "The morning fog dispersed by ten o'clock.",
      },
    ],
    avoid_when: "In everyday conversation, 'spread out' or 'break up' is more natural; do not use it for sharing information (use 'spread').",
    ielts_tip: "Use it in Writing Task 1 process diagrams (seed or pollutant dispersal) and in IELTS Reading on ecology; the noun phrase 'seed dispersal' appears very often.",
  },

  impose: {
    definition_simple: "To officially force a rule, tax or punishment on people, or to force your ideas on someone else.",
    cefr: "C1",
    collocations: ["impose a tax on", "impose restrictions on", "impose a ban on", "impose sanctions", "impose penalties", "impose your views on others"],
    word_family: ["imposition (n)", "imposing (adj)"],
    usage: [
      {
        situation: "Essays about government policy",
        why: "It is the standard verb for a government introducing a tax, ban or restriction.",
        register: "formal",
        example: "The government should impose a higher tax on sugary drinks.",
      },
      {
        situation: "Parenting, culture and personal values",
        why: "Use it when someone forces their views on other people.",
        register: "neutral",
        example: "Parents should not impose their own career dreams on their children.",
      },
    ],
    avoid_when: "Do not use it for gentle or voluntary rules; use 'introduce' or 'set' instead. In informal speech, you can say 'force on'.",
    common_mistake: {
      wrong: "They imposed a tax to imported cars.",
      right: "They imposed a tax on imported cars.",
      why: "The standard pattern is 'impose something on somebody/something'.",
    },
    ielts_tip: "It is extremely useful for solution-type Writing Task 2 essays: 'impose heavy fines on' or 'impose strict restrictions on' for the environment, traffic or health.",
  },

  longitude: {
    definition_simple: "The distance of a place east or west of an imaginary line that runs from the North Pole to the South Pole through Greenwich, measured in degrees.",
    cefr: "C1",
    collocations: ["latitude and longitude", "lines of longitude", "degrees of longitude", "determine longitude", "at a longitude of"],
    word_family: ["longitudinal (adj)", "latitude (n, related term)"],
    usage: [
      {
        situation: "Geography, maps and navigation",
        why: "It is the precise term for locating a position on a map or with GPS.",
        register: "neutral",
        example: "Hanoi is located at a longitude of about 105 degrees east.",
      },
      {
        situation: "History of science and exploration",
        why: "Use it in reading passages about the history of navigation, when measuring longitude at sea was a difficult problem.",
        register: "formal",
        example: "For centuries, sailors struggled to determine their longitude at sea.",
      },
    ],
    avoid_when: "It is hardly ever needed in daily conversation; to describe a position, just use the place name or 'location'.",
    common_mistake: {
      wrong: "The equator is the line of 0 degrees longitude.",
      right: "The equator is the line of 0 degrees latitude.",
      why: "Longitude measures east–west position from the Greenwich meridian; latitude measures north–south position from the equator.",
    },
    ielts_tip: "It often appears in IELTS Reading (history of navigation, maps) and in Listening map tasks; it is rarely needed in Writing.",
  },

  standardised: {
    definition_simple: "Made the same as others of the same type, following one fixed set of rules or standards.",
    cefr: "C1",
    collocations: ["standardised tests", "standardised testing", "standardised procedures", "a standardised format", "highly standardised"],
    word_family: ["standardise (v)", "standardisation (n)", "standard (n, adj)", "standardized (adj, US spelling)"],
    usage: [
      {
        situation: "Education essays about exams",
        why: "It is the standard word for exams that are the same for all students, such as national exams, the SAT or IELTS.",
        register: "formal",
        example: "Critics argue that standardised testing encourages memorisation rather than creativity.",
      },
      {
        situation: "Business, industry and healthcare",
        why: "Use it when processes or products follow one shared standard to ensure quality.",
        register: "formal",
        example: "Hospitals use standardised procedures to reduce medical errors.",
      },
    ],
    avoid_when: "Do not use it for things that are only the same by chance; in everyday conversation, say 'the same for everyone'.",
    ielts_tip: "'Standardised tests/testing' is almost essential in Writing Task 2 on education and exams; keep British (-ised) or American (-ized) spelling consistent.",
  },

  underpin: {
    definition_simple: "To support or form the basis of an idea, argument, system or economy.",
    cefr: "C1",
    collocations: ["underpin the economy", "be underpinned by", "underpin growth", "underpin a theory", "the principles that underpin"],
    word_family: ["underpinning (n)", "underpinnings (n, pl.)"],
    usage: [
      {
        situation: "Academic writing about theories and principles",
        why: "Use it to say that an idea, value or piece of evidence is the foundation of a theory or policy.",
        register: "formal",
        example: "The idea of equal opportunity underpins the country's education system.",
      },
      {
        situation: "Economics and business reports",
        why: "Use it to say that an industry or factor keeps an economy stable.",
        register: "formal",
        example: "Tourism and agriculture underpin the local economy.",
      },
    ],
    avoid_when: "It is quite academic and rare in informal Speaking; for simple statements, use 'support' or 'be the basis of'.",
    common_mistake: {
      wrong: "Strong families underpin on a healthy society.",
      right: "Strong families underpin a healthy society.",
      why: "'Underpin' is transitive and takes a direct object without 'on'.",
    },
    ielts_tip: "Use 'X underpins Y' or 'be underpinned by' in Writing Task 2 to describe the root causes or foundations of an issue, which makes your sentences more academic.",
  },

  unprecedented: {
    definition_simple: "Never having happened or existed before, or much bigger or more extreme than ever before.",
    cefr: "C1",
    collocations: ["on an unprecedented scale", "unprecedented levels", "unprecedented growth", "an unprecedented challenge", "virtually unprecedented"],
    word_family: ["precedent (n)", "precede (v)", "unprecedentedly (adv)"],
    usage: [
      {
        situation: "Essays about technology, climate and global change",
        why: "Use it to stress a scale of change never seen before in history.",
        register: "formal",
        example: "The world is changing at an unprecedented pace because of artificial intelligence.",
      },
      {
        situation: "News about crises and records",
        why: "Use it when reporting record events, crises or decisions that have no precedent.",
        register: "neutral",
        example: "The heatwave pushed temperatures to unprecedented levels.",
      },
    ],
    avoid_when: "Do not overuse it or use it for ordinary things; if something is just 'very big', use 'huge' or 'record'. In Speaking, you can say 'never seen before'.",
    common_mistake: {
      wrong: "This is an unprecedent situation.",
      right: "This is an unprecedented situation.",
      why: "The adjective always ends in '-ed': 'unprecedented'; the word 'unprecedent' does not exist.",
    },
    ielts_tip: "Use 'on an unprecedented scale' in Writing Task 2 on urbanisation, technology or climate change; in Task 1, you can use 'reached an unprecedented high'.",
  },

  erode: {
    definition_simple: "To gradually wear away rock or soil by wind, water or ice, or to gradually make something such as trust or support weaker.",
    cefr: "C1",
    collocations: ["erode the coastline", "be eroded by", "gradually erode", "erode trust", "erode confidence", "erode support"],
    word_family: ["erosion (n)", "erosive (adj)"],
    usage: [
      {
        situation: "Geography and environment",
        why: "In its literal sense, it describes soil, rock or a coastline being slowly worn away by water or wind.",
        register: "neutral",
        example: "Rising sea levels are eroding the coastline of central Vietnam.",
      },
      {
        situation: "Academic essays on trust, culture and values",
        why: "In a figurative sense, it describes trust, traditional values or rights slowly weakening.",
        register: "formal",
        example: "Repeated scandals have eroded public trust in politicians.",
      },
    ],
    avoid_when: "Do not use it for metal damaged by chemicals (use 'corrode') or for something destroyed suddenly (use 'destroy').",
    common_mistake: {
      wrong: "Salt water eroded the metal pipes.",
      right: "Salt water corroded the metal pipes.",
      why: "'Erode' is used for soil and rock being worn away; 'corrode' is used for metal damaged by a chemical reaction (rust).",
    },
    ielts_tip: "Use the figurative 'erode traditional values/trust' in Writing Task 2 on globalisation or the media, and the literal meaning in Task 1 geology process diagrams.",
  },

  speculative: {
    definition_simple: "Based on guesses rather than facts, or describing money invested in the hope of a quick but risky profit.",
    cefr: "C1",
    collocations: ["highly speculative", "purely speculative", "speculative investment", "a speculative bubble", "remain speculative"],
    word_family: ["speculate (v)", "speculation (n)", "speculator (n)", "speculatively (adv)"],
    usage: [
      {
        situation: "Academic writing evaluating evidence",
        why: "Use it to say that a claim has no solid evidence yet and is only a guess.",
        register: "formal",
        example: "Claims about the long-term effects of the technology are still largely speculative.",
      },
      {
        situation: "Finance, property and investment",
        why: "Use it for risky investment made in the hope of quick profit, for example property speculation.",
        register: "formal",
        example: "Speculative investment has pushed house prices beyond the reach of young buyers.",
      },
    ],
    avoid_when: "In everyday conversation, 'just a guess' is more natural; do not use it for predictions based on solid data.",
    ielts_tip: "Use 'property speculation' or 'speculative investment' in Writing Task 2 on housing and city land prices, and 'highly speculative' when challenging an opinion that lacks evidence.",
  },

  deliberation: {
    definition_simple: "Careful thought or long discussion before making a decision.",
    cefr: "C2",
    collocations: ["after much deliberation", "careful deliberation", "jury deliberations", "after long deliberation", "public deliberation"],
    word_family: ["deliberate (v)", "deliberate (adj)", "deliberately (adv)", "deliberative (adj)"],
    usage: [
      {
        situation: "Formal decisions by committees, courts and governments",
        why: "Use it when a group, such as a jury, discusses something seriously for a long time before deciding.",
        register: "formal",
        example: "After three days of deliberation, the jury reached a verdict.",
      },
      {
        situation: "Describing a careful personal decision",
        why: "The phrase 'after much deliberation' is used when describing an important decision you thought about for a long time.",
        register: "neutral",
        example: "After much deliberation, I decided to study abroad.",
      },
    ],
    avoid_when: "Do not use it for small daily choices like choosing a meal; in informal Speaking, say 'after thinking about it for a long time'.",
    common_mistake: {
      wrong: "After many deliberation, they chose a new leader.",
      right: "After much deliberation, they chose a new leader.",
      why: "With the meaning 'careful thought', 'deliberation' is usually uncountable, so use 'much', not 'many'.",
    },
    ielts_tip: "Use 'after much deliberation' in Speaking Part 2 when describing an important decision, and 'careful deliberation' in Writing Task 2 on public policy.",
  },
};
