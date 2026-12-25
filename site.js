{const FORM_URL='https://script.google.com/macros/s/AKfycbyRRovhOKA3R2kQ98FTeNaZpVfhGms87bZCnKnNiFMG1z3-x0gJCc3ty-sJh1DD7Zh3/exec';
const $=i=>document.getElementById(i),A=(s,r=document)=>[...r.querySelectorAll(s)];
// menu
document.addEventListener('click',e=>{if(!e.target.closest('.mn'))A('.mn').forEach(d=>d.open=false)});
// links that pick an answer in a form
new URLSearchParams(location.search).forEach((v,k)=>{const s=$(k);if(s&&s.tagName==='SELECT'&&[...s.options].some(o=>o.value===v))s.value=v});
let mem=null;try{mem=sessionStorage}catch(e){}
if($('owners-addr')&&mem){const a=mem.getItem('addr');if(a){$('owners-addr').value=a;mem.removeItem('addr')}}
// sending
const post=async o=>{const r=await fetch(FORM_URL,{method:'POST',body:new URLSearchParams(o)});const j=await r.json();if(!j.ok)throw 0};
const FAIL='That didn\'t go through. Call me at <a href="tel:+18173125142">+1 817-312-5142</a> or email <a href="mailto:john@panthercg.com">john@panthercg.com</a>.';
const src=()=>{let r='';try{r=document.referrer?new URL(document.referrer).hostname:''}catch(e){}return r===location.hostname?'':r};
// listing filters
A('.cards').forEach(g=>{const s=g.closest('section'),bs=A('.sg button',s),n=s.querySelector('.none');let f=bs.find(b=>b.getAttribute('aria-pressed')==='true').dataset.f;const t=s.querySelector('#fl-type'),m=s.querySelector('#fl-market');
const draw=()=>{let c=0;A('article',g).forEach(a=>{const ok=(!f||a.dataset.deal.includes(f))&&(!t?.value||a.dataset.type===t.value)&&(!m?.value||a.dataset.market===m.value)&&!(g.dataset.max&&c>=+g.dataset.max);a.hidden=!ok;c+=ok});n.hidden=c>0;if(!c)n.innerHTML=(f==='Sale'?'Nothing for sale I can post right now. ':'Nothing public matches that right now. ')+'<a href="/off-market/">See what\'s off-market</a> or <a href="/find-space/">tell me what you need</a>'};
bs.forEach(b=>b.onclick=()=>{f=b.dataset.f;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});if(t)t.onchange=draw;if(m)m.onchange=draw;draw()});
// home steps. Steps 1 and 2 are saved even if step 3 never happens
if($('q1')){let need='',id='';const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const own=()=>/^(Sell|Lease out)/.test(need),go=(x,f)=>{for(const q of['q1','q2','q3'])$(q).hidden=q!==x;if(f)$(f).focus({preventScroll:true})};
const base=step=>({id,step,page:'home steps',source:src(),want:need,type:$('w-type').value,city:$('w-city').value.trim(),state:step>1?$('w-state').value:''});
A('.pick button').forEach(b=>b.onclick=()=>{need=b.dataset.n;id=id||nid();$('h2q').textContent=need+' - '+(own()?'what do you have?':'what and where?');$('w-ok').textContent='';go('q2','h2q');post(base(1)).catch(()=>{})});
A('.bk').forEach(b=>b.onclick=()=>go(b.dataset.b));
$('q2').onsubmit=e=>{e.preventDefault();const st=$('w-state').value;$('w-sum').textContent=need+' / '+$('w-type').value+' / '+$('w-city').value.trim()+', '+st+(st==='Florida'?'':(st==='Texas'?'. Texas goes through our partner broker there.':". Heads up, I'm licensed in Florida only."));const u=own()?'Address and size (optional)':'Use and size (optional)';$('w-use').placeholder=u;document.querySelector('[for=w-use]').textContent=u;go('q3','h3q');post(base(2)).catch(()=>{})};
$('w-reach').oninput=()=>$('w-reach').setCustomValidity('');
$('q3').addEventListener('click',e=>{if(e.target.matches('.b')){const v=$('w-reach').value.trim();$('w-reach').setCustomValidity(!v||/^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=10?'':'Add a full phone number or an email')}});
$('q3').onsubmit=async e=>{e.preventDefault();const b=$('q3').querySelector('.b'),ok=$('w-ok'),r=$('w-reach').value.trim();b.disabled=true;ok.textContent='Sending...';
try{await post({...base(3),name:$('w-name').value.trim(),[r.includes('@')?'email':'phone']:r,msg:$('w-use').value.trim(),consent:'yes'});$('q3').reset();id='';ok.innerHTML='Got it. I\'ll get back to you myself.<br>Meanwhile, <a href="/listings/">see the listings</a> or <a href="/transactions/">closed deals</a>.'}catch(x){ok.innerHTML=FAIL}b.disabled=false}}
if($('value'))$('value').onsubmit=e=>{e.preventDefault();try{mem.setItem('addr',$('v-addr').value.trim()+', '+$('v-city').value.trim())}catch(x){}location.href='/owners/#owners-form'};
A('.fm').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const d=f.querySelector('.done'),b=f.querySelector('.b'),o={step:3,page:f.dataset.page,source:src()};new FormData(f).forEach((v,k)=>o[k]=k==='consent'?'yes':String(v).trim());
b.disabled=true;d.hidden=false;d.textContent='Sending...';try{await post(o);f.reset();d.textContent="Got it. I'll get back to you myself."}catch(x){d.innerHTML=FAIL}b.disabled=false});
}
