// BR-010. Original simulated downloads, no external requests.
window.BaseIA = window.BaseIA || {};
BaseIA.Limites = (() => {
  const cases = [0,9,10,11,20,21];
  // 0: reject, 1: individual, 2: ZIP. Simulation B has two deliberate defects.
  const expected = cases.map(n=>n<1||n>20?0:n<=10?1:2);
  const observed = [0,1,2,2,2,2];
  const outcomes = ['Rechazo','Archivos individuales','Un ZIP'];
  const labels = ['Inválida','Válida'];
  const decisions = ['Falla','Pasa'];
  const causeOptions = [
    ['10 es válido y aún no supera el límite para comprimir.','10 supera el máximo permitido.','Una descarga válida siempre debe comprimirse.'],
    ['21 debe descargarse en ZIP porque supera 10.','21 es inválido porque supera el máximo de 20.','21 es válido si caben los archivos.']
  ];
  const initial = () => ({v:1,pred:[],verdict:[],causes:[],first:null,last:null,attempts:0});
  const ints = (a,max,len) => Array.isArray(a)&&a.length<=len&&Array.from(a).every(v=>Number.isInteger(v)&&v>=0&&v<=max);
  const preds = a=>Array.isArray(a)&&a.length<=6&&Array.from(a).every(p=>ints(p,2,2)&&p.length===2&&p[0]<=1);
  function full(a){
    return !!a && preds(a.pred)&&a.pred.length===6&&ints(a.verdict,1,6)&&a.verdict.length===6&&ints(a.causes,2,2)&&a.causes.length===2;
  }
  function grade(a){
    if(!full(a))return null;
    const valid=expected.map(x=>Number(x!==0));
    const actualVerdicts=expected.map((x,i)=>Number(x===observed[i]));
    const hits=[a.pred.filter((p,i)=>p[0]===valid[i]).length,
      a.pred.filter((p,i)=>p[1]===expected[i]).length,
      a.verdict.filter((v,i)=>v===actualVerdicts[i]).length,
      Number(a.causes[0]===0)+Number(a.causes[1]===1)];
    const units=3*hits[0]+3*hits[1]+2*hits[2]+6*hits[3]; // score = units / 6, exact integer acceptance
    const critical=[0,1,5].every(i=>a.pred[i][0]===valid[i])&&[2,5].every(i=>a.verdict[i]===0)&&hits[3]===2;
    return {hits,units,critical,pass:units>=48&&critical};
  }
  function decode(raw){
    try{
      if(typeof raw!=='string'||raw.length>4000)return null;
      const s=JSON.parse(raw);
      if(s.v!==1||!preds(s.pred)||!ints(s.verdict,1,6)||!ints(s.causes,2,2)||
         (s.pred.length<6&&s.verdict.length)||(s.verdict.length<6&&s.causes.length)||
         !Number.isInteger(s.attempts)||s.attempts<0||s.attempts>9999)return null;
      if(s.attempts===0?(s.first!==null||s.last!==null):(!full(s.first)||!full(s.last)))return null;
      if(s.causes.length===2&&(!s.last||JSON.stringify(attempt(s))!==JSON.stringify(s.last)))return null;
      return s;
    }catch{return null;}
  }
  function attempt(s){return {pred:s.pred,verdict:s.verdict,causes:s.causes};}
  function step(s,values){
    const n=JSON.parse(JSON.stringify(s));
    if(n.pred.length<6)n.pred.push(values);
    else if(n.verdict.length<6)n.verdict.push(values[0]);
    else if(n.causes.length<2){
      n.causes.push(values[0]);
      if(n.causes.length===2){
        n.last=attempt(n);if(!n.first)n.first=attempt(n);
        n.attempts=Math.min(9999,n.attempts+1);
      }
    }else return null;
    return decode(JSON.stringify(n));
  }
  function restart(s){return {...s,pred:[],verdict:[],causes:[]};}
  function mount(el,raw,already,save){
    let s=decode(raw)||initial();
    const scoreText=g=> (g.units/6).toFixed(2).replace('.',',')+' / 10';
    const head=el.querySelector('h3');
    const body=el.querySelector('[data-limites-body]');
    const status=el.querySelector('[data-limites-status]');
    const tag=el.querySelector('small');
    function node(tag,text,parent=body){
      const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;
    }
    function commit(next){
      const result=next.causes.length===2?grade(next):null;
      const saved=save(JSON.stringify(next),result?.pass??false,!!result);
      if(!saved.ok){status.textContent='Sin guardar. Conserva esta pestaña y vuelve a intentar. No se han añadido XP.';return;}
      s=next;already=saved.earned;render();head.focus();
    }
    function render(){
      body.replaceChildren();status.textContent='';
      tag.textContent=already?'RETO · XP YA REGISTRADOS':'RETO · 20 XP AL SUPERARLO';
      const np=s.pred.length,nv=s.verdict.length,nc=s.causes.length;
      node('p','Simulación de un servicio de descargas. Se admiten de 1 a 20 archivos (inclusive). Hasta 10, se descargan por separado. De 11 a 20, se entrega un ZIP. Fuera del rango se rechaza.');
      if(nc===2){
        const g=grade(s),first=grade(s.first);
        node('h4',g.pass?'Reto superado':'Necesitas repasar');
        node('p','Resultado: '+scoreText(g)+'. Primer intento: '+scoreText(first)+(first.pass?' (superado)':' (no superado)')+'. Intentos: '+s.attempts+'.');
        node('p',g.critical?'Criterios críticos cumplidos.':'Revisa la clasificación de A, B y F y el diagnóstico de C y F. Son criterios obligatorios.');
        node('p','Mínimo: 8/10 sin redondear. Clasificación 3 puntos, predicción 3, veredictos 2 y explicación 2.');
        for(let i=0;i<6;i++){
          const item=node('details','');item.className='fold';
          const correct=s.pred[i][0]===Number(expected[i]!==0)&&s.pred[i][1]===expected[i]&&s.verdict[i]===Number(expected[i]===observed[i]);
          node('summary',String.fromCharCode(65+i)+' · '+cases[i]+' archivos · '+(correct?'Correcto':'Revisar'),item);
          node('p','Tu clasificación: '+labels[s.pred[i][0]]+' · Esperabas: '+outcomes[s.pred[i][1]]+' · Dijiste: '+decisions[s.verdict[i]],item);
          node('p','Correcto: '+labels[Number(expected[i]!==0)]+' · '+outcomes[expected[i]]+' · Observado: '+outcomes[observed[i]]+' · '+decisions[Number(expected[i]===observed[i])],item);
        }
        node('p','C: '+causeOptions[0][0]+' F: '+causeOptions[1][1]);
        node('p','Un rechazo previsto es una prueba que PASA si el sistema rechaza efectivamente la entrada.');
        const button=node('button','Repetir con los mismos casos');button.type='button';button.onclick=()=>commit(restart(s));
        node('p','El resultado de repetir no sustituye al primer intento. Para demostrar autonomía, resuelve después un caso nuevo sin pistas.');
        return;
      }
      const phase=np<6?0:nv<6?1:2;
      if(phase===0){
        node('p','Predicción '+(np+1)+' de 6 · Responde antes de ver la ejecución.');
        node('h4',String.fromCharCode(65+np)+' · '+cases[np]+' archivos');
        choices([['¿La entrada es válida?',labels],['¿Qué debería ocurrir?',outcomes]],'Guardar predicción');
      }else if(phase===1){
        node('p','Ejecución '+(nv+1)+' de 6 · Las predicciones están cerradas.');
        node('h4',String.fromCharCode(65+nv)+' · '+cases[nv]+' archivos');
        node('p','Predijiste: '+labels[s.pred[nv][0]]+' · '+outcomes[s.pred[nv][1]]);
        node('p','Resultado observado en la versión B: '+outcomes[observed[nv]]);
        choices([['Al contrastar la regla con lo observado, ¿qué dictamen emites?',decisions]],'Guardar veredicto');
      }else{
        const i=nc?5:2;
        node('p','Diagnóstico '+(nc+1)+' de 2');
        node('h4',String.fromCharCode(65+i)+' · '+cases[i]+' archivos');
        node('p','Observado: '+outcomes[observed[i]]);
        choices([['¿Qué explicación se ajusta a la regla?',causeOptions[nc]]],'Guardar diagnóstico');
      }
    }
    function choices(groups,label){
      const selects=groups.map(([question,opts],i)=>{
        const id='limites-'+i;
        const l=node('label',question);l.htmlFor=id;
        const select=node('select','');select.id=id;select.setAttribute('aria-describedby',status.id='limites-status');
        const empty=node('option','Elige una opción',select);empty.value='';
        opts.forEach((v,j)=>{const o=node('option',v,select);o.value=String(j);});
        select.onchange=()=>{select.removeAttribute('aria-invalid');status.textContent='';};
        return select;
      });
      const b=node('button',label);b.type='button';
      b.onclick=()=>{
        const missing=selects.find(x=>x.value==='');
        if(missing){missing.setAttribute('aria-invalid','true');status.textContent='Completa las decisiones antes de guardar.';missing.focus();return;}
        const next=step(s,selects.map(x=>Number(x.value)));
        if(next)commit(next);
      };
    }
    render();
  }
  return {initial,decode,step,restart,grade,mount};
})();
