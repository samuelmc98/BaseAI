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
  return {order,attempt,read,store};
})();
