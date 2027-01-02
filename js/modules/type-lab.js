// BR-015. Local, formative records. No XP or changes to the historical shipping exercise.
window.BaseIA.TypeLab=(()=>{
  'use strict';
  const t=(es,en)=>document.documentElement.lang==='en'?en:es;
  const sample=(mode,index,stage)=>{
    const guided=mode==='tray',n=guided?3:index===0?4:5+index;
    const label=!guided&&((index%2===0)===(stage===2));
    const prefix=String(index).padStart(2,'0');
    const inputs=guided?(stage===2?['2.5']:['04','10']):index===0?['07','14']:[String(1+index%9).padStart(2,'0'),String(14+index)];
    const original=x=>guided?String(Number(x)+n):label?prefix+Number(x):x+n;
    const expected=x=>stage===0?original(x):label?prefix+x:Number(x)+n;
    return {inputs,n,label,prefix,expected,original,extra:guided?'03':'005',
      starter:guided?'String(Number(x) + 3)':label?'"'+prefix+'" + Number(x)':'x + '+n,
      solution:label?'"'+prefix+'" + x':'Number(x) + '+n};
  };
  const display=v=>JSON.stringify(v)+' · '+typeof v;
  function assess(mode,index,stage,fields){
    const c=sample(mode,index,stage);
    const run=x=>stage===0?{ok:true,value:c.original(x)}:BaseIA.Evidence.expression(fields.code,x);
    const rows=c.inputs.map((x,j)=>{
      const expected=c.expected(x),got=run(x);
      const prediction=fields['v'+j]===String(expected)&&fields['t'+j]===typeof expected;
      const match=got.ok&&got.value===expected;
      return {x,expected,got,prediction,match};
    });
    const extra=run(c.extra);
    const general=extra.ok&&extra.value===c.expected(c.extra);
    const correct=rows.filter(r=>r.match&&r.prediction).length;
    return {rows,correct,general,pass:general&&correct===rows.length};
  }
  function result(mode,index,r){
    const scores=r.answers.map((a,i)=>assess(mode,index,i,a));
    const solved=!!scores[1]?.pass;
    const independent=solved&&!!scores[0]?.pass&&!!scores[2]?.pass&&!r.help;
    return {scores,solved,independent};
  }
  function schedule(runs){
    let streak=0,days=1,reason='predict';
    for(const [i,r] of runs.entries()){
      if(r.answers.length!==3)continue;
      const outcome=result('review',i,r);
      if(outcome.independent){streak++;reason='recall';}
      else{
        streak=0;
        const wrong=outcome.scores.flatMap(s=>s.rows).find(a=>!a.match||!a.prediction);
        reason=!wrong?'assisted':!wrong.got.ok?'syntax':typeof wrong.got.value!==typeof wrong.expected?'type':
          !wrong.match&&typeof wrong.expected==='string'?'zeros':!wrong.match?'math':'predict';
      }
      days=streak>=2?7:streak===1?3:1;
    }
    const last=runs.filter(r=>r.answers.length===3).at(-1);
    return last?{reason,days,due:last.at+days*86400000}:null;
  }
  const advice=key=>({
    predict:t('Separa el valor que ves del tipo que devuelve el programa.','Separate the value you see from the type the program returns.'),
    syntax:t('Repasa la forma de la expresión antes de calcular.','Review expression syntax before calculating.'),
    type:t('Compara el tipo de la salida con el tipo que exige la regla.','Compare the output type with the type required by the rule.'),
    zeros:t('Repite con un código que empiece por cero. Comprueba su longitud.','Retry with a leading zero and check the length of the code.'),
    math:t('Comprueba la cantidad añadida con dos entradas distintas.','Check the amount added with two different inputs.'),
    assisted:t('Intenta una regla distinta sin abrir pistas.','Try a different rule without opening hints.'),
    recall:t('Vuelve a resolver un caso nuevo de memoria.','Solve a fresh case from memory.')
  })[key];
  const key=(profile,mode)=>profile+':pilot-v1:br015-'+mode;
  const blank=()=>({answers:[],draft:{},help:0,at:0});
  function valid(runs){
    return Array.isArray(runs)&&runs.length>0&&runs.length<=30&&runs.every((r,i)=>
      r&&Number.isInteger(r.help)&&r.help>=0&&r.help<=3&&Number.isFinite(r.at)&&r.at>=0&&r.at<8e15&&
      Array.isArray(r.answers)&&r.answers.length<=3&&(r.answers.length===3||i===runs.length-1)&&
      [...r.answers,r.draft].every(a=>a&&typeof a==='object'&&Object.values(a).every(v=>typeof v==='string'&&v.length<=80))&&
      r.answers.every((a,j)=>!j||typeof a.code==='string'));
  }
  function add(parent,tag,text=''){
    const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;
  }
  function reminder(el,runs){
    const plan=schedule(runs);
    if(!plan)return;
    const date=new Date(plan.due).toLocaleDateString(t('es-ES','en-GB'));
    add(el,'p',(Date.now()>=plan.due?t('Repaso disponible','Review due'):t('Próximo repaso · ','Next review · ')+date)+' — '+advice(plan.reason));
  }
  function download(mode,runs){
    const lines=['# Base AI Study · S2D1',t('Datos ficticios. Práctica local sin nota.','Fictional data. Ungraded local practice.')];
    runs.forEach((r,i)=>{
      if(!r.answers.length)return;
      const outcome=result(mode,i,r);
      lines.push('## '+t('Intento ','Attempt ')+(i+1),t('Ayuda usada · ','Help used · ')+r.help);
      r.answers.forEach((a,j)=>{
        const c=sample(mode,i,j);
        const code=!j?c.starter:BaseIA.Evidence.expression(a.code,c.extra).ok?a.code:t('Expresión no admitida','Unsupported expression');
        lines.push('### '+[t('Antes','Before'),t('Después','After'),t('Caso nuevo','New case')][j],'    '+code);
        for(const row of outcome.scores[j].rows){
          // Only fixture values and computed outputs, never raw notes or user code outside the grammar.
          lines.push('    '+JSON.stringify(row.x)+' → '+t('esperado ','expected ')+display(row.expected)+' / '+t('obtenido ','actual ')+(row.got.ok?display(row.got.value):'—')+' / '+t('predicción ','prediction ')+(row.prediction?'✓':'×'));
        }
      });
      if(r.answers.length===3)lines.push(t('Autonomía · ','Independent performance · ')+(outcome.independent?'✓':'—'));
    });
    const url=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/markdown;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='BaseAI-S2D1-'+mode+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  class TypeExercise extends (window.HTMLElement||class {}){
    connectedCallback(){
      this.watch=new MutationObserver(()=>this.paint());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      this.paint();
    }
    disconnectedCallback(){this.watch.disconnect();}
    persist(){
      if(this.blocked||JSON.stringify(BaseIA.Study.read(this.storage))!==this.previous||!BaseIA.Study.store(this.storage,this.runs)){
        this.warning.textContent=this.saveError=t('No se guardó. Conserva esta pestaña y descarga tu ficha.','Not saved. Keep this tab open and download your record.');
        return;
      }
      this.previous=JSON.stringify(this.runs);this.saveError='';this.warning.textContent='';
    }
    paint(move=false){
      const mode=this.dataset.kind,guided=mode==='tray',index=this.runs.length-1,r=this.runs[index],stage=r.answers.length;
      this.replaceChildren();
      const p=text=>add(this,'p',text);
      const action=(text,fn,parent=this)=>{const b=add(parent,'button',text);b.type='button';b.onclick=fn;return b;};
      const next=()=>{this.persist();this.paint(true);};
      const heading=add(this,'h3',guided?t('Diagnóstico · Bandeja de pedidos','Diagnosis · Order queue'):t('Cantidad o etiqueta','Quantity or label'));
      heading.tabIndex=-1;
      add(this,'small',(guided?t('10 min dentro del taller','10 min within the workshop'):t('4 min para predecir · 5 para corregir · 3 para transferir','4 min to predict · 5 to fix · 3 to transfer'))+' · '+t('Intento ','Attempt ')+(index+1));
      this.warning=add(this,'p',this.saveError||'');this.warning.setAttribute('role','alert');
      if(this.blocked)this.warning.textContent=t('Registro incompatible. Se conserva el original.','Incompatible record. The original has been kept.');
      const outcome=result(mode,index,r);
      if(stage){
        const score=outcome.scores[stage-1];
        const panel=add(this,'div');panel.className='type-feedback';panel.setAttribute('role','status');
        add(panel,'strong',t('Predicción y ejecución · ','Prediction and run · ')+score.correct+'/'+score.rows.length);
        for(const row of score.rows){
          add(panel,'p',JSON.stringify(row.x)+' → '+(row.got.ok?display(row.got.value):t('Expresión no admitida','Unsupported expression'))+(row.match?'':t(' · Se esperaba ',' · Expected ')+display(row.expected))+(row.prediction?'':t(' · Revisa tu predicción',' · Check your prediction')));
        }
        if(!score.general)add(panel,'p',t('La expresión también falla con otra entrada.','The expression also fails on a different input.'));
        if(stage===1&&!guided)p(t('Ahora cambia el borrador para cumplir la regla.','Now change the draft to match the rule.'));
        if(stage===1&&guided)p(t('El cálculo coincide, pero String convierte el resultado en texto al final. Con "06" y un extra de 2, "8" + 1 da "81", mientras que 8 + 1 da 9.','The arithmetic matches, but String converts the final result to text. With "06" and an extra 2, "8" + 1 yields "81", while 8 + 1 yields 9.'));
        if(stage>=2&&!score.pass&&sample(mode,index,stage-1).label)p(t('Al convertir "07" en 7 se pierde el cero. Compara la longitud de ambas etiquetas.','Converting "07" to 7 removes the zero. Compare the lengths of both labels.'));
      }
      if(stage===3){
        const passed=this.runs.some((attempt,i)=>result(mode,i,attempt).independent);
        p(t('Ejercicio terminado · Caso resuelto ','Exercise completed · Case solved ')+(outcome.solved?t('sí','yes'):t('no','no'))+t(' · Transferencia sin ayuda ',' · Independent transfer ')+(outcome.independent?t('sí','yes'):t('pendiente','pending')));
        if(r.help)p(t('Intento asistido guardado. Para demostrar autonomía, prueba sin pistas.','Assisted attempt saved. Try without hints to demonstrate independence.'));
        if(!guided){
          if(passed)p(t('Ya has demostrado transferencia en al menos un intento.','You have demonstrated transfer at least once.'));
          reminder(this,this.runs);
          p(t('El reto de envío de abajo es opcional. Conserva su puntuación histórica y no acredita esta transferencia.','The shipping challenge below is optional. Its historical score is separate from this transfer.'));
        }
        if(index<29)action(guided?t('Repetir diagnóstico','Repeat diagnosis'):t('Probar otra regla','Try another rule'),()=>{this.runs.push(blank());next();}).dataset.again='';
      }else{
        const c=sample(mode,index,stage);
        add(this,'h4',[t('1 · Predice el borrador','1 · Predict the draft'),t('2 · Corrige y comprueba','2 · Fix and check'),t('3 · Caso nuevo sin pistas','3 · New case without hints')][stage]);
        p(c.label?t('Forma una etiqueta de texto anteponiendo ','Make a text label by prepending ')+JSON.stringify(c.prefix)+t(' a x. Conserva todos los ceros.',' to x. Keep all zeros.'):t('Suma ','Add ')+c.n+t(' pedidos al valor de x. El total debe ser numérico.',' orders to x. Return a numeric total.'));
        if(stage<2){
          add(this,'code',c.starter);
          p(!stage?t('¿Qué devuelve el borrador antes de corregirlo? Escribe el valor sin comillas y elige su tipo.','What does the draft return before correction? Enter the value without quotes and select its type.'):t('Escribe la expresión corregida y anticipa su resultado para cada entrada.','Enter your corrected expression and predict the result for each input.'));
        }
        if(stage===2&&guided)p(t('Predice el resultado decimal con punto. Se ejecutará tu expresión anterior sin modificarla.','Predict the decimal result using a dot. Your previous expression will run unchanged.'));
        const form=add(this,'form');
        const field=(parent,label,k,select=false)=>{
          const wrap=add(parent,'label',label),el=add(wrap,select?'select':'input');el.name=k;el.required=true;
          if(select){for(const v of ['','number','string'])add(el,'option',v||'—').value=v;}
          else{el.maxLength=k==='code'?80:20;el.autocomplete='off';el.spellcheck=false;el.autocapitalize='off';}
          el.value=r.draft[k]||'';
          el.oninput=()=>{r.draft[k]=el.value;this.persist();};
        };
        if(stage&&!(guided&&stage===2)){
          p(t('Usa x, Number(x), cifras con o sin comillas y un único +. Sin return.','Use x, Number(x), digits with or without quotes and a single +. Omit return.'));
          field(form,t('Expresión','Expression'),'code');
        }
        c.inputs.forEach((x,j)=>{
          const row=add(form,'div');row.className='type-row';
          field(row,'x = '+JSON.stringify(x)+' · '+t('Valor','Value'),'v'+j);
          field(row,t('Tipo','Type'),'t'+j,true);
        });
        const submit=add(form,'button',!stage?t('Registrar predicción','Record prediction'):t('Comprobar','Check'));submit.type='submit';submit.className='primary';
        form.onsubmit=e=>{
          e.preventDefault();
          const fields=Object.fromEntries(new FormData(form));
          if(guided&&stage===2)fields.code=r.answers[1].code;
          if(Object.values(fields).some(v=>!v.trim())){this.warning.textContent=t('Completa todos los campos.','Complete all fields.');return;}
          if(fields.code&&!BaseIA.Evidence.expression(fields.code,c.extra).ok){this.warning.textContent=t('Revisa la sintaxis permitida.','Check the allowed syntax.');return;}
          r.answers.push(fields);r.draft={};if(stage===2)r.at=Date.now();next();
        };
        if(stage===1){
          const help=[t('¿Se trata de una cantidad o de un código?','Is this a quantity or a code?'),guided?t('Revisa la última conversión y compara el tipo con la regla.','Check the last conversion and compare its type with the rule.'):t('Mira qué operando se convierte y si perdería un cero.','Check which operand is converted and whether a zero would be lost.'),c.solution];
          if(r.help)p(help[r.help-1]);
          if(r.help<3)action(r.help===2?t('Ver solución','Show solution'):t('Pista ','Hint ')+(r.help+1),()=>{r.help++;next();}).dataset.hint='';
        }
      }
      if(index){
        const archive=add(this,'details');archive.className='fold';add(archive,'summary',t('Intentos anteriores','Previous attempts'));
        this.runs.slice(0,index).forEach((item,i)=>{
          const o=result(mode,i,item);
          add(archive,'p','#'+(i+1)+' · '+o.scores.map(s=>s.correct+'/'+s.rows.length).join(' → ')+' · '+(item.help?t('Con ayuda','Assisted'):o.independent?t('Sin ayuda, superado','Passed without help'):t('Para repasar','Review needed')));
        });
      }
      if(stage||index)action(t('Descargar ficha sin datos personales','Download record without personal data'),()=>download(mode,this.runs)).dataset.download='';
      if(move){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:'instant'});}
    }
  }
  if(typeof customElements!=='undefined')customElements.define('type-exercise',TypeExercise);
  function mount(root,profile){
    for(const mode of ['tray','review']){
      const target=root.querySelector(mode==='tray'?'[data-lab]':'[data-evidence="6"]');
      if(!target)continue;
      const block=document.createElement('type-exercise');
      block.dataset.kind=mode;block.dataset.noTranslate='';
      block.storage=key(profile,mode);
      const saved=BaseIA.Study.read(block.storage);
      block.previous=JSON.stringify(saved);
      block.blocked=saved!==null&&!valid(saved);
      block.runs=valid(saved)?saved:[blank()];
      if(mode==='tray')target.closest('section').after(block);else target.before(block);
    }
  }
  if(typeof customElements!=='undefined')customElements.define('type-reminder',class extends HTMLElement{
    connectedCallback(){
      this.watch=new MutationObserver(()=>this.refresh?.());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    }
    disconnectedCallback(){this.watch.disconnect();}
  });
  function summary(root,profile){
    const runs=BaseIA.Study.read(key(profile,'review')),panel=root.querySelector('[data-portfolio]');
    if(!panel||!valid(runs)||!schedule(runs))return;
    const box=document.createElement('type-reminder');box.style.display='block';box.dataset.noTranslate='';box.className='type-feedback';
    const render=()=>{
      box.replaceChildren();
      add(box,'strong',t('Semana 2 · Día 1 · Cantidades y etiquetas','Week 2 · Day 1 · Quantities and labels'));
      reminder(box,runs);
      const link=add(box,'button',t('Abrir clase','Open lesson'));link.type='button';link.dataset.action='session:6';link.className='secondary';
    };
    panel.before(box);render();
    box.refresh=render;
  }
  return {mount,summary,sample,assess,result,schedule,valid};
})();
