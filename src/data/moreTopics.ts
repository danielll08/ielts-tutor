import { IELTSTopic } from '@/types/ielts';

// Additional IELTS Writing practice topics, written to Cambridge IELTS 15-19 conventions.
// Task 1 Academic charts use real units and untidy values; pie topics show two years side by side.
export const MORE_TOPICS: IELTSTopic[] = [
  // Task 1 Academic - Line Graph
  {
    id: 't1-international-students',
    imageUrl: '/images/library/international-students.webp',
    imageAlt: 'Students collaborating at a table in a library',
    title: 'International Students by Region of Origin (2000 - 2024)',
    category: 'Education & Migration',
    type: 'task1_academic',
    chart_type: 'Line Graph',
    data_description: 'The line graph shows the proportion of all international students at universities in one English-speaking country who came from five regions between 2000 and 2024. East Asia remained the largest source, although its share peaked at 45.2% in 2012 and then slipped to 39.6% by 2024. South Asia rose continuously from 11.8% to 32.8%, overtaking Europe between 2008 and 2012: in 2008 the two regions accounted for 18.3% and 22.8% respectively, but by 2012 the figures were 21.7% and 19.4%. Europe\'s share more than halved, falling from 27.6% to 12.1%, while North America dropped sharply from 20.8% to 4.7%, with a brief recovery to 5.2% in 2020. Africa grew modestly from 6.4% to 10.8%.',
    chart_config: {
      type: 'line',
      unit: '% of International Students',
      xAxisTitle: 'Year',
      yAxisTitle: 'Percentage of students (%)',
      categories: ['2000', '2004', '2008', '2012', '2016', '2020', '2024'],
      series: [
        {
          label: 'East Asia',
          color: '#0ea5e9',
          data: [
            { label: '2000', value: 33.4 },
            { label: '2004', value: 38.1 },
            { label: '2008', value: 42.6 },
            { label: '2012', value: 45.2 },
            { label: '2016', value: 44.1 },
            { label: '2020', value: 41.5 },
            { label: '2024', value: 39.6 },
          ],
        },
        {
          label: 'South Asia',
          color: '#58a700',
          data: [
            { label: '2000', value: 11.8 },
            { label: '2004', value: 14.6 },
            { label: '2008', value: 18.3 },
            { label: '2012', value: 21.7 },
            { label: '2016', value: 25.9 },
            { label: '2020', value: 29.4 },
            { label: '2024', value: 32.8 },
          ],
        },
        {
          label: 'Europe',
          color: '#ffc800',
          data: [
            { label: '2000', value: 27.6 },
            { label: '2004', value: 25.3 },
            { label: '2008', value: 22.8 },
            { label: '2012', value: 19.4 },
            { label: '2016', value: 16.7 },
            { label: '2020', value: 14.2 },
            { label: '2024', value: 12.1 },
          ],
        },
        {
          label: 'North America',
          color: '#ec4899',
          data: [
            { label: '2000', value: 20.8 },
            { label: '2004', value: 15.1 },
            { label: '2008', value: 9.1 },
            { label: '2012', value: 5.9 },
            { label: '2016', value: 4.7 },
            { label: '2020', value: 5.2 },
            { label: '2024', value: 4.7 },
          ],
        },
        {
          label: 'Africa',
          color: '#a560e8',
          data: [
            { label: '2000', value: 6.4 },
            { label: '2004', value: 6.9 },
            { label: '2008', value: 7.2 },
            { label: '2012', value: 7.8 },
            { label: '2016', value: 8.6 },
            { label: '2020', value: 9.7 },
            { label: '2024', value: 10.8 },
          ],
        },
      ],
    },
    prompt: 'The line graph below shows the proportion of international students at universities in one English-speaking country who came from five regions between 2000 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the share of overseas students from five regions over a 24-year period).',
      'Overview: East Asia remained the largest source but its share declined after 2012, South Asia recorded the strongest sustained growth and overtook Europe, and North America\'s share collapsed.',
      'Body Paragraph 1: Detail East Asia (33.4% to a 45.2% peak in 2012, then 39.6%) and South Asia (a continuous rise from 11.8% to 32.8%).',
      'Body Paragraph 2: Compare Europe (27.6% to 12.1%), North America (20.8% to 4.7%, including a brief recovery to 5.2% in 2020) and Africa (6.4% to 10.8%).'
    ],
    suggested_vocabulary: [
      { term: 'account for', definition: 'To make up a particular proportion of a total', example: 'East Asian students accounted for 45.2% of the total in 2012.' },
      { term: 'consistent increase', definition: 'A rise that continues without interruption', example: 'South Asia experienced a consistent increase throughout the period.' },
      { term: 'overtake', definition: 'To become greater than something that was previously larger', example: 'South Asia overtook Europe between 2008 and 2012.' },
      { term: 'more than halve', definition: 'To fall to less than half of an earlier amount', example: 'The European share more than halved, from 27.6% to 12.1%.' },
      { term: 'modest growth', definition: 'A small or limited increase', example: 'Africa recorded modest growth, rising from 6.4% to 10.8%.' }
    ]
  },

  // Task 1 Academic - Bar Chart
  {
    id: 't1-commuting-modes',
    imageUrl: '/images/library/commuting.webp',
    imageAlt: 'A passenger bus on a road beside the mountains',
    title: 'Commuter Transport Modes in Five Cities (2024)',
    category: 'Transport & Urban Planning',
    type: 'task1_academic',
    chart_type: 'Bar Chart',
    data_description: 'The bar chart compares the percentage of commuters using three modes of transport to travel to work in five cities in 2024. Cars dominated in Riverton, where 61.4% of commuters drove, while public transport was the leading mode in Hallbridge (54.6%). Westport stood out for active travel, with 50.3% of commuters walking or cycling, compared with only 14.3% in Riverton. Lakemere had the most balanced pattern: 34.2% drove and exactly the same proportion walked or cycled, while 31.6% used public transport. In Northfield, cars (45.9%) were more common than public transport (38.7%), and only 15.4% walked or cycled.',
    chart_config: {
      type: 'bar',
      unit: '% of Commuters',
      xAxisTitle: 'City',
      yAxisTitle: 'Percentage of commuters (%)',
      categories: ['Riverton', 'Hallbridge', 'Westport', 'Lakemere', 'Northfield'],
      series: [
        {
          label: 'Private Car',
          color: '#3b82f6',
          data: [
            { label: 'Riverton', value: 61.4 },
            { label: 'Hallbridge', value: 21.7 },
            { label: 'Westport', value: 26.8 },
            { label: 'Lakemere', value: 34.2 },
            { label: 'Northfield', value: 45.9 },
          ],
        },
        {
          label: 'Public Transport',
          color: '#58a700',
          data: [
            { label: 'Riverton', value: 24.3 },
            { label: 'Hallbridge', value: 54.6 },
            { label: 'Westport', value: 22.9 },
            { label: 'Lakemere', value: 31.6 },
            { label: 'Northfield', value: 38.7 },
          ],
        },
        {
          label: 'Walking & Cycling',
          color: '#ffc800',
          data: [
            { label: 'Riverton', value: 14.3 },
            { label: 'Hallbridge', value: 23.7 },
            { label: 'Westport', value: 50.3 },
            { label: 'Lakemere', value: 34.2 },
            { label: 'Northfield', value: 15.4 },
          ],
        },
      ],
    },
    prompt: 'The bar chart below shows the percentage of commuters using three different modes of transport to travel to work in five cities in 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the proportions of workers using cars, public transport and active travel in five cities in 2024).',
      'Overview: Each city had a different leading mode - cars in Riverton and Northfield, public transport in Hallbridge, and walking or cycling in Westport - while Lakemere showed the most even split.',
      'Body Paragraph 1: Compare private car use (highest in Riverton at 61.4%, lowest in Hallbridge at 21.7%) with public transport (54.6% in Hallbridge versus 22.9% in Westport).',
      'Body Paragraph 2: Describe walking and cycling (50.3% in Westport and 34.2% in Lakemere, compared with 14.3% in Riverton and 15.4% in Northfield) and note Lakemere\'s three-way balance.'
    ],
    suggested_vocabulary: [
      { term: 'mode of transport', definition: 'A method or means of travelling', example: 'The private car was the preferred mode of transport in Riverton.' },
      { term: 'predominant', definition: 'Most common or most noticeable', example: 'Public transport was the predominant choice in Hallbridge.' },
      { term: 'proportion', definition: 'A part of a whole, often expressed as a percentage', example: 'The proportion of commuters walking or cycling was more than three times higher in Westport than in Riverton.' },
      { term: 'rely on', definition: 'To depend on something for a particular purpose', example: 'Commuters in Hallbridge rely heavily on public transport.' },
      { term: 'by contrast', definition: 'Used to introduce a strongly different point', example: 'By contrast, only 14.3% of Riverton commuters walked or cycled.' }
    ]
  },

  // Task 1 Academic - Two Pie Charts
  {
    id: 't1-city-budget',
    imageUrl: '/images/library/city-budget.webp',
    imageAlt: 'Modern city office buildings viewed from below',
    title: 'Annual Spending of a City Council Budget (2014 vs 2024)',
    category: 'Government & Public Finance',
    type: 'task1_academic',
    chart_type: 'Pie Charts',
    data_description: 'The two pie charts compare how a city council allocated its annual budget in 2014 and 2024. Education remained the largest single area, rising from 27% to 30%, and social care and health grew from 21% to 26%. By contrast, transport and roads fell from 19% to 14%, and policing and emergency services dropped from 15% to 11%. Waste and environment received 10% in 2014 and 11% in 2024, while parks, culture and leisure accounted for 8% in both years. Taken together, education and social care rose from 48% to 56% of total spending.',
    chart_config: {
      type: 'pie',
      unit: '% of Annual Budget',
      pieData: [
        { label: 'Education', value: 27, color: '#0ea5e9' },
        { label: 'Social Care & Health', value: 21, color: '#58a700' },
        { label: 'Transport & Roads', value: 19, color: '#ffc800' },
        { label: 'Policing & Emergency Services', value: 15, color: '#f43f5e' },
        { label: 'Waste & Environment', value: 10, color: '#8b5cf6' },
        { label: 'Parks, Culture & Leisure', value: 8, color: '#b5a99c' },
      ],
      pieCharts: [
        {
          title: '2014',
          data: [
            { label: 'Education', value: 27, color: '#0ea5e9' },
            { label: 'Social Care & Health', value: 21, color: '#58a700' },
            { label: 'Transport & Roads', value: 19, color: '#ffc800' },
            { label: 'Policing & Emergency Services', value: 15, color: '#f43f5e' },
            { label: 'Waste & Environment', value: 10, color: '#8b5cf6' },
            { label: 'Parks, Culture & Leisure', value: 8, color: '#b5a99c' },
          ],
        },
        {
          title: '2024',
          data: [
            { label: 'Education', value: 30, color: '#0ea5e9' },
            { label: 'Social Care & Health', value: 26, color: '#58a700' },
            { label: 'Transport & Roads', value: 14, color: '#ffc800' },
            { label: 'Policing & Emergency Services', value: 11, color: '#f43f5e' },
            { label: 'Waste & Environment', value: 11, color: '#8b5cf6' },
            { label: 'Parks, Culture & Leisure', value: 8, color: '#b5a99c' },
          ],
        },
      ],
    },
    prompt: 'The pie charts below show how the annual budget of a city council was spent on different public services in 2014 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the distribution of a city council\'s yearly expenditure across six service areas in two years).',
      'Overview: Education and social care together absorbed a much larger share of the budget in 2024 (56%, up from 48%), whereas transport and policing received noticeably less; spending on parks was unchanged.',
      'Body Paragraph 1: Detail the two largest categories: education (27% to 30%) and social care and health (21% to 26%).',
      'Body Paragraph 2: Compare transport and roads (19% to 14%), policing and emergency services (15% to 11%), waste and environment (10% to 11%) and parks, culture and leisure (8% in both years).'
    ],
    suggested_vocabulary: [
      { term: 'allocate', definition: 'To officially give money for a particular purpose', example: 'Just under a third of the 2024 budget was allocated to education.' },
      { term: 'account for', definition: 'To form a particular part of a total', example: 'Social care and health accounted for 26% of spending in 2024.' },
      { term: 'proportion', definition: 'A part of a whole, often expressed as a percentage', example: 'The proportion of the budget spent on transport fell by five percentage points.' },
      { term: 'shrink', definition: 'To become smaller in size or amount', example: 'The share devoted to policing shrank from 15% to 11%.' },
      { term: 'combined', definition: 'Added together', example: 'Combined, education and social care made up 56% of the 2024 budget.' }
    ]
  },

  // Task 1 Academic - Process Diagram (10 stages with a return branch)
  {
    id: 't1-glass-recycling',
    imageUrl: '/images/library/glass-recycling.webp',
    imageAlt: 'Colour-coded containers for sorting recyclable materials',
    title: 'How Glass Bottles Are Recycled',
    category: 'Environment & Recycling',
    type: 'task1_academic',
    chart_type: 'Process Diagram',
    data_description: 'A 10-stage cyclical process showing how used glass bottles are recycled: 1. Collection from bottle banks and kerbside bins -> 2. Transport to a recycling plant -> 3. Sorting by colour into clear, green and brown glass, with non-glass items removed -> 4. Cleaning to remove labels, caps and impurities -> 5. Crushing into small fragments known as cullet -> 6. Melting at around 1,500°C with sand, soda ash and limestone -> 7. Moulding the molten glass into new bottles -> 8. Cooling and inspection, where faulty bottles are returned to the furnace -> 9. Packaging and distribution to drinks manufacturers and shops -> 10. Consumer use and return of empty bottles to collection points, after which the cycle begins again.',
    chart_config: {
      type: 'process',
      processSteps: [
        { stepNumber: 1, title: 'Collection', description: 'Used bottles are deposited by the public in bottle banks or collected from kerbside recycling bins.' },
        { stepNumber: 2, title: 'Transport', description: 'Lorries carry the collected glass to a central recycling plant.' },
        { stepNumber: 3, title: 'Sorting', description: 'Bottles are separated by colour into clear, green and brown glass; non-glass items are removed.' },
        { stepNumber: 4, title: 'Cleaning', description: 'Labels, caps and other impurities are removed and the glass is washed.' },
        { stepNumber: 5, title: 'Crushing', description: 'The clean glass is crushed into small fragments known as cullet.' },
        { stepNumber: 6, title: 'Melting', description: 'Cullet is mixed with sand, soda ash and limestone and melted in a furnace at around 1,500°C.' },
        { stepNumber: 7, title: 'Moulding', description: 'The molten glass is poured into moulds and shaped into new bottles.' },
        { stepNumber: 8, title: 'Cooling & Inspection (branch)', description: 'Bottles are cooled and checked; faulty ones are returned to the furnace, while perfect ones continue.' },
        { stepNumber: 9, title: 'Packaging & Distribution', description: 'New bottles are packed and sent to drinks manufacturers and shops.' },
        { stepNumber: 10, title: 'Consumer Use & Return', description: 'Bottles are filled, sold and used; empty bottles then return to collection points and the cycle restarts.' },
      ],
    },
    prompt: 'The diagram below shows the stages by which used glass bottles are recycled and turned into new bottles.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the ten-stage process that turns discarded glass bottles into new ones).',
      'Overview: The process is cyclical and consists of ten stages: preparation and melting are followed by forming, inspection and distribution, after which bottles are used and returned; a branch at inspection sends faulty bottles back to the furnace.',
      'Body Paragraph 1: Describe the first six stages: collection, transport, colour sorting, cleaning, crushing into cullet and melting at about 1,500°C with sand, soda ash and limestone.',
      'Body Paragraph 2: Describe moulding, cooling and inspection (including the return branch), packaging and distribution, and consumer use and return, which restarts the cycle.'
    ],
    suggested_vocabulary: [
      { term: 'cyclical process', definition: 'A process that repeats in a continuous loop', example: 'Glass recycling is a cyclical process with no definite end point.' },
      { term: 'cullet', definition: 'Crushed glass ready to be melted and reused', example: 'The cleaned glass is crushed into cullet before melting.' },
      { term: 'furnace', definition: 'An enclosed chamber used for intense heating', example: 'Cullet is melted in a furnace at around 1,500°C.' },
      { term: 'defective', definition: 'Having a fault or imperfection', example: 'Defective bottles are returned to the furnace rather than sold.' },
      { term: 'dispatch', definition: 'To send goods to a destination', example: 'Finished bottles are dispatched to drinks manufacturers and retailers.' }
    ]
  },

  // Task 2 - Remote Working (agree / disagree, nuanced)
  {
    id: 't2-remote-working',
    imageUrl: '/images/library/remote-working.webp',
    imageAlt: 'A laptop, notebook and coffee on a sunlit work desk',
    title: 'Measuring Output in a Remote Workforce',
    category: 'Work & Lifestyle',
    type: 'task2',
    prompt: 'Write about the following topic:\n\nNow that many employees work remotely, judging staff on measurable output rather than hours spent at a desk is the fairest way to evaluate their performance.\n\nTo what extent do you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Paraphrase the claim that, with remote work, measurable output is the fairest basis for evaluating staff, then state a clear qualified position (e.g. agree that output is fairer than desk hours, but disagree that it is the fairest method on its own).',
      'Body Paragraph 1 (extent of agreement): Output is fairer than counting hours - it reduces presenteeism, rewards actual results rather than visibility, and treats remote and part-time workers equally.',
      'Body Paragraph 2 (limits of the claim): "The fairest way" goes too far - mentoring, teamwork and creative problem-solving are hard to quantify, and narrow targets can encourage employees to game the metrics or neglect long-term work.',
      'Conclusion: Restate the position - output measures are the fairest starting point only when combined with qualitative assessment and regular human feedback.'
    ],
    suggested_vocabulary: [
      { term: 'presenteeism', definition: 'Being at work without working productively', example: 'Output-based evaluation reduces presenteeism because employees are judged on results.' },
      { term: 'quantifiable', definition: 'Able to be measured or expressed as a number', example: 'Not every contribution to a project is easily quantifiable.' },
      { term: 'intangible', definition: 'Difficult to measure or describe precisely', example: 'The mentoring that senior staff provide is largely intangible.' },
      { term: 'game the metrics', definition: 'To manipulate measures in order to appear successful', example: 'Narrow targets may encourage staff to game the metrics rather than improve the service.' },
      { term: 'equitable', definition: 'Fair and impartial', example: 'An equitable system should reward both measurable results and collaborative effort.' }
    ]
  },

  // Task 2 - Sugar Tax (advantages outweigh disadvantages)
  {
    id: 't2-sugar-tax',
    imageUrl: '/images/library/sugar-tax.webp',
    imageAlt: 'Cans of sugary soft drink resting on ice',
    title: 'Taxing Sugary Drinks to Improve Public Health',
    category: 'Health & Government Policy',
    type: 'task2',
    prompt: 'Write about the following topic:\n\nA growing number of countries have introduced taxes on sugary drinks, and some use the revenue to subsidise healthier food and school sports programmes. The policy is intended to reduce obesity, but it also raises prices for ordinary consumers.\n\nDo the advantages of this policy outweigh its disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Introduce the spread of sugar taxes, outline the debate and state whether the advantages outweigh the disadvantages.',
      'Body Paragraph 1: Advantages - higher prices deter consumption, manufacturers reformulate products, and the revenue can fund prevention and health education; cite evidence that consumption falls when prices rise.',
      'Body Paragraph 2: Disadvantages - the levy may be regressive, burdening lower-income households, and it may create a false sense that only one ingredient matters; explain why these concerns can be mitigated by subsidising healthy alternatives.',
      'Conclusion: Restate that the benefits outweigh the drawbacks, provided the revenue is ring-fenced for public health and affordable healthy food.'
    ],
    suggested_vocabulary: [
      { term: 'levy', definition: 'An amount of money charged as a tax', example: 'The levy added 20% to the price of the cheapest fizzy drinks.' },
      { term: 'deter consumption', definition: 'To discourage people from buying or using something', example: 'Higher prices are likely to deter consumption among price-sensitive shoppers.' },
      { term: 'reformulate', definition: 'To change the recipe or ingredients of a product', example: 'Several manufacturers reformulated their drinks to avoid the tax.' },
      { term: 'regressive', definition: 'Taking a larger share of income from poorer people', example: 'Critics describe the tax as regressive because lower-income families spend more of their income on drinks.' },
      { term: 'ring-fence', definition: 'To reserve money for one specific purpose', example: 'The government should ring-fence the revenue for school sports and health education.' }
    ]
  },

  // Task 1 General - Letter to a neighbour (semi-formal)
  {
    id: 't1-general-neighbour-noise',
    imageUrl: '/images/library/neighbour-noise.webp',
    imageAlt: 'An architect reviewing building plans at a desk',
    title: 'Letter to a Neighbour About Renovation Noise',
    category: 'Community & Housing',
    type: 'task1_general',
    prompt: 'Your neighbours have been renovating their flat for the past six weeks. The drilling and hammering often starts before 7 a.m. and continues throughout the weekend, and you work from home.\n\nWrite a letter to your neighbour. In your letter\n\n- describe when the noise occurs and how it has changed in recent weeks\n- explain how the noise is affecting your work and health, and why the situation has become urgent\n- request specific changes to their working hours and explain why you think this is a fair compromise\n\nWrite at least 150 words.\n\nYou do NOT need to write any addresses.\n\nBegin your letter as follows:\n\nDear Mr and Mrs Whitfield,',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Salutation: Dear Mr and Mrs Whitfield, (semi-formal - polite and friendly, but not too casual).',
      'Opening & Purpose: Introduce yourself as the neighbour from the flat next door and explain that you are writing about the ongoing building work.',
      'Bullet 1: Describe the pattern precisely - drilling before 7 a.m., hammering until late evening and continuous work at weekends - and note that it has become more frequent during the last two weeks.',
      'Bullet 2: Explain the effects - disrupted video meetings and concentration during working hours, lost sleep and increased stress - and justify why the early-morning noise is now urgent.',
      'Bullet 3 & Sign-off: Request that noisy work begin no earlier than 8 a.m. on weekdays and stop by 6 p.m., with quieter tasks at weekends or advance notice of very loud days; explain that this protects working hours while still allowing the renovation to proceed. Close with "Kind regards, [Your Full Name]".'
    ],
    suggested_vocabulary: [
      { term: 'I hope you do not mind me writing', definition: 'A polite way to begin a sensitive letter', example: 'I hope you do not mind me writing to you about the building work next door.' },
      { term: 'persistent noise', definition: 'Noise that continues for a long time', example: 'The persistent noise from drilling has made it difficult to concentrate.' },
      { term: 'unsociable hours', definition: 'Times when people are usually resting, such as early morning or late evening', example: 'Some of the loudest work has been taking place at rather unsociable hours.' },
      { term: 'reach a compromise', definition: 'To agree on a solution that suits both sides', example: 'I am confident that we can reach a compromise that works for both of us.' },
      { term: 'give advance notice', definition: 'To tell someone about something before it happens', example: 'It would help if you could give advance notice of particularly noisy days.' }
    ]
  }
];
