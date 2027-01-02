const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function env(host) {
  const elements = new Map();
  const element = () => ({children: [], append(...nodes) { this.children.push(...nodes); }, insertAdjacentHTML(){}, setAttribute(){}, addEventListener(){}, value:'', textContent:''});
  const context = {
    location:{hostname:host}, BaseIA:{}, structuredClone,
    localStorage:{getItem:()=> 'example-token'},
    document:{getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)}, createElement:element},
    fetch:()=>{throw new Error('Static host should never call fetch');}
  };
  context.window=context;
  vm.createContext(context);
  for(const name of ['js/store.js','js/modules/tutor.js']) vm.runInContext(fs.readFileSync(name,'utf8'),context);
  context.BaseIA.Store.state={currentView:'inicio',tutorMode:'Profesor'};
  context.BaseIA.Campus={context:()=> 'Semana 1 · Tipos de pruebas'};
  return context;
}

test('GitHub Pages does not use a remote auth token or check for a backend', async()=>{
  const e=env('samuelmc98.github.io');
  assert.equal(e.BaseIA.STATIC_HOST,true);
  assert.equal(e.BaseIA.Store.getAuthToken(),null);
  await e.BaseIA.Tutor.checkBackendStatus();
  assert.match(e.document.getElementById('tutor-status-banner').textContent,/no incluye/);
});

test('Static tutor prepares a contextual question without remote requests', async()=>{
  const e=env('samuelmc98.github.io');
  e.document.getElementById('tutor-input').value='¿Qué es una prueba funcional?';
  await e.BaseIA.Tutor.sendMessage({preventDefault(){}});
  const card=e.document.getElementById('tutor-messages').children[0];
  const prompt=card.children[1].value;
  assert.match(prompt,/Semana 1/);
  assert.match(prompt,/Qué es una prueba funcional/);
  assert.equal(e.document.getElementById('tutor-input').value,'');
});

test('Netlify deployment retains the existing API integration',()=>{
  const e=env('baseai2-1.netlify.app');
  assert.equal(e.BaseIA.STATIC_HOST,false);
  assert.equal(e.BaseIA.Store.getAuthToken(),'example-token');
  assert.equal(e.BaseIA.Tutor.getEndpoint(),'/.netlify/functions/tutor');
});
test('Loading a fresh local session needs no structuredClone and resets nested defaults',()=>{
  const e=env('samuelmc98.github.io');
  e.structuredClone=undefined;
  e.localStorage.getItem=()=>null;
  const store=e.BaseIA.Store;
  store.load().labProjects.p1.code='changed';
  assert.notEqual(store.load().labProjects.p1.code,'changed');
});

test('Navigation exposes only the five active sections on desktop and mobile',()=>{
  const html=fs.readFileSync('index.html','utf8');
  const views=['inicio','lesson','plan','record','portfolio'];
  assert.deepEqual([...html.matchAll(/data-nav="([^"]+)"/g)].map(m=>m[1]),views.concat(views));
  assert.deepEqual([...html.matchAll(/id="view-([^"]+)"/g)].map(m=>m[1]),['inicio']);
  assert.doesNotMatch(html,/radar|career/i);
});

test('Pages hides tutor controls before startup and ignores attempts to open the drawer',()=>{
  const html=fs.readFileSync('index.html','utf8');
  for(const id of ['tutor-launch','tutor-drawer']){
    assert.ok(html.includes('id="'+id+'" data-tutor-ui hidden'));
  }
  const e=env('samuelmc98.github.io');
  const drawer=e.document.getElementById('tutor-drawer');
  drawer.hidden=true;
  e.BaseIA.Tutor.toggle(true);
  assert.equal(drawer.hidden,true);
  vm.runInContext(fs.readFileSync('js/modules/academia.js','utf8'),e);
  e.BaseIA.Academia.openTutorWithPrompt('Profesor','prueba');
  assert.equal(drawer.hidden,true);
  assert.equal(e.document.getElementById('tutor-input').value,'');
});
