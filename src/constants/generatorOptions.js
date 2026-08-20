export const CONTENT_TYPES = [
  { value: 'blog-post', label: 'Blog Post' },
  { value: 'article', label: 'Article' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'seo-content', label: 'SEO Content' },
];

export const TONES = [
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'persuasive', label: 'Persuasive' },
  { value: 'informative', label: 'Informative' },
];

export const WRITING_STYLES = [
  { value: 'conversational', label: 'Conversational' },
  { value: 'academic', label: 'Academic' },
  { value: 'storytelling', label: 'Storytelling' },
  { value: 'listicle', label: 'Listicle' },
  { value: 'how-to', label: 'How-to Guide' },
];

export const CONTENT_LENGTHS = [
  { value: 'short', label: 'Short (~300 words)' },
  { value: 'medium', label: 'Medium (~800 words)' },
  { value: 'long', label: 'Long (~1500+ words)' },
];

export const DEFAULT_GENERATOR_SETTINGS = {
  topic: '',
  contentType: 'blog-post',
  tone: 'professional',
  writingStyle: 'conversational',
  contentLength: 'medium',
};
