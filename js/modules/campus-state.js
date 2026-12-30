window.BaseIA = window.BaseIA || {};
window.BaseIA.CampusState = (() => {
  const VERSION=2, DAYS=6, PASS=80;
  const total=()=>BaseIA.programa.reduce((n,mod)=>n+mod[2].length*DAYS,0);
  const empty=()=>({version:VERSION,done:{},notes:{},grades:{},attempts:{},archive:{},retos:{},workshops:{},drafts:{}});
  const validIndex=(key,limit)=>/^(0|[1-9]\d*)$/.test(key)&&Number(key)<limit;
  function clean(raw){
    const value=empty();
    if(!raw || typeof raw!=='object' || Array.isArray(raw))return value;
    if(raw.version===VERSION && typeof raw.stockReport==='string' && /^[PF]{2}$/.test(raw.stockReport))
      value.stockReport=raw.stockReport;
    if(raw.version===VERSION){
      for(const [key,report] of Object.entries(raw.workshops||{})){
        if(validIndex(key,DAYS) && typeof report==='string' && report.length<=20000 && report.trim())
          value.workshops[key]=report;
      }
    }
    // Drafts hold only input values, never submitted work or completion flags.
    if(raw.version===VERSION){
      for(const [key,text] of Object.entries(raw.drafts||{})){
        if(!validIndex(key,DAYS)||typeof text!=='string'||text.length>12000)continue;
        try{
          const draft=JSON.parse(text);
          if([0,1,2].includes(draft.phase)&&draft.values&&typeof draft.values==='object'&&
            Object.entries(draft.values).every(([name,v])=>/^(?:qty|(?:new|free|total|[pevr])[0-3])$/.test(name)&&
              typeof v==='string'&&v.length<=(name.startsWith('r')?1200:64)))value.drafts[key]=text;
        }catch{}
      }
    }
    const sections=['notes','done','grades','attempts'];
    for(const k of sections){
      for(const [index,entry] of Object.entries(raw[k]||{})){
        const limit=k==='done'||k==='notes'?total():total()/DAYS;
        if(!validIndex(index,limit))continue;
        if(k==='notes' && typeof entry==='string')value.notes[index]=entry.slice(0,20000);
        if(k==='done' && entry===true)value.done[index]=true;
        if(k==='grades' && Number.isFinite(entry)&&entry>=0&&entry<=100)value.grades[index]=entry;
        if(k==='attempts' && Number.isInteger(entry)&&entry>=0)value.attempts[index]=Math.min(9999,entry);
      }
    }
    for(const [i,n] of Object.entries(raw.archive||{})){
      if(validIndex(i,24)&&typeof n==='string')value.archive[i]=n.slice(0,20000);
    }
    if(raw.version===VERSION){
      for(const [key,valueOfChallenge] of Object.entries(raw.retos||{})){
        if(validIndex(key,48)&&['repasar','resuelto'].includes(valueOfChallenge))value.retos[key]=valueOfChallenge;
      }
    }
    if(raw.version!==VERSION){
      // Original weeks 1–4 have been replaced. Preserve their notes as an archive.
      for(let i=0;i<24;i++){
        if(value.notes[i])value.archive[i]=value.notes[i];
        delete value.notes[i];delete value.done[i];
      }
      for(let i=0;i<4;i++){delete value.grades[i];delete value.attempts[i];}
    }
    return value;
  }
  function next(record){
    for(let i=0;i<total();i++)if(!record.done[i])return {week:Math.floor(i/DAYS),day:i%DAYS};
    return {week:total()/DAYS-1,day:DAYS-1,allDone:true};
  }
  function challenge(record,id,correct){
    if(!Number.isInteger(id)||id<0||id>=48||record.retos[id]==='resuelto')return 0;
    record.retos[id]=correct?'resuelto':'repasar';
    return correct?20:0;
  }
  function stats(record){
    const sessions=Object.keys(record.done).length;
    const totalSessions=total();
    const exams=Object.values(record.grades).filter(g=>g>=PASS).length;
    const solved=Object.values(record.retos||{}).filter(x=>x==='resuelto').length;
    const xp=100*exams+20*solved;
    const level=1+Math.floor(xp/200);
    return {solved,xp,level,sessions,totalSessions,percent:Math.round(sessions/totalSessions*100),exams,totalExams:totalSessions/DAYS,hours:sessions*2};
  }
  const hasVisibleNote=text=>typeof text==='string' && /[^\s\p{C}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(text);
  function noteReady(text,week,day){
    if(!hasVisibleNote(text))return false;
    if(week===0)return true;
    const labels=(BaseIA.enero?.[week]||BaseIA.guias?.[week]?.detail)?.lessons?.[day]?.worksheet||[];
    // Normalize only the comparison copy. The stored draft stays verbatim.
    const normalize=value=>value.normalize('NFKC')
      .replace(/[\p{Default_Ignorable_Code_Point}\u2800]/gu,'')
      .replace(/[\s\p{C}]+/gu,' ').trim();
    // Compare headings independently of list markers, emphasis and case.
    const heading=value=>normalize(value).toLowerCase()
      .replace(/^(?:[\p{P}\p{S}\p{M} ]|\p{N}+ *[\p{P}\p{S}])+/u,'');
    const keys=labels.map(heading).sort((a,b)=>b.length-a.length);
    const answers=new Set();
    for(const row of text.split(/[\r\n\u0085\u2028\u2029]/u)){
      const line=heading(row);
      const label=keys.find(key=>line.startsWith(key) &&
        /^(?:$| *[\p{P}\p{Sm}])/u.test(line.slice(key.length)));
      if(!label)continue;
      // A delimiter run or placeholder alone supplies no answer.
      const answer=line.slice(label.length).replace(/^[ \p{P}\p{Sm}\p{M}☐]+/u,'');
      if(!hasVisibleNote(answer)||answers.has(label))return false;
      answers.add(label);
    }
    return answers.size===0||answers.size===labels.length;
  }
  function complete(record,week,day){
    const id=week*DAYS+day;
    if(!Number.isInteger(week)||!Number.isInteger(day)||id<0||id>=total()||day<0||day>=DAYS)return 'Sesión incorrecta.';
    if(!hasVisibleNote(record.notes[id]))return 'Anota tu trabajo antes de completar la sesión.';
    if(!noteReady(record.notes[id],week,day))return 'Responde a cada apartado de la plantilla o escribe apuntes libres.';
    for(let d=0;d<day;d++)if(!record.done[week*DAYS+d])return 'Completa los días anteriores de esta semana.';
    if(day===DAYS-1&&!(record.grades[week]>=PASS))return 'Supera el control semanal con un mínimo del 80 %.';
    record.done[id]=true;return null;
  }
  function score(record,week,quiz,answers){
    if(quiz.length===0||answers.length!==quiz.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=quiz[i][1].length))return null;
    const correct=quiz.map((q,i)=>answers[i]===q[2]);
    const grade=Math.round(correct.filter(Boolean).length/quiz.length*100);
    record.grades[week]=Math.max(record.grades[week]??0,grade);
    record.attempts[week]=(record.attempts[week]||0)+1;
    return {grade,correct,answers};
  }
  return {VERSION,PASS,DAYS,empty,clean,next,stats,hasVisibleNote,noteReady,complete,score,challenge};
})();
