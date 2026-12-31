window.BaseIA = window.BaseIA || {};
window.BaseIA.CampusState = (() => {
  const VERSION=2, DAYS=6, PASS=80;
  const total=()=>BaseIA.programa.reduce((n,mod)=>n+mod[2].length*DAYS,0);
  const empty=()=>({version:VERSION,done:{},notes:{},grades:{},attempts:{},archive:{},retos:{},workshops:{},drafts:{},noteModes:{},evidence:{},evidenceArchive:{}});
  const validIndex=(key,limit)=>/^(0|[1-9]\d*)$/.test(key)&&Number(key)<limit;
  function clean(raw){
    const value=empty();
    if(!raw || typeof raw!=='object' || Array.isArray(raw))return value;
    if(raw.version===VERSION && typeof raw.stockReport==='string' && /^[PF]{2}$/.test(raw.stockReport))
      value.stockReport=raw.stockReport;
    if(raw.version===VERSION && BaseIA.Limites?.decode(raw.limitReview))value.limitReview=raw.limitReview;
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
    // Persist the provenance of a worksheet separately from its editable text.
    if(raw.version===VERSION){
      for(const [key,mode] of Object.entries(raw.noteModes||{})){
        if(validIndex(key,total()) && Number(key)>=DAYS && ['template','free'].includes(mode))
          value.noteModes[key]=mode;
      }
    }
    // Structured evidence is optional for historical v2 records. Validate the
    // versioned attempt, not a claimed grade or completion flag.
    if(raw.version===VERSION && raw.evidence && typeof raw.evidence==='object' && !Array.isArray(raw.evidence)){
      for(const [key,entry] of Object.entries(raw.evidence)){
        if(validIndex(key,48)&&(BaseIA.Semana1Retos?.decode(Number(key),entry)||BaseIA.Evidence?.decode(Number(key),entry)))value.evidence[key]=entry;
      }
    }
    // The original string is retained verbatim; archived evidence is never graded as a new challenge.
    if(raw.version===VERSION && raw.evidenceArchive && typeof raw.evidenceArchive==='object' && !Array.isArray(raw.evidenceArchive)){
      for(const [key,entry] of Object.entries(raw.evidenceArchive))if(/^[0-5]:[0-9]{1,3}$/.test(key)&&typeof entry==='string'&&entry.length<=250000)value.evidenceArchive[key]=entry;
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
  function archiveEvidence(record,id,raw){
    if(!Number.isInteger(id)||id<0||id>5||typeof raw!=='string'||raw.length>250000)return false;
    const archive=record.evidenceArchive||=(Object.create(null));
    const keys=Object.keys(archive).filter(k=>k.startsWith(id+':'));
    if(keys.some(k=>archive[k]===raw))return true;
    for(let i=0;i<1000;i++)if(!Object.hasOwn(archive,id+':'+i)){archive[id+':'+i]=raw;return true;}
    return false;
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
  function demonstrated(record,id){
    if(!record||!Number.isInteger(id)||id<0||id>=total())return false;
    const raw=record.evidence?.[id];
    if(BaseIA.Semana1Retos?.decode(id,raw))return !!BaseIA.Semana1Retos.demonstrated(id,raw);
    if(BaseIA.Evidence?.ids.includes(id))return !!BaseIA.Evidence.demonstrated?.(id,raw);
    if(id===1&&BaseIA.Limites){
      const attempt=BaseIA.Limites.decode(record.limitReview);
      const first=attempt?.first;
      const g=first&&BaseIA.Limites.grade(first);
      return !!(g?.pass&&!first.assisted&&!g.assisted);
    }
    return false;
  }
  function sessionState(record,id){
    if(demonstrated(record,id))return 'Competencia demostrada';
    if(record?.done?.[id])return 'Recorrida';
    return 'Pendiente';
  }
  function stats(record){
    const sessions=Object.keys(record.done).length;
    const totalSessions=total();
    let demonstratedCount=0;
    for(let i=0;i<totalSessions;i++)if(demonstrated(record,i))demonstratedCount++;
    const exams=Object.values(record.grades).filter(g=>g>=PASS).length;
    const solved=Object.values(record.retos||{}).filter(x=>x==='resuelto').length;
    const xp=100*exams+20*solved;
    const level=1+Math.floor(xp/200);
    return {solved,xp,level,sessions,demonstrated:demonstratedCount,totalSessions,percent:Math.round(sessions/totalSessions*100),exams,totalExams:totalSessions/DAYS,hours:sessions*2};
  }
  const hasVisibleNote=text=>typeof text==='string' && /[^\s\p{C}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(text);
  function noteReady(text,week,day,mode){
    if(!hasVisibleNote(text))return false;
    if(week===0||mode==='free')return true;
    const labels=(BaseIA.enero?.[week]||BaseIA.guias?.[week]?.detail)?.lessons?.[day]?.worksheet||[];
    // Normalize only the comparison copy. The stored draft stays verbatim.
    const normalize=value=>value.normalize('NFKC')
      .replace(/[\p{Default_Ignorable_Code_Point}\u2800]/gu,'')
      .replace(/[\s\p{C}]+/gu,' ').trim();
    // Match the identities of the lesson's headings, not a list of possible
    // bullets, prefixes, numbering styles or Markdown decorations. The text
    // before a known heading is never counted as an answer.
    const keys=labels.map(label=>normalize(label).toLowerCase()).sort((a,b)=>b.length-a.length);
    const aliases=new Map(labels.map(label=>[normalize(BaseIA.Language?.english(label)??label).toLowerCase(),normalize(label).toLowerCase()]));
    const headings=[...new Set([...keys,...aliases.keys()])];
    const answers=new Set();
    for(const row of text.split(/[\r\n\u0085\u2028\u2029]/u)){
      const line=normalize(row).toLowerCase();
      let match=null;
      for(const key of headings){
        const at=line.indexOf(key);
        if(at<0 || (at>0 && /[\p{L}\p{N}]/u.test(line[at-1])))continue;
        // In legacy notes, only a standalone heading or a decorative/list
        // prefix is a worksheet field. Prose mentioning a label is not.
        const prefix=line.slice(0,at).trim();
        if(mode!=='template'&&prefix&&!/^[\p{P}\p{S}\p{M} ]*(?:[\p{L}\p{N}]+ *[\p{P}\p{S}][\p{P}\p{S}\p{M} ]*)?$/u.test(prefix))continue;
        const tail=line.slice(at+key.length);
        if(!/^(?:$| *[\p{P}\p{Sm}])/u.test(tail))continue;
        if(!match||at<match.at||(at===match.at&&key.length>match.key.length))match={at,key,tail};
      }
      if(!match)continue;
      // A delimiter run or placeholder alone supplies no answer.
      match.key=aliases.get(match.key)??match.key;
      const answer=match.tail.replace(/^[ \p{P}\p{Sm}\p{M}☐]+/u,'');
      // Structured evidence needs a letter or number; all symbol-only
      // markers (including any Unicode empty checkbox) are insufficient.
      if(!/[\p{L}\p{N}]/u.test(answer)||answers.has(match.key))return false;
      answers.add(match.key);
    }
    // A selected worksheet never falls back to free notes, even if every
    // label has been deleted or altered. Unclassified legacy notes remain valid only
    // when they contain no recognizable worksheet heading at all.
    return mode==='template'?keys.length>0&&answers.size===keys.length:
      answers.size===0||answers.size===keys.length;
  }
  function complete(record,week,day){
    const id=week*DAYS+day;
    if(!Number.isInteger(week)||!Number.isInteger(day)||id<0||id>=total()||day<0||day>=DAYS)return 'Sesión incorrecta.';
    if(!hasVisibleNote(record.notes[id]))return 'Anota tu trabajo antes de completar la sesión.';
    if(!noteReady(record.notes[id],week,day,record.noteModes?.[id]))return 'Responde con texto o un número en cada apartado de la plantilla, o elige apuntes libres.';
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
  return {VERSION,archiveEvidence,PASS,DAYS,empty,clean,next,demonstrated,sessionState,stats,hasVisibleNote,noteReady,complete,score,challenge};
})();
