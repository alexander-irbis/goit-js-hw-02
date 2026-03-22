// Task 2 — formatMessage
//
// Note on the spec: when message.length > maxLength, we truncate to maxLength
// characters and append "...". The resulting string is maxLength + 3 chars long.
// This means there are cases where the original message would have fit within
// that length without truncation — but we replace its tail with "..." anyway.
// We follow the assignment as given.

function formatMessage(message, maxLength) {
  if (message.length <= maxLength) {
    return message;
  }

  return message.slice(0, maxLength) + '...';
}

console.log(formatMessage('Curabitur ligula sapien', 16)); // "Curabitur ligula..."
console.log(formatMessage('Curabitur ligula sapien', 23)); // "Curabitur ligula sapien"
console.log(formatMessage('Vestibulum facilisis purus nec', 20)); // "Vestibulum facilisis..."
console.log(formatMessage('Vestibulum facilisis purus nec', 30)); // "Vestibulum facilisis purus nec"
console.log(formatMessage('Nunc sed turpis a felis in nunc fringilla', 15)); // "Nunc sed turpis..."
console.log(formatMessage('Nunc sed turpis a felis in nunc fringilla', 41)); // "Nunc sed turpis a felis in nunc fringilla"

export { formatMessage };
