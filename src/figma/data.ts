export type Q =
  | { id: string; type: 'mcq'; q: string; opts: string[]; a: number; why: string }
  | { id: string; type: 'tfng'; q: string; a: 'True' | 'False' | 'Not Given'; why: string }
  | { id: string; type: 'fill'; q: string; a: string; why: string }

export const readings: { id: string; title: string; level: string; mins: number; text: string[]; qs: Q[] }[] = [
  {
    id: 'bio', title: 'Biomimicry: Engineering Inspired by Nature', level: 'Band 6.0', mins: 20,
    text: [
      'For more than three billion years, living organisms have been solving engineering problems through trial and error. Biomimicry, a term popularised by the American writer Janine Benyus in 1997, is the practice of looking to these natural solutions when designing new technologies.',
      'One celebrated example is the Shinkansen bullet train in Japan. Early versions created a loud boom whenever they exited tunnels. Engineer Eiji Nakatsu, a keen birdwatcher, noticed that the kingfisher dives from air into water with barely a splash. Redesigning the train nose after the kingfisher beak cut noise, and also made the train 10 per cent faster while using 15 per cent less electricity.',
      'Another case is Velcro, invented in 1941 by Swiss engineer George de Mestral after he examined burrs that clung to his dog. Under the microscope he saw tiny hooks that caught on loops of fur. Similarly, researchers have copied the microscopic structure of shark skin to create surfaces that resist bacteria in hospitals.',
      'Critics argue that biomimicry is not automatically sustainable. Copying a form without understanding the underlying process may produce products that are no greener than conventional ones. Supporters reply that the approach, at its best, encourages designers to adopt nature\'s principles: using only the energy needed, recycling everything, and rewarding cooperation.',
    ],
    qs: [
      { id: 'b1', type: 'mcq', q: 'Who made the term "biomimicry" popular?', opts: ['Eiji Nakatsu', 'George de Mestral', 'Janine Benyus', 'A Swiss engineer'], a: 2, why: 'Paragraph 1: popularised by Janine Benyus in 1997.' },
      { id: 'b2', type: 'tfng', q: 'The redesigned Shinkansen used less electricity than before.', a: 'True', why: 'Paragraph 2: 15 per cent less electricity.' },
      { id: 'b3', type: 'tfng', q: 'George de Mestral was a keen birdwatcher.', a: 'False', why: 'Nakatsu was the birdwatcher, not de Mestral.' },
      { id: 'b4', type: 'tfng', q: 'Shark-skin surfaces are already used in every hospital.', a: 'Not Given', why: 'The text says researchers copied it, but not how widely it is used.' },
      { id: 'b5', type: 'fill', q: 'Velcro was inspired by tiny ______ on burrs (ONE WORD).', a: 'hooks', why: 'Paragraph 3: tiny hooks that caught on loops of fur.' },
      { id: 'b6', type: 'mcq', q: 'What do critics say about biomimicry?', opts: ['It is too expensive', 'It is not always environmentally friendly', 'It copies only animals', 'It is too slow'], a: 1, why: 'Paragraph 4: not automatically sustainable.' },
    ],
  },
  {
    id: 'sleep', title: 'The Science of Sleep and Memory', level: 'Band 6.5', mins: 20,
    text: [
      'Sleep was once considered a passive state in which the brain simply switched off. Modern research has overturned this view. During sleep the brain is highly active, and certain stages appear to be vital for consolidating memories formed during the day.',
      'In a 2010 study at Harvard, volunteers learned a complex virtual maze. Half were allowed a ninety-minute nap afterwards; the rest stayed awake. The nappers who reported dreaming about the maze performed ten times better when retested, suggesting that dreams may reflect the brain\'s reprocessing of new information.',
      'Teenagers are particularly affected. Their body clocks shift later during puberty, yet most schools start early in the morning. Several districts in the United States that delayed start times by an hour reported higher attendance, though the evidence on exam results remains mixed.',
      'Experts recommend a consistent bedtime, limiting screens before sleep and avoiding caffeine after midday. They warn, however, that sleeping pills should not be a first choice, since they can disrupt the natural stages of sleep.',
    ],
    qs: [
      { id: 's1', type: 'tfng', q: 'Scientists once believed the brain was inactive during sleep.', a: 'True', why: 'Paragraph 1: considered a passive state.' },
      { id: 's2', type: 'mcq', q: 'In the Harvard study, who performed best?', opts: ['Those who stayed awake', 'Nappers who dreamed about the maze', 'Nappers who did not dream', 'Those who slept all night'], a: 1, why: 'Paragraph 2: ten times better.' },
      { id: 's3', type: 'tfng', q: 'Delayed school start times clearly improved exam results.', a: 'False', why: 'Evidence on exam results remains mixed.' },
      { id: 's4', type: 'fill', q: 'Teenagers\' body clocks shift later during ______ (ONE WORD).', a: 'puberty', why: 'Paragraph 3.' },
      { id: 's5', type: 'tfng', q: 'Caffeine causes insomnia in all teenagers.', a: 'Not Given', why: 'Not stated.' },
    ],
  },
]

export const writings = [
  { id: 'w1', task: 'Task 1', title: 'Describe the chart', min: 150, mins: 20, prompt: 'The chart below shows the percentage of households with internet access in four countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', data: [['UK', 26, 96], ['Brazil', 3, 74], ['India', 1, 52], ['Japan', 30, 93]] as [string, number, number][] },
  { id: 'w2', task: 'Task 2', title: 'Discuss both views', min: 250, mins: 40, prompt: 'Some people believe that university education should be free for everyone, while others think students should pay for it. Discuss both views and give your own opinion.' },
  { id: 'w3', task: 'Task 2', title: 'Causes and solutions', min: 250, mins: 40, prompt: 'In many cities, traffic congestion is getting worse. What are the causes of this problem, and what measures could be taken to reduce it?' },
]

export const listening = [
  { id: 'l1', title: 'Joining a language club', script: 'Good morning, welcome to the City Language Club. Our beginners class starts on the fourteenth of March and runs for eight weeks. The fee is one hundred and twenty pounds, which includes all materials. Classes take place every Wednesday evening in Room Five, on the second floor. If you wish to enrol, please call Sarah on oh seven seven oh oh nine oh one two three.',
    qs: [{ q: 'Start date (March)', a: ['14', '14th', 'fourteenth'] }, { q: 'Length of course (weeks)', a: ['8', 'eight'] }, { q: 'Fee (£)', a: ['120', 'one hundred and twenty'] }, { q: 'Day of class', a: ['wednesday'] }, { q: 'Room number', a: ['5', 'five'] }] },
  { id: 'l2', title: 'A museum visit', script: 'The museum opens at nine thirty and closes at five. Guided tours depart from the main hall every hour. Students receive a discount of fifty percent on the ticket, but must show a valid card. The cafe is located next to the gift shop, and photography is allowed everywhere except the dinosaur gallery.',
    qs: [{ q: 'Opening time', a: ['9:30', '9.30', 'nine thirty', '930'] }, { q: 'Student discount (%)', a: ['50', 'fifty'] }, { q: 'Cafe is next to the ...', a: ['gift shop', 'the gift shop'] }, { q: 'No photos in the ... gallery', a: ['dinosaur'] }] },
]

export const speaking = [
  { id: 'p1', title: 'A person you admire', cue: 'Describe a person you admire.', bullets: ['Who the person is', 'How you know them', 'What they have achieved', 'Why you admire them'], tips: ['Mix past and present perfect tenses', 'Tell one specific story', 'Use linkers: what impressed me most was...'] },
  { id: 'p2', title: 'A memorable journey', cue: 'Describe a memorable journey you have taken.', bullets: ['Where you went', 'Who you went with', 'What you did', 'Why it was memorable'], tips: ['Describe your feelings', 'Use vivid adjectives', 'End with a lesson learned'] },
  { id: 'p3', title: 'A piece of technology', cue: 'Describe a piece of technology you use often.', bullets: ['What it is', 'How often you use it', 'What you use it for', 'How you would feel without it'], tips: ['Use the second conditional', 'Compare life before and after', 'Keep going for the full 2 minutes'] },
]

export type Word = { w: string; ipa: string; pos: string; def: string; ex: string; topic: string }
const T = (topic: string, rows: string[][]): Word[] => rows.map(([w, ipa, pos, def, ex]) => ({ w, ipa, pos, def, ex, topic }))
export const topics = [
  { id: 'env', name: 'Environment', emoji: 'ENV', color: 'from-emerald-400 to-teal-500', words: T('env', [
    ['mitigate', '/ˈmɪtɪɡeɪt/', 'v', 'to make something less severe', 'Governments must mitigate the effects of climate change.'],
    ['sustain', '/səˈsteɪn/', 'v', 'to keep something going over time', 'Forests sustain a huge variety of wildlife.'],
    ['emission', '/ɪˈmɪʃn/', 'n', 'gas released into the air', 'Carbon emissions have risen sharply.'],
    ['deplete', '/dɪˈpliːt/', 'v', 'to use up almost completely', 'Overfishing is depleting ocean stocks.'],
    ['renewable', '/rɪˈnjuːəbl/', 'adj', 'able to be replaced naturally', 'Solar is a renewable energy source.'],
    ['biodiversity', '/ˌbaɪəʊdaɪˈvɜːsəti/', 'n', 'the variety of life in an area', 'Rainforests have remarkable biodiversity.'],
    ['conserve', '/kənˈsɜːv/', 'v', 'to protect and preserve', 'We must conserve water in dry seasons.'],
    ['pollutant', '/pəˈluːtənt/', 'n', 'a substance that damages the environment', 'Factories release harmful pollutants.'] ]) },
  { id: 'edu', name: 'Education', emoji: 'EDU', color: 'from-sky-400 to-indigo-500', words: T('edu', [
    ['curriculum', '/kəˈrɪkjələm/', 'n', 'the subjects taught in a school', 'The curriculum includes coding.'],
    ['literacy', '/ˈlɪtərəsi/', 'n', 'the ability to read and write', 'Adult literacy has improved.'],
    ['tuition', '/tjuˈɪʃn/', 'n', 'money paid for teaching', 'Tuition fees keep rising.'],
    ['compulsory', '/kəmˈpʌlsəri/', 'adj', 'required by law or rule', 'Primary education is compulsory.'],
    ['vocational', '/vəʊˈkeɪʃənl/', 'adj', 'training for a specific job', 'Vocational training leads to jobs.'],
    ['scholarship', '/ˈskɒləʃɪp/', 'n', 'money given to support study', 'She won a full scholarship.'],
    ['assess', '/əˈses/', 'v', 'to judge the quality or level of', 'Teachers assess students regularly.'],
    ['enrol', '/ɪnˈrəʊl/', 'v', 'to officially join a course', 'He enrolled in a language course.'] ]) },
  { id: 'tech', name: 'Technology', emoji: 'TECH', color: 'from-violet-500 to-fuchsia-500', words: T('tech', [
    ['innovation', '/ˌɪnəˈveɪʃn/', 'n', 'a new idea or method', 'Innovation drives economic growth.'],
    ['automate', '/ˈɔːtəmeɪt/', 'v', 'to operate by machine, without people', 'Many jobs will be automated.'],
    ['obsolete', '/ˈɒbsəliːt/', 'adj', 'no longer used because newer things exist', 'Old phones quickly become obsolete.'],
    ['cutting-edge', '/ˌkʌtɪŋ ˈedʒ/', 'adj', 'the most advanced', 'The lab uses cutting-edge equipment.'],
    ['breakthrough', '/ˈbreɪkθruː/', 'n', 'an important discovery or advance', 'Scientists made a major breakthrough.'],
    ['addictive', '/əˈdɪktɪv/', 'adj', 'hard to stop doing or using', 'Social media can be addictive.'],
    ['surveillance', '/səˈveɪləns/', 'n', 'close watching of a person or place', 'Public surveillance raises privacy concerns.'],
    ['digital', '/ˈdɪdʒɪtl/', 'adj', 'using electronic technology', 'Digital skills are essential.'] ]) },
  { id: 'health', name: 'Health', emoji: 'HEALTH', color: 'from-rose-400 to-orange-400', words: T('health', [
    ['sedentary', '/ˈsedntri/', 'adj', 'involving a lot of sitting, little exercise', 'A sedentary lifestyle harms health.'],
    ['obesity', '/əʊˈbiːsəti/', 'n', 'the condition of being very overweight', 'Child obesity is increasing.'],
    ['nutrition', '/njuˈtrɪʃn/', 'n', 'food and its effect on health', 'Good nutrition prevents illness.'],
    ['chronic', '/ˈkrɒnɪk/', 'adj', 'lasting for a long time', 'He suffers from chronic pain.'],
    ['alleviate', '/əˈliːvieɪt/', 'v', 'to make pain or problems less severe', 'Medicine can alleviate symptoms.'],
    ['immune', '/ɪˈmjuːn/', 'adj', 'protected against a disease', 'Sleep strengthens the immune system.'],
    ['deteriorate', '/dɪˈtɪəriəreɪt/', 'v', 'to become worse', 'His health deteriorated rapidly.'],
    ['well-being', '/ˌwel ˈbiːɪŋ/', 'n', 'good physical and mental health', 'Exercise improves mental well-being.'] ]) },
  { id: 'society', name: 'Society', emoji: 'SOCIETY', color: 'from-amber-400 to-pink-500', words: T('society', [
    ['inevitable', '/ɪnˈevɪtəbl/', 'adj', 'certain to happen', 'Change is inevitable.'],
    ['substantial', '/səbˈstænʃl/', 'adj', 'large or important enough to notice', 'Sales saw a substantial increase.'],
    ['advocate', '/ˈædvəkeɪt/', 'v', 'to publicly support an idea', 'She advocates equal pay.'],
    ['fluctuate', '/ˈflʌktʃueɪt/', 'v', 'to change often in size or amount', 'Prices fluctuate yearly.'],
    ['detrimental', '/ˌdetrɪˈmentl/', 'adj', 'causing harm or damage', 'Stress is detrimental to health.'],
    ['perceive', '/pəˈsiːv/', 'v', 'to notice or understand in a particular way', 'Many perceive it as a threat.'],
    ['comprehensive', '/ˌkɒmprɪˈhensɪv/', 'adj', 'including everything that is needed', 'A comprehensive report was published.'],
    ['scrutinise', '/ˈskruːtənaɪz/', 'v', 'to examine very carefully', 'Experts scrutinise every claim.'] ]) },
]
export const allWords: Word[] = topics.flatMap((t) => t.words)

export const badges = [
  { id: 'first', t: 'First Steps', d: 'Complete 1 practice', ok: (s: Stats) => s.total >= 1 },
  { id: 'five', t: 'Dedicated', d: 'Complete 5 practices', ok: (s: Stats) => s.total >= 5 },
  { id: 'streak3', t: '3-Day Streak', d: 'Study 3 days in a row', ok: (s: Stats) => s.streak >= 3 },
  { id: 'reader', t: 'Bookworm', d: '2 Reading tests', ok: (s: Stats) => s.reading >= 2 },
  { id: 'writer', t: 'Young Writer', d: '1 Writing task', ok: (s: Stats) => s.writing >= 1 },
  { id: 'ear', t: 'Golden Ears', d: '1 Listening test', ok: (s: Stats) => s.listening >= 1 },
  { id: 'voice', t: 'Confident Voice', d: '1 Speaking task', ok: (s: Stats) => s.speaking >= 1 },
  { id: 'words', t: 'Word Master', d: 'Master 6 words', ok: (s: Stats) => s.words >= 6 },
  { id: 'xp100', t: '100 XP', d: 'Reach 100 points', ok: (s: Stats) => s.xp >= 100 },
  { id: 'xp500', t: '500 XP', d: 'Reach 500 points', ok: (s: Stats) => s.xp >= 500 },
  { id: 'perfect', t: 'Perfect', d: '100% on one test', ok: (s: Stats) => s.perfect },
  { id: 'all', t: 'All-rounder', d: 'Try all 4 skills', ok: (s: Stats) => s.reading && s.writing && s.listening && s.speaking },
]
export type Stats = { total: number; streak: number; reading: number; writing: number; listening: number; speaking: number; words: number; xp: number; perfect: boolean }

export const bandFromCorrect = (c: number, total = 40) => {
  const n = Math.round((c / total) * 40)
  return n >= 39 ? 9 : n >= 37 ? 8.5 : n >= 35 ? 8 : n >= 33 ? 7.5 : n >= 30 ? 7 : n >= 27 ? 6.5 : n >= 23 ? 6 : n >= 19 ? 5.5 : n >= 15 ? 5 : n >= 13 ? 4.5 : 4
}
