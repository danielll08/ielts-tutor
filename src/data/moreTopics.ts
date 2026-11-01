import { IELTSTopic } from '@/types/ielts';

// Additional original IELTS Writing practice prompts.
// Note: Task1Chart plots line/bar values on a fixed 0–100 scale and labels them with "%",
// so all chart data below is expressed in percentages.
export const MORE_TOPICS: IELTSTopic[] = [
  // Task 1 Academic - Line Graph
  {
    id: 't1-international-students',
    imageUrl: '/images/library/international-students.webp',
    imageAlt: 'Students collaborating at a table in a library',
    title: 'International Students by Region of Origin (2000 - 2025)',
    category: 'Education & Migration',
    type: 'task1_academic',
    chart_type: 'Line Graph',
    data_description: 'The line graph shows the percentage of all international students at universities in one English-speaking country who came from four regions between 2000 and 2025. East Asia was the largest source throughout, rising from 34% in 2000 to a peak of 46% in 2015 before easing to 40% in 2025. South Asia grew steadily from 12% to 30%, overtaking Europe in 2015. Europe fell from 28% to 14%, while Africa increased modestly from 6% to 11%.',
    chart_config: {
      type: 'line',
      unit: '% of International Students',
      xAxisTitle: 'Year',
      yAxisTitle: 'Percentage (%)',
      categories: ['2000', '2005', '2010', '2015', '2020', '2025'],
      series: [
        {
          label: 'East Asia',
          color: '#0ea5e9',
          data: [
            { label: '2000', value: 34 },
            { label: '2005', value: 39 },
            { label: '2010', value: 44 },
            { label: '2015', value: 46 },
            { label: '2020', value: 43 },
            { label: '2025', value: 40 },
          ],
        },
        {
          label: 'South Asia',
          color: '#58a700',
          data: [
            { label: '2000', value: 12 },
            { label: '2005', value: 15 },
            { label: '2010', value: 19 },
            { label: '2015', value: 23 },
            { label: '2020', value: 27 },
            { label: '2025', value: 30 },
          ],
        },
        {
          label: 'Europe',
          color: '#ffc800',
          data: [
            { label: '2000', value: 28 },
            { label: '2005', value: 26 },
            { label: '2010', value: 22 },
            { label: '2015', value: 19 },
            { label: '2020', value: 16 },
            { label: '2025', value: 14 },
          ],
        },
        {
          label: 'Africa',
          color: '#f43f5e',
          data: [
            { label: '2000', value: 6 },
            { label: '2005', value: 7 },
            { label: '2010', value: 7 },
            { label: '2015', value: 8 },
            { label: '2020', value: 10 },
            { label: '2025', value: 11 },
          ],
        },
      ],
    },
    prompt: 'The graph below shows the proportion of international students at universities in one English-speaking country who came from four different regions between 2000 and 2025.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (share of overseas students from four regions over a 25-year period).',
      'Overview: East Asia remained the dominant source throughout, South Asia showed the strongest growth, while Europe was the only region to decline consistently.',
      'Body Paragraph 1: Describe East Asia (rise to a 46% peak in 2015, then a gradual fall to 40%) and South Asia (steady climb from 12% to 30%).',
      'Body Paragraph 2: Compare the halving of the European share (28% to 14%), its overtaking by South Asia in 2015, and the modest rise of Africa (6% to 11%).'
    ],
    suggested_vocabulary: [
      { term: 'account for', definition: 'To make up a particular proportion of a total', example: 'East Asian students accounted for over two-fifths of the total in 2015.' },
      { term: 'peak at', definition: 'To reach the highest point before falling', example: 'The East Asian share peaked at 46% in 2015.' },
      { term: 'overtake', definition: 'To become greater than something that was previously larger', example: 'South Asia overtook Europe as the second-largest source region in 2015.' },
      { term: 'halve', definition: 'To fall to half of an earlier amount', example: 'The proportion of European students almost halved over the period.' },
      { term: 'modest increase', definition: 'A small or limited rise', example: 'Africa saw only a modest increase, from 6% to 11%.' }
    ]
  },

  // Task 1 Academic - Bar Chart
  {
    id: 't1-commuting-modes',
    imageUrl: '/images/library/commuting.webp',
    imageAlt: 'A passenger bus on a road beside the mountains',
    title: 'Commuter Transport Modes in Four Cities',
    category: 'Transport & Urban Planning',
    type: 'task1_academic',
    chart_type: 'Bar Chart',
    data_description: 'The bar chart compares the percentage of commuters using four modes of transport (private car, public transport, bicycle and walking) to travel to work in four cities. In Riverton, the car was dominant at 62%. In Hallbridge, public transport was the most popular mode (55%). Westport stood out for cycling (38%), while Lakemere had the highest proportion of people walking (25%). Each city\'s figures total 100%.',
    chart_config: {
      type: 'bar',
      unit: '% of Commuters',
      xAxisTitle: 'City',
      yAxisTitle: 'Percentage of commuters (%)',
      categories: ['Riverton', 'Hallbridge', 'Westport', 'Lakemere'],
      series: [
        {
          label: 'Private Car',
          color: '#3b82f6',
          data: [
            { label: 'Riverton', value: 62 },
            { label: 'Hallbridge', value: 20 },
            { label: 'Westport', value: 27 },
            { label: 'Lakemere', value: 35 },
          ],
        },
        {
          label: 'Public Transport',
          color: '#58a700',
          data: [
            { label: 'Riverton', value: 21 },
            { label: 'Hallbridge', value: 55 },
            { label: 'Westport', value: 23 },
            { label: 'Lakemere', value: 30 },
          ],
        },
        {
          label: 'Bicycle',
          color: '#ffc800',
          data: [
            { label: 'Riverton', value: 5 },
            { label: 'Hallbridge', value: 10 },
            { label: 'Westport', value: 38 },
            { label: 'Lakemere', value: 10 },
          ],
        },
        {
          label: 'Walking',
          color: '#ec4899',
          data: [
            { label: 'Riverton', value: 12 },
            { label: 'Hallbridge', value: 15 },
            { label: 'Westport', value: 12 },
            { label: 'Lakemere', value: 25 },
          ],
        },
      ],
    },
    prompt: 'The bar chart below shows the percentage of commuters who used four different modes of transport to travel to work in four cities.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (proportions of workers using cars, public transport, bicycles and walking in four cities).',
      'Overview: Each city had a different preferred mode: cars in Riverton, public transport in Hallbridge and bicycles in Westport, while Lakemere showed the most balanced pattern.',
      'Body Paragraph 1: Compare car use (highest in Riverton at 62%, lowest in Hallbridge at 20%) and public transport (55% in Hallbridge versus around a fifth to a third elsewhere).',
      'Body Paragraph 2: Describe cycling (38% in Westport compared with only 5% in Riverton) and walking (a quarter in Lakemere, 12–15% in the other cities).'
    ],
    suggested_vocabulary: [
      { term: 'mode of transport', definition: 'A method or means of travelling', example: 'The private car was the preferred mode of transport in Riverton.' },
      { term: 'by contrast', definition: 'Used to introduce a strongly different point', example: 'By contrast, only one in five Hallbridge commuters drove to work.' },
      { term: 'a negligible proportion', definition: 'A share so small it is almost unimportant', example: 'Cyclists made up a negligible proportion of commuters in Riverton.' },
      { term: 'roughly a quarter', definition: 'Approximately 25 percent', example: 'Roughly a quarter of Lakemere residents walked to work.' },
      { term: 'stand out', definition: 'To be noticeably different from the others', example: 'Westport stands out for its exceptionally high rate of cycling.' }
    ]
  },

  // Task 1 Academic - Pie Chart
  {
    id: 't1-city-budget',
    imageUrl: '/images/library/city-budget.webp',
    imageAlt: 'Modern city office buildings viewed from below',
    title: 'Annual Spending of a City Council Budget',
    category: 'Government & Public Finance',
    type: 'task1_academic',
    chart_type: 'Pie Chart',
    data_description: 'The pie chart shows how a city council allocated its annual budget across six areas. Education received the largest share at 28%, followed by Social Care & Health at 22% and Transport & Roads at 18%. Policing & Emergency Services accounted for 14%, Waste & Environment for 10%, and Parks, Culture & Leisure received the smallest portion at 8%.',
    chart_config: {
      type: 'pie',
      unit: '% of Annual Budget',
      pieData: [
        { label: 'Education', value: 28, color: '#0ea5e9' },
        { label: 'Social Care & Health', value: 22, color: '#58a700' },
        { label: 'Transport & Roads', value: 18, color: '#ffc800' },
        { label: 'Policing & Emergency Services', value: 14, color: '#f43f5e' },
        { label: 'Waste & Environment', value: 10, color: '#8b5cf6' },
        { label: 'Parks, Culture & Leisure', value: 8, color: '#b5a99c' },
      ],
    },
    prompt: 'The pie chart below shows how the annual budget of a city council was spent on different public services.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (distribution of a city council\'s yearly expenditure across six service areas).',
      'Overview: Education and social care together absorbed half of the budget, whereas recreational and environmental services received comparatively little.',
      'Body Paragraph 1: Describe the three largest categories: Education (28%), Social Care & Health (22%) and Transport & Roads (18%).',
      'Body Paragraph 2: Compare the smaller shares: Policing & Emergency Services (14%), Waste & Environment (10%) and Parks, Culture & Leisure (8%).'
    ],
    suggested_vocabulary: [
      { term: 'the lion\'s share', definition: 'The largest part of something', example: 'Education received the lion\'s share of council funding.' },
      { term: 'be allocated to', definition: 'To be officially given for a particular purpose', example: 'Just under a fifth of the budget was allocated to transport and roads.' },
      { term: 'combined', definition: 'Added together', example: 'Combined, education and social care made up exactly half of total spending.' },
      { term: 'a fraction of', definition: 'A small part compared with something else', example: 'Leisure services received only a fraction of the amount spent on schools.' },
      { term: 'public expenditure', definition: 'Money spent by government on services for citizens', example: 'Public expenditure was heavily weighted towards essential services.' }
    ]
  },

  // Task 1 Academic - Process Diagram
  {
    id: 't1-glass-recycling',
    imageUrl: '/images/library/glass-recycling.webp',
    imageAlt: 'Colour-coded containers for sorting recyclable materials',
    title: 'How Glass Bottles Are Recycled',
    category: 'Environment & Recycling',
    type: 'task1_academic',
    chart_type: 'Process Diagram',
    data_description: 'An 8-stage cyclical process showing how used glass bottles are recycled: 1. Collection from bottle banks and kerbside bins -> 2. Transport to a recycling plant -> 3. Sorting by colour -> 4. Cleaning to remove labels and impurities -> 5. Crushing into cullet -> 6. Melting at around 1,500°C with sand and soda ash -> 7. Moulding into new bottles -> 8. Distribution to manufacturers and shops, after which the cycle begins again.',
    chart_config: {
      type: 'process',
      processSteps: [
        { stepNumber: 1, title: 'Collection', description: 'Used bottles are deposited by the public in bottle banks or collected from kerbside recycling bins.' },
        { stepNumber: 2, title: 'Transport', description: 'Lorries carry the collected glass to a central recycling plant.' },
        { stepNumber: 3, title: 'Sorting', description: 'Bottles are separated by colour into clear, green and brown glass.' },
        { stepNumber: 4, title: 'Cleaning', description: 'Labels, caps and other impurities are removed and the glass is washed.' },
        { stepNumber: 5, title: 'Crushing', description: 'The clean glass is crushed into small fragments known as cullet.' },
        { stepNumber: 6, title: 'Melting', description: 'Cullet is mixed with sand and soda ash and melted in a furnace at around 1,500°C.' },
        { stepNumber: 7, title: 'Moulding', description: 'The molten glass is poured into moulds and shaped into new bottles, then cooled.' },
        { stepNumber: 8, title: 'Distribution', description: 'New bottles are sent to drinks manufacturers and shops, ready to be used and recycled again.' },
      ],
    },
    prompt: 'The diagram below shows how used glass bottles are recycled.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Introduction: Paraphrase the prompt (the stages by which discarded glass bottles are turned into new ones).',
      'Overview: Note that the process is cyclical, consisting of eight stages that begin with collection and end with new bottles returning to shops.',
      'Body Paragraph 1: Describe the first four stages: collection, transport to the plant, colour sorting and cleaning.',
      'Body Paragraph 2: Describe the final four stages: crushing into cullet, melting with raw materials, moulding and distribution.'
    ],
    suggested_vocabulary: [
      { term: 'cyclical process', definition: 'A process that repeats in a continuous loop', example: 'Glass recycling is a cyclical process with no definite end point.' },
      { term: 'be deposited', definition: 'To be put down or left in a particular place', example: 'Empty bottles are first deposited in public bottle banks.' },
      { term: 'impurities', definition: 'Unwanted substances mixed with a material', example: 'All impurities are removed before the glass is crushed.' },
      { term: 'molten', definition: 'Made liquid by very great heat', example: 'The molten glass is then poured into bottle-shaped moulds.' },
      { term: 'subsequently', definition: 'After that; later', example: 'The bottles are subsequently cooled and dispatched to retailers.' }
    ]
  },

  // Task 2 - Remote Working (Advantages / Disadvantages)
  {
    id: 't2-remote-working',
    imageUrl: '/images/library/remote-working.webp',
    imageAlt: 'A laptop, notebook and coffee on a sunlit work desk',
    title: 'Remote Working: Benefits and Drawbacks',
    category: 'Work & Lifestyle',
    type: 'task2',
    prompt: 'In many countries, an increasing number of employees now work from home for part or all of the working week instead of travelling to an office.\n\nDo the advantages of this development outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Paraphrase the trend towards home-based work and state clearly whether the advantages outweigh the disadvantages.',
      'Body Paragraph 1: Advantages – no daily commute, lower costs for workers and employers, greater flexibility and work-life balance, access to a wider talent pool.',
      'Body Paragraph 2: Disadvantages – social isolation, blurred boundaries between work and home, weaker team collaboration and mentoring for junior staff; explain why these can be managed (e.g. hybrid schedules).',
      'Conclusion: Restate your position that the benefits are greater, provided that companies adopt sensible policies.'
    ],
    suggested_vocabulary: [
      { term: 'work-life balance', definition: 'The division of time between work and personal life', example: 'Working from home can greatly improve an employee\'s work-life balance.' },
      { term: 'eliminate the commute', definition: 'To remove the need to travel to work', example: 'Remote work eliminates the commute, saving many people over an hour a day.' },
      { term: 'social isolation', definition: 'A lack of contact with other people', example: 'Prolonged social isolation can harm the mental health of remote staff.' },
      { term: 'blur the boundaries', definition: 'To make the distinction between two things less clear', example: 'Working in the living room tends to blur the boundaries between job and home life.' },
      { term: 'hybrid model', definition: 'An arrangement combining office and home working', example: 'A hybrid model allows teams to meet in person while retaining flexibility.' }
    ]
  },

  // Task 2 - Sugar Tax (Opinion: agree / disagree)
  {
    id: 't2-sugar-tax',
    imageUrl: '/images/library/sugar-tax.webp',
    imageAlt: 'Cans of sugary soft drink resting on ice',
    title: 'Taxing Sugary Drinks to Improve Public Health',
    category: 'Health & Government Policy',
    type: 'task2',
    prompt: 'Rates of obesity and diabetes are rising in many parts of the world. Some people believe that governments should place a high tax on sugary drinks in order to improve public health.\n\nTo what extent do you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.',
    min_words: 250,
    time_limit_minutes: 40,
    sample_outline: [
      'Introduction: Paraphrase the issue of diet-related illness and give a clear position (e.g. largely agree).',
      'Body Paragraph 1: Reasons to support the tax – higher prices reduce consumption, manufacturers are encouraged to cut sugar content, and revenue can fund health programmes.',
      'Body Paragraph 2: Address the counter-argument – the tax may burden low-income households and restrict personal choice – and explain why it should be combined with education and healthier alternatives.',
      'Conclusion: Restate your view that a sugar tax is a justified, though not sufficient, measure.'
    ],
    suggested_vocabulary: [
      { term: 'deter consumption', definition: 'To discourage people from consuming something', example: 'A significant price rise is likely to deter consumption of fizzy drinks.' },
      { term: 'reformulate', definition: 'To change the recipe or ingredients of a product', example: 'Several manufacturers reformulated their drinks to avoid the levy.' },
      { term: 'regressive tax', definition: 'A tax that takes a larger share of income from poorer people', example: 'Critics argue that a sugar levy is a regressive tax.' },
      { term: 'ring-fence revenue', definition: 'To reserve money for one specific purpose', example: 'The government could ring-fence the revenue for school sports programmes.' },
      { term: 'freedom of choice', definition: 'The right to decide for oneself', example: 'Opponents claim the policy undermines consumers\' freedom of choice.' }
    ]
  },

  // Task 1 General - Letter (semi-formal)
  {
    id: 't1-general-neighbour-noise',
    imageUrl: '/images/library/neighbour-noise.webp',
    imageAlt: 'An architect reviewing building plans at a desk',
    title: 'Letter to a Neighbour About Renovation Noise',
    category: 'Community & Housing',
    type: 'task1_general',
    prompt: 'Your neighbour has been renovating their home for several weeks, and the noise is causing you problems.\n\nWrite a letter to your neighbour. In your letter:\n- Describe the noise and when it happens.\n- Explain how it is affecting you.\n- Suggest what could be done to solve the problem.',
    min_words: 150,
    time_limit_minutes: 20,
    sample_outline: [
      'Salutation: Dear Mr/Mrs [Surname], (semi-formal – polite and friendly, but not too casual).',
      'Opening & Purpose: Introduce yourself (e.g. from the flat next door) and politely explain that you are writing about the ongoing building work.',
      'Bullets 1 & 2: Describe the drilling and hammering, including early-morning and weekend times, and explain the effect on your sleep, working from home or a young child.',
      'Bullet 3 & Sign-off: Propose solutions (limiting noisy work to 9am–5pm on weekdays, giving notice of very loud days), thank them and close with "Kind regards" / "Yours sincerely, [Your Full Name]".'
    ],
    suggested_vocabulary: [
      { term: 'I hope you don\'t mind me writing', definition: 'A polite way to begin a sensitive letter', example: 'I hope you don\'t mind me writing to you about the building work next door.' },
      { term: 'persistent noise', definition: 'Noise that continues for a long time', example: 'The persistent noise from drilling has made it hard to concentrate.' },
      { term: 'unsociable hours', definition: 'Times when people are usually resting, such as early morning or late evening', example: 'Some of the work has been taking place at rather unsociable hours.' },
      { term: 'reach a compromise', definition: 'To agree on a solution that suits both sides', example: 'I am sure we can reach a compromise that works for both of us.' },
      { term: 'give advance notice', definition: 'To tell someone about something before it happens', example: 'It would help if you could give advance notice of particularly noisy days.' }
    ]
  }
];
