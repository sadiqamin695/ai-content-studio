import {
  TOPIC_ERRORS,
  TOPIC_MIN_LENGTH,
  validateTopic,
} from './settingsValidation';

describe('validateTopic', () => {
  it('returns required error when topic is empty', () => {
    expect(validateTopic('')).toBe(TOPIC_ERRORS.required);
  });

  it('returns required error when topic is only whitespace', () => {
    expect(validateTopic('   ')).toBe(TOPIC_ERRORS.required);
  });

  it('returns min length error when topic is under 3 characters', () => {
    expect(validateTopic('ab')).toBe(TOPIC_ERRORS.minLength);
    expect(validateTopic(' a ')).toBe(TOPIC_ERRORS.minLength);
  });

  it('returns null when topic meets minimum length', () => {
    expect(validateTopic('abc')).toBeNull();
    expect(validateTopic('  remote work tips  ')).toBeNull();
  });

  it('uses a minimum length of 3 characters', () => {
    expect(TOPIC_MIN_LENGTH).toBe(3);
  });
});
