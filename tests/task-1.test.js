import { describe, it, expect } from 'vitest';
import { placeholder } from '../js/task-1.js';

describe('setup', () => {
  it('works', () => {
    expect(placeholder()).toBe('ok');
  });
});
