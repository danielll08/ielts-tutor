import type { ListeningQuestionGroup, ListeningSection, ListeningTest } from '../../types/listening';

type GroupType = ListeningQuestionGroup['type'];
type Item = [prompt: string, answer: string | string[], explanation: string];
type Group = Omit<ListeningQuestionGroup, 'questions'> & { items: Item[] };
type Block = { groups: Group[]; lines: string };
type Section = {
  title: string;
  context: string;
  speakers: [string] | [string, string];
  blocks: [Block, Block];
};

export function completion(type: 'form_completion' | 'sentence_completion', instructions: string, items: Item[]): Group {
  return { type, instructions, items };
}

export function choice(items: Item[], options: [string, string, string]): Group {
  return optionsGroup('multiple_choice', 'Choose the correct letter, A, B or C.', options, items);
}

export function optionsGroup(
  type: Extract<GroupType, 'matching' | 'map_labelling' | 'multiple_choice'>,
  instructions: string,
  options: string[],
  items: Item[],
  diagram?: NonNullable<Group['diagram']>,
): Group {
  return {
    type, instructions,
    options: options.map((text, i) => ({ id: String.fromCharCode(65 + i), text })),
    items,
    ...(diagram ? { diagram } : {}),
  };
}

export function diagram(src: string, alt: string, items: Item[]): Group {
  return {
    type: 'diagram_labelling',
    instructions: 'Label the diagram. Write ONE WORD ONLY for each answer.',
    diagram: { src, alt },
    items,
  };
}

export function listeningTest(id: string, title: string, sections: [Section, Section, Section, Section]): ListeningTest {
  let number = 0;
  const compiled = sections.map((section, i): ListeningSection => {
    const part = i + 1;
    const narrator = (text: string) => ({ speaker: 'Narrator', text });
    const transcript = [narrator(`Part ${part}. ${section.context}`)];
    if (part === 1) {
      transcript.unshift(narrator('You will hear four recordings and answer questions on what you hear. Each recording is played once. You will have time to read the questions before listening.'));
    }
    const groups = section.blocks.flatMap(({ groups: blockGroups, lines }, blockIndex) => {
      const start = number + 1;
      const block = blockGroups.map(({ items, ...group }) => ({
        ...group,
        questions: items.map(([prompt, answer, explanation]) => ({
          number: ++number,
          prompt,
          answers: typeof answer === 'string' ? [answer] : answer,
          explanation,
        })),
      }));
      if (part !== 4 || blockIndex === 0) {
        const end = part === 4 ? 40 : number;
        transcript.push(narrator(`You now have some time to look at questions ${start} to ${end}.`));
        transcript.push(narrator(blockIndex === 0
          ? `Now listen carefully and answer questions ${start} to ${end}.`
          : `Now listen and answer questions ${start} to ${end}.`));
      }
      for (const line of lines.trim().split('\n').map((turn) => turn.trim()).filter(Boolean)) {
        const turn = /^(1|2)\s+(.+)$/.exec(line);
        const speaker = turn && section.speakers[Number(turn[1]) - 1];
        if (!speaker || !turn) throw new Error(`Invalid transcript turn in ${id}, part ${part}: ${line}`);
        transcript.push({ speaker, text: turn[2] });
      }
      return block;
    });
    transcript.push(narrator(part === 4
      ? 'That is the end of the Listening test. You now have two minutes to check all your answers.'
      : `That is the end of Part ${part}. You now have half a minute to check your answers.`));
    return {
      title: section.title,
      context: section.context,
      audio: `/audio/listening/${id}/part-${part}.mp3`,
      transcript,
      groups,
    };
  });
  return { id, title, sections: [compiled[0], compiled[1], compiled[2], compiled[3]] };
}

export const FORM = 'Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.';
export const SENTENCE = 'Complete the sentences. Write ONE WORD ONLY for each answer.';
