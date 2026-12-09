import { describe, expect, it } from 'vitest';
import { isTextField } from './keyboard';

describe('isTextField', () => {
  it('is true for text inputs, textareas, selects and editable content', () => {
    const editable = document.createElement('div');
    editable.contentEditable = 'true';
    expect(isTextField(document.createElement('input'))).toBe(true);
    expect(isTextField(document.createElement('textarea'))).toBe(true);
    expect(isTextField(document.createElement('select'))).toBe(true);
    expect(isTextField(editable)).toBe(true);
  });

  it('is false for other elements and non-elements', () => {
    expect(isTextField(document.createElement('button'))).toBe(false);
    expect(isTextField(document.createElement('a'))).toBe(false);
    expect(isTextField(null)).toBe(false);
    expect(isTextField(window)).toBe(false);
  });
});
