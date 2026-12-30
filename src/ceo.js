import { randomInt } from 'node:crypto';
import PHRASES from './phrases.json' with { type: 'json' };
import REASONS_NO from './reasons-no.json' with { type: 'json' };
import REASONS_YES from './reasons-yes.json' with { type: 'json' };
import { VERDICTS } from './slop.js';
import VISIONS from './visions.json' with { type: 'json' };

const REASONS = { yes: REASONS_YES, no: REASONS_NO };
const pick = (list) => list[randomInt(list.length)];
// {n} and {d} become random numbers, because numbers make things true.
const fillNumbers = (text) =>
  text.replace(/\{n\}/g, () => randomInt(11, 98)).replace(/\{d\}/g, () => randomInt(4, 20));

// Questions that can't be answered with yes or no. Everything else is fair game.
const OPEN_QUESTION =
  /^(?:(?:and|but|so|ok|okay|hey|hi|dear|ceo|boss)[\s,]+)*(?:what|why|how|who|whom|whose|when|where|which|was|wer|wen|wem|wessen|wie|wo|wohin|woher|wann|warum|wieso|weshalb|welche[rsnm]?)(?:['’]s|['’]re)?\b/i;
// "Was" is German for "what", but in English it starts a perfectly good yes/no question.
const ENGLISH_WAS = /^(?:\W*\w+[\s,]+)*?was\s+(?:i|it|he|she|this|that|the|there|my|your|our|their|his|her|its|a|an|any|every\w*|some\w*)\b/i;

export function isOpenQuestion(question) {
  const q = question.trim();
  return OPEN_QUESTION.test(q) && !ENGLISH_WAS.test(q);
}

/** The entire job of a CEO. */
export function decide() {
  const answer = randomInt(2) === 1 ? 'yes' : 'no'; // 🎯 data-driven decision making
  return {
    answer,
    verdict: pick(VERDICTS[answer]),
    reason: `Because ${fillNumbers(pick(REASONS[answer]))}`,
    wisdom: pick(PHRASES),
    vision: fillNumbers(pick(VISIONS)),
  };
}
