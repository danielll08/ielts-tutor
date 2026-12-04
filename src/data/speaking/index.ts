import type { SpeakingPrompt, SpeakingTopic } from '../../types/speaking';

type Samples = [band7: string, band8: string, band9: string];

function prompt(topic: string, id: string, question: string, examples: Samples, cues?: string[]): SpeakingPrompt {
  return {
    id,
    question,
    audio: `/audio/speaking/${topic}/${id}.mp3`,
    samples: { 7: examples[0], 8: examples[1], 9: examples[2] },
    ...(cues && { cues }),
  };
}

const repairing = 'repairing-things';
const quiet = 'quiet-places';
const journeys = 'everyday-journeys';

export const SPEAKING_TOPICS: SpeakingTopic[] = [
  {
    id: repairing,
    title: 'Repairing things',
    part1: [
      prompt(repairing, 'part-1-1', 'Do you usually try to fix things yourself when they break?', [
        'I do if it looks like a simple problem. Last weekend I tightened a loose handle on a pan, and now I can use it again. For anything electrical, I usually ask someone who knows what they are doing.',
        'I’ll have a go if I can see what’s gone wrong. A loose drawer handle takes five minutes to fix, whereas a kettle that suddenly cuts out is a different matter. I wouldn’t open an appliance just to satisfy my curiosity.',
        'My first instinct is to work out whether something has actually broken or simply come loose. I once nearly threw away a desk lamp because it kept going out, and all it needed was a bulb that fitted properly. If the fault is harder to pin down, I’m quite happy to hand it over.',
      ]),
      prompt(repairing, 'part-1-2', 'Who taught you to make your first simple repair?', [
        'My aunt showed me how to sew a button onto my school shirt. She held the fabric steady while I made the first few stitches. I remember being surprised that the button stayed on all year.',
        'My aunt taught me to sew on a button just before a school concert. We were short of time, but she let me do it myself. The stitches were uneven, and I was so pleased with them that I kept pointing them out to people.',
        'My aunt talked me through sewing on a button when I was about ten. She handed me a spare button and showed me how to match it to the others before we even threaded the needle. I still remember her saying that a tiny repair starts with looking carefully at what’s already there.',
      ]),
    ],
    part2: prompt(repairing, 'part-2', 'Describe an object you repaired or helped someone repair.', [
      'I helped my neighbour repair a wooden stool last spring. She used it to reach the top shelf in her kitchen, but it had started to wobble. She was about to give it away, so we agreed to inspect it first. We turned it over on a towel so that we wouldn’t scratch the seat. One screw had come out and the one beside it was loose. I had a screwdriver, but I needed my neighbour to hold the leg steady while I tightened the screws. We put the stool back on the floor and pressed down on each corner to see whether it moved. It felt solid again. The job probably took twenty minutes altogether. I was relieved we could keep it, and my neighbour said it had belonged to her father. That detail made me glad I had offered to help.',
      'A neighbour and I repaired a small oak stool that had been standing in her kitchen for years. One evening she mentioned she was going to put it outside for collection because it rocked dangerously whenever she reached up to a cupboard. I asked whether we could look underneath it first. We spread a towel on the table, turned it upside down and discovered that one of the corner braces had worked loose. She found a spare screw in an old biscuit tin, and I held the brace flush with the wood while she screwed it back in. We did a few checks on the floor before she put her weight on it. What pleased me was how ordinary the whole thing was. We didn’t have to buy a tool or make a special trip. She told me afterwards that her father had made the stool, and I suddenly understood why she’d hung on to it for so long.',
      'I helped a neighbour fix a squat wooden stool she uses in her kitchen. The funny thing is I’d passed it in her hallway that morning and assumed she was clearing out clutter. When I asked why it was by the door, she told me it had begun to rock. We laid it upside down on a tea towel and pressed on each joint in turn. Three were solid, and on the fourth you could actually see a little gap open as the leg moved. She rummaged through a tin of spare fittings and found a screw that matched the old one. I braced the leg with both hands while she tightened it. Afterwards we slid the stool across two different parts of the kitchen floor because one of the tiles was uneven, and we wanted to be sure we’d solved the right problem. She ran her hand over the seat and said her father had rounded off those corners himself. Up to then I’d been thinking about the money we’d saved. Hearing that made the whole afternoon feel different.',
    ], ['what the object was', 'who helped with the repair', 'what you did to fix it', 'and explain how you felt when the job was finished']),
    part3: [
      prompt(repairing, 'part-3-1', 'Why might some people replace a broken item instead of repairing it?', [
        'Sometimes a repair costs almost as much as a replacement, especially if someone has to pay for parts and labour. Time matters too. If a family needs its washing machine every day, they may choose the quickest option.',
        'People weigh up how much more use they’ll get out of the old item. A repair might be cheap, but if the rest of the machine is worn out, it can feel like a gamble. Whether there’s a reliable repair shop nearby also makes a difference.',
        'There’s a point at which the uncertainty can outweigh the price difference. You can order a replacement and know when it will arrive, whereas a repair might involve a call-out fee and a wait for a part that turns out to be unavailable. Someone who can’t get to work without that bicycle or can’t do laundry elsewhere has a very practical reason to choose the predictable option.',
      ]),
      prompt(repairing, 'part-3-2', 'What could a town do to make it easier for residents to repair things?', [
        'It could offer a monthly repair session in a public hall. Residents could bring something small and learn from volunteers. A tool library would also help people who don’t need to own a drill.',
        'A council could start with a tool lending scheme and regular drop-in sessions. A small membership fee might cover upkeep, with free access for people on low incomes. The sessions could be a route into local repair businesses for jobs that need a specialist.',
        'I’d start by finding out where the process tends to break down. If residents can’t borrow tools, a library loan scheme solves a real problem. If the biggest difficulty is knowing whether an item is worth fixing, a regular assessment session run with local shops could be more useful. The shop might get a customer, and the resident could make an informed decision before spending money.',
      ]),
    ],
  },
  {
    id: quiet,
    title: 'Quiet places',
    part1: [
      prompt(quiet, 'part-1-1', 'Where do you go when you want some peace and quiet?', [
        'I usually go to a small park near my office. There is a bench behind a group of trees, and you can barely hear the road there. I sometimes spend my whole lunch break reading.',
        'There’s a pocket park a few minutes from work with a bench tucked behind a hedge. I go there at lunchtime with a book. Even when other people are around, the hedge takes the edge off the traffic noise.',
        'I tend to duck into the park behind my office. The back bench faces a wall covered in ivy, so I’m spared the feeling that I’m sitting on display. Ten minutes there is often enough to clear my head before I go back inside.',
      ]),
      prompt(quiet, 'part-1-2', 'Has the area where you live become noisier over time?', [
        'Yes, mainly in the morning. A new school opened nearby, so there are more cars stopping on our street before eight. By the time I get home in the evening, it is usually quiet again.',
        'It has at certain times of the day. We used to get a steady trickle of traffic, and now there’s a short rush around the school drop-off. Once the children are inside, the sound dies down remarkably quickly.',
        'The change is quite concentrated. Since the school opened, there’s a burst of car doors and engines at about half past seven. I notice it because the street is so still up to that point. At weekends the loudest thing I hear from my flat is usually the birds.',
      ]),
    ],
    part2: prompt(quiet, 'part-2', 'Describe a quiet place you discovered by chance.', [
      'Last autumn I found a small garden behind a museum in my city. I had gone to see an exhibition, and I took the wrong exit because I was trying to get back to the main street. The door led to a courtyard, and there was a narrow path to a garden at one side. It had some fruit trees and two benches under a brick wall. I could hear the leaves moving and a clock in the museum. I stayed there for about half an hour. I had been looking at a screen and talking to people all morning, so it was pleasant to sit and watch the leaves without doing anything else. I’ve gone back a few times since then. It’s close to the busiest street in town, so I still find the difference quite surprising.',
      'I came across a tucked-away garden while visiting a city museum on a chilly morning last autumn. I followed a sign for the exit and ended up in a courtyard where there was an open gate in one of the walls. On the other side, I found a pair of apple trees, a gravel path and two long benches that caught the sun. The noise dropped away as soon as I stepped through the gate. I could still hear things, particularly leaves scraping across the gravel, but they seemed to have a rhythm. I’d meant to go straight to the bus stop, and instead I put my bag down and stayed for half an hour. I’ve since made it a place to meet friends who need somewhere calm to talk. It suits a conversation where neither person feels the need to fill every pause.',
      'I stumbled on a garden behind the city museum when I took a wrong turn on the way out of an exhibition. I remember the door shutting behind me and thinking I’d accidentally let myself into a staff area. Then I spotted a public opening-hours sign beside a gap in the brick wall. Inside were two apple trees, an empty bench and those little drifts of dry leaves that gather along the edge of a path. A bus went by on the other side of the building, and I knew it mostly from the tremor under my feet. I had a list of errands and was already running late, but I sat for a while and watched the light reach the seat bit by bit. When I finally left, I went round to the main entrance just to see how close the traffic actually was. The garden only occupies a sliver of land. I started noticing other little spaces like it after that, and the city felt less relentless.',
    ], ['where the place was', 'how you discovered it', 'what you saw and heard there', 'and explain what you liked about spending time there']),
    part3: [
      prompt(quiet, 'part-3-1', 'Should cities provide more quiet places in busy neighbourhoods?', [
        'Yes, I think people need a place to rest during the day. A small public garden can help office workers and residents. It should have comfortable benches and be easy to reach.',
        'Yes, especially where most people live in flats without access to a garden. Plenty of neighbourhoods already have overlooked courtyards or strips of land. Planting and seating could make those places usable without a huge building project.',
        'Yes, though I’d pay attention to who can use them. A hidden courtyard can be lovely for someone who knows where to look, and effectively out of reach for a person who needs a step-free entrance or a seat with a back. I’d rather see a handful of well-placed, accessible spaces than one spectacular park requiring a bus journey.',
      ]),
      prompt(quiet, 'part-3-2', 'How can a neighbourhood deal with noise without losing its character?', [
        'It can agree on times for noisy activities. For example, outdoor music may be welcome during a weekend market, but it should finish early enough for nearby families to sleep.',
        'The answer depends on the source of the noise. A market brings people together, so a council could work with stallholders on speaker placement and closing times. Constant noise from vehicles on a narrow residential street might need a traffic solution.',
        'I’d ask residents which sounds make the area feel alive and which ones regularly prevent them from sleeping or working. One courtyard could host an afternoon performance without amplifying the sound across a whole block. Making those decisions with the people who live above the courtyard would give them a reason to support the event when it takes place.',
      ]),
    ],
  },
  {
    id: journeys,
    title: 'Everyday journeys',
    part1: [
      prompt(journeys, 'part-1-1', 'How do you usually travel to work or study?', [
        'I normally take the bus. The stop is about five minutes from my flat, and the bus drops me near the building. In good weather I walk home if I have time.',
        'I take the bus most mornings because one route gets me almost to the door. On the way back I sometimes get off a few stops early and walk through the park. After a day at a desk, that stretch is welcome.',
        'I walk to the main road and catch a bus from there. There’s a closer stop with a less frequent service, so it usually works out quicker to walk an extra block. Going home I’m more likely to wander through the park and get on wherever I happen to come out.',
      ]),
      prompt(journeys, 'part-1-2', 'What do you like to do on a long journey?', [
        'I like listening to podcasts, especially when I’m on a train. I download a couple of episodes before I leave so I can listen even if the signal is poor.',
        'On a train I’ll usually download an interview or a couple of radio programmes. I like having something to listen to that leaves me free to look out of the window, especially on a route I haven’t taken before.',
        'I normally save an interview I’ve been meaning to hear, then give myself permission to switch it off. On some routes I get absorbed in the landscape, and trying to follow a long conversation at the same time actually spoils the journey for me.',
      ]),
    ],
    part2: prompt(journeys, 'part-2', 'Describe a journey you took that did not go as planned.', [
      'I took a train to a seaside town with my cousin last summer. We wanted to walk along the coast before lunch. When we arrived at the station, we found out the last part of the line was closed. A replacement bus was going to leave in an hour. My cousin found a canal path on a sign near the station, and we decided to walk there while we waited. Along the canal we met a man feeding ducks and stopped for tea at a café next to a bridge. We decided to stay in that town and take a later train home. At first I felt disappointed because I had planned the whole day around the sea. In the end I was pleased that we had stopped worrying about our plan and found a good place to spend time together.',
      'My cousin and I set out to spend a Saturday by the sea, but when we changed trains we discovered the final stretch of the line had been shut for repairs. There was a replacement bus, although the next one was nearly an hour away and a queue had already formed. While I was trying to check when we’d arrive, my cousin noticed an arrow to a canal walk just outside the station. We took it and came across a little café by a lock. The owner pointed out where the towpath became particularly leafy, so we ordered sandwiches to take away and kept walking. At some point we realised the bus would have left, and both of us were perfectly happy to drop the coastal walk. I still remember the afternoon because I’d been so preoccupied with making the connection that I’d barely looked up until we found the canal.',
      'Last summer my cousin and I planned a coastal walk that depended on a connection at a small junction. When we got off the first train, the departure board had one of those messages that keeps scrolling just slowly enough for you to hope you’ve misread it. Engineering work had closed the line, and the replacement bus wasn’t due for another hour. My cousin suggested getting some air, and outside the station she spotted a faded sign for a canal. Five minutes later we were on a towpath watching a boat work its way through a lock. The woman at a nearby café said there was a good spot to eat on the far bank, so we bought lunch and wandered there. We spent most of the afternoon following the water and worked back to the station in time for a train home. I’d been the one pushing for a rigid itinerary because we see each other so rarely. It dawned on me over lunch that a stretch of time together was exactly what I’d wanted out of the day.',
    ], ['where you were going', 'what caused the change', 'what you did instead', 'and explain how you felt about the way the journey turned out']),
    part3: [
      prompt(journeys, 'part-3-1', 'What makes public transport an attractive choice for daily travel?', [
        'People want to know that they can get to work on time. Regular services and a simple ticket system help. It is also useful when the stop is close to home.',
        'Frequency matters because a service needs to fit around people’s lives. A bus every ten minutes gives people the freedom to leave when they’re ready. Clear information during delays and manageable fares also make it easier to rely on the service.',
        'I think reliability has a wider meaning than punctuality. You need to know that the whole journey will hold together, including a transfer and the walk from the last stop. If there’s a long gap between evening services, someone doing shift work may still need to budget for a taxi. That can make a supposedly cheap journey quite expensive.',
      ]),
      prompt(journeys, 'part-3-2', 'How can working from home change the way people use local services?', [
        'People who work from home spend more of the day near their homes. They might buy lunch from a local café or go to a nearby shop during a break. Shops around offices may have fewer weekday customers.',
        'The change can spread spending across more neighbourhoods. A bakery in a residential area might see more people during the week, especially at lunchtime. It could also change which services need to be close by, such as parcel collection or childcare.',
        'The effect often depends on which days people stay home. If a lot of staff take the same two days, a neighbourhood café can have a surprisingly busy Monday and a quiet Wednesday, while the reverse happens near the office. A business that can see that pattern might plan its staffing or opening hours around demand. Services designed around a fixed weekday commute may take longer to adjust.',
      ]),
    ],
  },
];
