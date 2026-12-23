// 四個角色共用：盤點、聚焦、對焦示範、選一件、指令、路線
{
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],K=ROLE.k;
const D=S['r_'+K]=Object.assign({ck:[1,1,0],lv:[...ROLE.lv],w:['','','',''],t:0,d:[],b:['','','']},S['r_'+K]||{});
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pick=(l,b)=>l.forEach(x=>x.setAttribute('aria-pressed',x===b));
// 中幾個
const cb=$$('#ck button'),ck=()=>{cb.forEach((b,i)=>b.setAttribute('aria-pressed',!!D.ck[i]));const n=D.ck.filter(Boolean).length,o=$('#ckr');o.className=n?'':'ok';o.textContent=n?`中 ${n} 個：先梳理，再動手`:'很順，挑一件想做更快的'};
cb.forEach((b,i)=>b.onclick=()=>{D.ck[i]=D.ck[i]?0:1;save();ck()});ck();
// 盤點：四種傳法
const LV=['手寫、口頭','各自的電腦','已經串起來','大家看得到'],CO=['#d9261f','#e08600','#1557ff','#0a7a49'];
const lv=()=>{const m=Math.min(...D.lv),f=D.lv.indexOf(m);$('#lv').innerHTML=ROLE.st.map((s,i)=>`<button type="button" class="${m<3&&i===f?'fo':''}" style="--c:${CO[D.lv[i]]}"><span>${s}</span><span style="color:${CO[D.lv[i]]==='#e08600'?'#8a5200':CO[D.lv[i]]}">${LV[D.lv[i]]}<span class="br4">${LV.map((_,j)=>`<i class="${j<=D.lv[i]?'on':''}"></i>`).join('')}</span></span></button>`).join('');
 $('#lf').textContent=m===3?'每一步大家都看得到了，可以談自動化。':`「${ROLE.st[f]}」現在是${LV[m]}，先推到「${LV[m+1]}」。`};
$('#lv').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=[...$('#lv').children].indexOf(b);D.lv[i]=(D.lv[i]+1)%4;save();lv();$('#lv').children[i].focus()};lv();
// 一句話 → 指令
const val=()=>D.w.map((x,i)=>x.trim()||ROLE.w[i]),say=()=>{const v=val();return`「${v[0]}」這件事，${v[1]}，${v[2]}，影響${v[3]}。`};
const tb=()=>{const t=ROLE.task[D.t]||ROLE.task[0];$('#tk').innerHTML=ROLE.task.map((x,i)=>`<button type="button" aria-pressed="${x===t}"><span class="num">${i+1}</span>${x[0]}</button>`).join('');$('#th').textContent=t[0];$('#tg').textContent='要準備：'+t[1];
 $('#sy').textContent=say();$('#pm').textContent=`我的問題：${say()}\n\n請幫我「${t[0]}」。我會貼上：${t[1]}\n\n步驟：\n${t[2].map((x,i)=>`${i+1}. ${x}`).join('\n')}\n\n規則：\n- 一次只做一步，等我說「好」再繼續\n- 缺資料先問我，不要自己猜\n- 數字照原文，算出來的要附算式\n- 最後列出你不確定的地方\n\n我的角色：${ROLE.n}\n\n【把資料貼在這裡】`;$('#cpm').textContent='複製指令'};
[0,1,2,3].forEach(i=>{const x=$('#w'+i);x.placeholder='例：'+ROLE.w[i];x.value=D.w[i];x.oninput=()=>{D.w[i]=x.value;save();tb()}});
$('#tk').onclick=e=>{const b=e.target.closest('button');if(!b)return;D.t=[...$('#tk').children].indexOf(b);save();tb();$('#tk').children[D.t].focus()};tb();
// 七步
if($('#ld')){const dy=()=>{$('#ld').innerHTML=ROLE.day.map((t,i)=>`<button type="button" aria-pressed="${D.d.includes(i)}"><span class="num">${i+1}</span>${t}</button>`).join('')+`<div><span><span class="num">${D.d.length}</span><br>/ 7</span></div>`;const n=ROLE.day.findIndex((_,i)=>!D.d.includes(i));$('#td').textContent=n<0?'都做完了。回到「選一件」，挑下一件。':`${n+1}. ${ROLE.day[n]}`};
$('#ld').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=[...$('#ld').children].indexOf(b);D.d=D.d.includes(i)?D.d.filter(x=>x!==i):[...D.d,i];save();dy();$('#ld').children[i].focus()};dy()}
const tabs=(id,f)=>{const b=$$(id+' button'),g=i=>{pick(b,b[i]);f(i)};b.forEach((x,i)=>x.onclick=()=>g(i));g(0)};
if(K==='apply'){
 const I=[['餐飲','進貨單','供應商','食材','金額','已入庫'],['美容美髮','消費單','會員','服務項目','金額','已付款'],['補習班','繳費單','學生代號','課程','金額','待繳'],['物業管理','報修單','住戶代號','維修項目','估價','處理中'],['維修安裝','派工單','客戶代號','施工項目','工資','已完工'],['旅宿','訂房單','房客代號','房型','房價','已入住']];
 $('#ind').innerHTML=I.map(x=>`<button type="button">${x[0]}</button>`).join('');const b=$$('#ind button'),g=i=>{pick(b,b[i]);$('#ih').textContent=I[i][0]+'的五格';$('#ip').textContent=I[i].slice(1).join('、')};b.forEach((x,i)=>x.onclick=()=>g(i));g(0);
 const X=[['食材',18,42600],['水電',3,9800],['耗材',9,6300],['待確認',2,1450]],sum=X.reduce((a,x)=>a+x[2],0),n=X.reduce((a,x)=>a+x[1],0),nf=v=>v.toLocaleString('en-US');
 const V=[['只看重點','給沒時間的人。一個總數，一件要處理的事。',`<div><span class="num">${nf(sum)}</span>元，本週 ${n} 張單</div><div style="background:var(--k);color:#fff">要你處理：${X[3][1]} 張待確認</div>`],['看圖','給想知道錢花在哪的人。',X.map(x=>`<div>${x[0]}　${nf(x[2])}<span class="bar" style="width:${Math.max(4,x[2]/X[0][2]*100)}%"></span></div>`).join('')],['看清單','給要逐筆核對的人。',X.map((x,i)=>`<div class="row"><b>${x[0]}</b><span>${x[1]} 張</span><b>${nf(x[2])}</b><span class="tg${i===3?' w':''}">${i===3?'待確認':'已分類'}</span></div>`).join('')]];
 tabs('#vt',i=>{$('#vh').textContent=V[i][0];$('#vp').textContent=V[i][1];$('#vw').innerHTML=V[i][2]})}
if(K==='flow'){const P=[['業務','1,000','訂單量'],['採購','1,050','叫料量'],['生管','940','計畫量'],['現場','860','白板'],['倉庫','912','昨天的帳']];let ok=false;
 const d=()=>{$('#dp').className='dp'+(ok?' ok':'');$('#dp').innerHTML=P.map(x=>`<div>${x[0]}<span class="num">${ok?'912':x[1]}</span><small>${ok?'10:30 更新':x[2]}</small></div>`).join('');$('#al').textContent=ok?'還原':'對齊';$('#am').textContent=ok?'大家看同一個：已完成入庫量':'今天完成多少？五個答案';$('#ah').textContent=ok?'對焦了':'每個數字都沒錯';$('#ap').textContent=ok?'先說好看「已完成入庫量」，由倉庫更新，其他人都看這一格。':'訂單、叫料、計畫、白板、帳，本來就是不同的東西。'};$('#al').onclick=()=>{ok=!ok;d()};d()}
if(K==='earn'){const E=['包裝設計顧問','剛起步的小品牌','兩週拿到能印的包裝'];
 const f=()=>{const[a,b,c]=D.b.map((x,i)=>esc(x.trim()||E[i]));$('#fo').innerHTML=`<div><b>官網</b>${a}：讓${b}，${c}</div><div><b>追蹤頁</b>這週有多少${b}，真的${c}</div><div><b>短影片</b>「你也是${b}嗎？」15 秒看完</div><div><b>數位系統</b>${a}的下單、付款、回訪紀錄</div>`};
 [0,1,2].forEach(i=>{const x=$('#b'+i);x.placeholder=E[i];x.value=D.b[i];x.oninput=()=>{D.b[i]=x.value;save();f()}});f();
 S.c??=0;S.v??=[[4,3,2000,300],[199,300,2,40]];
 const R=[[['每月接幾件',1,20,1,'件'],['每件花幾小時',1,40,1,'小時'],['每件收多少',500,20000,500,'元'],['每月工具費',0,3000,100,'元']],[['售價',30,3000,1,'元'],['每月多少人看到',50,10000,50,'人'],['每 100 人幾個買',0,20,1,'人'],['做出來花幾小時',5,200,5,'小時']]],nf=n=>Math.round(n).toLocaleString('en-US');
 const sum=()=>{const v=S.v[S.c];$$('#cal output').forEach((o,i)=>o.textContent=nf(v[i])+' '+R[S.c][i][4]);
 if(S.c===0){const m=v[0]*v[2]-v[3],h=v[0]*v[1];$('#sl').innerHTML='一小時實際賺<small>每月 '+nf(m)+' 元，花 '+h+' 小時</small>';$('#sv').textContent=nf(m/h)+' 元';$('#ch').textContent='AI 幫你快一半的話';$('#cx').textContent=`每件變成 ${v[1]/2} 小時，一小時就是 ${nf(m/(h/2))} 元。`}
 else{const n=v[1]*v[2]/100,m=n*v[0];$('#sl').innerHTML='每月賣出<small>約 '+nf(n)+' 份，平台抽成還沒扣</small>';$('#sv').textContent=nf(m)+' 元';$('#ch').textContent='多久補回製作時間';$('#cx').textContent=m>0?`一小時用 200 元算，成本 ${nf(v[3]*200)} 元，大約 ${Math.max(1,Math.ceil(v[3]*200/m))} 個月補回。`:'沒有人買就補不回來。先確認有人要，再動手做。'}};
 tabs('#ct',i=>{S.c=i;$('#cal').innerHTML=R[i].map((r,j)=>`<label for="r${j}">${r[0]}<output></output><input type="range" id="r${j}" min="${r[1]}" max="${r[2]}" step="${r[3]}" value="${S.v[i][j]}"></label>`).join('');$$('#cal input').forEach((x,j)=>x.oninput=()=>{S.v[S.c][j]=+x.value;save();sum()});sum()})}
if(K==='learn'){
 const V=[['學生看到','下一步練什麼。短、直接，不比較別人。','<div style="background:var(--k);color:#fff">今天練這個<b style="font-size:1.4em">分數通分・3 題</b></div><div>連續練習<span class="num">12 天</span></div>'],['老師看到','誰需要先幫忙，一眼看出來。','<div class="row"><b>A01</b><span>分數通分</span><span class="tg w">卡住</span></div><div class="row"><b>A02</b><span>應用題</span><span class="tg">進步中</span></div><div class="row"><b>A03</b><span>小數</span><span class="tg">完成</span></div>'],['家長看到','這週進步什麼，回家可以怎麼陪。','<div>這週進步<b style="font-size:1.4em">通分，從錯 5 題到錯 2 題</b></div><div>回家可以問：「你怎麼找到共同的分母？」</div>']];
 tabs('#vt',i=>{$('#vh').textContent=V[i][0];$('#vp').textContent=V[i][1];$('#vw').innerHTML=V[i][2]});
 const X=d=>40+d/365*690,Y=v=>262-v/38*232,pt=(b,n)=>Array.from({length:n+1},(_,i)=>`${X(i).toFixed(1)},${Y(b**i).toFixed(1)}`).join(' ');
 const g=()=>{const d=+$('#dd').value,v=1.01**d,l=Math.min(X(d)+(d>250?-14:14),720);$('#do').textContent=d+' 天';$('#dg').textContent=v.toFixed(v<10?2:1);$('#dl').textContent=(.99**d).toFixed(2);
 $('#gr').innerHTML=`<path d="M40 262h690" stroke="#17171b" stroke-width="5"/><polyline points="${pt(1.01,365)}" fill="none" stroke="#c9c2b0" stroke-width="7"/><polyline points="${pt(1.01,d)}" fill="none" stroke="#1557ff" stroke-width="13" stroke-linecap="round"/><polyline points="${pt(.99,d)}" fill="none" stroke="#d9261f" stroke-width="7"/><circle cx="${X(d)}" cy="${Y(v)}" r="15" fill="#f2a51f" stroke="#17171b" stroke-width="6"/><text x="${l+(d>250?-30:30)}" y="${Math.max(44,Y(v)-24)}" font-size="42" font-weight="900" text-anchor="${d>250?'end':'start'}" fill="#17171b">${v.toFixed(1)} 倍</text>`};$('#dd').oninput=g;g()}
}
