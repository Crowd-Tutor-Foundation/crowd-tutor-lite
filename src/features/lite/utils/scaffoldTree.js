/**
 * Pure, zero-dependency stack-based recursive question scaffolding engine.
 *
 * Allows zero-backend Crowd Tutor Lite to provide adaptive, multi-tier
 * scaffolding WITHOUT live AI calls or hint popups:
 *   - Wrong answer: pushes the question's `subQuestions[]` tier onto the stack
 *     so the learner drops down one layer immediately.
 *   - Right answer: advances to the next sibling on the current tier. Once all
 *     siblings on a tier pass, pops back up to re-ask the parent question.
 *   - Completing the root question marks the entire scaffold tree mastered.
 *
 * Each frame in `stack` is `{ siblings: QuestionNode[], index: number }`.
 */

/**
 * Initialize a scaffold session at the root question.
 * @param {object} rootQuestion
 */
export function createScaffoldState(rootQuestion) {
  if (!rootQuestion || typeof rootQuestion !== 'object') {
    throw new Error('rootQuestion must be a valid question object.');
  }
  return {
    stack: [{ siblings: [rootQuestion], index: 0 }],
    mastered: false,
    attempts: 0,
    maxDepthReached: 0,
    history: [],
  };
}

/**
 * Get the active question and its position metadata.
 * @param {object} state
 */
export function getCurrentQuestion(state) {
  if (!state || !Array.isArray(state.stack) || state.stack.length === 0) {
    return null;
  }
  const top = state.stack[state.stack.length - 1];
  const question = top.siblings[top.index] || null;
  return {
    question,
    depth: state.stack.length - 1,
    siblingIndex: top.index,
    siblingCount: top.siblings.length,
    isRoot: state.stack.length === 1,
    mastered: Boolean(state.mastered),
  };
}

/**
 * Advance the scaffold stack after a learner selects an option (or submits
 * an answer evaluated as `isCorrectOverride`).
 *
 * @param {object} state
 * @param {string} selectedOptionId
 * @param {{ isCorrectOverride?: boolean }} [options]
 */
export function answerScaffoldQuestion(state, selectedOptionId, { isCorrectOverride } = {}) {
  if (state.mastered) {
    return { state, outcome: 'already_mastered', isCorrect: true, feedback: '' };
  }

  const current = getCurrentQuestion(state);
  if (!current || !current.question) {
    throw new Error('No active question on scaffold stack.');
  }

  const { question, depth } = current;
  const isCorrect =
    typeof isCorrectOverride === 'boolean'
      ? isCorrectOverride
      : selectedOptionId === question.correctOptionId;

  const feedback =
    question.feedbackByOptionId?.[selectedOptionId] ||
    (isCorrect ? question.correctFeedback || 'Correct!' : question.incorrectFeedback || 'Let’s break this down.');

  const attempts = state.attempts + 1;
  const historyEntry = {
    questionId: question.id,
    depth,
    selectedOptionId,
    isCorrect,
  };

  // Clone stack immutably
  const nextStack = state.stack.map((frame) => ({ ...frame }));
  const top = nextStack[nextStack.length - 1];

  if (isCorrect) {
    // Sibling remaining on this tier -> move to next sibling
    if (top.index + 1 < top.siblings.length) {
      top.index += 1;
      return {
        state: {
          ...state,
          stack: nextStack,
          attempts,
          history: [...state.history, historyEntry],
        },
        outcome: 'correct_next_sibling',
        isCorrect: true,
        feedback,
      };
    }

    // Tier complete! Pop back to parent question (if not at root)
    if (nextStack.length > 1) {
      nextStack.pop();
      return {
        state: {
          ...state,
          stack: nextStack,
          attempts,
          history: [...state.history, historyEntry],
        },
        outcome: 'correct_pop_parent',
        isCorrect: true,
        feedback,
      };
    }

    // Root question passed -> full tree mastered!
    return {
      state: {
        ...state,
        stack: nextStack,
        mastered: true,
        attempts,
        history: [...state.history, historyEntry],
      },
      outcome: 'correct_mastered',
      isCorrect: true,
      feedback,
    };
  }

  // Incorrect -> prefer misconception-specific branch, else fall back to shared subQuestions
  const targetedBranch = question.subQuestionsByOptionId?.[selectedOptionId];
  const nextChildren =
    Array.isArray(targetedBranch) && targetedBranch.length > 0
      ? targetedBranch
      : Array.isArray(question.subQuestions) && question.subQuestions.length > 0
      ? question.subQuestions
      : null;

  if (nextChildren) {
    nextStack.push({ siblings: nextChildren, index: 0 });
    const nextDepth = nextStack.length - 1;
    return {
      state: {
        ...state,
        stack: nextStack,
        attempts,
        maxDepthReached: Math.max(state.maxDepthReached, nextDepth),
        history: [...state.history, historyEntry],
      },
      outcome: 'incorrect_descend',
      isCorrect: false,
      feedback,
    };
  }

  // Leaf node miss -> stay on leaf so learner retries with diagnostic feedback
  return {
    state: {
      ...state,
      stack: nextStack,
      attempts,
      history: [...state.history, historyEntry],
    },
    outcome: 'incorrect_leaf',
    isCorrect: false,
    feedback,
  };
}
