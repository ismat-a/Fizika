import { marked } from '../vendor/marked.js';
import DOMPurify from '../vendor/purify.js';
import { validateIndex, validateTopic } from './content-schema.js';
import { MECHANICS } from './mechanics.js';
import { STAGES } from './data.js';
const status = document.getElementById('lesson-status');
const article = document.getElementById('lesson');
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
async function fetchFile(path, json = true) {
  const response = await fetch(path, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return json ? response.json() : response.text();
}
async function load() {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('id') ?? 'movzu-010';
    const index = validateIndex(await fetchFile('content/topics/index.json'));
    const entry = index.topics.find(item => item.id === id);
    if (!entry) { status.textContent = 'Dərs tapılmadı. Tədris proqramından başqa mövzu seçin.'; return; }
    const preview = params.get('preview') === '1' && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    if (entry.status !== 'published' && !preview) { status.textContent = 'Bu dərs hələ yayımlanmayıb.'; return; }
    const topic = validateTopic(await fetchFile(`content/topics/${entry.path}`), entry);
    const markdown = await fetchFile(`content/topics/${topic.content}`, false);
    if (!markdown.trim()) throw new Error('Empty lesson');
    document.title = `${topic.title} — Fizika Yolu`;
    document.getElementById('lesson-back').href = `branches.html#${id}`;
    article.append(element('p', `${STAGES.find(s => s.id === topic.stage)?.name ?? topic.stage} · Çətinlik: ${topic.difficulty}/5 · ${topic.durationMinutes} dəq`, 'card-meta'), element('h1', topic.title), element('p', topic.summary));
    for (const [label, values] of [['Məqsədlər', topic.objectives], ['İlkin biliklər', topic.prerequisites]]) {
      article.append(element('h2', label));
      const list = element('ul'); values.forEach(value => list.append(element('li', value))); article.append(list);
    }
    const body = element('div', '', 'topic-content');
    body.innerHTML = DOMPurify.sanitize(marked.parse(markdown), { USE_PROFILES: { html: true } });
    article.append(body);
    if (topic.simulation) {
      const box = element('aside', '', 'simulation-callout card');
      const link = element('a', topic.simulation.title, 'button-link'); link.href = topic.simulation.path;
      box.append(element('h2', 'İnteraktiv simulyasiya'), link); article.append(box);
    }
    const quiz = element('section'); quiz.append(element('h2', 'Biliklərin yoxlanması'), element('p', topic.quiz.question));
    const feedback = element('p'); feedback.id = 'quiz-feedback'; feedback.setAttribute('role', 'status');
    topic.quiz.options.forEach((option, i) => {
      const button = element('button', option, 'quiz-btn'); button.type = 'button';
      button.addEventListener('click', () => {
        quiz.querySelectorAll('button').forEach(b => b.classList.remove('correct', 'wrong'));
        const correct = i === topic.quiz.answer; button.classList.add(correct ? 'correct' : 'wrong');
        feedback.textContent = correct ? `Doğru cavab! ${topic.quiz.explanation}` : 'Yanlış cavab. Yenidən cəhd edin.';
      }); quiz.append(button);
    });
    quiz.append(feedback); article.append(quiz);
    const order = MECHANICS.indexOf(id);
    if (order !== -1) {
      const nav = element('nav', '', 'mechanics-nav');
      nav.setAttribute('aria-label', 'Mexanika dərsləri');
      nav.append(element('p', `Mexanika · ${order + 1} / ${MECHANICS.length}`));
      for (const [target, label] of [[MECHANICS[order - 1], '← Əvvəlki dərs'], [null, 'Bütün mexanika dərsləri'], [MECHANICS[order + 1], 'Növbəti dərs →']]) {
        if (target === undefined) continue;
        const link = element('a', label); link.href = target ? `topic.html?id=${target}` : 'branches.html#mechanics'; nav.append(link);
      }
      article.append(nav);
    }
    article.hidden = false;
    status.textContent = entry.status === 'draft' ? 'Qaralama önizləməsi — yayımlanmayıb.' : '';
  } catch (error) {
    article.replaceChildren(); article.hidden = true;
    status.textContent = 'Dərsi yükləmək mümkün olmadı. Bağlantınızı yoxlayın və yenidən cəhd edin.';
    const retry = element('button', 'Yenidən cəhd et'); retry.type = 'button'; retry.onclick = () => location.reload(); status.append(' ', retry);
    console.error('Lesson loading failed:', error);
  }
}
load();
