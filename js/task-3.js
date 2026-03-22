// Task 3 — checkForSpam
//
// A naive implementation would be:
//
//   return normalized.includes('spam') || normalized.includes('sale');
//
// This works, but I wouldn't approve it in a code review:
// - Adding a new banned word means editing the logic, not the data.
// - The chain of || grows linearly and becomes hard to read.
// - It's easy to introduce a bug when copy-pasting conditions.
//
// A data-driven approach separates the word list from the logic,
// making it easier to maintain, extend, and test.

const BANNED_WORDS = ['spam', 'sale'];

function checkForSpam(message) {
  const normalized = message.toLowerCase();
  return BANNED_WORDS.some((word) => normalized.includes(word));
}

console.log(checkForSpam('Latest technology news')); // false
console.log(checkForSpam('JavaScript weekly newsletter')); // false
console.log(checkForSpam('Get best sale offers now!')); // true
console.log(checkForSpam('Amazing SalE, only tonight!')); // true
console.log(checkForSpam('Trust me, this is not a spam message')); // true
console.log(checkForSpam('Get rid of sPaM emails. Our book in on sale!')); // true
console.log(checkForSpam('[SPAM] How to earn fast money?')); // true

export { checkForSpam };
