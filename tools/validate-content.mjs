import { readFile, realpath, readdir } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateIndex, validateTopic } from '../assets/js/content-schema.js';
import { TOPICS } from '../assets/js/topics.js';
import { STAGES } from '../assets/js/data.js';
export async function loadCatalog(root = '.') {
  const base = await realpath(root);
  async function read(path) {
    const actual = await realpath(resolve(base, path));
    if (!actual.startsWith(base + sep)) throw new Error(`Path escapes repository: ${path}`);
    return readFile(actual, 'utf8');
  }
  const index = validateIndex(JSON.parse(await read('content/topics/index.json')));
  const ids = new Set(TOPICS.map(t => t.id));
  if (ids.size !== TOPICS.length || new Set(STAGES.map(s => s.id)).size !== STAGES.length) throw new Error('Duplicate curriculum ID');
  const seen = new Set();
  for (const stage of STAGES) for (const id of stage.topics) {
    if (seen.has(id) || !TOPICS.some(t => t.id === id && t.stage === stage.id)) throw new Error(`Invalid stage reference: ${id}`);
    seen.add(id);
  }
  if (seen.size !== ids.size) throw new Error('Unassigned curriculum topic');
  const lessons = new Map();
  for (const entry of index.topics) {
    const topic = validateTopic(JSON.parse(await read(`content/topics/${entry.path}`)), entry);
    if (!TOPICS.some(t => t.id === topic.id && t.stage === topic.stage)) throw new Error(`Invalid curriculum reference: ${topic.id}`);
    if (!(await read(`content/topics/${topic.content}`)).trim()) throw new Error(`Empty content: ${topic.id}`);
    await read('topic.html');
    if (topic.simulation) {
      const html = await read(topic.simulation.path);
      if (!html.includes(`topic.html?id=${topic.id}`)) throw new Error(`Simulation backlink missing: ${topic.id}`);
    }
    lessons.set(topic.id, topic);
  }
  for (const file of await readdir(resolve(base, 'content/topics'))) {
    if (file.endsWith('.json') && file !== 'index.json' && !index.topics.some(e => e.path === file)) throw new Error(`Unregistered metadata: ${file}`);
  }
  return lessons;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const lessons = await loadCatalog(); console.log(`Validated ${lessons.size} lessons and ${TOPICS.length} curriculum topics.`);
}
