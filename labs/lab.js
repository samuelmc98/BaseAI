'use strict';
const $ = id => document.getElementById(id);
const fixtures = window.LabData;
const requested = new URLSearchParams(location.search).get('area');
const area = ['qa','js','web','ai'].includes(requested) ? requested : 'qa';
$(area).hidden = false;
document.querySelector('[data-tab="'+area+'"]').setAttribute('aria-current','page');
const populate = (id, items) => items.forEach((value,i) => $(id).add(new Option(value,i)));
const NOTE_KEY = 'baseai-lab-notes-v1';
let notes = [];
try {
  const saved = JSON.parse(localStorage.getItem(NOTE_KEY));
  if (Array.isArray(saved)) notes = saved.filter(n => typeof n === 'string').slice(0,200);
} catch {}
function persist() {
  try { localStorage.setItem(NOTE_KEY,JSON.stringify(notes)); return true; }
  catch { $('notes-message').textContent='No se pudo guardar en el navegador.'; return false; }
}
function drawNotes() {
  const list = $('notes'); list.replaceChildren();
  notes.forEach((note,i) => {
    const li = document.createElement('li'), text = document.createElement('span');
    text.textContent = note; li.append(text);
    const remove = document.createElement('button'); remove.type = 'button';
    remove.textContent = 'Eliminar'; remove.className = 'secondary';
    remove.setAttribute('aria-label','Eliminar nota '+(i+1));
    remove.onclick=()=>{notes.splice(i,1);persist();drawNotes();};
    li.append(remove); list.append(li);
  });
}
function closeSession() {
  $('login').hidden=false; $('panel').hidden=true;
  $('login').reset(); $('login-message').textContent='';
  $('notes-message').textContent='';
}
$('mode').onchange=closeSession;
$('logout').onclick=closeSession;
$('login').onsubmit=e=>{
  e.preventDefault();
  const data = new FormData(e.target);
  const email=data.get('email').trim(), password=data.get('password');
  const faulty=$('mode').value==='defects';
  if(email==='alumno@demo.test' && password && (faulty || password==='Practica123')){
    $('login').hidden=true; $('panel').hidden=false;drawNotes();
  } else $('login-message').textContent='Datos incorrectos.';
};
$('notes-form').onsubmit=e=>{
  e.preventDefault();
  const text=new FormData(e.target).get('note').trim();
  const faulty=$('mode').value==='defects';
  if(text.length<1 || text.length>(faulty?101:100)){
    $('notes-message').textContent='La nota debe tener entre 1 y 100 caracteres.';return;
  }
  if(notes.length>=200){$('notes-message').textContent='Límite del entorno de práctica: 200 notas.';return;}
  notes.push(text);
  $('notes-message').textContent='Nota añadida.';
  persist();drawNotes();e.target.reset();
};
$('reset').onclick=()=>{if(confirm('¿Eliminar todas las notas ficticias de este laboratorio?')){notes=[];persist();drawNotes();}};
populate('expression',fixtures.expressions.map((_,i)=>'Ejercicio '+(i+1)));
function renderExpression(){
  $('expression-code').textContent=fixtures.expressions[+$('expression').value][0];
  $('prediction').value=''; $('trace-result').textContent='';
}
$('expression').onchange=renderExpression;renderExpression();
$('trace').onclick=()=>{
  const [,answer,reason]=fixtures.expressions[+$('expression').value];
  $('trace-result').textContent=($('prediction').value.trim()===answer?'Correcto. ':'Resultado: '+answer+'. ')+reason;
};
populate('request',fixtures.cases.map(item=>item[0]));
function renderRequest(){
  $('request-preview').textContent=fixtures.cases[+$('request').value][1];
  for(const id of ['http-status','http-response','http-explanation']) $(id).textContent='';
  $('http-prediction').value='';
}
$('request').onchange=renderRequest;renderRequest();
$('send').onclick=()=>{
  const [,,status,body,reason]=fixtures.cases[+$('request').value];
  $('http-status').textContent='HTTP '+status+($('http-prediction').value.trim()===String(status)?' · Predicción correcta':'');
  $('http-response').textContent=JSON.stringify(body,null,2); $('http-explanation').textContent=reason;
};
populate('ai-case',fixtures.ai.map(v=>v[0]));
function renderAI(){
  const [,source,question,versions]=fixtures.ai[+$('ai-case').value];
  $('ai-source').textContent=source; $('ai-question').textContent=question;
  $('ai-answer').textContent=versions[$('ai-version').value==='A'?0:1][0];
  $('ai-explanation').textContent=''; $('ai-verdict').value='';
}
$('ai-case').onchange=renderAI;$('ai-version').onchange=renderAI;renderAI();
$('ai-check').onclick=()=>{
  const [,verdict,explanation]=fixtures.ai[+$('ai-case').value][3][$('ai-version').value==='A'?0:1];
  if(!$('ai-verdict').value){$('ai-explanation').textContent='Selecciona tu evaluación antes de continuar.';return;}
  $('ai-explanation').textContent=($('ai-verdict').value===verdict?'Correcto. ':'Revisa tu evaluación. ')+explanation;
};
let pending=null, runId=0;
$('run').onclick=()=>{
  const source=$('code').value;
  if(source.length>10000){$('code-output').textContent='Máximo 10 000 caracteres.';return;}
  $('run').disabled=true; $('code-output').textContent='Ejecutando…';
  const id=++runId;
  pending={id,timer:setTimeout(()=>{
    pending=null;$('run').disabled=false;
    $('code-output').textContent='No se pudo ejecutar en este navegador o se agotó el tiempo.';
  },4000)};
  $('isolated-runner').contentWindow.postMessage({type:'validate',id,source,cases:fixtures.validation},'*');
};
window.addEventListener('message',e=>{
  if(e.source!==$('isolated-runner').contentWindow || !pending || e.data?.type!=='validation-result' || e.data.id!==pending.id) return;
  clearTimeout(pending.timer);pending=null;$('run').disabled=false;
  $('code-output').textContent=String(e.data.output).slice(0,3000);
});
