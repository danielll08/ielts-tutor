import { IELTSTopic } from '@/types/ielts';
import { MORE_TOPICS } from './moreTopics';

export const DEFAULT_TOPICS: IELTSTopic[] = [
  // Task 1 Academic - Line Graph (real units: millions of people)
  {
    id: 't1-urban-population',
    imageUrl: '/images/library/urban-population.webp',
    imageAlt: 'A dense city skyline seen from above',
    title: 'Urban Population in Five World Regions (1960 - 2030)',
    category: 'Demographics & Society',
    type: 'task1_academic',
    chart_type: 'Line Graph',
    data_description: 'The line graph compares the urban populations of five world regions between 1960 and 2030. Asia was by far the most populous urban region throughout, climbing from 361.2 million to a projected 2,504.7 million. Africa rose from 74.6 million to 801.4 million and Northern America from 130.4 million to 269.1 million. Latin America grew steadily from 109.8 million to 571.6 million and overtook Europe between 2010 and 2020: in 2010 the two regions had 462.8 million and 478.9 million urban residents respectively, but by 2020 the figures were 522.3 million and 470.6 million. Europe was the only region to fluctuate, peaking at 478.9 million in 2010 before easing to 466.2 million in 2030.',
    chart_config: {
      type: 'line',
      unit: 'million people',
      xAxisTitle: 'Year',
      yAxisTitle: 'Urban population (millions)',
      valueSuffix: '',
      categories: ['1960', '1970', '1980', '1990', '2000', '2010', '2020', '2030 (P)'],
      series: [
        {
          label: 'Asia',
          color: '#2563eb',
          data: [
            { label: '1960', value: 361.2 },
            { label: '1970', value: 498.7 },
            { label: '1980', value: 703.4 },
            { label: '1990', value: 954.8 },
            { label: '2000', value: 1252.6 },
            { label: '2010', value: 1706.3 },
            { label: '2020', value: 2118.9 },
            { label: '2030 (P)', value: 2504.7 },
          ],
        },
        {
          label: 'Africa',
          color: '#58a700',
          data: [
            { label: '1960', value: 74.6 },
            { label: '1970', value: 106.3 },
            { label: '1980', value: 151.8 },
            { label: '1990', value: 212.4 },
            { label: '2000', value: 301.7 },
            { label: '2010', value: 421.5 },
            { label: '2020', value: 588.2 },
            { label: '2030 (P)', value: 801.4 },
          ],
        },
        {
          label: 'Europe',
          color: '#ffc800',
          data: [
            { label: '1960', value: 258.3 },
            { label: '1970', value: 319.6 },
            { label: '1980', value: 378.2 },
            { label: '1990', value: 429.7 },
            { label: '2000', value: 462.4 },
            { label: '2010', value: 478.9 },
            { label: '2020', value: 470.6 },
            { label: '2030 (P)', value: 466.2 },
          ],
        },
        {
          label: 'Latin America',
          color: '#a560e8',
          data: [
            { label: '1960', value: 109.8 },
            { label: '1970', value: 161.4 },
            { label: '1980', value: 232.7 },
            { label: '1990', value: 311.5 },
            { label: '2000', value: 391.2 },
            { label: '2010', value: 462.8 },
            { label: '2020', value: 522.3 },
            { label: '2030 (P)', value: 571.6 },
          ],
        },
        {
          label: 'Northern America',
          color: '#ec4899',
          data: [
            { label: '1960', value: 130.4 },
            { label: '1970', value: 158.9 },
            { label: '1980', value: 180.2 },
            { label: '1990', value: 201.6 },
            { label: '2000', value: 221.8 },
            { label: '2010', value: 240.3 },
            { label: '2020', value: 254.7 },
            { label: '2030 (P)', value: 269.1 },
          ],
        },
      ],
    },
    prompt: 'The line graph below shows the urban population of five world regions between 1960 and 2030.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (urban populations in five world regions over a 70-year period, with projections for 2030).',
      'Overview: Asia remained the dominant region and all five populations grew overall, but Europe was the only one to plateau and then decline; the other key feature is Latin America overtaking Europe during the 2010s.',
      'Body Paragraph 1: Detail Asia (361.2 million to 2,504.7 million, a more than sixfold rise) and Africa (74.6 million to 801.4 million), noting that Asia added by far the largest number of urban residents.',
      'Body Paragraph 2: Compare Europe (258.3 million, peaking at 478.9 million in 2010, then falling to 466.2 million) with Latin America (109.8 million to 571.6 million, including its crossover with Europe), and mention Northern America (130.4 million to 269.1 million).'
    ],
    suggested_vocabulary: [
      { term: 'dwarf', definition: 'To be much larger than something else', example: 'Asia dwarfed the other regions, recording 2,504.7 million urban residents in 2030.' },
      { term: 'upward trajectory', definition: 'A continuing pattern of increase', example: 'Africa maintained a steep upward trajectory throughout the period.' },
      { term: 'overtake', definition: 'To become larger or more successful than something else', example: 'Latin America overtook Europe between 2010 and 2020.' },
      { term: 'plateau', definition: 'To stop increasing and remain at a similar level', example: 'Europe\'s urban population plateaued around 2010 before declining slightly.' },
      { term: 'projected figure', definition: 'An estimated number for the future', example: 'The projected figure for Asia in 2030 is 2,504.7 million.' }
    ]
  },

  // Task 1 Academic - Table (real units: terawatt-hours)
  {
    id: 't1-renewable-energy',
    imageUrl: '/images/library/renewable-energy.webp',
    imageAlt: 'Wind turbines generating electricity at sunset',
    title: 'Renewable Electricity Generation by Source (2015 - 2024)',
    category: 'Energy & Environment',
    type: 'task1_academic',
    chart_type: 'Table',
    data_description: 'The table compares the electricity generated from five renewable sources in one European country in 2015, 2018, 2021 and 2024, measured in terawatt-hours (TWh). Wind and solar grew dramatically: wind rose from 180.9 TWh to 520.3 TWh, while solar rose from 40.2 TWh to 310.8 TWh. Wind overtook hydroelectricity in 2024 (520.3 TWh against 442.1 TWh), and solar overtook biomass in 2021 (180.4 TWh against 135.9 TWh). Hydroelectricity remained substantial but fluctuated, rising from 420.5 TWh to 435.2 TWh, dipping to 428.7 TWh in 2021 and recovering to 442.1 TWh. Biomass and geothermal changed only marginally, ending at 140.2 TWh and 37.5 TWh respectively.',
    chart_config: {
      type: 'table',
      unit: 'TWh',
      table: {
        columns: ['Source', '2015', '2018', '2021', '2024'],
        rows: [
          { label: 'Hydroelectric', values: [420.5, 435.2, 428.7, 442.1] },
          { label: 'Wind', values: [180.9, 265.4, 380.6, 520.3] },
          { label: 'Solar', values: [40.2, 89.6, 180.4, 310.8] },
          { label: 'Biomass', values: [120.6, 128.3, 135.9, 140.2] },
          { label: 'Geothermal', values: [32.4, 34.1, 35.8, 37.5] },
        ],
      },
    },
    prompt: 'The table below shows the amount of electricity generated from five renewable sources in one European country in 2015, 2018, 2021 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (electricity output from five renewable sources in four years between 2015 and 2024).',
      'Overview: Wind and solar experienced the strongest growth, with wind becoming the largest source by 2024, while hydroelectric output fluctuated and biomass and geothermal barely changed.',
      'Body Paragraph 1: Describe wind (180.9 to 520.3 TWh) and solar (40.2 to 310.8 TWh), including wind\'s overtaking of hydroelectricity in 2024 and solar\'s overtaking of biomass in 2021.',
      'Body Paragraph 2: Compare hydroelectricity (420.5, 435.2, 428.7 and 442.1 TWh) with the stable figures for biomass (120.6 to 140.2 TWh) and geothermal (32.4 to 37.5 TWh).'
    ],
    suggested_vocabulary: [
      { term: 'terawatt-hour', definition: 'A unit of electrical energy equal to one billion kilowatt-hours', example: 'Wind generation reached 520.3 terawatt-hours in 2024.' },
      { term: 'more than double', definition: 'To increase to over twice the original amount', example: 'Solar output more than doubled between 2018 and 2021.' },
      { term: 'overtake', definition: 'To surpass another source in size', example: 'Wind overtook hydroelectricity as the leading renewable source in 2024.' },
      { term: 'fluctuate', definition: 'To rise and fall irregularly', example: 'Hydroelectric generation fluctuated across the four years.' },
      { term: 'marginally', definition: 'By only a very small amount', example: 'Geothermal output rose marginally, from 32.4 to 37.5 TWh.' }
    ]
  },

  // Task 1 Academic - Two Pie Charts
  {
    id: 't1-household-spending',
    imageUrl: '/images/library/household-spending.webp',
    imageAlt: 'Household financial documents and a calculator on a desk',
    title: 'Average Metropolitan Household Expenditure (2004 vs 2024)',
    category: 'Economics & Consumer Studies',
    type: 'task1_academic',
    chart_type: 'Pie Charts',
    data_description: 'The two pie charts compare how an average household in a major metropolis allocated its monthly spending in 2004 and 2024. Housing and utilities remained the largest category, rising from 33% to 38%, while food and groceries fell from 27% to 22%. Spending on healthcare and education grew from 14% to 18%, whereas transport dropped from 16% to 12%. Entertainment and leisure accounted for exactly 10% in both years. In both years the two essential categories, housing and food, together made up exactly 60% of expenditure.',
    chart_config: {
      type: 'pie',
      unit: '% of Expenditure',
      pieData: [
        { label: 'Housing & Utilities', value: 33, color: '#6366f1' },
        { label: 'Food & Groceries', value: 27, color: '#58a700' },
        { label: 'Transport', value: 16, color: '#ffc800' },
        { label: 'Healthcare & Education', value: 14, color: '#ec4899' },
        { label: 'Entertainment & Leisure', value: 10, color: '#8b5cf6' },
      ],
      pieCharts: [
        {
          title: '2004',
          data: [
            { label: 'Housing & Utilities', value: 33, color: '#6366f1' },
            { label: 'Food & Groceries', value: 27, color: '#58a700' },
            { label: 'Transport', value: 16, color: '#ffc800' },
            { label: 'Healthcare & Education', value: 14, color: '#ec4899' },
            { label: 'Entertainment & Leisure', value: 10, color: '#8b5cf6' },
          ],
        },
        {
          title: '2024',
          data: [
            { label: 'Housing & Utilities', value: 38, color: '#6366f1' },
            { label: 'Food & Groceries', value: 22, color: '#58a700' },
            { label: 'Transport', value: 12, color: '#ffc800' },
            { label: 'Healthcare & Education', value: 18, color: '#ec4899' },
            { label: 'Entertainment & Leisure', value: 10, color: '#8b5cf6' },
          ],
        },
      ],
    },
    prompt: 'The pie charts below show the average monthly expenditure of households in a major metropolis in 2004 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the breakdown of average monthly household spending in two years, 2004 and 2024).',
      'Overview: Housing remained the largest expense and healthcare and education took a larger share by 2024, whereas food and transport declined; the combined share of housing and food stayed constant at 60%.',
      'Body Paragraph 1: Detail the two largest categories: housing and utilities (33% to 38%) and food and groceries (27% to 22%).',
      'Body Paragraph 2: Compare transport (16% to 12%), healthcare and education (14% to 18%) and entertainment and leisure (unchanged at 10%).'
    ],
    suggested_vocabulary: [
      { term: 'allocate', definition: 'To distribute money for a particular purpose', example: 'Households allocated 38% of their budget to housing in 2024.' },
      { term: 'comprise', definition: 'To make up or form a whole', example: 'Essential items comprised exactly 60% of spending in both years.' },
      { term: 'proportional share', definition: 'A part of a total expressed as a fraction or percentage', example: 'The proportional share of transport fell by four percentage points.' },
      { term: 'shrink', definition: 'To become smaller in size or amount', example: 'The food and groceries share shrank from 27% to 22%.' },
      { term: 'offset', definition: 'To balance one change against another', example: 'The fall in food spending was partly offset by higher housing costs.' }
    ]
  },

  // Task 1 Academic - Process Diagram (9 stages with a rejection branch)
  {
    id: 't1-tea-manufacturing',
    imageUrl: '/images/library/tea-manufacturing.webp',
    imageAlt: 'A cup of tea with biscuits on a table',
    title: 'The Manufacturing Process of Commercial Black Tea',
    category: 'Manufacturing & Engineering',
    type: 'task1_academic',
    chart_type: 'Process Diagram',
    data_description: 'A 9-stage sequential process showing how black tea is manufactured for commercial sale: 1. Plucking of young shoots by hand -> 2. Withering for 12-18 hours, which removes about 60% of the leaves\' moisture -> 3. Rolling to rupture the cells and release enzymes -> 4. Oxidation in a humid room for 2-3 hours -> 5. Drying at about 95°C, which stops oxidation and reduces moisture to roughly 3% -> 6. Sorting and grading into whole-leaf, broken-leaf and dust grades -> 7. Quality control, where rejected batches are removed from the line and sent to compost while approved tea continues -> 8. Packaging -> 9. Dispatch to retailers and exporters.',
    chart_config: {
      type: 'process',
      processSteps: [
        { stepNumber: 1, title: 'Plucking', description: 'Workers pick the top two leaves and a bud by hand, selecting only healthy young shoots.' },
        { stepNumber: 2, title: 'Withering', description: 'Leaves are spread on troughs and warm air is blown over them for 12-18 hours, removing about 60% of their moisture.' },
        { stepNumber: 3, title: 'Rolling', description: 'Mechanical rollers crush the leaves, rupturing cell walls and releasing the enzymes that drive oxidation.' },
        { stepNumber: 4, title: 'Oxidation', description: 'The rolled leaves rest in a humid room for 2-3 hours and turn from green to coppery brown.' },
        { stepNumber: 5, title: 'Drying', description: 'Hot air at about 95°C stops oxidation and lowers moisture to roughly 3%, fixing the colour and flavour.' },
        { stepNumber: 6, title: 'Sorting & Grading', description: 'Dried leaves pass through sieves and are separated into whole-leaf, broken-leaf and dust grades.' },
        { stepNumber: 7, title: 'Quality Control (branch)', description: 'Samples are tasted and tested. Rejected batches are removed and sent to compost, while approved tea continues.' },
        { stepNumber: 8, title: 'Packaging', description: 'Approved tea is weighed and sealed into foil-lined packets or tea bags.' },
        { stepNumber: 9, title: 'Dispatch', description: 'Packets are boxed, labelled and sent to retailers and exporters.' },
      ],
    },
    prompt: 'The diagram below shows the stages involved in the production of black tea for commercial sale.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the nine stages by which fresh tea leaves become packaged black tea).',
      'Overview: The process is linear and combines manual picking with industrial treatment; its key features are the removal of moisture at the withering and drying stages and a quality-control branch that rejects substandard batches.',
      'Body Paragraph 1: Describe the preparation stages: plucking, withering (about 60% moisture removed), rolling, oxidation and drying at about 95°C.',
      'Body Paragraph 2: Describe sorting and grading, the quality-control branch (rejected batches go to compost), packaging and dispatch.'
    ],
    suggested_vocabulary: [
      { term: 'sequential process', definition: 'A series of stages that follow one another in order', example: 'Black tea production is a sequential process beginning with hand-plucking.' },
      { term: 'undergo', definition: 'To experience a treatment or change', example: 'The leaves undergo withering, rolling and oxidation before drying.' },
      { term: 'oxidation', definition: 'A chemical reaction with oxygen', example: 'Oxidation gives the leaves their coppery colour and distinctive flavour.' },
      { term: 'batch', definition: 'A quantity of goods produced at one time', example: 'Each batch is tasted before it is approved for packaging.' },
      { term: 'discard', definition: 'To remove something because it is not good enough', example: 'Batches that fail inspection are discarded and sent to compost.' }
    ]
  },

  // Task 2 - AI and Employment (two-part direct question)
  {
    id: 't2-ai-jobs',
    imageUrl: '/images/library/ai-employment.webp',
    imageAlt: 'A humanoid robot representing workplace automation',
    title: 'Artificial Intelligence and Fairness at Work',
    category: 'Technology & Labour Markets',
    type: 'task2',
    prompt: 'Write about the following topic:\n\nAn increasing number of employers now use artificial intelligence to screen job applications, draft routine documents and monitor the performance of their staff. While these tools can process information faster than human managers, they also make decisions that affect people\'s careers.\n\nWhy is this shift occurring, and what measures could be taken to ensure that employees are treated fairly?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Describe the rapid spread of AI in recruitment and performance management, then signal that the essay will explain its causes and propose safeguards.',
      'Body Paragraph 1 (Why): Explain the business incentives - lower administrative costs, faster processing of large applicant pools, consistent scoring of routine tasks and the availability of detailed workforce data.',
      'Body Paragraph 2 (What measures): Argue for transparency about how algorithms are used, human review of significant decisions, independent audits for bias and a clear appeals process for workers.',
      'Conclusion: Restate that efficiency explains the shift but fairness depends on deliberate regulation and human oversight.'
    ],
    suggested_vocabulary: [
      { term: 'algorithmic management', definition: 'The use of computer algorithms to assign, monitor and evaluate work', example: 'Algorithmic management can make routine decisions more consistent, but it can also obscure responsibility.' },
      { term: 'opaque', definition: 'Difficult to understand or see through', example: 'When recruitment software is opaque, candidates cannot challenge a rejection.' },
      { term: 'accountability', definition: 'The state of being responsible for decisions and answerable for them', example: 'Clear accountability is essential when an algorithm influences someone\'s career.' },
      { term: 'human oversight', definition: 'Involvement of people in checking or approving automated decisions', example: 'Human oversight should be mandatory before a worker is dismissed on the basis of data alone.' },
      { term: 'redress', definition: 'Compensation or a remedy for a wrong', example: 'Employees need a route to redress if an automated assessment is inaccurate.' }
    ]
  },

  // Task 2 - Environment (positive or negative development)
  {
    id: 't2-environmental-responsibility',
    imageUrl: '/images/library/renewable-energy.webp',
    imageAlt: 'Wind turbines representing renewable energy and household climate action',
    title: 'Government Subsidies for Household Climate Action',
    category: 'Environmental Policy',
    type: 'task2',
    prompt: 'Write about the following topic:\n\nSeveral governments now offer payments to households and small businesses that install solar panels, insulate their homes or switch to cycling. Supporters say such subsidies turn environmental concern into practical action, while critics believe they mainly benefit people who can already afford the initial cost.\n\nIs this a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Introduce the growth of household subsidies for green choices and state clearly whether the development is positive or negative.',
      'Body Paragraph 1: Explain why it is largely positive - subsidies lower the upfront cost of expensive technology, accelerate the shift away from fossil fuels and normalise low-carbon behaviour among ordinary households.',
      'Body Paragraph 2: Acknowledge the fairness objection - wealthier homeowners may benefit most - and argue that this can be corrected through means-tested grants, support for renters and public transport investment.',
      'Conclusion: Conclude that the policy is a positive development provided that eligibility is designed to include lower-income households.'
    ],
    suggested_vocabulary: [
      { term: 'incentivise', definition: 'To encourage someone to act in a particular way', example: 'Grants incentivise homeowners to replace gas boilers with heat pumps.' },
      { term: 'upfront cost', definition: 'The money paid at the beginning of a project', example: 'The upfront cost of solar panels prevents many families from installing them.' },
      { term: 'means-tested', definition: 'Available only to people below a certain income level', example: 'A means-tested grant would direct support to the households that need it most.' },
      { term: 'take-up', definition: 'The number or proportion of people who accept an offer', example: 'Take-up of insulation subsidies was highest in rural areas.' },
      { term: 'regressive', definition: 'Affecting poorer people more heavily than richer people', example: 'Critics argue that untargeted subsidies are regressive because they reward existing wealth.' }
    ]
  },

  // Task 2 - University (discuss both views)
  {
    id: 't2-university-education',
    imageUrl: '/images/library/university-education.webp',
    imageAlt: 'University buildings surrounding a green campus',
    title: 'The Core Purpose of Tertiary Education',
    category: 'Higher Education',
    type: 'task2',
    prompt: 'Write about the following topic:\n\nSome people believe that universities should be judged mainly by the salaries their graduates earn, while others argue that their real value lies in the knowledge they create and the critical thinkers they produce.\n\nDiscuss both views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Paraphrase the debate between measuring universities by graduate earnings and valuing their wider intellectual contribution, then state your own position.',
      'Body Paragraph 1: Present the economic case - graduates and taxpayers expect a return on tuition fees and public funding, and salary data help students choose courses with strong employment prospects.',
      'Body Paragraph 2: Present the intellectual case - research, humanities and basic science produce knowledge that cannot be priced immediately and cultivate citizens who can reason independently.',
      'Conclusion: Argue that earnings are a useful but incomplete indicator, and that universities should be assessed on both economic outcomes and their contribution to knowledge and public life.'
    ],
    suggested_vocabulary: [
      { term: 'vocational', definition: 'Connected with the skills needed for a particular job', example: 'A purely vocational curriculum may neglect the broader intellectual development of students.' },
      { term: 'intrinsic value', definition: 'Worth that something has in itself, not for its practical use', example: 'The intrinsic value of studying philosophy is difficult to capture in salary statistics.' },
      { term: 'employability', definition: 'The qualities that make someone suitable for employment', example: 'Universities increasingly design courses around graduate employability.' },
      { term: 'return on investment', definition: 'The benefit gained relative to the money spent', example: 'Students and their families now think carefully about the return on investment of a degree.' },
      { term: 'critical inquiry', definition: 'Careful questioning and examination of ideas', example: 'Critical inquiry is one of the most valuable skills a university can cultivate.' }
    ]
  },

  // Task 1 General - Formal letter to a council
  {
    id: 't1-general-complaint-letter',
    imageUrl: '/images/library/public-park.webp',
    imageAlt: 'A shaded path through a green public park',
    title: 'Formal Letter to the Local Council About a Neglected Public Park',
    category: 'Civic Affairs',
    type: 'task1_general',
    prompt: 'You have recently moved to a new neighbourhood. The public park nearby, which is used by many families, has been neglected for several months: several pieces of playground equipment are broken, bins overflow and the lighting along the main path no longer works.\n\nWrite a letter to the local council. In your letter\n\n- explain why you are writing and describe the condition of the park in detail\n- describe how the neglect has affected local residents, especially children and elderly people\n- request specific improvements and explain why you believe they should be a priority\n\nWrite at least 150 words.\n\nYou do NOT need to write any addresses.\n\nBegin your letter as follows:\n\nDear Sir or Madam,',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Salutation: Dear Sir or Madam,',
      'Opening & Purpose: State that you have recently moved to the area and are writing to report the prolonged neglect of a specific park (e.g. Meadowbrook Recreation Park).',
      'Bullet 1: Describe the condition precisely - broken swing chains and a cracked slide, overflowing bins, damaged benches and unlit paths.',
      'Bullet 2: Explain the impact - children have injured themselves, parents no longer feel safe, and elderly residents avoid the park after dark because the path is unlit.',
      'Bullet 3 & Sign-off: Request a safety inspection, replacement equipment, more frequent waste collection and repaired lighting; justify the urgency by noting the park is the only green space in the area. Close "Yours faithfully, [Your Full Name]".'
    ],
    suggested_vocabulary: [
      { term: 'fall into disrepair', definition: 'To become broken or ruined through neglect', example: 'The play area has fallen into disrepair over the past six months.' },
      { term: 'safety hazard', definition: 'Something likely to cause injury', example: 'The exposed metal on the slide is a serious safety hazard for young children.' },
      { term: 'dilapidated', definition: 'Old and in very bad condition', example: 'The dilapidated benches and bins give the park an abandoned appearance.' },
      { term: 'allocation of resources', definition: 'The process of deciding how money or staff will be used', example: 'I would be grateful if you could review the allocation of resources for park maintenance.' },
      { term: 'prompt intervention', definition: 'Quick action taken to correct a problem', example: 'Prompt intervention would prevent further accidents and restore residents\' confidence.' }
    ]
  },

  ...MORE_TOPICS
];
