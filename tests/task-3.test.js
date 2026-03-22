import { describe, it, expect } from 'vitest';
import { checkForSpam } from '../js/task-3.js';

describe('checkForSpam', () => {
  it('detects SALE in any case', () => {
    expect(checkForSpam('Latest SALE at 50%!')).toBe(true);
  });

  it('detects SPAM in any case', () => {
    expect(checkForSpam('Get rid of SPAM in your mailbox')).toBe(true);
  });

  it('returns false for clean message', () => {
    expect(checkForSpam('Free tickets to the concert')).toBe(false);
  });

  it('detects mixed case', () => {
    expect(checkForSpam("Don't miss the saLE!")).toBe(true);
  });
});
