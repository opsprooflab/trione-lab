// 四頁共用：換頁、放大、卡片左右翻、以前／現在、常問、複製
{
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],P=$$('.pg').map(p=>p.id.slice(1));
const BASE=document.title;let at='';
// 換頁：網址 #p大項-子頁
function show(){let k=location.hash.slice(2);if(!P.includes(k))k=P[0];if(at===k)return;at=k;
 $$('.pg').forEach(p=>p.classList.toggle('on',p.id==='s'+k));const g=+k[0];$('.app').classList.toggle('t0',k==='0-1');dispatchEvent(new Event('resize'));
 $$('.st').forEach((s,i)=>s.classList.toggle('on',i===g));
 $$('.su a').forEach(a=>a.getAttribute('href')==='#p'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const h=$('#s'+k+' h2').textContent;$('#wh').innerHTML=nav(k);document.title=h+'｜'+BASE;
 const r=$('#s'+k+' .cs');if(r)r.scrollLeft=0;belt()}
function nav(k){const i=P.indexOf(k),L=[...document.querySelectorAll('.su a')].map(a=>a.textContent),n=(i+1)%P.length;return`<span class="sg">${P.map((p,j)=>`<a href="#p${p}" aria-label="${L[j]}" class="${j<i?'dn':j===i?'on':''}"></a>`).join('')}</span><a class="nt" href="#p${P[n]}">${n?'下一個：'+L[n]:'再用一次工具'}</a>`}
function belt(){const a=$('.su a[aria-current]');if(!a)return;const t=$('#tree').getBoundingClientRect(),b=a.getBoundingClientRect();$('#box').style.left=b.left-t.left+b.width/2-$('#box').getBoundingClientRect().width/2+'px'}
const go=d=>{location.hash='p'+P[(P.indexOf(at)+d+P.length)%P.length];show()};
$('#pv').onclick=()=>go(-1);$('#nx').onclick=()=>go(1);
addEventListener('keydown',e=>{if(e.target.matches('input,textarea,.pm'))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);if(e.key==='Escape')zoom(false)});
addEventListener('hashchange',show);addEventListener('resize',belt);
// 放大工作區
const Z=$$('.zm');function zoom(v){$('.app').classList.toggle('big',v);dispatchEvent(new Event('resize'));Z[0].hidden=v;Z[1].hidden=!v;Z[0].style.display=v?'none':'';Z[1].style.display=v?'':'none';
 try{if(v)document.documentElement.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
$('#fs').onclick=()=>zoom(true);$('#sh').onclick=()=>zoom(false);Z[1].style.display='none';
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('.app').classList.contains('big'))zoom(false)});
// 卡片左右翻的點點
$$('.cs:not(.an)').forEach(c=>{const d=c.nextElementSibling;d.innerHTML=[...c.children].map((_,i)=>`<button type="button" aria-label="第 ${i+1} 張" class="${i?'':'on'}"></button>`).join('');
 d.onclick=e=>{const i=[...d.children].indexOf(e.target);if(i>=0)c.scrollTo({left:c.children[i].offsetLeft-c.children[0].offsetLeft,behavior:'smooth'})};
 c.addEventListener('scroll',()=>{const i=Math.round(c.scrollLeft/(c.clientWidth+10));[...d.children].forEach((b,j)=>b.classList.toggle('on',i===j))},{passive:true})});
// 以前／現在
$$('.vis[data-m]').forEach(v=>{const b=[...v.querySelectorAll('.sw button')],set=m=>{v.dataset.m=m;b.forEach((x,i)=>x.setAttribute('aria-pressed',i===m))};b.forEach((x,i)=>x.onclick=()=>set(i));set(0)});
// 常問
const fq=[...($('#fq')?.children||[])],an=[...($('#an')?.children||[])],ask=n=>{fq.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));an.forEach((a,i)=>a.classList.toggle('on',i===n))};fq.forEach((b,i)=>b.onclick=()=>ask(i));ask(0);
window.copyBox=()=>{const b=$('#cp');if(b)b.onclick=async()=>{const m=$('#cpm');try{await navigator.clipboard.writeText($('#pm').textContent);m.textContent='已複製，去貼上'}catch(e){getSelection().selectAllChildren($('#pm'));m.textContent='已選取，請按複製'}}};copyBox();
show();document.fonts?.ready.then(belt);
}
