import { readFile, writeFile } from 'node:fs/promises';
import { STAGES } from '../assets/js/data.js';
import { TOPICS } from '../assets/js/topics.js';
import { MECHANICS } from '../assets/js/mechanics.js';
import { loadCatalog } from './validate-content.mjs';
const lessons = await loadCatalog();

const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const byId = new Map(TOPICS.map(topic => [topic.id, topic]));
if (byId.size !== TOPICS.length) throw new Error('Duplicate topic ID');
const seen = new Set();
const sections = STAGES.map(stage => {
  const items = stage.topics.map((id, index) => {
    const topic = byId.get(id);
    if (!topic || topic.stage !== stage.id || seen.has(id)) throw new Error(`Invalid topic reference: ${id}`);
    seen.add(id);
    const metadata = lessons.get(id);
    const lesson = metadata?.status === 'published'
      ? `<p><a href="${escape(metadata.lessonPage)}">${escape(metadata.title)} — Dərsi aç →</a></p>`
      : '<p class="lesson-status">Proqram bəndi · ətraflı dərs əlavə edilməyib</p>';
    return `<li class="card program-topic" id="${escape(id)}"><h3 class="card-title">${index + 1}. ${escape(topic.title)}</h3><p class="math-requirement"><strong>Lazım olan riyaziyyat dərsləri:</strong> ${escape(topic.math)}</p>${lesson}</li>`;
  }).join('\n');
  const notes = (stage.notes || []).map(note => `<p>${escape(note)}</p>`).join('');
  return `<section class="section program-stage" id="${escape(stage.id)}"><h2 class="program-heading">${escape(stage.heading)}</h2><ol class="program-list">${items}</ol>${notes ? `<div class="card stage-notes">${notes}</div>` : ''}</section>`;
}).join('\n');
if (seen.size !== TOPICS.length) throw new Error('Topics missing from stages');
const navigation = STAGES.map(stage => `<a href="#${escape(stage.id)}">${escape(stage.name)}</a>`).join('');
const page = await readFile('branches.html', 'utf8');
const start = page.indexOf('<nav class="stage-links"');
const end = page.indexOf('</main>', start);
if (start < 0 || end < 0) throw new Error('Program container missing');
const mechanics = `<section class="section mechanics-index" id="mechanics"><h2>Mexanika — ilk 10 dərs</h2><p>VII–X sinif proqramından seçilmiş əsas mexanika ardıcıllığı. Ölçmə və SI vahidləri giriş dərsi kimi əvvəl oxuna bilər.</p><ol>${MECHANICS.map(id => {
  const lesson = lessons.get(id);
  if (!lesson || lesson.status !== 'published') throw new Error(`Missing mechanics lesson: ${id}`);
  return `<li><a href="${escape(lesson.lessonPage)}">${escape(lesson.title)}</a> <span class="card-meta">· ${lesson.durationMinutes} dəq</span></li>`;
}).join('')}</ol></section>`;
const generated = `<nav class="stage-links" aria-label="Mərhələlər">${navigation}</nav>${mechanics}${sections}`;
const result = page.slice(0, start) + generated + page.slice(end);
if (process.argv.includes('--check')) {
  if (result !== page) throw new Error('Run node tools/build-program.mjs to refresh branches.html');
} else {
  await writeFile('branches.html', result);
}
console.log(`Program verified: ${STAGES.length} stages, ${seen.size} topics.`);
