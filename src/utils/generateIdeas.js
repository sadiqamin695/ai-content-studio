const NETWORK_DELAY_MS = 800;

const TITLE_TEMPLATES = {
  casual: [
    (topic) => `A Friendly Guide to ${topic}`,
    (topic) => `What Nobody Tells You About ${topic}`,
    (topic) => `${topic}: Simple Ideas You Can Try This Week`,
    (topic) => `Let's Talk About ${topic} (Without the Jargon)`,
    (topic) => `Why ${topic} Matters More Than You Think`,
  ],
  formal: [
    (topic) => `An Introduction to ${topic}`,
    (topic) => `Best Practices for ${topic}`,
    (topic) => `Understanding ${topic}: A Structured Overview`,
    (topic) => `Key Considerations When Approaching ${topic}`,
    (topic) => `A Practical Framework for ${topic}`,
  ],
  technical: [
    (topic) => `${topic}: Architecture, Trade-offs, and Implementation`,
    (topic) => `A Technical Deep Dive into ${topic}`,
    (topic) => `Building with ${topic}: Patterns That Scale`,
    (topic) => `Debugging Common ${topic} Failures`,
    (topic) => `${topic} Internals: How It Actually Works`,
  ],
};

const OUTLINE_TEMPLATES = {
  short: (topic) => [
    `Define what ${topic} means for your reader`,
    'Share one practical example',
    'End with a single next step',
  ],
  medium: (topic) => [
    `Explain why ${topic} is relevant right now`,
    'Break the idea into 3 clear sections',
    'Include a real-world example or case',
    'List common mistakes to avoid',
    'Summarize with actionable takeaways',
  ],
  long: (topic) => [
    `Set context: the problem ${topic} solves`,
    'Give background and current landscape',
    'Walk through a step-by-step approach',
    'Compare alternatives and trade-offs',
    'Add an extended example or walkthrough',
    'Address FAQs and edge cases',
    'Close with a checklist and further reading',
  ],
};

const IDEA_COUNT_BY_LENGTH = {
  short: 3,
  medium: 4,
  long: 5,
};

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function buildIdeas({ topic, tone, length }) {
  const trimmedTopic = (topic ?? '').trim();
  const resolvedTone = TITLE_TEMPLATES[tone] ? tone : 'casual';
  const resolvedLength = OUTLINE_TEMPLATES[length] ? length : 'medium';
  const count = IDEA_COUNT_BY_LENGTH[resolvedLength];
  const titleFns = TITLE_TEMPLATES[resolvedTone];
  const outline = OUTLINE_TEMPLATES[resolvedLength](trimmedTopic);
  const createdAt = new Date().toISOString();

  return titleFns.slice(0, count).map((buildTitle, index) => ({
    id: `idea-${createdAt}-${index}`,
    title: buildTitle(trimmedTopic),
    outline,
    topic: trimmedTopic,
    tone: resolvedTone,
    length: resolvedLength,
    createdAt,
  }));
}

export async function generateIdeas(settings) {
  await wait(NETWORK_DELAY_MS);
  return buildIdeas(settings);
}
