import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
global.window = {};
require('../assets/content.js');
const { en, id } = window.RUNBOOK_CONTENT;
const ids = t => t.lessons.map(item=>item.id);
const lessons = ids(en);
const root = new URL('../', import.meta.url);

test('existing translations describe the same five lessons', () => {
  assert.deepEqual(lessons,['explorer','planning','matrix','deploy','agentic']);
  for (const lang of [en,id]) {
    assert.deepEqual(lang.agentTopics.map(t=>t.key),['architecture','orchestration','memory','vision']);
    assert.equal(lang.agentTopics[3].optional,true);
    assert.ok(lang.agentTopics.every(topic=>topic.steps.length>=3 && topic.example));
  }
  assert.deepEqual(ids(id), lessons);
});

test('visiting only sets resume, completion wraps, undo and invalid data are safe', () => {
  const api = require('../assets/app.js');
  assert.equal(typeof api.progress, 'function', 'provide a learner progress calculation');
  const initial = api.progress(lessons, [], 'planning');
  assert.deepEqual(initial, { percent: 0, next: 'planning' });
  assert.deepEqual(api.progress(lessons, ['planning','bad','planning'], 'planning'), { percent: 20, next: 'matrix' });
  assert.equal(api.progress(lessons, ['deploy'], 'deploy').next, 'agentic');
  assert.deepEqual(api.progress(lessons, lessons, 'deploy'), { percent: 100, next: null });
  assert.equal(api.progress(lessons, lessons.slice(1), 'unknown').next, 'explorer');
});

test('the gallery matches the repository design skills in both languages', () => {
  const dirs = readdirSync(new URL('skills/design/', root), { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  for (const t of [en,id]) {
    const skills = t.skillsGallery.items;
    assert.deepEqual(skills.map(s=>s.slug).sort(), dirs);
    for (const item of skills) {
      assert.equal(item.path, 'skills/design/' + item.slug);
      assert.match(readFileSync(new URL(item.path + '/SKILL.md', root), 'utf8'), /^---/);
    }
    assert.deepEqual(t.treeNodes.map(node=>node.id), en.treeNodes.map(node=>node.id));
    for (const key of lessons) assert.ok(t[key+'Desc']);
  }
});

test('old links open the matching lesson and the main page uses only local assets', () => {
  for (const key of ['explorer','entrypoints','planning','overlaps','skills','matrix','deploy']) {
    const page = readFileSync(new URL('pages/'+key+'.html',root),'utf8');
    assert.ok(page.includes('../index.html#'+key),key);
  }
  const page = readFileSync(new URL('index.html',root),'utf8');
  assert.doesNotMatch(page, /https?:|prototype\//);
  for (const [,path] of page.matchAll(/(?:href|src)="(assets\/[^"]+)"/g)) {
    assert.ok(readFileSync(new URL(path,root)).length);
  }
});

test('scale changes leave a stable bilingual matrix with cumulative coverage', () => {
  for (const t of [en,id]) {
    assert.equal(t.scaleMvp,'MVP');
    assert.equal(t.matrixRows.length,10);
    assert.deepEqual(t.matrixRows.map(r=>r.scales),en.matrixRows.map(r=>r.scales));
    for (const [stage,count] of [['mvp',4],['production',8],['team',10]]) {
      assert.equal(t.matrixRows.filter(r=>r.scales.includes(stage)).length,count);
    }
    for (const row of t.matrixRows) {
      if (row.scales.includes('mvp')) assert.ok(row.scales.includes('production'));
      assert.ok(row.scales.includes('team'));
    }
  }
});

test('search ranks names, accepts out-of-order prefixes and corrects typos', () => {
  const { smartSearch } = require('../assets/app.js');
  const items = ['Agent instructions','AGENTS.md','Requirements','Project planning','orrerykit-ui-design','design.md']
    .map(name=>({name}));
  const find = query => smartSearch(items,query);
  assert.equal(find('agents.md')[0].name,'AGENTS.md');
  assert.equal(find('design')[0].name,'design.md');
  assert.equal(find('plan proj')[0].name,'Project planning');
  assert.equal(find('ui orre')[0].name,'orrerykit-ui-design');
  assert.equal(find('requiresentz')[0].correction,'requirements');
  assert.equal(find('agnets.md')[0].correction,'agents.md');
  assert.deepEqual(find('agn'),[]);
  assert.deepEqual(find('agent missing'),[]);
  assert.deepEqual(find('???'),[]);
  assert.deepEqual(find('x'.repeat(200)),[]);
});

test('one skill install example scales to the catalog', () => {
  const readme = readFileSync(new URL('README.md', root),'utf8');
  assert.equal(readme.match(/npx skills add /g)?.length,1);
  assert.match(readme,/\]\(skills\/design\/\)/);
});

test('legacy progress folds duplicate lessons without completing new material', () => {
  const { learningState } = require('../assets/app.js');
  const old = {saved:['overlaps','planning','skills'],done:['entrypoints','explorer','skills','deploy'],last:'overlaps'};
  assert.deepEqual(learningState(lessons,old),{saved:['planning','agentic'],done:['explorer','deploy'],last:'planning'});
  assert.deepEqual(learningState(lessons,{saved:false,last:'unknown'}),{saved:[],done:[],last:null});
});

test('gallery search and topic filter intersect and ignore unknown input', () => {
  const { galleryItems } = require('../assets/app.js');
  for (const locale of [en,id]) {
    const items=locale.skillsGallery.items;
    assert.ok(items.every(s=>s.topic && s.use));
    assert.equal(galleryItems(items,'orreykit','all')[0].slug,'orrerykit-ui-design');
    assert.deepEqual(galleryItems(items,'orrerykit','review'),[]);
    assert.equal(galleryItems(items,'','review')[0].slug,'do-and-dos-desain');
    assert.deepEqual(galleryItems(items,'???','all'),[]);
  }
});
