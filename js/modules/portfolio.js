// Explicit selection only. Never serialize the profile, notebook, answer text or raw assessment.
window.BaseIA.Portfolio=(()=>{
  const topics=[
    ['Gimnasio','QA manual · Límites y regresión','Manual QA · Boundaries and regression','Prueba el minuto anterior, el límite y el siguiente.','Test the minute before, the boundary and the next minute.'],
    ['JavaScript','Pruebas de funciones · Tipos y valores','Function testing · Types and values','Anota la función, dos entradas y los tipos devueltos.','Record the function, two inputs and their return types.'],
    ['Andén','API · Integridad de datos','API · Data integrity','Compara el inventario antes y después de un rechazo.','Compare inventory before and after a rejected request.'],
    ['Faro','Evaluación de IA · Regresiones','AI evaluation · Regressions','Contrasta dos respuestas con la misma política y cita la excepción.','Compare two answers against the same policy and cite the exception.']
  ];
  const fields=[
    ['Título de la incidencia','Issue title'],
    ['Versión, regla y estado inicial','Version, rule and starting state'],
    ['Pasos y datos para reproducir','Steps and test data'],
    ['Resultado esperado','Expected result'],
    ['Resultado observado','Actual result'],
    ['Evidencia independiente','Independent evidence'],
    ['Impacto y decisión justificada','Impact and decision rationale'],
    ['Prueba de regresión y criterio de cierre','Regression test and closure criterion']
  ];
  const valid=v=>Array.isArray(v)&&v.length===fields.length&&Array.from(v).every((s,i)=>typeof s==='string'&&s.length<=(i===2?4000:i?2000:120));
  const missing=v=>valid(v)?v.findIndex(s=>!/[\p{L}\p{N}]/u.test(s)):0;
  const key=(profile,i)=>profile+':portfolio-v1:case-'+i;
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function evidence(record,w,visible,en){
    const lines=[];
    for(let id=w*6;id<w*6+6;id++){
      if(!visible(id)||!record.evidence?.[id])continue;
      const last=BaseIA.Reinforcement.scores(id,record.evidence[id]).at(-1);
      if(!last)continue;
      const outcome=last.pass?(en?'Passed':'Superado'):(en?'Needs review':'Para repasar');
      const help=last.help?(en?'with help':'con ayuda'):(en?'without hints':'sin pistas');
      lines.push((en?'Day ':'Día ')+(id%6+1)+' · '+outcome+' · '+help);
    }
    return lines;
  }
  const styles=`
    *{box-sizing:border-box}body{margin:0;background:#f1f5f6;color:#122a3a;font:16px/1.55 system-ui,sans-serif}
    main{max-width:890px;margin:auto;padding:clamp(12px,4vw,36px)}header,article{padding:clamp(18px,4vw,38px);border-radius:16px}
    header{background:#102b3e;color:white;border-top:6px solid #1cb692}header small{color:#8cebd6}
    small,h3{font:bold .8rem/1.5 system-ui;letter-spacing:.065em;text-transform:uppercase;color:#09644f}
    h1,h2{font-family:Georgia,serif;line-height:1.13;margin:12px 0;font-size:clamp(26px,5vw,39px)}h2{font-size:clamp(22px,4vw,30px)}
    article{margin-top:20px;background:white;border:1px solid #ccd9dd;overflow-wrap:anywhere}
    h3{margin:0 0 6px}p{white-space:pre-wrap;margin:0}section{margin-top:17px}
    .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}
    .pair section{padding:16px;background:#edf8f4;border-left:3px solid #117659}.pair section+section{background:#fff4e6;border-color:#a55308}
    .pair section+section h3{color:#834007}footer{margin-top:20px;border-top:1px solid #cbd9df;padding-top:16px;font-size:.9rem}
    @media print{body,header,article{color:#111;background:white}main,article,header{padding:0}article{border:0}header small{color:#125545}
    article+article{break-before:page}h2,h3,small{break-after:avoid}section,footer{break-inside:avoid}@page{margin:16mm}}`;
  function output(items,en){
    const t=(a,b)=>en?b:a;
    const title=t('Expediente de QA','QA portfolio');
    const scope=t('Proyectos simulados · Trabajo del alumno sin validación externa.','Simulated projects · Learner work without external verification.');
    const brand='Base AI Study · '+items.length+t(items.length===1?' caso':' casos',items.length===1?' case':' cases');
    let body='<main><header><small>'+brand+'</small><h1>'+title+'</h1><p>'+scope+'</p></header>';
    const md=['# '+title,brand,scope];
    for(const {week,values,results,trace} of items){
      if(missing(values)!==-1)throw Error('Incomplete case');
      const topic=topics[week],label='QA-0'+(week+1)+' · '+topic[0]+' · '+topic[en?2:1];
      body+='<article><small>'+label+'</small><h2>'+esc(values[0])+'</h2>';
      md.push('## '+label);
      values.forEach((v,i)=>{
        const h=fields[i][Number(en)];
        md.push('### '+h,v.split(/\r\n?|\n/).map(x=>'    '+x).join('\n'));
        if(!i)return;
        if(i===3)body+='<div class="pair">';
        body+='<section><h3>'+h+'</h3><p>'+esc(v)+'</p></section>';
        if(i===4)body+='</div>';
      });
      if(trace?.length){
        const note=t('Anexo · Respuestas del reto y reproducción local','Appendix · Challenge answers and local replay');
        body+='<footer><h3>'+note+'</h3><p>'+esc(trace.join('\n'))+'</p></footer>';
        md.push('### '+note,trace.join('\n').split(/\r\n?|\n/).map(x=>'    '+x).join('\n'));
      }
      if(results.length){
        const note=t('Prácticas de la semana · Último intento completo de cada reto. Estos resultados no califican la incidencia.','Weekly practice · Last completed attempt per challenge. These results do not grade the issue.');
        body+='<footer>'+note+'<p>'+esc(results.join('\n'))+'</p></footer>';
        md.push('### '+note,...results.map(x=>'- '+x));
      }
      body+='</article>';
    }
    body+='</main>';
    const html='<!doctype html><html lang="'+t('es','en')+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>'+title+'</title><style>'+styles+'</style><body>'+body+'</body></html>';
    return {html,md:md.join('\n\n')+'\n'};
  }
  const add=(parent,tag,text='')=>{
    const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;
  };
  if(typeof customElements!=='undefined')customElements.define('qa-portfolio',class extends HTMLElement{
    connectedCallback(){
      this.watch=new MutationObserver(()=>this.render());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    }
    disconnectedCallback(){this.watch.disconnect();}
  });
  function mount(root,profile,record,visible){
    const panel=root.querySelector('[data-portfolio]');
    if(!panel)return;
    const box=document.createElement('qa-portfolio');
    box.dataset.noTranslate='';
    const weeks=topics.map((_,i)=>i).filter(i=>visible(6*i));
    if(!weeks.length)return;
    const automatic=BaseIA.Skills?.collect(record,profile,visible);
    const resultsFor=(week,en)=>automatic?automatic.filter(row=>row.week===week&&row.attempts).map(row=>BaseIA.Skills.line(row,en)):evidence(record,week,visible,en);
    const rows=weeks.map(i=>{
      const saved=BaseIA.Study.read(key(profile,i));
      return {saved,values:valid(saved)?saved.slice():fields.map(()=>''),include:false,attach:false};
    });
    let current=0,preview=false;
    const summary=add(box,'details');summary.className='fold';
    const title=add(summary,'summary');
    const content=add(summary,'div');
    box.render=(move=false)=>{
      const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
      title.textContent=t('Mi expediente de QA','My QA portfolio');
      content.replaceChildren();
      const btn=(p,label,fn,cls='secondary')=>{
        const el=add(p,'button',label);el.type='button';el.className=cls;el.onclick=fn;return el;
      };
      const tick=(p,text,value,fn)=>{
        const wrap=add(p,'label');wrap.className='qa-tick';
        const el=add(wrap,'input');el.type='checkbox';el.checked=value;el.onchange=()=>fn(el.checked);add(wrap,'span',text);return el;
      };
      const selected=()=>rows.flatMap((r,j)=>{
        if(!r.include)return [];
        const week=weeks[j];
        const source=r.appendTrace&&r.ran?BaseIA.CaseSource.collect(week,profile,record,visible,en).find(x=>x.index===r.sourceIndex):null;
        return [{week,values:r.values.map(x=>x.trim()),results:r.attach?resultsFor(week,en):[],trace:source?BaseIA.CaseSource.report(source,en):[]}];
      });
      const heading=add(content,'h3',preview?t('Vista previa','Preview'):t('Prepara tus casos','Build your cases'));heading.tabIndex=-1;
      if(move){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:'instant'});}
      if(preview){
        const items=selected();
        btn(content,t('Volver a editar','Back to editing'),()=>{preview=false;box.render(true);}).dataset.edit='';
        add(content,'p',t('Revisa los datos antes de compartir. Solo se exportará lo que aparece debajo.','Check for personal data before sharing. Only the content below will be exported.'));
        const files=output(items,en);
        const frame=add(content,'iframe');
        frame.title=t('Documento para compartir','Document to share');frame.setAttribute('sandbox','');frame.srcdoc=files.html;
        const download=ext=>{
          const url=URL.createObjectURL(new Blob([files[ext]],{type:(ext==='html'?'text/html':'text/markdown')+';charset=utf-8'}));
          const link=document.createElement('a');link.download='BaseAI-QA.'+ext;link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
        };
        btn(content,t('Descargar HTML','Download HTML'),()=>download('html'),'primary').dataset.file='html';
        btn(content,t('Descargar Markdown','Download Markdown'),()=>download('md')).dataset.file='md';
        add(content,'p',t('Para obtener un PDF, abre el HTML descargado y elige Imprimir → Guardar como PDF.','For a PDF, open the downloaded HTML and choose Print → Save as PDF.'));
        return;
      }
      add(content,'p',t('Elige un proyecto y documenta una incidencia simulada. Solo se incluyen los casos que marques. Tus apuntes privados se quedan fuera.','Choose a project and document a simulated issue. Only checked cases are included. Private notes stay out.'));
      const nav=add(content,'div');nav.className='qa-projects';
      const navButtons=weeks.map((week,i)=>{
        const button=btn(nav,topics[week][0],()=>{current=i;box.render();content.querySelector('[aria-pressed=true]').focus();});
        button.setAttribute('aria-pressed',String(i===current));button.dataset.week=week;
        return button;
      });
      const w=weeks[current],r=rows[current],topic=topics[w];
      add(content,'h4',topic[en?2:1]);add(content,'p',topic[en?4:3]);
      const origin=add(content,'div');
      const form=add(content,'div');form.className='qa-fields';
      const controls=fields.map((pair,i)=>{
        const label=add(form,'label',pair[Number(en)]);
        const input=add(label,i?'textarea':'input');input.maxLength=i===2?4000:i?2000:120;
        if(i)input.rows=3;
        input.value=r.values[i];input.dataset.entry=i;
        input.oninput=()=>{r.values[i]=input.value;persist();};
        return input;
      });
      BaseIA.CaseSource?.mount(origin,{week:w,profile,record,visible,en,row:r,controls,persist});
      const copy=btn(content,t('Copiar el caso semanal a «Pasos»','Copy weekly case into steps'),()=>{
        if(r.values[2])return;
        const source=BaseIA.Study.read(profile+':portfolio-v1:'+w);
        if(!Array.isArray(source)||typeof source[0]!=='string'||!source[0].trim()||source[0].length>4000){
          status.textContent=t('Escribe primero el caso en «Portafolio · Preparar una revisión» o completa los pasos aquí.','Write the weekly case in the review portfolio first or enter your steps here.');
          return;
        }
        r.values[2]=controls[2].value=source[0];persist();controls[2].focus();
      });
      copy.dataset.copy='';
      const status=add(content,'p');status.setAttribute('role','status');
      const count=add(content,'small');
      const include=tick(content,t('Incluir este caso en el expediente','Include this case in the portfolio'),r.include,v=>{r.include=v;update();});include.dataset.include='';
      const results=resultsFor(w,en);
      if(results.length){
        const attach=tick(content,t('Añadir resultados de prácticas de esta semana','Add this week’s practice results'),r.attach,v=>{r.attach=v;});
        attach.dataset.attach='';add(content,'p',results.join(' · '));
      }
      BaseIA.PeerReview?.mount(content,w,r,en);
      const review=btn(content,t('Revisar selección','Review selection'),()=>{
        const invalid=rows.findIndex(x=>x.include&&missing(x.values)!==-1);
        if(invalid>=0){
          current=invalid;box.render();
          const input=content.querySelector('[data-entry="'+missing(rows[current].values)+'"]');
          input.setAttribute('aria-invalid','true');input.focus();
          content.querySelector('[role=status]').textContent=t('Completa el campo indicado antes de exportar.','Complete the marked field before exporting.');
          return;
        }
        if(!selected().length)return;
        preview=true;box.render(true);
      },'primary');review.dataset.preview='';
      function update(){
        const n=r.values.filter(v=>/[\p{L}\p{N}]/u.test(v)).length;
        count.textContent=n+'/8 '+t('campos completos','fields complete');
        navButtons.forEach((b,j)=>{b.textContent=(rows[j].include?'✓ ':'')+topics[weeks[j]][0];});
        review.disabled=!rows.some(x=>x.include);
        review.textContent=t('Revisar selección','Review selection')+' ('+rows.filter(x=>x.include).length+')';
        copy.disabled=!!r.values[2];
      }
      function persist(){
        update();
        controls.forEach(el=>el.removeAttribute('aria-invalid'));
        const k=key(profile,w);
        if((r.saved!==null&&!valid(r.saved))||JSON.stringify(BaseIA.Study.read(k))!==JSON.stringify(r.saved)){
          r.error=t('Otro borrador ocupa este espacio. Descarga tu trabajo antes de salir.','Another draft is stored here. Download your work before leaving.');
        }else if(BaseIA.Study.store(k,r.values)){
          r.saved=r.values.slice();r.error='';
        }else r.error=t('No se pudo guardar. Conserva esta pestaña.','Could not save. Keep this tab open.');
        status.textContent=r.error||t('Borrador guardado en este navegador.','Draft saved in this browser.');
      }
      status.textContent=r.error||t('Los borradores son locales. Descárgalos antes de importar otro expediente.','Drafts are local. Download them before importing another record.');
      update();
    };
    box.openProject=w=>{
      if(weeks.includes(w))current=weeks.indexOf(w);
      summary.open=true;preview=false;box.render(true);
    };
    panel.before(box);box.render();
  }
  return {mount,output,missing,valid,evidence};
})();
