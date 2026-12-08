import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateIndex, validateTopic, safePath } from '../assets/js/content-schema.js';
import { loadCatalog } from '../tools/validate-content.mjs';
const index=JSON.parse(await readFile('content/topics/index.json'));
const topic=JSON.parse(await readFile('content/topics/movzu-010.json'));
test('catalog and all references resolve', async()=>assert.equal((await loadCatalog()).size,index.topics.length));
test('invalid types, links, quiz and status fail validation',()=>{
  for(const patch of [{difficulty:'1'},{durationMinutes:0},{objectives:[]},{status:'draft'},{content:'../secret.md'},{lessonPage:'https://example.com'},{simulation:{path:'javascript:alert(1)',title:'bad'}},{quiz:{...topic.quiz,answer:8}}]) assert.throws(()=>validateTopic({...topic,...patch},index.topics[0]));
  assert.throws(()=>validateIndex({...index,topics:[index.topics[0],index.topics[0]]}));
  for(const path of ['../x.json','/tmp/x.json','a/../../x.json','https://a/x.json','a%2fb.json']) assert.equal(safePath(path),false);
});
test('new lesson command creates a draft, publication generates a link, broken references fail',async()=>{
  const {mkdtemp,cp,writeFile,rm}=await import('node:fs/promises');
  const {execFileSync}=await import('node:child_process');
  const {tmpdir}=await import('node:os');
  const {join}=await import('node:path');
  const root=await mkdtemp(join(tmpdir(),'fizika-'));
  try {
    for(const path of ['tools','assets/js','content','topic.html','branches.html','simulations','package.json']) await cp(path,join(root,path),{recursive:true});
    const run=(...args)=>execFileSync(process.execPath,args,{cwd:root,stdio:'pipe'});
    run('tools/new-lesson.mjs','movzu-011');
    let catalog=JSON.parse(await readFile(join(root,'content/topics/index.json'),'utf8'));
    let draft=JSON.parse(await readFile(join(root,'content/topics/movzu-011.json'),'utf8'));
    assert.equal(draft.status,'draft');
    run('tools/build-program.mjs');
    assert.ok(!(await readFile(join(root,'branches.html'),'utf8')).includes('href="topic.html?id=movzu-011"'));
    draft.status='published'; catalog.topics.find(e=>e.id===draft.id).status='published';
    await writeFile(join(root,'content/topics/movzu-011.json'),JSON.stringify(draft));
    await writeFile(join(root,'content/topics/index.json'),JSON.stringify(catalog));
    run('tools/build-program.mjs');
    assert.ok((await readFile(join(root,'branches.html'),'utf8')).includes('href="topic.html?id=movzu-011"'));
    draft.content='missing.md'; await writeFile(join(root,'content/topics/movzu-011.json'),JSON.stringify(draft));
    await assert.rejects(loadCatalog(root));
  } finally { await rm(root,{recursive:true,force:true}); }
});
