// Práctica formativa. No escribe en el expediente ni envía respuestas.
(() => {
  const cases = [
    {
      title: 'Cancelar una recogida',
      rule: '«Puedes cancelar con un día de antelación».',
      observation: 'La recogida es el martes a las 10:00. El lunes a las 18:00 la tienda permite cancelar.',
      verdicts: [
        ['La tienda debía impedir la cancelación.', 'Para exigir un bloqueo necesitas señalar el momento exacto en que termina el plazo. ¿La regla permite deducirlo sin suposiciones?'],
        ['Falta aclarar cómo se cuenta el día.', 'Conoces la hora a la que se canceló. Todavía necesitas una regla precisa para juzgarla.'],
        ['La cancelación es correcta.', 'Que la tienda lo permita es lo observado. ¿Qué parte del requisito demuestra que debe permitirlo?']
      ],
      model: 'Para recoger el martes a las 10:00, ¿el lunes a las 18:00 se permite cancelar por ser el día anterior o se bloquea por quedar menos de 24 horas?',
      choices: [
        ['Si el pedido ya está pagado.', 'La regla no distingue formas de pago. Busca el dato que cambia la decisión a las 18:00.'],
        ['Si el cliente recibe un correo.', 'El correo se enviaría después. Primero hay que decidir si se admite la cancelación.'],
        ['Si cuenta la fecha anterior o un mínimo de 24 horas.', 'Con la fecha basta que sea lunes. Con 24 horas el límite sería el lunes a las 10:00.']
      ],
      answer: 'Producto confirma que se admiten cancelaciones hasta 24 horas antes, incluido el límite. A las 18:00 del lunes quedaban 16 horas.',
      outcomes: [
        ['Falla. Debía bloquear la cancelación.', 'La tienda la permitió con solo 16 horas de margen. Prueba también el lunes a las 10:00, cuando quedan exactamente 24 horas y sí debe permitirla.'],
        ['Pasa. Era lunes.', 'Ahora conocemos el plazo exacto. Compara las 16 horas disponibles con las 24 exigidas.'],
        ['Hay que seguir esperando una aclaración.', 'Ya tienes el plazo, las horas y el resultado observado. Puedes emitir un veredicto.']
      ],
      key: [1,2,0]
    },
    {
      title: 'La fecha de entrega',
      rule: '«Entrega en un máximo de dos días desde el envío».',
      observation: 'El paquete sale un viernes. La tienda promete entregarlo el martes. El conteo empieza al día siguiente y no hay festivos.',
      verdicts: [
        ['La tienda promete una fecha demasiado tardía.', 'Para afirmar que llega tarde tendrías que justificar una fecha límite anterior al martes. ¿Solo hay una forma de calcularla?'],
        ['La fecha prometida cumple la regla.', 'El martes puede ser válido bajo una interpretación. ¿La regla descarta las demás?'],
        ['Aún no se puede validar la fecha prometida.', 'La promesa admite varias lecturas. Ahora pide una aclaración que permita probarla.']
      ],
      model: 'Si el paquete sale el viernes, ¿la fecha límite que debe mostrar la tienda es el domingo contando días naturales o el martes contando solo laborables?',
      choices: [
        ['Si se cuentan días naturales o solo de lunes a viernes.', 'Con días naturales cuentas sábado y domingo. Con laborables cuentas lunes y martes.'],
        ['Qué empresa realiza el reparto.', 'El transportista puede cambiar la logística, pero necesitas saber qué plazo se prometió.'],
        ['A qué hora sale el paquete.', 'El conteo empieza al día siguiente. Cambiar la hora del viernes no resuelve cómo contar el sábado.']
      ],
      answer: 'Producto confirma que solo cuentan los días de lunes a viernes. El viernes del envío queda fuera del cómputo.',
      outcomes: [
        ['Falla. El límite es el lunes.', 'El lunes es el primer día que cuenta. Falta uno más.'],
        ['Pasa. La fecha prometida coincide con el límite.', 'Lunes es el primer día y martes el segundo. Has validado la fecha mostrada. La entrega real aún está por comprobar.'],
        ['Falla. El límite es el domingo.', 'Ese límite resultaría de contar el fin de semana, que producto acaba de excluir.']
      ],
      key: [2,0,1]
    }
  ];
  const prompts = ['¿Qué puedes afirmar ahora?', '¿Qué dato cambia el resultado?', 'Con la regla aclarada, ¿qué dictamen emites?'];

  class Criterio extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      this.innerHTML = `<details class="fold"><summary>¿Es un fallo o falta una regla? · 2 casos</summary>
        <div class="decision"><small></small><h3 tabindex="-1"></h3><blockquote></blockquote>
        <p data-facts></p><div data-step></div><p data-response role="status"></p><div data-nav></div>
        <small data-local>Práctica opcional sin XP. Tu borrador solo se conserva en esta pestaña.</small></div></details>`;
      const get = selector => this.querySelector(selector);
      const box = get('[data-step]'), feedback = get('[data-response]'), nav = get('[data-nav]');
      const details = get('details'), heading = get('h3');
      const key = 'criterio-v1:' + (BaseIA.Store.state.user?.id ?? 'local');
      let state = {index:0, step:0, drafts:['',''], open:false};
      try {
        const saved = JSON.parse(sessionStorage.getItem(key));
        if ([0,1].includes(saved?.index) && Number.isInteger(saved.step) && saved.step>=0 && saved.step<=4 &&
            Array.isArray(saved.drafts) && saved.drafts.length===2 &&
            saved.drafts.every(t=>typeof t==='string' && t.length<=500)) state=saved;
      } catch { /* La práctica también funciona sin almacenamiento. */ }
      function store() {
        try { sessionStorage.setItem(key,JSON.stringify(state)); }
        catch { get('[data-local]').textContent='Sin guardar. Copia tu pregunta antes de salir. Práctica sin XP.'; }
      }
      details.open = state.open === true;
      details.ontoggle = () => { state.open=details.open; store(); };
      function button(parent,label,click) {
        const b=document.createElement('button');
        b.type='button'; b.textContent=label; b.onclick=click; parent.append(b);
        return b;
      }
      function show(move=true) {
        const {index,step,drafts}=state, c=cases[index];
        get('small').textContent='Caso '+(index+1)+' de 2 · '+(step===4?'3/3 decisiones correctas':'Paso '+(step+1)+' de 4');
        heading.textContent=c.title;
        get('blockquote').textContent=c.rule;
        get('[data-facts]').textContent=c.observation;
        box.replaceChildren(); nav.replaceChildren(); feedback.textContent='';
        const advance=()=>{state.step++; store(); show();};
        if (step===1) {
          box.innerHTML=`<label for="product-question">¿Qué preguntarías al equipo de producto para poder decidir?</label>
            <textarea rows="3" maxlength="500" id="product-question" aria-describedby="question-note"></textarea>
            <p id="question-note">Usa tus palabras. Después podrás comparar tu pregunta con un ejemplo.</p>`;
          const field=get('textarea');
          field.value=drafts[index];
          field.oninput=()=>{ drafts[index]=field.value; field.removeAttribute('aria-invalid'); feedback.textContent=''; store(); };
          button(nav,'Comparar mi pregunta',()=>{
            if(!BaseIA.CampusState.hasVisibleNote(field.value)){
              feedback.textContent='Escribe tu pregunta antes de comparar.';
              feedback.id='question-warning';
              field.setAttribute('aria-invalid','true');
              field.setAttribute('aria-describedby','question-note question-warning');
              field.focus(); return;
            }
            advance();
          });
        } else if (step===4) {
          box.innerHTML='<strong>3 de 3 decisiones correctas</strong><p></p><p>La redacción de la pregunta queda para tu autoevaluación.</p>';
          get('[data-step] p').textContent=c.outcomes[c.key[2]][1];
          button(nav,index?'Volver al primer caso':'Probar con una entrega',()=>{
            state.index=1-index; state.step=0; store(); show();
          });
        } else {
          const n=step===0?0:step-1;
          if(step===2) {
            box.innerHTML=`<strong>Tu pregunta</strong><p data-own></p><strong>Una posible formulación</strong><p data-model></p>
              <p>Autoevaluación · Suma un punto por cada elemento que incluiste.</p>
              <ul><li>El límite concreto del caso.</li><li>Las dos interpretaciones posibles.</li><li>El resultado que debería verse.</li></ul>`;
            get('[data-own]').textContent=drafts[index];
            get('[data-model]').textContent=c.model;
            button(box,'Editar mi pregunta',()=>{state.step=1;store();show();});
          }
          if(step===3) {
            const rule=document.createElement('p'); rule.textContent=c.answer; box.append(rule);
          }
          const legend=document.createElement('h4'); legend.textContent=prompts[n]; box.append(legend);
          const answers=document.createElement('div'); box.append(answers);
          [c.verdicts,c.choices,c.outcomes][n].forEach(([label,why],i)=>{
            const b=button(answers,label,()=>{
              const ok=i===c.key[n];
              for(const el of answers.children) el.setAttribute('aria-pressed',String(el===b));
              feedback.textContent=(ok?'Correcto. ':'Revisa tu decisión. ')+why;
              nav.replaceChildren();
              if(ok) button(nav,['Formular mi pregunta','Ver la aclaración','Ver resultado'][n],advance);
            });
          });
        }
        if(move) heading.focus();
      }
      show(false);
    }
  }
  customElements.define('qa-criterio',Criterio);
})();
