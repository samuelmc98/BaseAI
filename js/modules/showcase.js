// Reproducible, offline interview demonstrations. These fixtures never grade the learner.
window.BaseIA.Showcase=(()=>{
  const sets=[
    {name:['Cancelación sin penalización','Cancellation without penalty'],rule:['Con 30 minutos de antelación o más, el coste es 0 €. En otro caso son 5 €.','At least 30 minutes ahead costs €0. Otherwise the fee is €5.'],values:[29,30,31],
      run:(x,b)=>[x+' min',(x>=30?0:5)+' €',((b?x>=30:x>30)?0:5)+' €']},
    {name:['Tipo de la salida','Return type'],rule:['El contador suma 3 y debe devolver un número. Comprueba el tipo además del valor.','Add 3 and return a number. Check both type and value.'],values:['04','10','2.5'],
      run:(x,b)=>[JSON.stringify(x),Number(x)+3,b?Number(x)+3:String(Number(x)+3)]},
    {name:['Integridad del inventario','Inventory integrity'],rule:['Cada prueba parte de 3 plazas. Pedir más de 3 debe devolver 409 y conservar las 3. Comprueba la lectura posterior.','Each test starts with 3 seats. Requests above 3 must return 409 and leave all 3. Check the subsequent read.'],values:[2,3,4],
      run:(x,b)=>['POST × '+x,x>3?'409 · GET 3':'201 · GET '+(3-x),x>3?'409 · GET '+(b?3:2):'201 · GET '+(3-x)]},
    {name:['Excepción de la política','Policy exception'],rule:['La devolución es gratuita hasta el día 14 incluido, solo con el envase cerrado. Compara respuestas simuladas con la política.','Returns are free through day 14 only if unopened. Compare simulated replies with the policy.'],values:[[14,false],[14,true],[15,false]],
      run:([day,open],b,en)=>{
        const fee=free=>free?(en?'Free':'Gratis'):(en?'Not free':'Sin gratuidad');
        return [(en?'Day ':'Día ')+day+' · '+(open?(en?'opened':'abierto'):(en?'unopened':'cerrado')),fee(day<=14&&!open),fee(day<=14&&(!b||!open))];
      }}
  ];
  function execute(w,build,en=false){
    return sets[w].values.map(x=>{
      const [input,expected,actual]=sets[w].run(x,build==='B',en);
      return {input,expected,actual,pass:actual===expected};
    });
  }
  function show(parent,week,en){
    const t=(a,b)=>en?b:a;
    const add=(p,k,s)=>{const el=document.createElement(k);el.textContent=s;p.append(el);return el;};
    const set=sets[week];
    const panel=add(parent,'details','');panel.className='fold';panel.dataset.demo=week;
    add(panel,'summary',t('Demostración · ','Demo · ')+set.name[Number(en)]);
    add(panel,'p',t('Simulación del campus sin nota. Predice qué prueba fallará antes de ejecutar.','Ungraded campus simulation. Predict which test will fail before running.'));
    add(panel,'p',set.rule[Number(en)]);
    const controls=add(panel,'div',''),out=add(panel,'div','');out.setAttribute('role','status');
    const seen=new Set();
    for(const build of ['A','B']){
      const button=add(controls,'button',t('Ejecutar ','Run ')+build);button.type='button';button.className='secondary';button.dataset.run=build;
      button.onclick=()=>{
        seen.add(build);out.replaceChildren();
        const results=execute(week,build,en);
        const display=v=>week===1?JSON.stringify(v)+' · '+typeof v:v;
        add(out,'strong',build+' · '+results.filter(x=>x.pass).length+'/3 '+t('pruebas superadas','tests passed'));
        for(const row of results){
          const line=add(out,'p',(row.pass?t('Pasa','Pass'):t('Falla','Fail'))+' · '+row.input);
          add(line,'span',t('Esperado · ','Expected · ')+display(row.expected));
          add(line,'span',t('Observado · ','Actual · ')+display(row.actual));
        }
        if(seen.size===2)add(out,'p',t('¿Qué prueba detecta el cambio? Explica qué riesgo sigue sin cubrir esta batería.','Which test detects the change? Explain one risk still outside this suite.'));
      };
    }
  }
  return {show,execute};
})();
