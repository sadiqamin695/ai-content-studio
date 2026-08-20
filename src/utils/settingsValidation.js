export const TOPIC_MIN_LENGTH = 3;

export const TOPIC_ERRORS = {
  required: 'Please enter a topic.',
  minLength: `Topic must be at least ${TOPIC_MIN_LENGTH} characters.`,
};

export function validateTopic(topic) {
  const trimmed = (topic ?? '').trim();

  if (!trimmed) {
    return TOPIC_ERRORS.required;
  }

  if (trimmed.length < TOPIC_MIN_LENGTH) {
    return TOPIC_ERRORS.minLength;
  }

  return null;
}
