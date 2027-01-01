(() => {
  'use strict';
  // Static, local artwork. Only the marked group moves, once per learner action.
  const ink='#0b1830';
  const colors=['#62edc0','#bea5ff','#ffbf62','#6ddafa'];
  const badges=[
    '<path d="M12 5H5v14h6M8 9h3M8 12h2"/><circle cx="15" cy="13" r="4"/><path d="m18 16 3 3"/>',
    '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
    '<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M6 11h12M9 7h6M9 14h.1M15 14h.1M8 18l-3 3m11-3 3 3"/>',
    '<path d="M5 21h14M8 21l2-11h4l2 11M8 10h8M9 10V6l3-3 3 3v4M2 5l4 2m12 0 4-2M9 16l6-3"/>'
  ];
  function badge(w){
    if(!badges[w])return '';
    return `<svg class="topic-mark" aria-hidden="true" focusable="false" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="${colors[w]}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="24" height="24" rx="7" fill="${ink}" stroke="none"/>${badges[w]}</svg>`;
  }
  const scenes=[
    `<g transform="rotate(-9 115 68)">
      <rect x="72" y="21" width="90" height="95" rx="7" fill="#227366"/>
      <rect x="77" y="17" width="84" height="94" rx="6" fill="#dcfff3"/>
      <rect x="97" y="12" width="42" height="12" rx="5" fill="#32be95"/>
      <path d="M89 36h48m-48 7h28" stroke="#286057" stroke-width="4"/>
      <path d="M102 57h42m-42 14h34m-34 14h45m-45 14h30" stroke="#84beb5" stroke-width="4"/>
      <path d="m87 56 3 3 6-7m-9 19 3 3 6-7m-9 18 3 3 6-7" stroke="#14745c" stroke-width="3" fill="none"/>
    </g>
    <g class="trace-motion"><path d="m164 81 30 25" stroke="#20455c" stroke-width="15" stroke-linecap="round"/>
      <path d="m173 88 22 18" stroke="#ffb562" stroke-width="11" stroke-linecap="round"/>
      <circle cx="147" cy="64" r="27" fill="#124b55" stroke="#091d37" stroke-width="9"/>
      <circle cx="147" cy="64" r="27" fill="none" stroke="#62edc0" stroke-width="5"/>
      <path d="m135 64 8 8 16-18" fill="none" stroke="#ccfff0" stroke-width="5"/>
    </g>`,
    `<path d="M54 93h135l25 16H28z" fill="#6458a6"/><path d="M28 109h186v5H28z" fill="#392f71"/>
    <rect x="65" y="21" rx="7" width="122" height="75" fill="#9580df"/>
    <rect x="70" y="26" width="112" height="63" rx="4" fill="#101932"/>
    <path d="M80 34h94" stroke="#584788" stroke-width="2"/>
    <path d="M82 34h3m3 0h3m3 0h3" stroke="#ffcf88" stroke-width="3"/>
    <path d="m97 47-13 12 13 12m21-24 13 12-13 12m-5-28-11 32" stroke="#c6a9ff" stroke-width="4" fill="none"/>
    <path d="M142 49h30m-30 10h19m-19 10h25" stroke="#897bd3" stroke-width="4"/>
    <path class="trace-motion" d="M142 49h30" stroke="#6bffca" stroke-width="5"/>
    <path d="M77 101h94" stroke="#c6a9ff" stroke-width="4"/>
    <rect x="35" y="66" width="21" height="29" rx="4" fill="#a896ef"/><path d="M35 72H25v14h10" stroke="#a896ef" stroke-width="4" fill="none"/>`,
    `<circle cx="181" cy="37" r="21" fill="#ffcc72"/>
    <path d="M0 81 39 47l27 21 21-18 17 10 38-35 45 42 21-15 32 19v27H0Z" fill="#42426c"/>
    <path d="M0 93h240v27H0z" fill="#162745"/>
    <path d="M0 97h240m-240 9h240" stroke="#a2bdd8" stroke-width="2"/>
    <g class="trace-motion"><path d="M-25 46h174q14 0 25 12l21 23q5 9-9 9H-25Z" fill="#fff1d2"/>
      <path d="M-25 75h214l6 7H-25Z" fill="#ef824f"/>
      <path d="M148 52h11q6 0 13 8l9 10h-33Z" fill="#233750"/>
      <path d="M-10 62h26m5 0h26m5 0h26m30 0h27" stroke="#274965" stroke-width="14"/>
      <path d="M87 90V52h14v38" fill="#b7633a"/><path d="M94 55v14" stroke="#223353" stroke-width="8"/>
      <path d="M9 92h25m91 0h24" stroke="#101c33" stroke-width="8"/></g>
    <path d="M0 112h240" stroke="#ffcd75" stroke-width="3" stroke-dasharray="14 5"/>`,
    `<path d="M0 78q34 9 75 0t84 0 81 0v42H0z" fill="#145681"/>
    <path d="M0 96q36-10 71 0t72 0 97 0v24H0z" fill="#20779b"/>
    <path d="M10 108h40m23-17h39m-47 13h20m106-13h30" stroke="#63d6ec" stroke-width="2"/>
    <path d="M105 120l20-19 21-9 26-9 34 12 34 25Z" fill="#13243f"/>
    <path class="trace-motion" d="M163 35 15 13v59z" fill="#ffe393" fill-opacity=".72"/>
    <path d="M145 96l9-52h20l9 52Z" fill="#e1faff"/>
    <path d="M151 62l24-10 2 11-28 11zm-4 23 32-12 2 11-35 12Z" fill="#ee755b"/>
    <path d="M145 45h38m-19-30v9" stroke="#72dcfc" stroke-width="4"/>
    <path d="M153 43V28h22v15Z" fill="#fff0a0"/><path d="M148 28l16-10 16 10Z" fill="#fc8971"/>
    <path d="M164 31v10m0 44v11" stroke="#153149" stroke-width="5"/>`
  ];
  function scene(w){
    if(!scenes[w])return '';
    return `<svg aria-hidden="true" focusable="false" class="topic-art" viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="120" fill="${ink}"/><circle cx="155" cy="104" r="108" fill="${colors[w]}" opacity=".09"/><circle cx="155" cy="104" r="87" fill="${colors[w]}" opacity=".07"/><path d="M25 42h6m-3-3v6m169-29h6m-3-3v6M215 66h10m-5-5v10M53 51h2" stroke="${colors[w]}" stroke-width="2"/>${scenes[w]}</svg>`;
  }
  let pending;
  function loadSteps(){
    if(BaseIA.StepData)return Promise.resolve(BaseIA.StepData);
    if(pending)return pending;
    const script=document.createElement('script');
    script.src='js/modules/visual-steps.js?v=it028';
    pending=new Promise((resolve,reject)=>{
      script.onload=()=>BaseIA.StepData?.length===24?resolve(BaseIA.StepData):reject();
      script.onerror=()=>reject();
    }).catch(error=>{pending=null;script.remove();throw error;});
    document.head.append(script);
    return pending;
  }
  if(!window.customElements)return;
  class StudyTrace extends HTMLElement{
    connectedCallback(){
      if(this.panel)return;
      this.idNumber=Number(this.dataset.lesson);
      if(!Number.isInteger(this.idNumber)||this.idNumber<0||this.idNumber>=24)return;
      this.week=Math.floor(this.idNumber/6);
      this.pos=0;
      this.innerHTML=`<details class="visual-trace"><summary>${badge(this.week)}<span></span></summary>
        <div class="trace-main" hidden>
          ${scene(this.week)}
          <div class="trace-content">
            <strong></strong>
            <ol><li></li><li></li><li></li></ol>
            <p aria-live="polite" aria-atomic="true"></p>
          </div>
        </div>
        <div class="trace-actions" hidden><button type="button"></button><button type="button"></button></div>
        <p class="trace-status" role="status" hidden></p>
      </details>`;
      this.panel=this.querySelector('details');
      this.main=this.querySelector('.trace-main');
      this.actions=this.querySelector('.trace-actions');
      this.notice=this.querySelector('.trace-status');
      this.cells=[...this.querySelectorAll('li')];
      [this.prev,this.next]=this.querySelectorAll('button');
      this.prev.onclick=()=>{if(this.pos>0){this.pos--;this.render();if(!this.pos)this.next.focus();}};
      this.next.onclick=()=>{this.pos=(this.pos+1)%3;this.render();};
      this.panel.ontoggle=async()=>{
        if(!this.panel.open||this.steps||this.busy)return;
        this.busy=true;
        this.render();
        try{this.steps=(await loadSteps())[this.idNumber];}
        catch{this.steps=null;}
        finally{this.busy=false;this.render();}
      };
      this.render();
    }
    static get observedAttributes(){return ['lang'];}
    attributeChangedCallback(){if(this.panel)this.render();}
    render(){
      const en=document.documentElement.lang==='en';
      const t=pair=>pair[Number(en)];
      this.querySelector('summary span').textContent=t(['Ejemplo visual · 3 pasos','Visual example · 3 steps']);
      this.main.hidden=this.actions.hidden=!this.steps;
      this.notice.hidden=!!this.steps||!this.panel.open;
      if(!this.steps){
        this.notice.textContent=this.busy?t(['Cargando…','Loading…']):t(['Cierra y abre el ejemplo para reintentar.','Close and reopen the example to retry.']);
        return;
      }
      const i=this.pos;
      this.panel.dataset.frame=i;
      this.querySelector('strong').textContent=t(this.steps.title);
      this.cells.forEach((cell,j)=>{
        cell.textContent=j<=i?t(this.steps.values[j]):'…';
        if(i===j)cell.setAttribute('aria-current','step');
        else cell.removeAttribute('aria-current');
      });
      this.querySelector('.trace-content p').textContent=(i+1)+' / 3 · '+t(this.steps.values[i])+' — '+t(this.steps.notes[i]);
      this.prev.disabled=i===0;
      this.prev.textContent=t(['Anterior','Previous']);
      this.next.textContent=i===2?t(['Repetir','Replay']):t(['Siguiente paso','Next step']);
    }
  }
  customElements.define('study-trace',StudyTrace);
  // One observer for the campus. Updating the language preserves the active step.
  new MutationObserver(()=>{
    for(const trace of document.querySelectorAll('study-trace'))trace.lang=document.documentElement.lang;
  }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.BaseIA.Visuals={badge,scene};
})();
