const require = (condition, message) => { if (!condition) throw new Error(message); };
const text = value => typeof value === 'string' && value.trim().length > 0;
const strings = value => Array.isArray(value) && value.every(text);
export const safePath = value => typeof value === 'string' && /^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_.-]+)*\.[a-z]+$/.test(value) && !value.split('/').some(part => part === '..' || part === '.');
export function validateIndex(index) {
  require(index?.version === 1 && Array.isArray(index.topics), 'Invalid catalog version/topics');
  const ids = new Set(), paths = new Set();
  for (const entry of index.topics) {
    require(/^movzu-\d{3}$/.test(entry?.id), 'Invalid topic ID');
    require(!ids.has(entry.id) && !paths.has(entry.path), 'Duplicate topic ID/path');
    require(safePath(entry.path) && entry.path.endsWith('.json'), 'Invalid metadata path');
    require(['draft', 'published'].includes(entry.status), 'Invalid status');
    ids.add(entry.id); paths.add(entry.path);
  }
  return index;
}
export function validateTopic(topic, entry) {
  require(topic?.id === entry.id && topic.status === entry.status, 'Catalog metadata mismatch');
  for (const key of ['title', 'summary', 'stage']) require(text(topic[key]), `Invalid ${key}`);
  require(Number.isInteger(topic.difficulty) && topic.difficulty >= 1 && topic.difficulty <= 5, 'Invalid difficulty');
  require(Number.isInteger(topic.durationMinutes) && topic.durationMinutes > 0, 'Invalid duration');
  require(strings(topic.objectives) && topic.objectives.length > 0 && strings(topic.prerequisites), 'Invalid objectives/prerequisites');
  require(safePath(topic.content) && topic.content.endsWith('.md'), 'Invalid content path');
  require(topic.lessonPage === `topic.html?id=${topic.id}`, 'Invalid lesson link');
  require(topic.simulation === null || (text(topic.simulation?.title) && safePath(topic.simulation?.path) && /^simulations\/[a-z0-9-]+\/index\.html$/.test(topic.simulation.path)), 'Invalid simulation');
  const quiz = topic.quiz;
  require(quiz && text(quiz.question) && strings(quiz.options) && quiz.options.length >= 2 && new Set(quiz.options).size === quiz.options.length && Number.isInteger(quiz.answer) && quiz.answer >= 0 && quiz.answer < quiz.options.length && text(quiz.explanation), 'Invalid quiz');
  return topic;
}
