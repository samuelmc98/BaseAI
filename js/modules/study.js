window.BaseIA.Study=(()=>{
  // Options keep their original identity. Only presentation order changes.
  function order(size,random=Math.random){
    const ids=Array.from({length:size},(_,i)=>i);
    for(let i=size-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
    return ids;
  }
  function attempt(key,quiz,number,stored){
    const valid=(v,i)=>Number.isInteger(v)&&v>=0&&v<quiz[i][1].length;
    if(stored?.number===number && Number.isInteger(stored.at)&&stored.at>=0&&stored.at<quiz.length&&
       Array.isArray(stored.orders)&&stored.orders.length===quiz.length&&
       Array.isArray(stored.answers)&&stored.answers.length===quiz.length&&
       quiz.every((q,i)=>{
         const list=stored.orders[i];
         return Array.isArray(list)&&list.length===q[1].length&&new Set(list).size===list.length&&list.every(v=>valid(v,i))&&(stored.answers[i]===null||valid(stored.answers[i],i));
       }))return stored;
    return {number,at:0,orders:quiz.map(q=>order(q[1].length)),answers:quiz.map(()=>null)};
  }
  function read(key){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
  function store(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
  const draftKey=(profile,id)=>profile+':practice-v1:'+id;
  function clearDraft(profile,id){try{localStorage.removeItem(draftKey(profile,id));}catch{}}
  function resetLocal(profile){
    try{
      for(let i=localStorage.length-1;i>=0;i--){
        const k=localStorage.key(i);
        if(k?.startsWith(profile+':')&&/^(practice-v1:|control-v1:|pilot-v1:|last-v1$)/.test(k.slice(profile.length+1)))localStorage.removeItem(k);
      }
    }catch{}
  }
  function draft(root,profile,id){
    if(id<6||id>23)return;
    const form=root.querySelector('[data-lab]');
    if(!form)return;
    const fields=[...form.querySelectorAll('textarea[name],input[type=text][name]')];
    if(!fields.length)return;
    const key=draftKey(profile,id),status=document.createElement('p');
    status.className='draft-caption';status.setAttribute('role','status');form.after(status);
    let initial=read(key);
    if(initial&&typeof initial==='object'){
      for(const field of fields){
        const val=initial[field.name];
        if(typeof val==='string'&&val.length<=20000)field.value=val;
      }
      status.textContent='Borrador recuperado en este navegador. Repite la ejecución para comprobar el resultado.';
    }
    form.addEventListener('input',e=>{
      if(!fields.includes(e.target))return;
      if(JSON.stringify(read(key))!==JSON.stringify(initial)){
        status.textContent='El borrador ha cambiado en otra pestaña. Copia tu texto antes de recargar.';return;
      }
      const data=Object.fromEntries(fields.map(x=>[x.name,x.value]));
      if(store(key,data)){
        initial=data;status.textContent='Borrador local guardado. No se incluye en el expediente hasta copiarlo al cuaderno.';
      }else status.textContent='No se pudo guardar el borrador. Copia tu texto antes de salir.';
    });
  }
  const scenarios=[
  [
    "Un socio cancela a 30 minutos del inicio. La aplicación lo permite. ¿Qué puedes afirmar?",
    [
      [
        "Es un fallo.",
        "Falta conocer el plazo de cancelación para justificar ese informe."
      ],
      [
        "Preguntaría hasta cuándo puede cancelar.",
        "Exacto. Con un límite de una hora fallaría. Con uno de 15 minutos sería correcto."
      ],
      [
        "Funciona bien.",
        "Que la pantalla lo permita describe lo observado. Falta la regla para juzgarlo."
      ]
    ]
  ],
  [
    "Queda una plaza. Solo se admite reservar una o más. Pides cero. ¿Qué esperas?",
    [
      [
        "Aceptar sin cobrar.",
        "El mínimo es una plaza, incluso si es gratis."
      ],
      [
        "Rechazar y conservar la plaza.",
        "Correcto. Has previsto la respuesta y el estado."
      ],
      [
        "Rechazar y bloquear la plaza.",
        "Una solicitud inválida no debe reducir el inventario."
      ]
    ]
  ],
  [
    "Recibes HTTP 400. ¿Cómo compruebas el inventario?",
    [
      [
        "Consultar de nuevo las plazas disponibles.",
        "Exacto. Compara una lectura nueva con la inicial."
      ],
      [
        "Leer solo el mensaje de error.",
        "El error confirma el rechazo. Aún falta medir las plazas."
      ],
      [
        "Hacer otra reserva.",
        "Otra escritura alteraría la prueba. Consulta primero las plazas."
      ]
    ]
  ],
  [
    "Sin otros usuarios, la nueva consulta devuelve cero plazas. ¿Qué harías?",
    [
      [
        "Cerrar la prueba porque llegó el 400.",
        "El código es correcto, pero ha desaparecido una plaza."
      ],
      [
        "Afirmar que falló la base de datos.",
        "Has observado una pérdida. Aún desconoces su causa."
      ],
      [
        "Informar de una plaza perdida tras el rechazo.",
        "Bien. Adjunta ambas lecturas y la respuesta a la solicitud."
      ]
    ]
  ],
  [
    "Ahora se rechaza una transferencia de cero euros. ¿Qué compararías antes y después?",
    [
      [
        "Los saldos de origen y destino.",
        "Bien. Si la operación se rechaza, ambos saldos deben mantenerse."
      ],
      [
        "Solo el saldo de origen.",
        "Faltaría descartar un abono indebido al destino."
      ],
      [
        "Solo la suma de ambos saldos.",
        "Una suma idéntica puede ocultar un movimiento entre cuentas."
      ]
    ]
  ]
];
  function pilot(root,profile,id){
    const box=root.querySelector('[data-case-body]');
    if(!box)return;
    const steps=id===0?scenarios.slice(0,1):scenarios.slice(1);
    const key=profile+':pilot-v1:'+id;
    const previous=read(key);
    let picks=Array.isArray(previous?.picks)&&previous.picks.length<=steps.length&&previous.picks.every(i=>[0,1,2].includes(i))?previous.picks:[];
    let note=typeof previous?.note==='string'?previous.note.slice(0,800):'';
    const trace='Evidencia · 1 plaza → solicitud de 0 → HTTP 400 → 0 plazas';
    const title='Mi criterio de reapertura';
    const node=(tag,text,parent=box)=>{
      const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
    };
    function persist(){
      if(!store(key,{picks,note})&&!box.querySelector('[role=alert]'))node('p','No se pudo guardar el borrador. Copia tu texto antes de salir.').setAttribute('role','alert');
    }
    function action(label,fn){
      const b=node('button',label);b.type='button';b.onclick=fn;return b;
    }
    function show(move=false){
      box.replaceChildren();
      const i=picks.length;
      if(id===14&&i>=3)node('strong',trace);
      if(i){
        const feedback=node('p',steps[i-1][1][picks[i-1]][1]);
        feedback.className='decision-result';feedback.tabIndex=-1;
        if(move)feedback.focus();
      }
      if(i<steps.length){
        if(steps.length>1)node('small',(i+1)+' / '+steps.length);
        node('h3',steps[i][0]);
        steps[i][1].forEach(([label],n)=>{
          action(label,()=>{picks.push(n);show(true);persist();}).dataset.pick=n;
        });
      }else if(id===14){
        const input=node('textarea','',node('label','¿Qué resultado te haría reabrir el fallo tras una corrección?'));
        input.rows=3;input.maxLength=800;input.value=note;
        node('small','Solo en este navegador. Evita incluir datos personales.');
        const msg=node('p','');msg.setAttribute('role','status');
        input.oninput=()=>{note=input.value;msg.textContent='';persist();};
        action('Descargar mi informe en Markdown',()=>{
          if(!note.trim()){msg.textContent='Añade un criterio antes de descargar.';input.focus();return;}
          const tr=s=>BaseIA.Language?.localize(s)??s;
          const lines=[tr(trace),...steps.flatMap(([q,opts],j)=>['## '+tr(q),...opts[picks[j]].map(tr)]),'## '+tr(title),note.trim().split(/\r?\n/).map(x=>'    '+x).join('\n')];
          const url=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/markdown;charset=utf-8'}));
          const a=document.createElement('a');a.href=url;a.download='BaseAI-Anden.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
        }).dataset.report='';
      }
      if(i)action('Volver a intentarlo',()=>{picks=[];show();persist();box.querySelector('button').focus();}).dataset.restart='';
    }
    show();
  }
  return {order,attempt,read,store,draft,clearDraft,resetLocal,pilot};
})();
