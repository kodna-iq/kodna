/* تجربة البالون: نفس الفرقعة قبل الألواح وبعدها، والصوت محسوب بالمتصفح (بدون ملفات صوت) */
(()=>{
'use strict';
const root=document.getElementById('try');if(!root)return;
const L={
ar:{cta:'🎈 جرّب الفرق بالصوت',eye:'جرّب بنفسك',h:'فرقع البالون واسمع الفرق',d:'نفس البالون مرتين: مرة والقاعة فارغة، ومرة بعد الألواح. حرّك النسبة واسمع الصدى شلون يقصر.',b:'قبل',a:'بعد',s:'ثانية',tap:'اضغط البالون',q:'شكد نقلل الصدى؟',both:'اسمع الاثنين ورا بعض',stop:'وقّف',n:'خلي الصوت متوسط، وسماعات الأذن توضح الفرق أكثر. المثال قاعة كبيرة فارغة صداها 2.8 ثانية، والصوت محسوب بالكمبيوتر. نسبة مكانك تطلع بعد القياس.'},
en:{cta:'🎈 Hear the difference',eye:'Try it yourself',h:'Pop the balloon and hear the difference',d:'The same balloon twice: once in the empty hall, once with the panels up. Move the slider and hear the echo get shorter.',b:'Before',a:'After',s:'seconds',tap:'Tap the balloon',q:'How much less echo?',both:'Play one after the other',stop:'Stop',n:'Keep the volume moderate; headphones make the difference clearer. The example is a large empty hall with a 2.8-second echo, and the sound is computed. The figure for your space comes after we measure it.'},
ku:{cta:'🎈 گوێ لە جیاوازییەکە بگرە',eye:'خۆت تاقی بکەرەوە',h:'باڵۆنەکە بتەقێنە و گوێ لە جیاوازییەکە بگرە',d:'هەمان باڵۆن دوو جار: جارێک لە هۆڵی چۆڵدا، جارێک دوای پانێڵەکان. ڕێژەکە بجووڵێنە و گوێ بگرە دەنگدانەوەکە چۆن کورت دەبێتەوە.',b:'پێش',a:'دوای',s:'چرکە',tap:'دەست لە باڵۆنەکە بدە',q:'دەنگدانەوە چەند کەم بکەینەوە؟',both:'یەک لە دوای یەک گوێ بگرە',stop:'وەستان',n:'با دەنگەکە مامناوەند بێت، هێدفۆن جیاوازییەکە ڕوونتر دەکات. نموونەکە هۆڵێکی گەورەی چۆڵە کە دەنگدانەوەکەی 2.8 چرکەیە، و دەنگەکە بە کۆمپیوتەر دروستکراوە. ڕێژەی شوێنی تۆ دوای پێوان دەردەکەوێت.'},
zh:{cta:'🎈 听听差别',eye:'亲自试听',h:'戳破气球，听出差别',d:'同一个气球戳两次：一次在空旷大厅，一次在装好吸音板之后。拖动滑块，听回声如何变短。',b:'之前',a:'之后',s:'秒',tap:'点一下气球',q:'回声减少多少？',both:'依次播放两次',stop:'停止',n:'请把音量调到适中，戴耳机差别更明显。示例是回声 2.8 秒的空旷大厅，声音由电脑计算生成。您场地的数值需测量后确定。'},
es:{cta:'🎈 Escucha la diferencia',eye:'Pruébalo tú mismo',h:'Explota el globo y escucha la diferencia',d:'El mismo globo dos veces: una con el salón vacío y otra con los paneles puestos. Mueve el control y escucha cómo se acorta el eco.',b:'Antes',a:'Después',s:'segundos',tap:'Toca el globo',q:'¿Cuánto eco quitamos?',both:'Escuchar uno tras otro',stop:'Parar',n:'Pon el volumen a nivel medio; con auriculares se nota más. El ejemplo es un salón grande y vacío con 2,8 segundos de eco, y el sonido está calculado por ordenador. La cifra de tu espacio sale después de medirlo.'},
ru:{cta:'🎈 Услышать разницу',eye:'Попробуйте сами',h:'Лопните шарик и услышьте разницу',d:'Один и тот же шарик дважды: в пустом зале и после установки панелей. Двигайте ползунок и слушайте, как эхо становится короче.',b:'До',a:'После',s:'сек',tap:'Нажмите на шарик',q:'Насколько уменьшить эхо?',both:'Прослушать подряд',stop:'Стоп',n:'Поставьте среднюю громкость; в наушниках разница заметнее. Пример: большой пустой зал с эхом 2,8 секунды, звук рассчитан на компьютере. Показатель для вашего помещения определим после замера.'}};

const css=document.createElement('style');css.textContent=`
#try{padding:56px 20px 30px;position:relative;z-index:1}
.tb{max-width:1140px;margin:0 auto;border:1px solid rgba(0,229,255,.35);border-radius:22px;padding:34px 32px 28px;background:linear-gradient(180deg,rgba(0,229,255,.07),rgba(0,229,255,.015))}
.tb-eye{display:inline-block;font-size:13px;color:var(--accent);border:1px solid rgba(0,229,255,.3);border-radius:999px;padding:6px 16px;margin-bottom:14px}
.tb h2{font-size:clamp(24px,3.6vw,38px);line-height:1.3;font-weight:800;margin:0 0 8px}
.tb-d{color:#a3abba;font-size:16.5px;line-height:1.85;max-width:720px;margin:0 0 24px}
.tb-two{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.tb-c{border:1px solid var(--border2);border-radius:18px;background:var(--card);padding:18px 20px 16px;min-width:0;transition:border-color .2s}
.tb-c.on{border-color:var(--c)}
.tb-c.b{--c:#ff7a6b}.tb-c.a{--c:#00e5ff}
.tb-t{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:34px}
.tb-t b{font-size:20px;font-weight:800;color:var(--c)}
.tb-t i{font-style:normal;font-weight:800;font-size:17px;color:#04121a;background:var(--c);border-radius:99px;padding:3px 14px}
.tb-p{display:block;position:relative;width:100%;height:210px;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0;border-radius:14px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.tb-p:focus-visible,.tb-both:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.tb-p canvas{position:absolute;inset:0;width:100%;height:100%}
.tb-p svg{position:absolute;left:50%;top:8px;width:112px;height:158px;margin-left:-56px;overflow:visible;transform-origin:50% 88%;animation:tbf 3.6s ease-in-out infinite}
.tb-c.a .tb-p svg{animation-delay:-1.8s}
.tb-p:hover svg{filter:brightness(1.12)}
.tb-p span{position:absolute;bottom:2px;left:0;right:0;font-size:14.5px;color:#a3abba;transition:opacity .15s}
.tb-c.on .tb-p span{opacity:0}
.tb-c.on .tb-p svg{animation:none;visibility:hidden}
.tb-c.up .tb-p svg{animation:tbu .5s cubic-bezier(.2,1.4,.4,1)}
@keyframes tbf{50%{transform:translateY(-6px) rotate(1.5deg)}}
@keyframes tbu{from{transform:scale(.15)}}
.tb-n{display:flex;align-items:baseline;justify-content:center;gap:8px;margin:4px 0 10px;font-size:16px;color:#a3abba}
.tb-n strong{font-size:44px;line-height:1;font-weight:900;color:var(--text);font-variant-numeric:tabular-nums;min-width:2.1ch;text-align:center}
.tb-g{display:block;width:100%;height:64px}
.tb-x{padding-right:4.5%;display:flex;justify-content:space-between;font-size:12px;color:#8a93a3;margin-top:4px;font-variant-numeric:tabular-nums}
.tb-s{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px 16px;margin-top:22px}
.tb-s label{font-size:18px;font-weight:700}
.tb-s output{font-size:30px;font-weight:900;color:var(--accent);line-height:1}
.tb-s input{grid-column:1/-1;-webkit-appearance:none;appearance:none;width:100%;height:34px;background:none;margin:0;cursor:pointer}
.tb-s input::-webkit-slider-runnable-track{height:10px;border-radius:9px;background:linear-gradient(to var(--e),var(--accent) var(--p),#262c3d var(--p))}
.tb-s input::-moz-range-track{height:10px;border-radius:9px;background:linear-gradient(to var(--e),var(--accent) var(--p),#262c3d var(--p))}
.tb-s input::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-10px;border-radius:50%;background:#fff;border:5px solid var(--accent)}
.tb-s input::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:5px solid var(--accent)}
.tb-s input:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:9px}
.tb-f{display:flex;align-items:center;gap:22px;margin-top:18px}
.tb-both{flex:none;border:0;border-radius:12px;background:var(--accent);color:#04121a;font:inherit;font-weight:800;font-size:16px;padding:14px 26px;cursor:pointer}
.tb-both:hover{filter:brightness(1.1)}
.tb-f p{margin:0;color:#8a93a3;font-size:13.5px;line-height:1.8}
@media(max-width:700px){#try{padding:40px 16px 14px}.tb{padding:24px 14px 20px}.tb-two{gap:10px}.tb-c{padding:12px 10px}.tb-t b{font-size:18px}.tb-t i{font-size:15px;padding:2px 10px}.tb-p{height:176px}.tb-p svg{width:88px;height:124px;margin-left:-44px}.tb-p span{font-size:13px}.tb-n{font-size:14px;gap:5px}.tb-n strong{font-size:34px}.tb-g{height:52px}.tb-f{flex-direction:column;align-items:stretch;gap:14px}.tb-both{width:100%}}
@media(prefers-reduced-motion:reduce){.tb-p svg,.tb-c.up .tb-p svg{animation:none!important}}`;
document.head.appendChild(css);

const bal=(c,d,k)=>`<svg viewBox="0 0 112 158" aria-hidden="true"><defs><radialGradient id="tb${k}" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".16" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs><path d="M56 122c-3 10 5 14 1 24-1 4-3 7-1 11" fill="none" stroke="#8a93a3" stroke-width="1.6"/><path d="M56 4c29 0 48 22 48 52 0 31-26 56-48 60C34 112 8 87 8 56 8 26 27 4 56 4z" fill="url(#tb${k})"/><path d="M56 114l-8 10h16z" fill="${d}"/></svg>`;
const card=(k,c,d)=>`<div class="tb-c ${k}"><div class="tb-t"><b></b>${k==='a'?'<i dir="ltr"></i>':''}</div><button type="button" class="tb-p"><canvas aria-hidden="true"></canvas>${bal(c,d,k)}<span></span></button><div class="tb-n"><strong></strong><em style="font-style:normal"></em></div><canvas class="tb-g" aria-hidden="true"></canvas><div class="tb-x" dir="ltr" aria-hidden="true"><u style="text-decoration:none">0</u><u style="text-decoration:none">1</u><u style="text-decoration:none">2</u><u style="text-decoration:none">3</u></div></div>`;
root.innerHTML=`<div class="tb"><span class="tb-eye"></span><h2></h2><p class="tb-d"></p><div class="tb-two">${card('b','#ff8a7a','#b3271a')}${card('a','#3fe9ff','#006f9c')}</div><div class="tb-s"><label for="tbr"></label><output for="tbr" dir="ltr"></output><input id="tbr" type="range" min="10" max="60" step="5" value="45"></div><div class="tb-f"><button type="button" class="tb-both"></button><p></p></div></div>`;
const q=s=>root.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cta=document.querySelector('[data-try-cta]');
const C={b:q('.tb-c.b'),a:q('.tb-c.a')},R=q('#tbr'),both=q('.tb-both');

/* ===== الحساب: مدة الصدى لكل تردد (125 إلى 8000 هرتز) والامتصاص يزيد ويه الترددات العالية مثل الألواح الحقيقية ===== */
const RT=2.8,HZ=[125,250,500,1000,2000,4000,8000],T0=[2.54,2.83,2.93,2.83,2.64,2.15,1.47],AB=[.15,.4,.75,.9,.95,.95,.95],LV=[.53,.78,.91,.92,.79,.54,.31],SPAN=3.2;
const mid=T=>(T[2]+T[3]+T[4])/3,after=p=>{const f=c=>T0.map((t,i)=>1/(1/t+c*AB[i]));let lo=0,hi=20;for(let i=0;i<40;i++){const m=(lo+hi)/2;mid(f(m))/mid(T0)>1-p?lo=m:hi=m}return f(lo)};
const pct=()=>+R.value,secs=k=>k==='b'?RT:RT*(1-pct()/100);

/* ===== الصوت: فرقعة + ذيل ضوضاء ينزل 60 ديسيبل خلال مدة الصدى ===== */
const SR=44100,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext,AC=window.AudioContext||window.webkitAudioContext;let noise=null,click=null;
const make=T=>{const len=Math.round((SPAN+.25)*SR),o=new OAC(2,len,SR),at=.012;
 if(!noise){noise=[1,2].map(z=>{let s=z*7919;const b=o.createBuffer(1,len,SR),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(s=s*16807%2147483647)/1073741823.5-1;return b});
  click=o.createBuffer(1,400,SR);const d=click.getChannelData(0);for(let i=0;i<400;i++)d[i]=.8*Math.exp(-i/38)*Math.cos(i*.23)*Math.min(1,(400-i)/60)}
 const m=o.createChannelMerger(2);m.connect(o.destination);
 noise.forEach((b,ch)=>{const s=o.createBufferSource();s.buffer=b;HZ.forEach((f,i)=>{const w=o.createBiquadFilter(),w2=o.createBiquadFilter(),g=o.createGain(),v=LV[i]*1.7;for(const e of[w,w2]){e.type='bandpass';e.frequency.value=f;e.Q.value=1.1}g.gain.setValueAtTime(0,0);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.008);g.gain.exponentialRampToValueAtTime(v*1e-5,at+.008+T[i]*100/60);s.connect(w);w.connect(w2);w2.connect(g);g.connect(m,0,ch)});s.start(0);
  const k=o.createBufferSource();k.buffer=click;k.connect(m,0,ch);k.start(at-.004)});
 return new Promise((ok,no)=>{o.oncomplete=e=>ok(e.renderedBuffer);const r=o.startRendering();r&&r.catch&&r.catch(no)})};
const buf={},env={};let ver=0;
const envOf=b=>{const d=b.getChannelData(0),e=b.getChannelData(1),n=64,w=SPAN*SR/n,o=[];for(let i=0;i<n;i++){let s=1e-12;for(let j=i*w|0;j<((i+1)*w|0);j++)s+=d[j]*d[j]+e[j]*e[j];o.push(10*Math.log10(s))}return o};
const need=k=>buf[k]||(buf[k]=make(k==='b'?T0:after(pct()/100)).then(b=>{env[k]=envOf(b);draw(k);return b}));
let ctx=null,cur=null,seq=0,queue=0;
const stop=()=>{seq++;clearTimeout(queue);if(cur){const{s,g,k}=cur,t=ctx.currentTime;g.gain.setValueAtTime(1,t);g.gain.linearRampToValueAtTime(0,t+.03);try{s.stop(t+.04)}catch(e){}cur=null;rest(k)}lab(false)};
const rest=k=>{const c=C[k];c.classList.remove('on');c.classList.add('up');setTimeout(()=>c.classList.remove('up'),520);num(k);rings(k,-1);draw(k)};
const play=async(k,then,last)=>{stop();const my=seq;
 try{if(!ctx){ctx=new AC();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}}if(ctx.state!=='running')await ctx.resume();const b=await need(k);if(my!==seq)return;
  const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.connect(g);g.connect(ctx.destination);const t0=ctx.currentTime+.02;s.start(t0);cur={s,g,k,t0,T:secs(k),then};if(then||last)lab(true);C[k].classList.remove('up');C[k].classList.add('on');requestAnimationFrame(tick)}catch(e){lab(false)}};
const tick=()=>{if(!cur)return;const{k,t0,T,then}=cur,t=Math.max(0,ctx.currentTime-t0);
 if(t>=T+.12){const n=then;cur=null;rest(k);if(!n)lab(false);else{const my=seq;queue=setTimeout(()=>{if(my===seq)n()},450)}return}
 C[k].querySelector('strong').textContent=Math.min(t,T).toFixed(1);if(!calm)rings(k,t,T);draw(k,t);requestAnimationFrame(tick)};
const lab=on=>{both.dataset.on=on?1:'';both.textContent=on?'■ '+tx().stop:'▶ '+tx().both};

/* ===== الرسم ===== */
const fit=c=>{const r=Math.min(3,devicePixelRatio||1),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);return[x,w,h,r]};
const COL={b:'255,122,107',a:'0,229,255'};
const rings=(k,t,T)=>{const[x,w,h,r]=fit(C[k].querySelector('.tb-p canvas'));if(t<0)return;const cx=w/2,cy=h*.36,mx=Math.hypot(w,h)*.55;x.lineWidth=2.5*r;
 for(let i=0;i<=t/.16;i++){const e=i*.16,a=t-e,lv=Math.pow(1-Math.min(1,e/T),1.4),rad=(10+a*210)*r;if(rad>mx||lv<.02)continue;x.strokeStyle=`rgba(${COL[k]},${(.75*lv*(1-rad/mx)).toFixed(3)})`;x.beginPath();x.arc(cx,cy,rad,0,7);x.stroke()}
 if(t<.7){x.fillStyle=k==='b'?'#ff8a7a':'#3fe9ff';x.globalAlpha=Math.max(0,1-t/.7);for(let i=0;i<14;i++){const g=i*2.399,v=(90+i%5*42)*r,s=(3+i%4*2)*r,px=cx+Math.cos(g)*v*(1-Math.exp(-t*7)),py=cy+Math.sin(g)*v*(1-Math.exp(-t*7))+170*r*t*t;x.save();x.translate(px,py);x.rotate(g+t*9);x.beginPath();x.moveTo(-s,-s*.5);x.quadraticCurveTo(0,-s*1.4,s*1.3,0);x.quadraticCurveTo(0,s*.5,-s,-s*.5);x.fill();x.restore()}x.globalAlpha=1}};
const draw=(k,t)=>{if(!env[k])return;const[x,w,h,r]=fit(C[k].querySelector('.tb-g')),j=w/r<240?2:1,lo=a=>j<2?a:a.filter((_,i)=>i%2<1).map((v,i)=>(v+a[2*i+1])/2),e=lo(env[k]),n=e.length,top=Math.max(...lo(env.b||env[k])),bw=w/n,ht=v=>Math.max(0,(v-top+60)/60)*h;
 if(k==='a'&&env.b){x.fillStyle='rgba(255,122,107,.2)';lo(env.b).forEach((v,i)=>{const y=ht(v);x.fillRect(i*bw,h-y,bw*.72,y)})}
 e.forEach((v,i)=>{const y=ht(v),past=t!==undefined&&(i+.5)/n*SPAN<=t;x.fillStyle=`rgba(${COL[k]},${t===undefined?.85:past?1:.32})`;x.fillRect(i*bw,h-y,bw*.72,y)});
 if(t!==undefined){x.fillStyle='#fff';x.fillRect(Math.min(1,t/SPAN)*w-1,0,2,h)}};

/* ===== الواجهة ===== */
const tx=()=>L[document.documentElement.lang]||L.ar,num=k=>{C[k].querySelector('strong').textContent=secs(k).toFixed(1)};
const nums=()=>{const p=pct();q('.tb-s output').textContent=p+'%';C.a.querySelector('i').textContent='−'+p+'%';R.style.setProperty('--p',(p-10)/50*100+'%');R.setAttribute('aria-valuetext',p+'%');for(const k in C)if(!cur||cur.k!==k)num(k)};
const words=()=>{const t=tx();q('.tb-eye').textContent=t.eye;q('h2').textContent=t.h;q('.tb-d').textContent=t.d;q('.tb-s label').textContent=t.q;q('.tb-f p').textContent=t.n;if(cta)cta.textContent=t.cta;
 for(const k in C){C[k].querySelector('b').textContent=t[k];C[k].querySelector('em').textContent=t.s;C[k].querySelector('.tb-p span').textContent=t.tap;C[k].querySelector('.tb-p').setAttribute('aria-label',t[k]+': '+t.tap)}
 R.style.setProperty('--e',document.documentElement.dir==='rtl'?'left':'right');lab(both.dataset.on==='1')};
for(const k in C)C[k].querySelector('.tb-p').onclick=()=>play(k);
both.onclick=()=>both.dataset.on==='1'?stop():play('b',()=>play('a',null,true));
let tm=0;R.oninput=()=>{if(cur&&cur.k==='a')stop();nums();clearTimeout(tm);tm=setTimeout(fresh,60)};
const fresh=()=>{clearTimeout(tm);if(fresh.p===pct())return;fresh.p=pct();const v=++ver;const m=make(after(pct()/100)).then(b=>{if(v===ver){env.a=envOf(b);if(!cur||cur.k!=='a')draw('a')}return b});buf.a=m};
R.onchange=()=>{fresh();play('a')};
new MutationObserver(words).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur)stop()});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{for(const k in C)draw(k)},120)});
words();nums();fresh.p=pct();need('b').then(()=>need('a')).catch(()=>{});
})();
