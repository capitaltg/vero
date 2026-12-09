import { describe, expect, it } from 'vitest';
import {
  applyMask,
  caretAfterDigits,
  advanceSegment,
  getMask,
  parsePasted,
  readText,
} from './mask';

const us = getMask('MM/dd/yyyy');
const iso = getMask('yyyy-MM-dd');
const de = getMask('dd.MM.yyyy');

describe('applyMask', () => {
  it.each([
    ['', ''],
    ['1', '1'],
    ['12', '12'],
    ['123', '12/3'],
    ['12312024', '12/31/2024'],
    ['12/31/2024', '12/31/2024'],
    ['12/31/20245', '12/31/2024'],
    ['ab1c2', '12'],
  ])('masks %j as %j', (raw, expected) => {
    expect(applyMask(raw, us)).toBe(expected);
  });

  it('pads a part-typed month or day when a separator is typed', () => {
    expect(applyMask('3/', us)).toBe('03/');
    expect(applyMask('03/4/', us)).toBe('03/04/');
    expect(applyMask('3.', de)).toBe('03.');
  });

  it('keeps a separator typed after a full segment', () => {
    expect(applyMask('12/', us)).toBe('12/');
    expect(applyMask('12/31/', us)).toBe('12/31/');
  });

  it("doesn't pad a part-typed year", () => {
    expect(applyMask('202-', iso)).toBe('202');
    expect(applyMask('2024-', iso)).toBe('2024-');
  });

  it("doesn't pad digits on its own, so a pasted run of digits isn't read as a wrong date", () => {
    expect(applyMask('3', us)).toBe('3');
    expect(applyMask('20240230', us)).toBe('20/24/0230');
  });

  it('ignores a separator typed just after one that closed a segment', () => {
    expect(applyMask('03//', us)).toBe('03/');
    expect(applyMask('03/04//', us)).toBe('03/04/');
  });

  it('lets a separator be deleted', () => {
    expect(applyMask('12', us)).toBe('12');
  });

  it('shifts later digits when one is deleted in the middle', () => {
    expect(applyMask('12/1/2024', us)).toBe('12/12/024');
  });
});

describe('readText', () => {
  const bounds = { minDate: new Date(2024, 0, 1), maxDate: new Date(2024, 11, 31) };

  it.each([
    ['', 'empty'],
    ['03/1', 'incomplete'],
    ['02/30/2024', 'invalid'],
    ['13/01/2024', 'invalid'],
    ['12/31/2023', 'unavailable'],
    ['01/01/2025', 'unavailable'],
    ['01/01/2024', 'valid'],
    ['12/31/2024', 'valid'],
  ])('reads %j as %s', (text, status) => {
    expect(readText(text, 'MM/dd/yyyy', bounds).status).toBe(status);
  });

  it('returns the date only when valid', () => {
    expect(readText('03/14/2024', 'MM/dd/yyyy', {}).date).toEqual(new Date(2024, 2, 14));
    expect(readText('02/30/2024', 'MM/dd/yyyy', {}).date).toBeUndefined();
  });

  it('marks excluded days unavailable, as a list or a predicate', () => {
    const list = { excludeDates: [new Date(2024, 2, 14)] };
    expect(readText('03/14/2024', 'MM/dd/yyyy', list).status).toBe('unavailable');
    const weekends = { excludeDates: (d: Date) => d.getDay() === 0 || d.getDay() === 6 };
    expect(readText('03/16/2024', 'MM/dd/yyyy', weekends).status).toBe('unavailable');
    expect(readText('03/15/2024', 'MM/dd/yyyy', weekends).status).toBe('valid');
  });

  it('reads the other formats', () => {
    expect(readText('14/03/2024', 'dd/MM/yyyy', {}).date).toEqual(new Date(2024, 2, 14));
    expect(readText('14.03.2024', 'dd.MM.yyyy', {}).date).toEqual(new Date(2024, 2, 14));
    expect(readText('2024-03-14', 'yyyy-MM-dd', {}).date).toEqual(new Date(2024, 2, 14));
  });
});

describe('parsePasted', () => {
  it('reads the field format, without leading zeros, and ISO', () => {
    expect(parsePasted('03/04/2024', 'MM/dd/yyyy')).toEqual(new Date(2024, 2, 4));
    expect(parsePasted(' 3/4/2024 ', 'MM/dd/yyyy')).toEqual(new Date(2024, 2, 4));
    expect(parsePasted('2024-03-04', 'MM/dd/yyyy')).toEqual(new Date(2024, 2, 4));
  });

  it('returns undefined for anything else', () => {
    expect(parsePasted('03042024', 'MM/dd/yyyy')).toBeUndefined();
    expect(parsePasted('soon', 'MM/dd/yyyy')).toBeUndefined();
  });
});

describe('advanceSegment', () => {
  it('pads and closes a month or day that can only be one digit', () => {
    expect(advanceSegment('3', us)).toBe('03/');
    expect(advanceSegment('03/4', us)).toBe('03/04/');
    expect(advanceSegment('12/4', us)).toBe('12/04/');
  });

  it('waits on a first digit that could start a two-digit month or day', () => {
    expect(advanceSegment('0', us)).toBe('0');
    expect(advanceSegment('1', us)).toBe('1');
    expect(advanceSegment('12/3', us)).toBe('12/3');
  });

  it('closes a full month, day or year', () => {
    expect(advanceSegment('12', us)).toBe('12/');
    expect(advanceSegment('12/31', us)).toBe('12/31/');
    expect(advanceSegment('2024', iso)).toBe('2024-');
    expect(advanceSegment('202', iso)).toBe('202');
  });

  it('works the same way in the other formats', () => {
    expect(advanceSegment('4', de)).toBe('04.');
    expect(advanceSegment('04.3', de)).toBe('04.03.');
    expect(advanceSegment('3', de)).toBe('3');
    expect(advanceSegment('2024-3', iso)).toBe('2024-03-');
  });

  it("doesn't pad a year, or close the format's last segment", () => {
    expect(advanceSegment('9', iso)).toBe('9');
    expect(advanceSegment('03/04/2', us)).toBe('03/04/2');
    expect(advanceSegment('03/04/2024', us)).toBe('03/04/2024');
    expect(advanceSegment('2024-03-4', iso)).toBe('2024-03-4');
  });
});

describe('caretAfterDigits', () => {
  it('puts the caret after the same number of digits, stepping over a separator', () => {
    expect(caretAfterDigits('12/31/2024', 0)).toBe(0);
    expect(caretAfterDigits('12/31/2024', 1)).toBe(1);
    expect(caretAfterDigits('12/31/2024', 2)).toBe(3);
    expect(caretAfterDigits('12/31/2024', 3)).toBe(4);
    expect(caretAfterDigits('12/3', 9)).toBe(4);
  });
});
