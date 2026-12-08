import { readFile, writeFile, access } from 'node:fs/promises';
import { TOPICS } from '../assets/js/topics.js';
import { loadCatalog } from './validate-content.mjs';
const id = process.argv[2];
const curriculum = TOPICS.find(t => t.id === id);
if (!curriculum) throw new Error('Usage: node tools/new-lesson.mjs <existing curriculum ID>');
const lessons = await loadCatalog();
if (lessons.has(id)) throw new Error(`Lesson already exists: ${id}`);
for (const suffix of ['json','md']) {
  try { await access(`content/topics/${id}.${suffix}`); throw new Error(`File already exists: ${id}.${suffix}`); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}
const template = JSON.parse(await readFile('content/topics/movzu-010.json','utf8'));
const lesson = {...template,id,title:curriculum.title,stage:curriculum.stage,status:'draft',content:`${id}.md`,lessonPage:`topic.html?id=${id}`,summary:'Dərsin qısa təsvirini yazın.',objectives:['Dərsin öyrənmə məqsədini yazın.'],prerequisites:[],simulation:null,quiz:{question:'Yoxlama sualını yazın.',options:['Doğru cavab','Yanlış cavab'],answer:0,explanation:'Cavabın izahını yazın.'}};
await writeFile(`content/topics/${id}.md`,'## Məntiqi izah\n\nDərsin izahını yazın.\n\n## Həll edilmiş nümunə\n\nŞərti, həlli və vahidləri yazın.\n',{flag:'wx'});
await writeFile(`content/topics/${id}.json`,JSON.stringify(lesson,null,2)+'\n',{flag:'wx'});
const index=JSON.parse(await readFile('content/topics/index.json','utf8'));
index.topics.push({id,path:`${id}.json`,status:'draft'});
await writeFile('content/topics/index.json',JSON.stringify(index,null,2)+'\n');
console.log(`Draft created: topic.html?id=${id}&preview=1 (localhost only)`);
