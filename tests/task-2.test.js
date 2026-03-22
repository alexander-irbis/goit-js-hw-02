import { describe, it, expect } from 'vitest';
import { formatMessage } from '../js/task-2.js';

describe('formatMessage', () => {
  it('truncates and appends ellipsis when message exceeds maxLength', () => {
    expect(formatMessage('Curabitur ligula sapien', 16)).toBe(
      'Curabitur ligula...',
    );
  });

  it('returns full message when length equals maxLength', () => {
    expect(formatMessage('Curabitur ligula sapien', 23)).toBe(
      'Curabitur ligula sapien',
    );
  });

  it('truncates longer string', () => {
    expect(formatMessage('Vestibulum facilisis purus nec', 20)).toBe(
      'Vestibulum facilisis...',
    );
  });

  it('returns full message when length equals maxLength (exact)', () => {
    expect(formatMessage('Vestibulum facilisis purus nec', 30)).toBe(
      'Vestibulum facilisis purus nec',
    );
  });

  it('returns full message when shorter than maxLength', () => {
    expect(formatMessage('Hello', 100)).toBe('Hello');
  });
});
