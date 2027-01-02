// Blind handoff. Only the two fields reviewed by the learner go into the worksheet.
window.BaseIA.PeerReview=(()=>{
  function sheet(w,setup,steps,en){
    const t=(a,b)=>en?b:a;
    const block=s=>s.trim().split(/\r\n?|\n/).map(x=>'    '+x).join('\n');
    const scope=t('Simulación de aprendizaje. Sin dictamen previo. Registra primero tu propia predicción y después solicita la demostración o la versión indicada. Si no tienes acceso, indica «No reproducido».','Learning simulation. No previous verdict included. Record your prediction first, then request the demonstration or the specified build. If unavailable, mark “Not reproduced”.');
    const prompts=[
      t('Regla · ¿Qué debería ocurrir y qué excepción podría cambiarlo?','Rule · What should happen and which exception could change it?'),
      t('Reproducción · Registra versión, datos iniciales, pasos y cualquier desviación.','Reproduction · Record version, starting data, steps and deviations.'),
      t('Evidencia · Anota el resultado observado y una segunda comprobación independiente.','Evidence · Record the actual result and a second independent check.'),
      t('Riesgo · ¿Quién está expuesto y qué daño sigue siendo una hipótesis?','Risk · Who is exposed and which harm remains hypothetical?'),
      t('Decisión · Justifica qué permitirías y qué prueba cambiaría tu decisión.','Decision · Justify what you would allow and what test would change your decision.'),
      t('Transferencia · Cambia una condición. Pide al alumno predecir y explicar el resultado sin pistas.','Transfer · Change one condition. Ask the learner to predict and explain the result without hints.')
    ];
    const challenge=[
      t('Cambia el plazo de cancelación y pide tres casos que distingan los límites.','Change the cancellation deadline and ask for three boundary cases.'),
      t('Cambia el incremento y prueba un valor con decimales. Pide el tipo devuelto.','Change the increment and try a decimal input. Ask for the return type.'),
      t('Modifica el cupo inicial. Pide un rechazo y un control válido desde estados independientes.','Change the starting capacity. Ask for one rejection and one valid control from independent states.'),
      t('Cambia la importancia de una consulta. Pide una decisión nueva sin cambiar la media.','Change the importance of a query. Ask for a new decision without changing the mean.')
    ][w];
    return ['# QA-0'+(w+1)+' · '+t('Revisión independiente','Independent review'),scope,
      '## '+t('Versión, regla y estado inicial','Version, rule and starting state'),block(setup),
      '## '+t('Pasos y datos','Steps and data'),block(steps),
      '## '+t('Antes de consultar el informe del alumno','Before viewing the learner report'),
      ...prompts.slice(0,3).map((s,i)=>(i+1)+'. '+s+'\n\n___'),
      '## '+t('Comparación y defensa','Comparison and defence'),
      t('Compara tus resultados con el expediente del alumno. Identifica coincidencias, diferencias y datos que falten.','Compare your findings with the learner portfolio. Identify agreements, discrepancies and missing facts.'),
      ...prompts.slice(3).map((s,i)=>(i+4)+'. '+s+'\n\n___'),challenge,
      '## '+t('Dictamen del revisor','Reviewer verdict'),
      t('Valora por separado cada criterio del 1 al 6. 0 indica ausencia, 1 evidencia parcial y 2 evidencia verificable. Justifica cada valoración. Un total no acredita autonomía.','Rate criteria 1–6 individually. 0 means missing, 1 partial and 2 verifiable. Justify each rating. A total does not establish independence.'),
      ...prompts.map((s,i)=>(i+1)+'. '+s.split(' · ')[0]+' ____ / 2 · ____________________'),
      t('Reproducción · Pendiente / Reproducido / Resultado distinto / No reproducido','Reproduction · Pending / Reproduced / Different outcome / Not reproduced'),
      t('Ayuda recibida, versión revisada, fecha y correcciones pendientes · ____________________','Help used, reviewed version, date and remaining corrections · ____________________')
    ].join('\n\n')+'\n';
  }
  function mount(parent,w,r,en){
    const t=(a,b)=>en?b:a;
    const add=(p,k,text='')=>{const el=document.createElement(k);el.textContent=text;p.append(el);return el;};
    const panel=add(parent,'details');panel.className='fold';panel.dataset.peer='';
    add(panel,'summary',t('Preparar una revisión independiente','Prepare an independent review'));
    add(panel,'p',t('Solo se copiarán la regla y los pasos. Edita la copia para quitar datos personales y cualquier pista sobre el resultado. Los cambios aquí no modifican tu expediente.','Only the rule and steps will be copied. Remove personal data and clues to the outcome. Changes here leave your portfolio intact.'));
    const load=add(panel,'button',t('Preparar copia para revisar','Prepare review copy'));load.type='button';load.className='secondary';
    const msg=add(panel,'p');msg.setAttribute('role','status');
    const area=add(panel,'div');area.className='qa-fields';
    load.onclick=()=>{
      if(![1,2].every(i=>/[\p{L}\p{N}]/u.test(r.values[i]))){
        msg.textContent=t('Completa primero la regla y los pasos.','Fill in the rule and steps first.');return;
      }
      load.hidden=true;msg.textContent=t('Copia temporal. Descárgala antes de cambiar de idioma o proyecto.','Temporary copy. Download before switching language or project.');
      const inputs=[t('Regla para el revisor','Rule for reviewer'),t('Pasos para el revisor','Steps for reviewer')].map((s,i)=>{
        const el=add(add(area,'label',s),'textarea');el.rows=4;el.maxLength=i?4000:2000;el.value=r.values[i+1];return el;
      });
      const dl=add(area,'button',t('Descargar ficha de revisión','Download review sheet'));dl.type='button';dl.className='secondary';dl.dataset.peerFile='';
      dl.onclick=()=>{
        const missing=inputs.find(el=>!/[\p{L}\p{N}]/u.test(el.value));
        if(missing){missing.focus();msg.textContent=t('Completa ambos campos de la copia.','Complete both fields in the copy.');return;}
        const url=URL.createObjectURL(new Blob([sheet(w,inputs[0].value,inputs[1].value,en)],{type:'text/markdown;charset=utf-8'}));
        const link=document.createElement('a');link.download='BaseAI-QA-0'+(w+1)+'-review.md';link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
      };
      inputs[0].focus();
    };
  }
  return {sheet,mount};
})();
