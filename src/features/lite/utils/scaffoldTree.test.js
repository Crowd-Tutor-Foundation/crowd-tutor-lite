import { describe, it, expect } from 'vitest';
import {
  createScaffoldState,
  getCurrentQuestion,
  answerScaffoldQuestion,
} from './scaffoldTree.js';

const sampleTree = {
  id: 'root-gordon',
  prompt: 'Which street continues directly north from Gordon Street past Waterloo Ave?',
  correctOptionId: 'norfolk',
  subQuestions: [
    {
      id: 'sub-1-side',
      prompt: 'Does Gordon continue north into the western rim or central spine?',
      correctOptionId: 'west',
      subQuestions: [
        {
          id: 'leaf-1',
          prompt: 'Which river bridge sits just south of Waterloo Ave on Gordon?',
          correctOptionId: 'speed',
        },
      ],
    },
    {
      id: 'sub-2-pair',
      prompt: 'Which street forms the western rim meeting Quebec & Paisley?',
      correctOptionId: 'norfolk',
    },
  ],
};

describe('recursive scaffoldTree engine', () => {
  it('masters immediately when root is answered correctly', () => {
    let s = createScaffoldState(sampleTree);
    expect(getCurrentQuestion(s).isRoot).toBe(true);

    const res = answerScaffoldQuestion(s, 'norfolk');
    expect(res.outcome).toBe('correct_mastered');
    expect(res.state.mastered).toBe(true);
    expect(res.state.maxDepthReached).toBe(0);
  });

  it('descends two levels, handles leaf miss, completes siblings, and pops back to root', () => {
    let s = createScaffoldState(sampleTree);

    // Wrong at root -> drop to tier 1 (sub-1-side)
    let r = answerScaffoldQuestion(s, 'wyndham');
    s = r.state;
    expect(r.outcome).toBe('incorrect_descend');
    expect(getCurrentQuestion(s).question.id).toBe('sub-1-side');
    expect(getCurrentQuestion(s).depth).toBe(1);

    // Wrong at tier 1 -> drop to tier 2 leaf (leaf-1)
    r = answerScaffoldQuestion(s, 'center');
    s = r.state;
    expect(r.outcome).toBe('incorrect_descend');
    expect(getCurrentQuestion(s).question.id).toBe('leaf-1');
    expect(getCurrentQuestion(s).depth).toBe(2);
    expect(s.maxDepthReached).toBe(2);

    // Wrong at leaf -> stays on leaf
    r = answerScaffoldQuestion(s, 'grand');
    s = r.state;
    expect(r.outcome).toBe('incorrect_leaf');
    expect(getCurrentQuestion(s).question.id).toBe('leaf-1');

    // Correct at leaf -> pops back to sub-1-side
    r = answerScaffoldQuestion(s, 'speed');
    s = r.state;
    expect(r.outcome).toBe('correct_pop_parent');
    expect(getCurrentQuestion(s).question.id).toBe('sub-1-side');

    // Correct at sub-1-side -> moves to sibling sub-2-pair
    r = answerScaffoldQuestion(s, 'west');
    s = r.state;
    expect(r.outcome).toBe('correct_next_sibling');
    expect(getCurrentQuestion(s).question.id).toBe('sub-2-pair');

    // Correct at sub-2-pair -> pops back to root-gordon
    r = answerScaffoldQuestion(s, 'norfolk');
    s = r.state;
    expect(r.outcome).toBe('correct_pop_parent');
    expect(getCurrentQuestion(s).question.id).toBe('root-gordon');

    // Correct at root -> mastered!
    r = answerScaffoldQuestion(s, 'norfolk');
    expect(r.outcome).toBe('correct_mastered');
    expect(r.state.mastered).toBe(true);
    expect(r.state.attempts).toBe(7);
  });

  it('branches into misconception-specific subQuestionsByOptionId when provided', () => {
    const branchingTree = {
      id: 'root-b',
      prompt: 'Which street is at St. George’s Square?',
      correctOptionId: 'wyndham',
      subQuestionsByOptionId: {
        gordon: [
          { id: 'fix-gordon', prompt: 'Where does Gordon begin?', correctOptionId: 'waterloo' },
        ],
        carden: [
          { id: 'fix-carden', prompt: 'Which landmark borders Carden?', correctOptionId: 'city-hall' },
        ],
      },
    };

    const gordonMiss = answerScaffoldQuestion(createScaffoldState(branchingTree), 'gordon');
    expect(gordonMiss.outcome).toBe('incorrect_descend');
    expect(getCurrentQuestion(gordonMiss.state).question.id).toBe('fix-gordon');

    const cardenMiss = answerScaffoldQuestion(createScaffoldState(branchingTree), 'carden');
    expect(cardenMiss.outcome).toBe('incorrect_descend');
    expect(getCurrentQuestion(cardenMiss.state).question.id).toBe('fix-carden');
  });
});
