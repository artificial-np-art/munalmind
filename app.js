const menu=document.querySelector('.menu'),nav=document.querySelector('.links');if(menu&&nav){menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
function num(id){return Number(document.getElementById(id)?.value||0)}
const emiBtn=document.getElementById('emi-calc');if(emiBtn)emiBtn.addEventListener('click',()=>{let p=num('loan'),annual=num('rate'),months=num('months'),r=annual/1200;let emi=r===0?p/months:p*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);document.getElementById('emi-result').textContent=months>0&&p>0?'Monthly instalment: NPR '+emi.toLocaleString('en-IN',{maximumFractionDigits:2}):'Enter a valid loan amount and tenure.'});
const fvBtn=document.getElementById('fv-calc');if(fvBtn)fvBtn.addEventListener('click',()=>{let p=num('principal'),r=num('return')/100,n=num('years');let fv=p*Math.pow(1+r,n);document.getElementById('fv-result').textContent=n>=0&&p>=0?'Future value: '+fv.toLocaleString('en-IN',{maximumFractionDigits:2}):'Enter valid values.'});
const quiz=document.getElementById('quiz-submit');if(quiz)quiz.addEventListener('click',()=>{let score=0;document.querySelectorAll('.question').forEach(q=>{let chosen=q.querySelector('input:checked');if(chosen&&chosen.value==='correct')score++});document.getElementById('quiz-result').textContent=`You scored ${score} out of ${document.querySelectorAll('.question').length}. Review the explanations and try again.`});


/* Shared visitor counter. Configure after creating a CounterAPI v2 workspace and API key. */
(async function visitorCounter(){
  const nodes=[...document.querySelectorAll('[data-visitor-count]')]; if(!nodes.length)return;
  const cfg=window.MUNAL_CONFIG||{};
  if(!cfg.counterWorkspace||!cfg.counterToken){nodes.forEach(n=>n.textContent='Setup pending');return;}
  try{
    const url=`https://api.counterapi.dev/v2/${encodeURIComponent(cfg.counterWorkspace)}/munal-mind-visits/up`;
    const r=await fetch(url,{headers:{Authorization:`Bearer ${cfg.counterToken}`}});
    if(!r.ok)throw new Error('counter unavailable'); const data=await r.json();
    const value=data?.data?.up_count??data?.data?.count??data?.value??data?.count;
    if(value===undefined)throw new Error('counter response missing'); nodes.forEach(n=>n.textContent=Number(value).toLocaleString());
  }catch(e){nodes.forEach(n=>n.textContent='—');}
})();

/* Giscus uses GitHub Discussions; values are supplied after repository setup. */
(function comments(){
  const host=document.querySelector('[data-comments]'); if(!host)return;
  const cfg=window.MUNAL_CONFIG||{};
  if(!cfg.giscusRepo||!cfg.giscusRepoId||!cfg.giscusCategory||!cfg.giscusCategoryId)return;
  const script=document.createElement('script'); script.src='https://giscus.app/client.js';
  script.setAttribute('data-repo',cfg.giscusRepo); script.setAttribute('data-repo-id',cfg.giscusRepoId);
  script.setAttribute('data-category',cfg.giscusCategory); script.setAttribute('data-category-id',cfg.giscusCategoryId);
  script.setAttribute('data-mapping','pathname'); script.setAttribute('data-strict','0');
  script.setAttribute('data-reactions-enabled','1'); script.setAttribute('data-emit-metadata','0');
  script.setAttribute('data-input-position','top'); script.setAttribute('data-theme','light');
  script.setAttribute('data-lang','en'); script.crossOrigin='anonymous'; script.async=true; host.appendChild(script);
  const note=document.querySelector('[data-comments-setup]'); if(note)note.remove();
})();
