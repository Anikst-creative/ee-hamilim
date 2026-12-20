/* אי המילים – משחק משפטים (אב טיפוס, רק באי של תותי) */
(function(){
const STORIES=[
 {t:'תּוּתִי נוֹסַעַת לַטִּירָה',cover:2,s:['תּוּתִי אוֹרֶזֶת תַּרְמִיל.','תּוּתִי נוֹסַעַת בָּרַכֶּבֶת.','מֵהַחַלּוֹן תּוּתִי רוֹאָה תַּיִשׁ.','בַּדֶּרֶךְ תּוּתִי אוֹכֶלֶת תַּפּוּחַ.','תּוּתִי מַגִּיעָה לַטִּירָה.']},
 {t:'תּוּתִי בַּטִּירָה',cover:10,s:['לַטִּירָה יֵשׁ דֶּלֶת גְּדוֹלָה.','תּוּתִי פּוֹתַחַת אֶת הַדֶּלֶת.','בִּפְנִים יֵשׁ מֶלֶךְ עִם כֶּתֶר.','הַמֶּלֶךְ שָׂמֵחַ לִרְאוֹת אֶת תּוּתִי.','הַמֶּלֶךְ נוֹתֵן לְתוּתִי מַתָּנָה.']},
 {t:'יוֹם הוּלֶּדֶת לְסָבְתָא',cover:15,s:['לְסָבְתָא שֶׁל תּוּתִי יֵשׁ יוֹם הוּלֶּדֶת.','תּוּתִי כּוֹתֶבֶת לְסָבְתָא מִכְתָּב.','תּוּתִי עוֹטֶפֶת מַתָּנָה עִם סֶרֶט.','תּוּתִי מְתוֹפֶפֶת בַּתּוֹף.','בַּמַּתָּנָה יֵשׁ טַבַּעַת.']},
 {t:'תּוּתִי בַּצּוֹלֶלֶת',cover:18,s:['תּוּתִי נִכְנֶסֶת לַצּוֹלֶלֶת.','הַצּוֹלֶלֶת יוֹרֶדֶת לְמַטָּה.','תּוּתִי רוֹאָה תְּמָנוּן.','תּוּתִי רוֹאָה גַּם לִוְיָתָן.','הַצּוֹלֶלֶת חוֹזֶרֶת, וְתוּתִי אוֹמֶרֶת לְהִתְרָאוֹת.']}
];
const pad=n=>String(n).padStart(2,'0');
const IMG=i=>'tt/story/s'+pad(i)+'.jpg', VOX=i=>'tt/vo/sent/s'+pad(i)+'.mp3';
const REC_MS=6500;

const css=`
#games .g.gbook{display:none}
#start.tuti #games .g.gbook{display:flex}
#start.tuti .games{grid-template-columns:repeat(4,minmax(0,1fr))}
#book{position:fixed;inset:0;z-index:60;background:#FFF4E0;display:none;flex-direction:column;align-items:center;font-family:"Rubik","Varela Round",sans-serif;direction:rtl;overflow:hidden;touch-action:manipulation}
#book.on{display:flex}
#book .bt{width:100%;display:flex;align-items:center;justify-content:space-between;padding:12px 18px;box-sizing:border-box}
#book .bt button{border:0;background:#fff;border-radius:18px;padding:8px 16px;font:inherit;font-size:18px;color:#4a3b2a;box-shadow:0 3px 0 rgba(80,50,10,.12)}
#book .bt h2{margin:0;font-size:24px;color:#4a3b2a}
#shelf{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,300px));gap:22px;align-content:center;justify-content:center;padding:10px}
#shelf button{border:0;background:#fff;border-radius:20px;padding:10px 10px 12px;font:inherit;font-size:21px;color:#4a3b2a;box-shadow:0 6px 0 rgba(80,50,10,.12);cursor:pointer}
#shelf img{width:100%;border-radius:12px;display:block;aspect-ratio:4/3;object-fit:cover}
#shelf .st{display:block;font-size:22px;font-weight:500;margin:2px 0 8px}
#shelf button{position:relative;transition:transform .2s,box-shadow .2s}
#shelf button.sel{transform:scale(1.05);box-shadow:0 0 0 5px #FFB648,0 9px 0 rgba(80,50,10,.14)}
#shelf button.sel::after{content:'פותחים ▸';position:absolute;bottom:18px;left:50%;transform:translateX(-50%);background:#FFB648;color:#4a2a00;border-radius:16px;padding:6px 16px;font-size:19px;box-shadow:0 4px 0 rgba(120,70,0,.25)}
#shelf .done{color:#3a9a4a;font-size:15px;display:block}
#stage{flex:1;width:100%;display:none;align-items:center;justify-content:center;perspective:2200px;padding:0 16px 10px;box-sizing:border-box}
#stage.on{display:flex}
.bookbox{position:relative;width:min(94vw,calc((100dvh - 210px)*1.62));aspect-ratio:1.62/1}
.page{position:absolute;inset:0;background:#fffdf7;border-radius:14px 6px 6px 14px;box-shadow:0 10px 30px rgba(80,50,10,.18), inset -16px 0 18px -14px rgba(80,50,10,.35);display:flex;flex-direction:row;align-items:center;gap:2%;padding:2.2% 2.2% 2.2% 1.5%;box-sizing:border-box;transform-origin:right center;backface-visibility:hidden;will-change:transform}
.page img{width:58%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;display:block;flex:none;align-self:center}
.page .txt{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:clamp(24px,4.4vh,42px);line-height:1.45;color:#3b2c1c;padding:4px;font-weight:500}
.page .txt.reading{color:#c2410c}
.page .pn{position:absolute;bottom:6px;left:14px;font-size:14px;color:#b9a789}
.flip{animation:flipNext .9s cubic-bezier(.45,.05,.3,1) forwards;z-index:5}
@keyframes flipNext{0%{transform:rotateY(0)}100%{transform:rotateY(178deg);box-shadow:none}}
.under{z-index:1}
#ctrl{display:none;gap:18px;align-items:center;justify-content:center;padding:0 0 16px}
#ctrl.on{display:flex}
#ctrl button{width:72px;height:72px;border-radius:50%;border:0;background:#fff;box-shadow:0 5px 0 rgba(80,50,10,.15);display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
#ctrl button img{width:54%;height:54%;object-fit:contain}
#ctrl button:disabled{opacity:.35}
#ctrl #bRec.live{background:#ff6b6b;animation:pulse 1s infinite}
@keyframes pulse{50%{transform:scale(1.08)}}
#ctrl .ring{position:relative}
#ctrl #bRec svg{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);transform:rotate(-90deg)}
#bookMsg{min-height:30px;font-size:20px;color:#7a5c38;text-align:center;padding:0 10px 6px}
#bookEnd{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,244,224,.96);z-index:20;text-align:center}
#bookEnd.on{display:flex}
#bookEnd img{height:42vh}
#bookEnd .box{background:#fff;border-radius:24px;padding:16px 26px;font-size:26px;color:#4a3b2a;box-shadow:0 6px 0 rgba(80,50,10,.12);margin:10px}
#bookEnd button{border:0;border-radius:20px;padding:12px 24px;font:inherit;font-size:22px;margin:6px;background:#FFB648;color:#4a2a00;box-shadow:0 5px 0 rgba(120,70,0,.25)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const book=document.createElement('div');book.id='book';
book.innerHTML=`<div class="bt"><button id="bkBack">חזרה</button><h2 id="bkTitle">תרגול משפטים</h2><span style="width:80px"></span></div>
<div id="shelf"></div>
<div id="stage"><div class="bookbox" id="bbox"></div></div>
<div id="bookMsg"></div>
<div id="ctrl"><button id="bListen" aria-label="להקשיב"><img src="ui/speaker.png" alt=""></button><button id="bRec" aria-label="להקליט"><img src="ui/mic.png" alt=""></button><button id="bNo" aria-label="שוב"><img src="ui/no.png" alt=""></button><button id="bOk" aria-label="נכון"><img src="ui/ok.png" alt=""></button></div>
<div id="bookEnd"><img src="tt/mon/p_cheer.png" alt=""><div class="box" id="endTxt">כל הכבוד! סיימת את הסיפור!</div><div><button id="endPlay">לשמוע את הסיפור שלי</button><button id="endShelf">לספר הבא</button></div></div>`;
document.body.appendChild(book);
const $b=id=>document.getElementById(id);

// --- card on Tuti start screen
function addCard(){
 const g=document.getElementById('games');if(!g||document.getElementById('sentCard'))return;
 const b=document.createElement('button');b.className='g gbook';b.id='sentCard';b.type='button';
 b.innerHTML='<span class="gi"><img src="ic/book.png" alt=""></span>משפטים';
 g.appendChild(b);b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();openShelf()},true);
}
const CARDHTML='<span class="gi"><img src="ic/book.png" alt=""></span>משפטים';
function fixCard(){const c=document.getElementById('sentCard');if(c&&c.innerHTML!==CARDHTML)c.innerHTML=CARDHTML}
function markStart(){fixCard();const s=document.getElementById('start');if(!s)return;const h=(document.getElementById('sndS')||{}).textContent||'';const tut=h.includes('ט')&&h.includes('ת');s.classList.toggle('tuti',tut)}
addCard();
new MutationObserver(markStart).observe(document.getElementById('start')||document.body,{attributes:true,attributeFilter:['class']});
setInterval(markStart,400);new MutationObserver(fixCard).observe(document.getElementById('games')||document.body,{subtree:true,childList:true,attributes:true});

// --- audio helpers
function sfx(n){try{const a=new Audio('sfx/'+n+'.mp3');a.volume=.8;a.play().catch(()=>{})}catch(e){}}
let AU=null;
function stopAudio(){try{if(AU){AU.onended=null;AU.pause()}}catch(e){}AU=null}
function playSrc(src,done){stopAudio();const a=new Audio(src);a.setAttribute('playsinline','');AU=a;a.onended=()=>{if(AU===a){AU=null;done&&done()}};a.onerror=()=>{done&&done()};a.play().catch(()=>{done&&done()})}

// --- recording
let MICS=null;const RECS={};
async function mic(){if(MICS&&MICS.getAudioTracks().some(t=>t.readyState==='live'))return MICS;try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}MICS=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});return MICS}
function relMicS(){try{MICS&&MICS.getTracks().forEach(t=>t.stop())}catch(e){}MICS=null;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}}
let recStop=null;
function record(idx,done){
 const btn=$b('bRec');let chunks=[],rec=null,finished=false;
 const fin=()=>{if(finished)return;finished=true;recStop=null;btn.classList.remove('live');try{if(rec&&rec.state!=='inactive')rec.stop();else done(null)}catch(e){done(null)}};
 recStop=fin;
 mic().then(s=>{if(finished){return}const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));rec=new MediaRecorder(s,mt?{mimeType:mt}:undefined);
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{relMicS();if(!chunks.length){done(null);return}const b=new Blob(chunks,{type:rec.mimeType||'audio/mp4'});if(RECS[idx])URL.revokeObjectURL(RECS[idx]);RECS[idx]=URL.createObjectURL(b);done(RECS[idx])};
  rec.start();btn.classList.add('live');sfx('tap');msg('עכשיו תורך! תגידו את המשפט');setTimeout(fin,REC_MS)
 }).catch(()=>{msg('אין גישה למיקרופון');finished=true;recStop=null;done(null)});
}

// --- state
let story=-1,page=0,busy=false,done=JSON.parse(localStorage.getItem('sentDone')||'{}');
function msg(t){$b('bookMsg').textContent=t||''}
function setBtns(o){['bListen','bRec','bNo','bOk'].forEach(k=>{$b(k).disabled=!o[k]})}
function openShelf(){stopAudio();story=-1;book.classList.add('on');$b('bkTitle').textContent='תרגול משפטים';$b('shelf').style.display='grid';$b('stage').classList.remove('on');$b('ctrl').classList.remove('on');$b('bookEnd').classList.remove('on');msg('תרגול משפטים – איזה ספר תרצו לקרוא?');
 $b('shelf').innerHTML=STORIES.map((S,i)=>`<button data-i="${i}"><span class="st">${S.t}</span><img src="${IMG(S.cover)}" alt="">${done[i]?'<span class="done">✓ קראת</span>':''}</button>`).join('');
 let sel=-1;const btns=[...$b('shelf').querySelectorAll('button')];
 const hl=i=>btns.forEach((b,k)=>b.classList.toggle('sel',k===i));
 const sayTitle=(i,cb)=>{hl(i);playSrc('tt/vo/sent/title'+(i+1)+'.mp3',cb)};
 setTimeout(()=>{if(story<0&&sel<0&&book.classList.contains('on'))playSrc('tt/vo/sent/intro.mp3')},300);
 btns.forEach(b=>{const i=+b.dataset.i;b.onclick=()=>{if(sel===i){openStory(i);return}sel=i;stopAudio();sayTitle(i);msg('לוחצים שוב כדי לפתוח את הספר')}});
 // preload first pages
 STORIES.forEach((S,i)=>{const a=new Audio();a.preload='auto';a.src='tt/vo/sent/title'+(i+1)+'.mp3'});
}
function closeBook(){stopAudio();if(recStop)recStop();relMicS();book.classList.remove('on')}
$b('bkBack').onclick=()=>{if(story>=0&&!$b('bookEnd').classList.contains('on'))openShelf();else closeBook()};
function pageEl(i){const n=story*5+i+1;const d=document.createElement('div');d.className='page';d.innerHTML=`<img src="${IMG(n)}" alt=""><div class="txt">${STORIES[story].s[i]}</div><div class="pn">${i+1}/5</div>`;return d}
function openStory(i){story=i;page=0;$b('bkTitle').textContent=STORIES[i].t;$b('shelf').style.display='none';$b('stage').classList.add('on');$b('ctrl').classList.add('on');
 for(let k=0;k<5;k++){const im=new Image();im.src=IMG(i*5+k+1);const a=new Audio();a.preload='auto';a.src=VOX(i*5+k+1)}
 const box=$b('bbox');box.innerHTML='';box.appendChild(pageEl(0));startPage()}
function curPage(){const ps=$b('bbox').querySelectorAll('.page');return ps[ps.length-1]}
function startPage(){busy=true;setBtns({});msg('מקשיבים...');const t=curPage().querySelector('.txt');t.classList.add('reading');
 playSrc(VOX(story*5+page+1),()=>{t.classList.remove('reading');setTimeout(()=>doRecord(),250)})}
function doRecord(){setBtns({bRec:true});record(story*5+page,url=>{if(!url){msg('לא שמענו – לוחצים על המיקרופון ומנסים שוב');setBtns({bListen:true,bRec:true});busy=false;return}
  msg('שומעים את עצמך...');setBtns({});playSrc(url,()=>{msg('איך היה? ✓ ממשיכים · ✗ מנסים שוב');setBtns({bListen:true,bRec:true,bNo:true,bOk:true});busy=false})})}
$b('bListen').onclick=()=>{if(recStop)return;setBtns({});const t=curPage().querySelector('.txt');t.classList.add('reading');playSrc(VOX(story*5+page+1),()=>{t.classList.remove('reading');setBtns({bListen:true,bRec:true,bNo:!!RECS[story*5+page],bOk:!!RECS[story*5+page]})})};
$b('bRec').onclick=()=>{if(recStop){recStop();return}stopAudio();doRecord()};
$b('bNo').onclick=()=>{stopAudio();startPage()};
$b('bOk').onclick=()=>{stopAudio();sfx('ok');nextPage()};
function flipTo(nextIdx,cb){const box=$b('bbox');const cur=curPage();const nx=pageEl(nextIdx);nx.classList.add('under');box.insertBefore(nx,cur);
 sfx('whoosh');
 cur.classList.add('flip');setTimeout(()=>{cur.remove();nx.classList.remove('under');cb&&cb()},900)}
function nextPage(){if(page<4){setBtns({});flipTo(page+1,()=>{page++;startPage()})}else endStory()}
function endStory(){done[story]=1;localStorage.setItem('sentDone',JSON.stringify(done));setBtns({});msg('');$b('bookEnd').classList.add('on');$b('endTxt').textContent='כל הכבוד! קראת את כל הסיפור!';sfx('fanfare');}
$b('endShelf').onclick=()=>{$b('bookEnd').classList.remove('on');openShelf()};
$b('endPlay').onclick=()=>{$b('bookEnd').classList.remove('on');const box=$b('bbox');box.innerHTML='';page=0;box.appendChild(pageEl(0));msg('הסיפור שלך!');
 const step=()=>{const u=RECS[story*5+page];const go=()=>{if(page<4){flipTo(page+1,()=>{page++;step()})}else{msg('');$b('bookEnd').classList.add('on');$b('endTxt').textContent='איזה סיפור יפה סיפרת!'}};
  if(u)playSrc(u,()=>setTimeout(go,400));else playSrc(VOX(story*5+page+1),()=>setTimeout(go,400))};step()};
window.__SENT={openShelf,STORIES};
})();
