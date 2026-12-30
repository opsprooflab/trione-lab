/* 行業短片：右下小海報 → 點開全螢幕播放 */
(()=>{const g=document.getElementById('go');if(!g)return;const k=(location.pathname.match(/\/(apply|flow|earn|learn)(\.html)?$/)||[,'index'])[1],X=k==='index';
const T={apply:14,flow:16,earn:14,learn:14,index:58}[k],N={apply:'svc',flow:'mfg',earn:'new',learn:'edu',index:'svc'}[k];
document.head.insertAdjacentHTML('beforeend',`<style>
.fm{position:fixed;z-index:6;padding:0;border:3px solid #fff;border-radius:12px;overflow:hidden;background:#17171b;box-shadow:0 6px 18px #0006;cursor:pointer}
.fm img{width:100%;height:100%;object-fit:cover;object-position:50% 62%;display:block}
.fm i{position:absolute;left:50%;top:40%;height:46%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;background:#06c755;display:grid;place-items:center;box-shadow:0 0 0 0 #06c75599;animation:fmp 1.8s infinite}
.fm i::before{content:"";border-left:11px solid #fff;border-top:7px solid #0000;border-bottom:7px solid #0000;margin-left:4px}
.fm b{position:absolute;left:0;right:0;bottom:0;background:#17171bd9;color:#fff;font:800 12px/16px Inter,sans-serif;text-align:center}
@keyframes fmp{70%{box-shadow:0 0 0 14px #06c75500}100%{box-shadow:0 0 0 0 #06c75500}}
.fv{position:fixed;inset:0;z-index:99;background:#0b0b0df2;display:none;place-items:center;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom))}
.fv.on{display:grid}
.fv .bx{display:flex;flex-direction:column;align-items:center;gap:10px}
.fv video{height:min(calc(100dvh - 84px),calc((100vw - 20px)*16/9));aspect-ratio:9/16;object-fit:contain;border-radius:16px;background:#000}
.fv.w video{width:min(calc(100vw - 20px),calc((100dvh - 84px)*16/9));height:auto;aspect-ratio:16/9}
.fv .rw{display:flex;gap:8px;justify-content:center}
.fv a{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border-radius:99px;font-weight:900;font-size:16px;white-space:nowrap;background:#fff;color:#17171b}
.fv a.l{background:#06c755;color:#06210f}
.fv .x{position:absolute;right:12px;top:max(12px,env(safe-area-inset-top));width:46px;height:46px;border-radius:50%;background:#fff;color:#17171b;font:900 22px/46px Inter,sans-serif;text-align:center;z-index:2}
@media(orientation:landscape) and (max-height:500px){.fv .bx{flex-direction:row;gap:22px}.fv video{height:calc(100dvh - 20px)}.fv.w video{width:calc((100dvh - 20px)*16/9);max-width:calc(100vw - 210px)}.fv .rw{flex-direction:column}}
</style>`);
const b=document.createElement('button');b.type='button';b.className='fm';b.setAttribute('aria-label','看短片，'+T+' 秒');b.innerHTML=`<img src="film-${k}.webp" alt=""><i></i><b>${T} 秒</b>`;document.body.append(b);
const v=document.createElement('div');v.className='fv'+(X?' w':'');v.setAttribute('role','dialog');v.setAttribute('aria-label','短片');v.innerHTML=`<button type="button" class="x" aria-label="關閉">✕</button><div class="bx"><video playsinline controls preload="none" poster="film-${k}.webp" src="film-${k}.mp4"></video><div class="rw"><a href="https://fuying-finance.github.io/try.html#${N}" target="_blank" rel="noopener">免費試 →</a><a class="l" href="https://line.me/R/ti/p/%40146lkrfy" target="_blank" rel="noopener">LINE 問我</a></div></div>`;document.body.append(v);
const m=v.querySelector('video'),shut=()=>{m.pause();v.classList.remove('on');b.focus()};
b.onclick=()=>{v.classList.add('on');m.currentTime=0;const p=m.play();p&&p.catch(()=>{});v.querySelector('.x').focus()};
v.querySelector('.x').onclick=shut;v.onclick=e=>{if(e.target===v)shut()};addEventListener('keydown',e=>{if(e.key==='Escape'&&v.classList.contains('on'))shut()});
const put=()=>{const P=innerHeight>innerWidth;g.style.width=g.style.left=g.style.translate='';let r=g.getBoundingClientRect(),h=r.height,w=h*(P?1.3:1.7);
if(P){g.style.width=(r.width-w-12)+'px';if(k==='earn'){g.style.left=r.left+'px';g.style.translate='0 0'}else g.style.justifySelf=g.style.alignSelf='start'}else g.style.alignSelf=''
if(X&&!P){r=document.querySelector('.bk').getBoundingClientRect();h=Math.min(h,r.height);w=h*1.7;let x=r.left-w-22,y=r.bottom-h;
// 放不下就移到書的上面，不蓋「文章」。用最長的那一句量，換行業時才不會跳來跳去
const A=document.querySelector('.ar'),s=document.querySelector('#rs');if(A&&s){const o=s.textContent;s.textContent='接起來，馬上看到幾號出貨';const e=A.getBoundingClientRect().right;s.textContent=o;if(e+24>x){h=Math.min(h,64);w=h*1.7;x=r.right-w;y=r.top-h-12}}
b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;return}
b.style.cssText=`left:${P?r.right-w:r.right+16}px;top:${r.top}px;width:${w}px;height:${h}px`};
put();addEventListener('resize',put);document.fonts&&document.fonts.ready.then(put);setTimeout(put,600)})();
