import { describeScreenReaderNames } from '@/test/screenReaderNames';
import { describe } from 'vitest';
import { screenReaderNames } from '../stories/screenReaderNames';

describe('Select', () => {
  describeScreenReaderNames(screenReaderNames);
});
