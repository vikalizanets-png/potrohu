{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),now=()=>Date.now();
const key=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return d};
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;
const pick=a=>a[Math.random()*a.length|0];

/* назва, потрібні сили 0–2, частина дня, мікрокроки */
const LIB=[
['Випити води',0,1,['Взяти склянку або пляшку','Зробити три ковтки']],
['Послухати улюблену пісню',0,0,['Знайти пісню','Заплющити очі й просто слухати']],
['Впустити світло',0,1,['Підійти до вікна','Відсунути штору','Пів хвилини подивитися надвір']],
['Вмитися',0,1,['Дійти до ванної','Увімкнути теплу воду','Вмитися']],
['Почистити зуби',0,3,['Взяти щітку','Почистити хоча б пів хвилини']],
['Загорнутися в теплий плед',0,3,['Взяти плед','Загорнутися й опустити плечі']],
['Розслабити плечі',0,2,['Підняти плечі до вух','Повільно опустити','Ще двічі']],
['З\'їсти щось просте',0,2,['Обрати найлегше: банан, хліб, йогурт','З\'їсти кілька шматочків']],
['Прийняти призначені ліки',0,1,['Взяти ліки й воду','Прийняти, як призначив лікар']],
['Надіслати комусь смайлик',0,2,['Обрати людину, з якою безпечно','Надіслати без пояснень']],
['Помити голову',1,2,['Дійти до ванної','Увімкнути теплу воду','Намочити волосся','Нанести шампунь і змити','Загорнутися в рушник']],
['Прийняти теплий душ',1,3,['Покласти поруч рушник','Увімкнути теплу воду','Постояти під нею хвилину','Помитися, якщо є сили']],
['Перевдягнутися в чисте',1,1,['Обрати найзручніше','Перевдягнутися']],
['Застелити ліжко',1,1,['Струсити ковдру','Накрити ліжко, рівно не обов\'язково']],
['Вийти надвір на 5 хвилин',1,2,['Взутися','Вийти за двері','Помітити три кольори навколо']],
['Помити одну тарілку',1,2,['Увімкнути воду','Помити одну річ і зупинитися']],
['Прибрати один куточок',1,2,['Обрати місце розміром з долоню','Прибрати п\'ять речей']],
['Зробити теплий чай',1,3,['Поставити чайник','Обрати чашку, яка подобається','Випити повільно']],
['Потягнутися',1,1,['Підняти руки вгору','Нахилитися вбік, потім в інший','Покрутити головою']],
['Написати другові',1,2,['Відкрити чат','Написати: «Привіт, згадую про тебе»','Надіслати']],
['Лягти без телефона',1,3,['Покласти телефон подалі','Вимкнути світло','Десять повільних видихів']],
['Приготувати просту їжу',2,2,['Обрати страву на 10 хвилин','Дістати продукти','Приготувати','Поїсти сидячи']],
['Прогулятися 15 хвилин',2,2,['Одягтися за погодою','Вийти й обрати напрямок','Йти сім хвилин','Повернутися']],
['Запустити прання',2,1,['Зібрати одяг','Завантажити машину','Поставити нагадування розвісити']],
['Розібрати одну відкладену справу',2,2,['Записати, що саме треба','Обрати найменшу частину','Працювати над нею 10 хвилин']],
['Записатися до лікаря чи психолога',2,1,['Знайти номер або сайт','Записати, що сказати','Подзвонити або надіслати запит']],
['Зателефонувати близькій людині',2,3,['Обрати людину','Подзвонити хоча б на 5 хвилин']],
['Зробити щось руками',2,3,['Обрати: малюнок, глина, кросворд','Дістати матеріали','Побути з цим 10 хвилин']],
['Порухатися під музику',2,2,['Увімкнути одну пісню','Рухатися, як хочеться, до її кінця']]
].map(([t,e,p,s])=>({t,e,p,s}));
const EN=['Майже нема','Трохи','Є сили'],PARTS=['Будь-коли','Ранок','День','Вечір'];
const QUOTES=['Не треба впоратися з усім життям. Тільки з наступними п\'ятьма хвилинами.','Відпочинок не треба заслуговувати.','Тобі важко, бо це важко. Не тому, що з тобою щось не так.','Зроблене наполовину теж зроблене.','Сьогодні достатньо бути.','Поганий день не скасовує того, що вже вдалося.','Говори із собою так, як із другом, якому боляче.','Просити про допомогу теж крок. І чималий.','Почуття приходять і відходять. Ти більше, ніж цей стан.','Можна йти повільно. Можна й зупинитися.','Мотивація часто приходить уже після початку. Тож початок може бути крихітним.','Бути вразливим не означає бути слабким.'];
const YT=[['Дихальна медитація проти стресу, тривоги і втоми','eDqJTk27Bho'],['Твоє безпечне місце. Медитація українською','rl8xFF4bDT4'],['Темно всередині? Знайди опору в собі','V697yOP_EU4'],['Дихання 4-7-8 для заспокоєння','NFQmtfP59-I'],['Керована медитація: спокійне дихання','FQPOGX6CvsU'],['Peaceful Meditation Music, музика без слів','u5k_DaOKWRo'],['Tranquility: Deep Healing Relaxing Music','DRFHklnN-SM']];

/* ---------- стан і збереження ----------
   Копія в браузері підписана акаунтом (LK), тож інша людина на цьому пристрої її не побачить і не відправить у свій акаунт.
   ok: 'acc' акаунт і браузер, 'here' лише браузер, 'no' нічого не зберігати, null ще не питали.
   KR: запис про код (загорнутий ключ), DK: сам ключ, лише в пам'яті. boxed: зашифрована копія, яку ще не відкрито. */
const copyOf=o=>JSON.parse(JSON.stringify(o)),blank=()=>({days:{},me:{u:0}});
let S=blank(),store=null,uid=null,ready=false,cloud=false,LK=null,ok=null,had=false,KR=null,DK=null,boxed=null,snap0=null,cids=new Set(),skip=false,decl=false;const dirty=new Set(),HOST=!!window.claude?.use,OLD='potrohu',GUEST='potrohu:guest';
const day=(k=key())=>S.days[k]??={u:0,energy:-1,tasks:{}};
const tasks=k=>Object.entries(S.days[k]?.tasks||{}).filter(([,t])=>!t.x).map(([id,t])=>({id,...t})).sort((a,b)=>a.c-b.c);
const coded=()=>!!KR&&!KR.off,locked=()=>!!boxed||(coded()&&!DK),some=s=>!!(s&&(s.me?.u||Object.keys(s.days||{}).some(k=>s.days[k].u)||Object.keys(s.pics||{}).length));
const may=()=>ok==='acc'||(ok===null&&had); // чи можна в акаунт
const readLS=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&(v.v===2?v:{v:2,ok:null,s:v})}catch{return null}},dropLS=k=>{try{localStorage.removeItem(k)}catch{}};
let lw=Promise.resolve();
const local=()=>{if(!LK||ok==='no'||(ok===null&&!had)||locked())return lw;const K=LK,r=KR,d=DK;
 const put=o=>{try{localStorage.setItem(K,JSON.stringify({v:2,ok,skip,key:r||undefined,...o}))}catch{}};
 if(!d){put({s:S});return lw}
 const s=S;return lw=lw.then(async()=>{const u=now(),x=await Vault.seal(d,s,'local');if(LK===K&&KR===r&&ok!=='no')put({u,x})}).catch(()=>{})};
let timer;const later=(ms=700)=>{clearTimeout(timer);timer=setTimeout(push,ms)},touch=k=>{if(locked())return;dirty.add(k);local();askOk();later()};
function save(k){if(locked())return;(k==='me'?S.me:day(k)).u=now();touch(k)}
const docOf=k=>k==='key'?KR:k==='me'?S.me:k.startsWith('pic-')?S.pics?.[k]:S.days[k],path=k=>store.doc('data/users/'+uid+'/'+k);
let busy=false;async function push(){if(!store||!ready||busy||!may()||locked())return;busy=true;
 // новий код іде першим, вимкнення коду останнім: інакше в акаунті лишилися б записи без ключа
 const w=k=>k==='key'?(coded()?0:2):1;
 try{for(const k of[...dirty].sort((a,b)=>w(a)-w(b))){const v=docOf(k),d=DK,r=KR;if(coded()&&!d)break;dirty.delete(k);if(v)try{await path(k).set(d&&k!=='key'?{u:v.u||0,kid:r.kid,...await Vault.seal(d,v,r.kid+'/'+k)}:copyOf(v))}catch(e){dirty.add(k);throw e}}cloud=true}catch{cloud=false}
 busy=false;where();if(dirty.size&&!locked())later(cloud?700:15000)}
function merge(k,r){ // повертає true, якщо локальне новіше за віддалене
 if(k==='me'){const w=Math.max(S.me.wiped||0,r.wiped||0);const mine=S.me.u>r.u;if(!mine)S.me=copyOf(r);if(w)S.me.wiped=w;return mine}
 if(k.startsWith('pic-')){const l=S.pics?.[k];if(l&&l.u>r.u)return true;(S.pics??={})[k]=copyOf(r);return false}
 const l=S.days[k];if(!l){S.days[k]=copyOf(r);return false}
 let mine=l.u>r.u;if(!mine){l.energy=r.energy;l.min=!!r.min;l.u=r.u}
 for(const m of['tasks','notes']){const L=l[m]??={},R=r[m]||{};for(const id in R)if(!L[id]||L[id].u<R[id].u)L[id]=copyOf(R[id]);for(const id in L)if(!R[id]||L[id].u>R[id].u)mine=true}
 return mine}
const absorb=s=>{for(const k in s.days||{})merge(k,s.days[k]);for(const k in s.pics||{})merge(k,s.pics[k]);if(s.me)merge('me',s.me)};
const allDirty=()=>{for(const k in S.days)if(S.days[k].u)dirty.add(k);for(const k in S.pics||{})dirty.add(k);if(S.me.u)dirty.add('me')};
let chain=Promise.resolve();const apply=q=>chain=chain.then(()=>applyQ(q)).catch(()=>{});
async function applyQ(q){if(!q)return;snap0=q;const docs=q.docs.filter(s=>s.id==='me'||s.id==='key'||/^pic-\w+$/.test(s.id)||/^\d{4}-\d\d-\d\d$/.test(s.id)),fresh=!q.metadata?.fromCache;cids=new Set(docs.map(s=>s.id));
 if(ok==='here'||ok==='no'||decl){if(fresh){ready=true;strayCopy()}return}
 const kd=docs.find(s=>s.id==='key')?.data(),me=docs.find(s=>s.id==='me')?.data();
 // інший ключ в акаунті важливіший за місцевий, якщо місцевий не є його прямою заміною: інакше ті записи стали б нечитабельні
 if(kd&&(!KR||kd.u>KR.u||(!kd.off&&kd.kid!==KR.kid&&KR.prev!==kd.kid))){const on=coded();
  if(kd.off){KR=copyOf(kd);DK=null;if(on)allDirty();if(boxed&&me?.wiped>=(boxed.u||0))boxed=null}
  else{if(!on||kd.kid!==KR.kid)DK=null;KR=copyOf(kd)}}
 if(docs.length>(kd?1:0))had=true;
 if(locked())return lockView();
 const seen={};for(const s of docs){const k=s.id;if(k==='key')continue;seen[k]=1;let v=s.data();const sealed=!!v.e;
  if(sealed){if(!DK||v.kid!==KR.kid){if(docOf(k)?.u&&KR?.prev===v.kid)dirty.add(k);continue}try{v=await Vault.read(DK,v,v.kid+'/'+k)}catch{continue}}
  if(merge(k,v)||sealed!==coded())dirty.add(k)}
 if(S.me.ok?.m==='acc'&&ok===null)ok='acc';
 const w=S.me.wiped||0;for(const k in S.days)if(S.days[k].u&&S.days[k].u<w){delete S.days[k];dirty.delete(k)}
 for(const k in S.pics||{})if(S.pics[k].u<w){delete S.pics[k];dirty.delete(k)}
 if(fresh){if(!ready){for(const k in S.days)if(!seen[k]&&S.days[k].u)dirty.add(k);for(const k in S.pics||{})if(!seen[k])dirty.add(k);if(!seen.me&&S.me.u)dirty.add('me')}if(KR&&(!kd||kd.u<KR.u))dirty.add('key');ready=cloud=true;if(dirty.size)push();strayCopy()}
 local();lockView();render()}
// чия копія: спершу дізнаємося акаунт, і тільки тоді відкриваємо записи
function openCopy(k){LK=k;S=blank();DK=KR=boxed=ok=null;had=skip=decl=false;dirty.clear();const b=readLS(k);
 if(b){decl=b.ok==='no';ok=decl?null:b.ok??null;skip=!!b.skip;KR=b.key||null;if(b.x){boxed={key:b.key,x:b.x,u:b.u};had=true}else if(b.s){absorb(b.s);had=some(b.s)}}
 $('main').inert=false;$('opening').hidden=true;lockView();render();if(document.body.dataset.view==='paths')route()}
/* давніша копія без імені власника: не додаємо мовчки, питаємо */
let stray=null;
const covered=s=>(!s.me?.u||s.me.u===S.me.u)&&Object.keys(s.pics||{}).every(k=>S.pics?.[k]?.u>=s.pics[k].u)&&Object.keys(s.days||{}).every(k=>!s.days[k].u||['tasks','notes'].every(m=>Object.keys(s.days[k][m]||{}).every(i=>S.days[k]?.[m]?.[i]?.u>=s.days[k][m][i].u)));
function strayCopy(){if(skip||stray||locked())return;const a=[OLD,GUEST].map(k=>[k,readLS(k)?.s]).filter(([,s])=>some(s));for(const[k,s]of a)if(covered(s))dropLS(k);stray=a.filter(([,s])=>!covered(s));if(stray.length)askView();else stray=null}
const fill=(a,b)=>{const o={...b,...a};for(const k in b){if(Array.isArray(a[k])&&Array.isArray(b[k]))o[k]=[...a[k],...b[k].filter(x=>!a[k].some(y=>x.id?y.id===x.id:JSON.stringify(y)===JSON.stringify(x)))];else if(a[k]&&b[k]&&typeof a[k]==='object'&&typeof b[k]==='object')o[k]={...b[k],...a[k]};else if(a[k]===''||a[k]==null)o[k]=b[k]}return o};
function takeStray(yes){if(yes)for(const[k,s]of stray){for(const x in s.days||{})merge(x,s.days[x]);for(const x in s.pics||{})merge(x,s.pics[x]);if(s.me?.u){const m=s.me.u>S.me.u?fill(s.me,S.me):fill(S.me,s.me);S.me={...m,wiped:S.me.wiped||0,u:now()}}dropLS(k)}
 else{skip=true;if(ok===null&&!had)try{localStorage.setItem(LK,JSON.stringify({v:2,ok:decl?'no':null,skip}))}catch{}}stray=null;if(yes){allDirty();render();toast('Додано до твоїх записів')}local();askView();askOk();later()}
/* згода: питаємо, коли з'являється перший запис */
// питання чекає, поки на екрані слова про допомогу в кризі: їх не можна закривати
let asking=false;const crisisOn=()=>[...document.querySelectorAll('.crisis')].some(x=>x.offsetParent);
function askOk(){if(ok===null){asking=true;setTimeout(()=>askView(true))}}
function askView(need){const el=$('ask');if(locked()||crisisOn()){el.hidden=true;return}need=need||asking;
 if(stray)el.innerHTML='<h2>Ця давніша копія <em>твоя?</em></h2><p>У цьому браузері є записи, збережені без імені акаунта. Якщо пристроєм користується ще хтось, вони можуть бути чужими.</p><div class="row"><button data-k="mine" class="go">Так, додати до моїх</button><button data-k="alien">Ні, не мої</button></div>';
 else if(need&&ok===null)el.innerHTML=`<h2>Де це <em>зберігати?</em></h2><p>Тут можуть бути записи про твій стан. ${had?'Поки не обереш, усе лишається, як було.':'Поки не обереш, вони є лише на екрані.'}</p><div class="row">${HOST&&uid?'<button data-k="acc" class="go">В акаунті й тут</button><button data-k="here">Лише в цьому браузері</button>':'<button data-k="here" class="go">У цьому браузері</button>'}<button data-k="no">Не зберігати</button></div><div><button class="t" data-k="priv">Що з ними буде?</button></div>`;
 else{el.hidden=true;return}el.hidden=false}
function setOk(m){asking=false;ok=m;decl=false;if(m==='acc'){S.me.ok={m,t:now()};S.me.u=now();dirty.add('me');ready=false;local();apply(snap0)}else{if(m==='no'&&LK)try{localStorage.setItem(LK,'{"v":2,"ok":"no"}')}catch{}local()}where();askView()}
$('ask').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(k==='priv')return $('dpriv').showModal();if(k==='mine'||k==='alien')return takeStray(k==='mine');
 setOk(k);toast(k==='no'?'Записи зникнуть, коли закриєш сторінку':'Збережено. Змінити можна в «Тижні»')};
function where(){const c=coded()?' Вони зашифровані твоїм кодом.':'';
 $('where').textContent=ok==='no'?'Нічого не зберігається. Записи зникнуть, коли закриєш сторінку.':ok===null&&!had?'Поки нічого не збережено. Місце можна обрати нижче.':store&&may()?(cloud?'Записи зберігаються у твоєму акаунті та в цьому браузері. Інші відвідувачі їх не бачать.':'Записи збережено в цьому браузері. До акаунта вони потраплять, коли з\'явиться зв\'язок.')+(c||' Доступ закрито правилом, а не шифром. Щоб записи не можна було прочитати й зі сховища, увімкни код.'):'Записи зберігаються лише в цьому браузері. Якщо очистити його дані, вони зникнуть.'+(c||' Їх може прочитати той, хто користується тим самим браузером.');
 $('keep').innerHTML=[...(HOST&&uid?[['acc','Акаунт']]:[]),['here','Браузер'],['no','Ніде']].map(([m,t])=>`<button data-m="${m}" aria-pressed="${ok===m||(m==='acc'&&ok===null&&had)}">${t}</button>`).join('');
 $('keepn').textContent=(ok==='here'||ok==='no')&&store&&[...cids].some(k=>k!=='key')?'Те, що вже було в акаунті, лишається там. Прибрати це можна кнопкою «Стерти всі записи».':'';
 $('codeb').textContent=coded()?'Код і замок':'Захистити кодом';$('codeb').hidden=!Vault.ok;$('locknow').hidden=!coded()||locked()}
$('keep').onclick=e=>{const m=e.target.dataset.m;if(!m||m===ok)return;setOk(m);toast({acc:'Записи зберігаються в акаунті',here:'Нове лишатиметься в цьому браузері',no:'Копію в цьому браузері прибрано'}[m])};

/* ---------- галявина: кожен крок вирощує свою квітку ---------- */
const I=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const kind=t=>{const i=LIB.findIndex(l=>l.t===t);let h=i;if(i<0){h=0;for(const c of t)h=(h*31+c.codePointAt())%9973}return Flower.ids[h%Flower.ids.length]};
// зроблене за день: справи, ритуали (хоч одна дія) і кроки шляхів
const did=k=>[...tasks(k).filter(t=>t.done),...Object.values(S.days[k]?.notes||{}).filter(x=>!x.x&&(x.k==='r'||x.k==='p')).map(x=>({t:x.t,c:x.c,at:x.c}))];
const grown=()=>Object.keys(S.days).flatMap(did).sort((a,b)=>(a.at||a.c)-(b.at||b.c)).map(t=>kind(t.t));
const mix=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)}; // сталий «випадок», щоб квіти не стрибали
const bloom=(k,i)=>{const row=i/9|0,j=i%9,x=800+(j%2?1:-1)*Math.ceil(j/2)*41+(row%2?20:0)+(mix(i)-.5)*14;return`<g transform="translate(${x.toFixed(1)} 268)">${Flower.plant(k,96+mix(i+50)*48+row*24,(mix(i+9)-.5)*26,.86+mix(i+3)*.3-row*.08)}</g>`};
const blades=(n,h0,h1,v,seed)=>Array.from({length:n},(_,i)=>{const x=i*1600/n+mix(i+seed)*14,h=h0+mix(i+seed+300)*h1,b=(mix(i+seed+400)-.5)*50,w=5+mix(i)*4;return`<path d="M${(x-w).toFixed(1)} 284Q${(x+b*.1).toFixed(1)} ${(280-h*.6).toFixed(1)} ${(x+b).toFixed(1)} ${(280-h).toFixed(1)}Q${(x+b*.4+w).toFixed(1)} ${(280-h*.5).toFixed(1)} ${(x+w).toFixed(1)} 284z" fill="var(--g${v})"/>`}).join('');
const G1=blades(110,62,62,1,0),G2=blades(120,38,40,2,60)+blades(90,26,26,3,120);
$('orb').innerHTML=`<svg viewBox="-100 -100 200 200" aria-hidden="true"><defs>${[['#3f86f4','#bfe2ff'],['#4fd3c4','#d8fff4'],['#8f7ff0','#ded6ff']].map((c,i)=>`<linearGradient id="pt${i}" x1="0" y1="1" x2="0" y2="0"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`).join('')}</defs>${Array.from({length:9},(_,i)=>`<ellipse cy="-55" rx="31" ry="43" transform="rotate(${i*40})" fill="url(#pt${i%3})" opacity=".62"/>`).join('')}</svg>`;
function scene(){const g=grown(),n=g.length,from=Math.max(0,n-36);$('art').innerHTML=G1+g.slice(from).map((k,i)=>bloom(k,i)).reverse().join('')+G2;
 $('lights').textContent=n?`${n} ${plural(n,'квітка розквітла','квітки розквітли','квіток розквітло')}. Жодна не зів'яне.`:'Кожен крок виростить тут квітку.'}

/* ---------- сьогодні ---------- */
let cur=null,sug=null;
const suggest=()=>{const e=Math.max(0,day().energy),have=new Set(tasks(key()).map(t=>t.t)),h=new Date().getHours(),part=h<12?1:h<18?2:3;
 let a=LIB.filter(l=>(day().energy<0?l.e===0:l.e<=e&&l.e>=e-1)&&!have.has(l.t)&&l.t!==sug?.t&&l.t!=='Прийняти призначені ліки');const b=a.filter(l=>l.p===part||l.p===0);sug=pick(b.length>1?b:a.length?a:LIB)};
function addTask(t,p=0,s=[]){const id=now().toString(36)+Math.random().toString(36).slice(2,6);day().tasks[id]={t,p,s:s.map(x=>({t:x,d:false})),done:false,f:'',c:now(),u:now()};save(key());return id}
const upd=(id,o,k=key())=>{const t=day(k).tasks[id];if(t){if(o.done&&!t.done)o.at=now();Object.assign(t,o,{u:now()});save(k)}};
const duo=t=>{const a=t.split(' '),n=Math.ceil(a.length/2);return a.length>1?esc(a.slice(0,n).join(' '))+' <em>'+esc(a.slice(n).join(' '))+'</em>':esc(t)};
// g — різкість: 0 розмита квітка, 1 чітка
const focusOn=(k,g)=>{$('big').innerHTML=`<svg viewBox="-24 -24 48 48" style="filter:blur(${((1-g)*17).toFixed(1)}px);transform:scale(${.86+.14*g}) rotate(${g*24-12}deg)">${Flower.head(k)}</svg>`};
function stepView(){const el=$('step'),t=cur&&day().tasks[cur.id];
 if(cur&&(!t||t.x))cur=null;
 if(!cur&&day().min)return minView();
 if(!cur){if(!sug)suggest();focusOn(kind(sug.t),0);el.innerHTML=`<h1>${duo(sug.t)}</h1><p>${day().energy===0?'Можна нічого. А якщо захочеться, почни з цього: ':'Почнеться з цього: '}${esc(sug.s[0][0].toLowerCase()+sug.s[0].slice(1))}.</p><div class="acts"><button class="go" data-a="start">Почати</button><div class="row" style="gap:0 6px"><button class="t" data-a="other">Інший</button><button class="t" data-a="later">У план</button></div></div>`;return}
 const k=kind(t.t);
 if(cur.fin){focusOn(k,1);el.innerHTML=t.f?`<h1>${{b:'Це добре <em>знати</em>',s:'І так <em>буває</em>',w:'Дякую, <em>що чесно</em>'}[t.f]}</h1><p>${{b:'Запам\'ятаємо, що це тобі допомагає.',s:'Користь не завжди відчутна одразу. Крок усе одно твій.',w:'Крок не мусить допомагати щоразу. Може, зараз краще просто подихати.'}[t.f]}</p><div class="acts"><button class="go" data-a="next">Ще один крок</button>${t.f==='w'?'<a href="#breathe" style="padding:11px 8px">Подихати</a>':'<button class="t" data-a="undo">Змінити відповідь</button>'}</div>`
  :`<h1>Є. Це твоя <em>квітка</em></h1><p>Як тобі після «${esc(t.t)}»?</p><div class="acts"><div class="row"><button data-f="b">Легше</button><button data-f="s">Так само</button><button data-f="w">Важче</button></div><button class="t" data-a="next">Не хочу відповідати</button></div>`;return}
 const i=t.s.findIndex(s=>!s.d),n=t.s.length;focusOn(k,n?.15+.7*i/n:.4);el.innerHTML=`<p class="s">${esc(t.t)}</p><h1>${duo(t.s[i]?.t??t.t)}</h1>${n?`<div class="dots" role="img" aria-label="Готово ${i} з ${n}">${t.s.map(s=>`<i class="${s.d?'on':''}"></i>`).join('')}</div>`:''}<p>Тільки це. Про решту поки не думай.</p><div class="acts"><button class="go" data-a="did">Готово</button><button class="t" data-a="enough">Досить на зараз</button></div>${i>0?'<p style="order:3;font-size:15px">Якщо зупинишся тут, це теж рахується.</p>':''}`}
$('step').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.mi)return;const a=b.dataset.a,t=cur&&day().tasks[cur.id];
 if(b.dataset.f)upd(cur.id,{f:b.dataset.f});
 else if(a==='start'){cur={id:addTask(sug.t,0,sug.s)};sug=null}
 else if(a==='other')suggest();
 else if(a==='later'){addTask(sug.t,sug.p,sug.s);toast('Додано в план');suggest()}
 else if(a==='did'){const s=t.s.find(s=>!s.d);if(s)s.d=true;const fin=t.s.every(s=>s.d);upd(cur.id,fin?{done:true}:{});if(fin)cur.fin=1}
 else if(a==='enough'){if(t.s.some(s=>s.d)){upd(cur.id,{done:true});cur.fin=1}else{cur=null;toast('Добре. Справа чекатиме в плані, без поспіху')}}
 else if(a==='undo')upd(cur.id,{f:''});
 else if(a==='next'){cur=null;suggest()}
 render()};
const PI=[['#7a4fd6','M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 9v3.500l2.500 1.500'],['#d08a00','M12 13a4 4 0 0 1 4 4H8a4 4 0 0 1 4-4zM12 6v3M5 10l1.800 1.800M19 10l-1.800 1.800M3 20h18'],['#18975a','M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M5 19l1.700-1.700M17.300 6.700 19 5'],['#2563eb','M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z']];
let pf=null;$('tiles').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=+b.dataset.p;pf=pf===p?null:p;planView();$('tiles').querySelector(`[data-p="${p}"]`).focus()};
$('pseg').onclick=e=>{const p=e.target.dataset.p;if(p)ptab(p)};
const ptab=p=>{const rm=p!=='planbox';$('hplan').innerHTML=p==='medbox'?'Ліки <em>без докорів</em>':p==='ritbox'?'Маленькі <em>ритуали</em>':rm?'Тихо <em>нагадати</em>':'Що сьогодні <em>під силу?</em>';$('tplan').hidden=rm;for(const x of['planbox','medbox','ritbox','rembox'])$(x).hidden=x!==p;$('pseg').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p))};ptab('planbox');
function planView(){const mn=day().min,ts=tasks(key()).filter(t=>!mn||isMin(t));$('minbar').hidden=!mn;$('tplan').textContent=ts.length?`Готово ${ts.filter(t=>t.done).length} з ${ts.length}`:'Поки порожньо, і це нормально';$('plan').innerHTML=ts.length?(pf===null?[1,2,3,0]:[pf]).map(p=>{const a=ts.filter(t=>t.p===p);return a.length?`<h3>${PARTS[p]}</h3><ul>${a.map(t=>{const d=t.s.filter(s=>s.d).length;return`<li class="task ${t.done?'done':''}" data-id="${esc(t.id)}"><button class="ck" role="checkbox" aria-checked="${!!t.done}" aria-label="${esc(t.t)}">${t.done?Flower.icon(kind(t.t),36):'<i></i>'}</button><button class="nm" aria-label="Змінити: ${esc(t.t)}">${esc(t.t)}${t.s.length&&!t.done?`<small>${d?`${d} з ${t.s.length}`:t.s.length} ${plural(t.s.length,'крок','кроки','кроків')}</small>`:''}</button>${t.done?'<small>є</small>':'<button class="st">Почати</button>'}</li>`}).join('')}</ul>`:''}).join(''):'<p>Поки порожньо, і це нормально. План може складатися з однієї справи.</p>';
 if(pf!==null&&!ts.some(t=>t.p===pf))$('plan').innerHTML=`<p>${PARTS[pf]}: поки вільно. Нова справа потрапить сюди.</p>`;
 $('tiles').innerHTML=[1,2,3,0].map(p=>{const a=ts.filter(t=>t.p===p),d=a.filter(t=>t.done).length;return`<button data-p="${p}" aria-pressed="${pf===p}"><span class="ic" style="color:${PI[p][0]}">${I(PI[p][1])}</span><h3>${PARTS[p]}</h3><small>${a.length?`${d} з ${a.length} є`:'вільно'}</small></button>`}).join('');
 const old=[];for(let i=1;i<=3;i++)for(const t of tasks(key(ago(i))))if(!t.done)old.push([key(ago(i)),t]);
 $('old').innerHTML=old.length?`<details><summary>З попередніх днів: ${old.length}</summary><p class="s">Їх можна повернути або просто лишити там.</p><ul class="links">${old.slice(0,8).map(([k,t])=>`<li><span style="flex:1;padding:10px 0">${esc(t.t)}</span><button data-k="${k}" data-id="${esc(t.id)}">Повернути</button></li>`).join('')}</ul></details>`:''}
$('old').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{k,id}=b.dataset,t=S.days[k].tasks[id];const n=addTask(t.t,t.p);day().tasks[n].s=t.s;upd(id,{x:true},k);render()};
const focusStep=()=>{location.hash='today';scrollTo(0,0)};
let editing=null;
$('plan').onclick=e=>{const b=e.target.closest('button'),id=b?.closest('li').dataset.id;if(!b)return;const t=day().tasks[id];
 if(b.className==='ck'){upd(id,{done:!t.done,f:''});if(t.done){cur={id,fin:1};}else if(cur?.id===id)cur=null;render();document.querySelector(`[data-id="${id}"] .ck`)?.focus()}
 else if(b.className==='st'){cur={id};render();focusStep()}
 else{editing=id;$('ename').value=t.t;$('epart').value=t.p;$('esteps').value=t.s.map(s=>s.t).join('\n');$('dtask').showModal()}};
$('ftask').onsubmit=e=>{e.preventDefault();const n=$('ename').value.trim();if(!n)return;const o=day().tasks[editing];upd(editing,{t:n,p:+$('epart').value,s:$('esteps').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,20).map(x=>({t:x,d:!!o?.s.find(s=>s.t===x)?.d}))});$('dtask').close();render()};
$('edel').onclick=()=>{const id=editing;upd(id,{x:true});$('dtask').close();render();toast('Прибрано з плану',()=>{upd(id,{x:false});render()})};
$('add').onsubmit=e=>{e.preventDefault();const v=$('newtask').value.trim();if(!v)return;const l=LIB.find(l=>l.t.toLowerCase()===v.toLowerCase());addTask(l?.t??v,pf??l?.p??0,l?.s);$('newtask').value='';render()};
$('auto').onclick=()=>{const e=Math.max(0,day().energy),have=new Set(tasks(key()).map(t=>t.t)),h=new Date().getHours(),parts=h<12?[1,2,3]:h<18?[2,3]:[3];const ids=[];
 for(const p of parts){const a=LIB.filter(l=>l.p===p&&l.e<=e&&l.e>=e-1&&!have.has(l.t)&&l.t!=='Прийняти призначені ліки');if(a.length){const l=pick(a);have.add(l.t);ids.push(addTask(l.t,l.p,l.s))}}
 render();toast(ids.length?'Готово. Усе можна змінити':'План уже достатній',ids.length?()=>{ids.forEach(i=>upd(i,{x:true}));render()}:null)};
function libView(){const q=$('libq').value.trim().toLowerCase(),have=new Set(tasks(key()).map(t=>t.t));$('lib').innerHTML=['Коли сил майже нема','Коли є трохи','Коли є сили'].map((h,e)=>{const a=LIB.filter(l=>l.e===e&&l.t.toLowerCase().includes(q));return a.length?`<h3>${h}</h3><div class="row">${a.map(l=>`<button data-i="${LIB.indexOf(l)}" aria-pressed="${have.has(l.t)}">${esc(l.t)}</button>`).join('')}</div>`:''}).join('')||'<p>Такого ще нема. Додай своїми словами в план.</p>'}
$('openlib').onclick=()=>{$('libq').value='';libView();$('dlib').showModal()};$('libq').oninput=libView;
$('lib').onclick=e=>{const i=e.target.dataset.i;if(!i)return;const l=LIB[i],h=tasks(key()).find(t=>t.t===l.t);if(h){if(!h.done)upd(h.id,{x:true})}else addTask(l.t,l.p,l.s);libView();render();document.querySelector(`#lib [data-i="${i}"]`).focus()};
$('energy').innerHTML=EN.map((t,i)=>`<button data-e="${i}">${t}</button>`).join('');
$('energy').onclick=e=>{const v=e.target.dataset.e;if(v==null)return;day().energy=day().energy===+v?-1:+v;save(key());suggest();render()};
let qi=new Date().getDate()%QUOTES.length;$('nextq').onclick=()=>{qi=(qi+1)%QUOTES.length;$('quote').textContent=QUOTES[qi]};$('quote').textContent=QUOTES[qi];

/* ---------- нагадування: подія в календарі телефона ---------- */
const RP=[['Випити води','10:00'],['З\'їсти щось просте','13:00'],['Вийти надвір на 5 хвилин','15:00'],['Подихати хвилину','18:00'],['Лягти без телефона','22:30']],RR={d:'щодня',w:'у будні','1':'один раз'};
const RULE={d:'FREQ=DAILY',w:'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR'};let red=null,dl=null;
const rems=()=>[...(S.me.rem||[])].sort((a,b)=>a.h<b.h?-1:1);
const first=(h,r)=>{const[H,M]=h.split(':'),d=new Date();d.setHours(+H,+M,0,0);if(d<=new Date())d.setDate(d.getDate()+1);if(r==='w')while(d.getDay()%6===0)d.setDate(d.getDate()+1);return key(d)};
const span=x=>{const f=d=>key(d).replace(/-/g,'')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00',a=new Date((x.r==='1'?x.d:first(x.h,x.r))+'T'+x.h),b=new Date(a);b.setMinutes(b.getMinutes()+10);return[f(a),f(b)]};
const past=x=>x.r==='1'&&new Date(x.d+'T'+x.h)<new Date();
const gcal=x=>'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(x.t)+'&dates='+span(x).join('/')+'&ctz='+encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Kyiv')+(RULE[x.r]?'&recur='+encodeURIComponent('RRULE:'+RULE[x.r]):'');
function icsText(a){const E=new TextEncoder(),q=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\r?\n/g,' '),fold=l=>{let o='',n=0;for(const c of l){const b=E.encode(c).length;if(n+b>73){o+='\r\n ';n=1}o+=c;n+=b}return o};
 const st=new Date().toISOString().replace(/[-:]|\.\d+/g,'');return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Potrohu//UK','CALSCALE:GREGORIAN',...a.flatMap(x=>{const[b,e]=span(x);return['BEGIN:VEVENT','UID:'+x.id+'@potrohu','DTSTAMP:'+st,'DTSTART:'+b,'DTEND:'+e,...(RULE[x.r]?['RRULE:'+RULE[x.r]]:[]),'SUMMARY:'+q(x.t),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+q(x.t),'TRIGGER:PT0S','END:VALARM','END:VEVENT']}),'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'}
function remView(){const a=rems();$('rlist').innerHTML=a.map(x=>`<li><span><b style="font-weight:500">${esc(x.h)}</b> ${esc(x.t)} <small>${past(x)?'минуло':RR[x.r]}</small></span>${past(x)?'':`<a href="${esc(gcal(x))}" target="_blank" rel="noopener" aria-label="Додати в Google Календар: ${esc(x.t)}">У календар</a>`}<button data-ed="${esc(x.id)}" aria-label="Змінити: ${esc(x.t)}">Змінити</button><button data-rm="${esc(x.id)}" aria-label="Прибрати: ${esc(x.t)}">Прибрати</button></li>`).join('')||'<li>Поки жодного. Одного на день цілком досить.</li>';
 $('rall').hidden=!a.some(x=>!past(x));$('icsbox').hidden=!dl;$('rl').innerHTML=tasks(key()).filter(t=>!t.done).map(t=>`<option value="${esc(t.t)}">`).join('');
 $('rpre').innerHTML=RP.filter(p=>!a.some(x=>x.t===p[0])).map(p=>`<button data-t="${esc(p[0])}" data-h="${p[1]}">${esc(p[0])}</button>`).join('')}
const redit=x=>{red=x?.id||null;$('rt').value=x?.t||'';if(x){$('rh').value=x.h;$('rr').value=x.r}$('rgo').textContent=x?'Зберегти зміни':'Додати нагадування';$('rcancel').hidden=!x;$('rerr').textContent=''};
$('rpre').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('rt').value=b.dataset.t;$('rh').value=b.dataset.h;$('rgo').focus()};
$('fr').onsubmit=e=>{e.preventDefault();const t=$('rt').value.trim(),h=$('rh').value,r=$('rr').value;if(!t){$('rerr').textContent='Напиши, про що нагадати, або обери готове.';$('rt').focus();return}
 const x={id:red||now().toString(36)+Math.random().toString(36).slice(2,6),t,h,r,d:first(h,r)},was=red;S.me.rem=[...(S.me.rem||[]).filter(y=>y.id!==x.id),x];save('me');redit();remView();toast(was?'Змінено. Онови його і в календарі':'Є. Тепер додай його в календар')};
$('rcancel').onclick=()=>redit();
$('rlist').onclick=e=>{const{ed,rm}=e.target.dataset;if(ed){redit(rems().find(x=>x.id===ed));$('rt').focus()}else if(rm){const old=S.me.rem;S.me.rem=old.filter(x=>x.id!==rm);if(red===rm)redit();save('me');remView();toast('Прибрано тут. У календарі прибери окремо',()=>{S.me.rem=old;save('me');remView()})}};
$('ics').onclick=async()=>{try{await dl.save({filename:'potrohu.ics',data:icsText(rems().filter(x=>!past(x)))});toast('Відкрий файл і підтвердь додавання в календар')}catch{toast('Файл не збережено. Можна спробувати ще раз')}};
if(window.claude?.use)window.claude.use('downloads').then(d=>{dl=d;remView()}).catch(()=>{});
else dl={save:async({filename,data})=>{const u=URL.createObjectURL(new Blob([data],{type:filename.endsWith('.ics')?'text/calendar':'text/plain;charset=utf-8'})),l=document.createElement('a');l.href=u;l.download=filename;l.click();setTimeout(()=>URL.revokeObjectURL(u),1e4)}}; // звичайний сайт, поза claude.ai
// поки сторінка відкрита, тихо підказуємо й тут
let last=new Date();setInterval(()=>{const n=new Date();for(const x of rems()){const at=new Date(key(n)+'T'+x.h);if(at>last&&at<=n&&(x.r==='d'||(x.r==='w'&&n.getDay()%6)||(x.r==='1'&&x.d===key(n)))){toast('Якщо є сили: '+x.t);break}}last=n},15000);

/* ---------- дихання ---------- */
const PATS=[{n:'Подвійний вдих',d:'Вдих носом, ще один короткий довдих, а тоді довгий видих ротом.',s:[['Вдих',2,.8],['Ще трішки',1,1],['Довгий видих',6,.58]]},{n:'Довгий видих',d:'Вдих на 4, видих на 6. Найпростіша вправа.',s:[['Вдих',4,1],['Видих',6,.58]]},{n:'Квадрат',d:'Вдих, пауза, видих, пауза, усе по 4 секунди.',s:[['Вдих',4,1],['Пауза',4,1],['Видих',4,.58],['Пауза',4,.58]]}];
let pat=1,bt=null,left=0,ph=0,sec=0;
const pats=()=>{$('pats').innerHTML=PATS.map((p,i)=>`<button data-i="${i}" aria-pressed="${i===pat}">${p.n}</button>`).join('');$('patinfo').textContent=PATS[pat].d};pats();
$('pats').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;pat=+i;stopB();pats()};
function stopB(msg='Коли захочеш'){clearInterval(bt);bt=null;$('phase').textContent=msg;$('cnt').textContent='';$('orb').style.cssText='transition-duration:1s';$('breath').textContent='Почати'}
function phase(){const s=PATS[pat].s[ph];sec=s[1];$('phase').textContent=s[0];$('cnt').textContent=sec;$('orb').style.cssText=`transform:scale(${s[2]});transition-duration:${s[1]}s`}
$('breath').onclick=()=>{if(bt)return stopB();left=$('mins').value*60;ph=0;$('breath').textContent='Зупинити';phase();bt=setInterval(()=>{left--;if(--sec>0){$('cnt').textContent=sec;return}ph=(ph+1)%PATS[pat].s.length;if(left<=0&&ph===0)return stopB('Ось і все. Ти тут.');phase()},1000)};
const GR=['Назви 5 речей, які бачиш','Торкнися 4 речей. Які вони на дотик?','Почуй 3 звуки, близькі чи далекі','Поміть 2 запахи. Або згадай улюблені','Один повільний видих. Відчуй стопами підлогу'];let gi=-1;
function ground(){$('ground').innerHTML=gi<0?'<div><button class="go">Почати</button></div>':gi<5?`<h3 style="font-size:23px">${GR[gi]}</h3><div class="dots">${GR.map((_,i)=>`<i class="${i<gi?'on':''}"></i>`).join('')}</div><div><button class="go">Далі</button></div>`:'<h3 style="font-size:23px">Ти тут. Ця мить минає, і ти разом з нею рухаєшся далі.</h3><div><button>Ще раз</button></div>'}ground();
$('ground').onclick=e=>{if(e.target.tagName==='BUTTON'){gi=gi>4?0:gi+1;ground();$('ground').querySelector('button').focus()}};
$('let').onclick=()=>{if(danger($('thought').value)){$('letmsg').innerHTML=CRISIS;$('thought').value='';return}$('letmsg').textContent=$('thought').value.trim()?'Відпущено. Це була думка, а не вирок. Якщо повернеться, її можна відпустити ще раз.':'Можна й без слів. Просто видихни.';$('thought').value=''};

/* ---------- звуки ---------- */
const vol={},BALL={dawn:[128,0,'#ffe3b8','#ffb199'],dusk:[112,26,'#d5ccff','#9c92f2'],bowl:[104,-8,'#ffd6e6','#f29bc0'],rain:[118,4,'#cfe6ff','#7fb2f5'],sea:[134,-10,'#c6f5ec','#66c5d8'],fire:[108,12,'#ffd0bd','#f58f7c']};
$('snds').innerHTML=Sound.list.map(s=>{const[w,y,a,b]=BALL[s.id];return`<button data-s="${s.id}" aria-pressed="false" style="--w:${w}px;--y:${y}px;--a:${a};--b:${b}">${s.n}<span>слухати</span></button>`}).join('');
function mixer(){const a=Sound.list.filter(s=>Sound.on[s.id]);$('mixer').hidden=!a.length;$('mix').innerHTML=a.map(s=>`<li>${s.n}<input type="range" id="v-${s.id}" min="0" max="100" value="${vol[s.id]??60}" aria-label="Гучність: ${s.n}"><button data-off="${s.id}" aria-label="Вимкнути: ${s.n}">${I('M6 6l12 12M18 6L6 18')}</button></li>`).join('')}
const sbtn=(id,on)=>{const b=document.querySelector(`[data-s=${id}]`);b.setAttribute('aria-pressed',on);b.lastChild.textContent=on?'грає':'слухати';mixer()};
let sl=[];function sleep(){sl.forEach(clearTimeout);sl=[];const m=+$('sleep').value;if(m&&Object.keys(Sound.on).length)sl=[setTimeout(()=>Sound.fade(40),m*6e4-4e4),setTimeout(hush,m*6e4)]}
function hush(){for(const id of Object.keys(Sound.on)){Sound.stop(id);sbtn(id,false)}sl.forEach(clearTimeout);sl=[]}
$('snds').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.s;if(Sound.on[id]){Sound.stop(id);sbtn(id,false);if(!Object.keys(Sound.on).length)hush()}else{const first=!Object.keys(Sound.on).length;try{const pl=Sound.play(id,(vol[id]??60)/100);sbtn(id,true);await pl;if(first)sleep()}catch{Sound.stop(id);sbtn(id,false);toast('Браузер не дав увімкнути звук. Натисни ще раз')}}};
$('mix').oninput=e=>{const id=e.target.id.slice(2);vol[id]=+e.target.value;Sound.vol(id,vol[id]/100)};$('mix').onclick=e=>{const id=e.target.closest('button')?.dataset.off;if(id)document.querySelector(`[data-s=${id}]`).click()};$('sleep').onchange=()=>{Sound.fade&&sleep()};$('hush').onclick=hush;
$('yt').innerHTML=YT.map(([n,i])=>`<li><a href="https://www.youtube.com/watch?v=${i}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('');
function mine(){const a=S.me.links||[];$('mine').innerHTML=a.map((l,i)=>/^https:\/\//.test(l.h)?`<li><a href="${esc(l.h)}" target="_blank" rel="noopener">${esc(l.n)}</a><button data-i="${i}" aria-label="Прибрати ${esc(l.n)}">Прибрати</button></li>`:'').join('')}
$('mine').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const old=S.me.links;S.me.links=old.filter((_,j)=>j!=i);save('me');mine();toast('Прибрано',()=>{S.me.links=old;save('me');mine()})};
$('addsong').onsubmit=e=>{e.preventDefault();let u;try{u=new URL($('surl').value.trim())}catch{}if(u?.protocol!=='https:'){$('serr').textContent='Посилання має починатися з https://. Скопіюй його з YouTube чи Spotify.';return}$('serr').textContent='';S.me.links=[...(S.me.links||[]),{n:$('sname').value.trim()||u.hostname,h:u.href}];save('me');e.target.reset();mine()};

/* ---------- тиждень ---------- */
const helps=()=>{const m={};for(const k in S.days)for(const t of tasks(k))if(t.f==='b')m[t.t]=(m[t.t]||0)+1;return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8)};
const week=()=>[6,5,4,3,2,1,0].map(i=>{const d=ago(i),k=key(d);return{d,k,e:S.days[k]?.energy??-1,n:did(k)}});
function weekView(){const w=week(),n=w.reduce((a,x)=>a+x.n.length,0);$('wk').innerHTML=n?`Цього тижня <em>${n} ${plural(n,'маленький крок','маленькі кроки','маленьких кроків')}</em>`:'Тиждень ще <em>попереду</em>';
 $('days').innerHTML=w.map(x=>{const a=x.n.slice(-6);return`<li><div class="bar${a.length?'':' no'}" style="--h:${a.length*28}px" role="img" aria-label="Кроків: ${x.n.length}">${a.map(t=>Flower.icon(kind(t.t))).join('')||`<svg viewBox="-14 -16 28 18">${Flower.leaf(0,1,-42,.55)}${Flower.leaf(0,1,42,.55)}</svg>`}</div><b style="font-weight:600">${x.d.toLocaleDateString('uk',{weekday:'short'})}</b><small>${x.e<0?'':['сил мало','трохи сил','сили є'][x.e]}</small></li>`}).join('');
 let low=0;for(let i=0;i<14;i++)if(S.days[key(ago(i))]?.energy===0)low++;$('doc').hidden=low<7;
 const h=helps();$('helps').innerHTML=h.length?h.map(([t,c])=>`<li class="row" style="background:var(--card);border-radius:99px;padding:7px 18px 7px 8px;flex-wrap:nowrap">${Flower.icon(kind(t),34)}<span>${esc(t)}${c>1?` <small>${c} ${plural(c,'раз','рази','разів')}</small>`:''}</span></li>`).join(''):'<li>Коли після кроку відповіси «Легше», він з\'явиться тут.</li>'}
const copy=async s=>{try{await navigator.clipboard.writeText(s);toast('Скопійовано')}catch{toast('Не вдалося скопіювати')}};
$('copyw').onclick=()=>{const a=[];for(let i=13;i>=0;i--){const d=ago(i),x=S.days[key(d)],n=did(key(d)).map(t=>t.t);if(x&&(x.energy>=0||n.length))a.push(`${d.toLocaleDateString('uk')}: сили: ${x.energy<0?'не вказано':EN[x.energy].toLowerCase()}; зроблено: ${n.join(', ')||'нічого не записано'}`)}copy(a.length?`Мій стан за два тижні\n${a.join('\n')}\nДопомагало: ${helps().map(h=>h[0]).join(', ')||'поки не помічено'}${feelTop()?`\nПочуття в нотатках: ${feelTop()}`:''}`:'За два тижні записів нема.')};
$('wipe').onclick=()=>$('dwipe').showModal();
$('wipeyes').onclick=async()=>{const ks=new Set([...cids,...Object.keys(S.days),...Object.keys(S.pics||{})]),w=now(),was=!!KR||cids.has('key'),acc=store&&(may()||cids.size);ks.delete('me');ks.delete('key');
 S={days:{},pics:{},me:{u:w,wiped:w,...(ok==='acc'?{ok:{m:'acc',t:w}}:{})}};boxed=DK=null;KR=was?{u:w,off:true}:null;dirty.clear();cur=null;$('dwipe').close();if(LK&&!HOST||ok!=='acc')dropLS(LK);local();lockView();render();let good=true;
 if(acc)try{await path('me').set(copyOf(S.me));for(const k of ks)await path(k).delete();if(was)await path('key').set(copyOf(KR))}catch{good=false;dirty.add('me');if(was)dirty.add('key')}toast(good?'Усі записи стерто':'Тут стерто, але в акаунті не все. Спробуй ще раз з інтернетом')};

/* ---------- день і ніч ---------- */
const MOON='M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z',SUN='M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M5 19l1.400-1.400M17.600 6.400 19 5';
function skyView(){const m=sky(),n=document.documentElement.dataset.sky==='night';if($('moon').dataset.n!==String(n)){$('moon').dataset.n=n;$('moon').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n?SUN:MOON}"/></svg>`;$('moon').setAttribute('aria-label',n?'Увімкнути денний сад':'Увімкнути нічний сад')}$('skyset').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))}
const setSky=m=>{try{localStorage.potrohuSky=m}catch{}skyView()};
$('moon').onclick=()=>setSky(document.documentElement.dataset.sky==='night'?'day':'night');$('skyset').onclick=e=>{if(e.target.dataset.m)setSky(e.target.dataset.m)};
skyView();setInterval(skyView,60000);matchMedia('(prefers-color-scheme:dark)').addEventListener('change',skyView);
new MutationObserver(skyView).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ---------- SOS, діалоги, навігація ---------- */
$('sos').onclick=()=>{perView();sosPlan();if($('dper').open)$('dper').close();$('dsos').showModal();$('dsos').scrollTop=0};
$('sosb').onclick=()=>{location.hash='breathe';document.body.dataset.view='breathe';$('dsos').close()};
/* ---------- записи дня: нотатки (n), турботи (w), ліки (m) ---------- */
const rid=()=>now().toString(36)+Math.random().toString(36).slice(2,6);
const ent=(kind,n=60)=>{const o=[];for(const k in S.days)if(k>=key(ago(n)))for(const[id,x]of Object.entries(S.days[k].notes||{}))if(!x.x&&x.k===kind)o.push({id,d:k,...x});return o.sort((a,b)=>b.c-a.c)};
const addEnt=(o,id=rid())=>{(day().notes??={})[id]={c:now(),...o,u:now()};save(key());return id};
const updEnt=(id,d,o)=>{const x=S.days[d]?.notes?.[id];if(x){Object.assign(x,o,{u:now()});save(d)}};

/* ---------- почуття й підтримка ---------- */
// назва, квітка, колір, слова підтримки, слова-підказки в тексті
const FE=[
['Погано','#aebdf7',[['втома','lon','Втома не лінь. Мабуть, ти вже довго тримаєш багато.','втом|виснаж|нема сил|немає сил|без сил|устал'],['сум','vol','Сумувати боляче. І можна стільки, скільки треба.','сумн|сумую|плач|груст'],['самотність','dzv','Самотність болить по-справжньому. Хотіти тепла поруч природно.','самотн|один на один|нікому не потріб|одинок'],['порожнеча','rom','Коли всередині порожньо, це теж важко, навіть якщо ззовні не видно.','порожн|нічого не відчуваю|пусто'],['безнадія','mal','Безнадія говорить так, ніби знає майбутнє. Вона його не знає.','безнад|нічого не зміниться|немає сенсу|нема сенсу|безвих'],['біль','mak','Те, що з тобою, справді болить. Це не перебільшення.','боляче|болить|больно']]],
['Тривожно','#a5e3dc',[['тривога','vol','Тривога голосна, бо намагається вберегти. Її можна помітити й повільно видихнути.','тривож|тривог|хвилююс|тревог'],['страх','dzv','Боятися не слабкість. Подивись навколо: що зараз тебе тримає?','страш|боюс|боюся|страх'],['напруга','lon','Тіло довго було напоготові. Плечі можна опустити просто зараз.','напруж|напруг'],['розгубленість','rom','Не знати, що робити, нормально. Відповідь не потрібна сьогодні.','не знаю, що робити|не знаю що робити|розгублен'],['безсилля','mal','Є речі, які від тебе не залежать. Безсилля перед ними не твоя провина.','безсил|нічого не можу зробити']]],
['Злюся','#ffb9a8',[['злість','mak','Злість часто показує, що зачепили щось важливе. Відчувати її можна.','злюс|злість|бісить|ненавиджу їх|злюсь'],['образа','mal','Тебе зачепило, і це має значення.','образ|обидно|обидел'],['роздратування','son','Коли сил мало, дратує все. Це не робить тебе поганою людиною.','драту|раздраж'],['ревнощі','mak','Ревнувати боляче. За цим часто стоїть страх втратити важливе.','ревну']]],
['Гризу себе','#d9c6fb',[['провина','dzv','Відчувати провину ще не означає, що вона справді твоя.','винна|винен|провин|моя вина|виноват'],['сором','mal','Сором каже ховатися. А ти це називаєш, і це сміливо.','соромн|сором|стыдно'],['самокритика','vol','Внутрішній голос буває жорстоким. Це голос, а не правда про тебе.','я нікчем|ненавиджу себе|я тупа|я тупий|я поган|я невдах|ничтож'],['розчарування','lon','Гірко, коли виходить не так. Це не підсумок твого життя.','розчаруван|нічого не виходить|не вдалос']]],
['Сумую за кимось','#b9d8f5',[['горе','rom','Горе не треба перемагати. Воно таке велике, бо дороге було велике.','помер|загинув|загинул|втратил|горе'],['туга','lon','Тужити означає, що було щось дуже дороге.','тужу|туга|скучаю|сумую за']]],
['Є й світле','#ffe2a0',[['полегшення','rom','Хай ця мить побуде з тобою.','легше|полегш'],['спокій','lon','Хай ця мить побуде з тобою.','спокійно'],['вдячність','mal','Добре, що це помітилося.','вдячн'],['ніжність','mak','Добре, що є кого чи що так відчувати.','ніжн'],['надія','son','Навіть маленька надія рахується.','надія є|сподіваюс']]]
].map(([n,c,w])=>({n,c,w:w.map(([n,f,s,r])=>({n,f,s,r:new RegExp(r),c}))}));
const FA=FE.flatMap(b=>b.w),feel=n=>FA.find(f=>f.n===n);
const BAD=/погано|важко|тяжко|жах|не можу|не витрим|не справля|плохо|хріново|паршиво|нестерпн|пекло/;
const GEN=['Звучить справді важко. Добре, що це не лишилося тільки всередині.','Тобі зараз нелегко, і це видно з твоїх слів. Нічого не треба виправляти просто зараз.','Стільки всього на одну людину. Можна просто побути з цим і нікуди не поспішати.','Це має значення. І ти маєш значення, навіть у такий день.'];
const DANGER=/не хочу жити|не хочу більше жити|сенсу жити|краще б мене не|мене не стало|смысла жить|жити не хо|самогуб|суїцид|суицид|покінчити|покончить|(в|у)бити себе|вб'ю себе|уб'ю себе|убить себя|убью себя|накласти на себе|хочу (по|в)мерти|хочу смерті|(по|в)мерти хочу|краще (по|в)мерти|краще б я не|хочу умереть|умереть хочу|не хочу жить|хочу зникнути|зникнути назавжди|хочу исчезнуть|краще без мене|легше без мене|лучше без меня|(по)?різати себе|поріжу себе|порезать себя|зашкодити собі|зробити собі боляче|не прокинутися|не проснуться|стрибнути з|повіситися|повеситься|наковтатися|попрощатися з усіма/;
const norm=s=>s.toLowerCase().replace(/[’ʼ`]/g,"'").replace(/\s+/g,' ');
const danger=s=>DANGER.test(norm(s));
const CRISIS=`<div class="crisis stack"><h2>Не лишайся з цим <em>наодинці</em></h2><p>Дякую, що це написано прямо. Якщо є думки про смерть або бажання собі зашкодити, подзвони зараз. Можна сказати лише: «Мені дуже погано, побудьте зі мною».</p><div class="row"><a class="b go" href="tel:112">112, якщо небезпечно</a><a class="b" href="tel:0800210160">0 800 210 160, поговорити</a></div><div class="row"><button data-do="person">Написати моїй людині</button><button data-do="sos">Уся допомога</button></div><small>Побудь поруч із людьми й відклади подалі все, чим можна собі зашкодити.</small></div>`;
// підбирається за словами просто на пристрої, без людини чи ШІ
function comfort(txt,fs=[]){const s=norm(txt),f=[...fs.map(feel).filter(Boolean),...FA.filter(f=>f.r.test(s)&&!fs.includes(f.n))].slice(0,2);if(f.length)return[...new Set(f.map(x=>x.s))].join(' ');return BAD.test(s)?GEN[s.length%GEN.length]:''}
document.addEventListener('click',e=>{const a=e.target.closest?.('[data-do]')?.dataset.do;if(!a)return;
 if(a==='person')openPer();else if(a==='sos')$('sos').click();else if(a==='food')openFood();else if(a==='letter')readLetter();
 else if(a==='min'){day().min=!day().min;save(key());cur=null;render();location.hash='today'}
 else if(a==='box'||a==='safe'){document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='care';setTimeout(()=>$(a==='box'?'cbox':'csafe').scrollIntoView({block:'start'}),60)}});

/* ---------- нотатник: розмите «погано» стає точним словом ---------- */
let fb=null,fs=[],lead='',fl=null;
const drop=(t,c,o={})=>`<button class="drop ${o.k||''}" style="--c:${c};--w:${o.w||104}px;--y:${o.y||0}px" ${o.a||''}>${o.i||''}<span>${t}</span></button>`;
function feelView(){const b=FE[fb];
 $('fq').innerHTML=b?'А якщо <em>точніше?</em>':fs.length?'Чи є ще <em>щось?</em>':'Що зараз <em>всередині?</em>';
 $('drops').innerHTML=b?b.w.map((f,i)=>{const on=fs.includes(f.n);return drop(f.n,f.c,{k:on?'on':'mid2',w:Math.max(96,f.n.length*9.4+22),y:[0,16,-6,10,2,14][i],i:on?Flower.icon(f.f,46):'',a:`data-f="${f.n}" aria-pressed="${on}"`})}).join('')+'<button class="t" data-back style="flex-basis:100%">Інші почуття</button>'
  :FE.map((b,i)=>drop(b.n,b.c,{k:'far',w:[128,116,104,118,126,108][i],y:[0,20,-6,8,-10,12][i],a:`data-b="${i}"`})).join('')+'<button class="t" data-find style="flex-basis:100%">Не знаю, що відчуваю</button>';
 hint();$('bouquet').innerHTML=fs.map(n=>`<button data-u="${n}" aria-label="Прибрати: ${n}">${Flower.icon(feel(n).f,38)}${n}</button>`).join('');sup()}
function setLead(){const t=$('note'),v=t.value,n=fs.length?'У мені зараз '+(fs.length>1?fs.slice(0,-1).join(', ')+' і '+fs.at(-1):fs[0])+'. ':'';t.value=lead&&v.startsWith(lead)?n+v.slice(lead.length):v.trim()?n+v:n;lead=n}
$('drops').onclick=e=>{const b=e.target.closest('button');if(!b)return;let foc;
 if('find'in b.dataset){fw={m:'find',s:0,a:[]};herb();location.hash='feel';return}
 if('back'in b.dataset){fb=null;foc='[data-b]'}else if(b.dataset.b){fb=+b.dataset.b;foc='[data-f]'}
 else{const f=b.dataset.f;fl=f;if(fs.includes(f))fs=fs.filter(x=>x!==f);else if(fs.length<3)fs=[...fs,f];else return toast('Три почуття вже є. Можна прибрати одне й додати інше');setLead();foc=`[data-f="${f}"]`}
 feelView();$('drops').querySelector(foc)?.focus()};
$('bouquet').onclick=e=>{const u=e.target.closest('button')?.dataset.u;if(u){fs=fs.filter(x=>x!==u);setLead();feelView()}};
let supT,supL='';function sup(){const v=$('note').value,h=danger(v)?CRISIS:(c=>c?`<p class="say">${c}</p>`:'')(comfort(v,fs));document.querySelector('[data-v=notes]').classList.toggle('crit',h===CRISIS);if(h!==supL){supL=h;$('sup').innerHTML=h}}
$('note').oninput=()=>{clearTimeout(supT);if(danger($('note').value))sup();else supT=setTimeout(sup,900);$('after').innerHTML=''};
$('nsave').onclick=()=>{const t=$('note').value.trim();if(!t){$('note').focus();return toast('Можна почати з одного слова')}
 const risk=danger(t),say=comfort(t,fs);addEnt({k:'n',t:t.slice(0,4000),f:fs});const n=fs.filter(x=>!FE[5].w.some(w=>w.n===x)).length||BAD.test(norm(t))||say;
 $('note').value='';fs=[];fb=null;lead='';feelView();noteList();
 $('after').innerHTML=risk?CRISIS:`<div class="card stack"><h2>Записано. <em>Можна видихнути</em></h2>${say?`<p class="say">${say}</p>`:''}${n?'<p>Що зараз було б добре?</p><div class="row"><a class="b" href="#breathe">Подихати</a><button data-do="person">Написати моїй людині</button><button data-do="box">Моя скринька</button><button data-hush>Нічого, просто побути</button></div>':''}</div>`;$('after').scrollIntoView({block:'center'})};
$('after').onclick=e=>{if('hush'in e.target.dataset)$('after').innerHTML='<p class="say">Добре. Просто побудь. Тут нічого не треба робити.</p>'};
$('ngo').onclick=()=>{const t=$('note').value,risk=danger(t);$('note').value='';fs=[];fb=null;lead='';feelView();$('after').innerHTML=risk?CRISIS:'<p class="say">Відпущено й ніде не збережено.</p>'};
let nAll=false;function noteList(){const a=ent('n',3650);$('nlist').innerHTML=a.length?`<h2>Раніше</h2>${a.slice(0,nAll?200:4).map(x=>`<article class="card"><div class="row" style="gap:4px">${(x.f||[]).map(n=>feel(n)?Flower.icon(feel(n).f,30):'').join('')}<small style="margin-right:auto">${new Date(x.c).toLocaleDateString('uk',{day:'numeric',month:'long'})}, ${new Date(x.c).toLocaleTimeString('uk',{hour:'2-digit',minute:'2-digit'})}</small><button class="t" data-id="${esc(x.id)}" data-d="${x.d}" aria-label="Прибрати нотатку">Прибрати</button></div><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(x.t)}</p></article>`).join('')}${a.length>4&&!nAll?`<button data-all>Показати всі (${a.length})</button>`:''}`:''}
$('nlist').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('all'in b.dataset){nAll=true;return noteList()}const{id,d}=b.dataset;updEnt(id,d,{x:true});noteList();toast('Прибрано',()=>{updEnt(id,d,{x:false});noteList()})};

/* ---------- думки: клубок розплутується з кожним кроком ---------- */
let kt=0,kr;const knotD=t=>{const N=64,p=Array.from({length:N},(_,i)=>{const u=i/(N-1),w=Math.pow(Math.sin(Math.PI*u),.45)*(1-t),lx=-10+u*340,ly=80+Math.sin(u*6.28)*12;return[lx*(1-w)+(160+Math.cos(i*.93)*62+Math.cos(i*2.31)*30)*w,ly*(1-w)+(80+Math.sin(i*1.19)*46+Math.sin(i*2.83)*20)*w]});let d=`M${p[0].map(v=>v.toFixed(1))}`;for(let i=1;i<N-1;i++)d+=`Q${p[i].map(v=>v.toFixed(1))} ${((p[i][0]+p[i+1][0])/2).toFixed(1)},${((p[i][1]+p[i+1][1])/2).toFixed(1)}`;return d};
function knot(to){cancelAnimationFrame(kr);const from=kt,t0=performance.now(),ms=matchMedia('(prefers-reduced-motion:reduce)').matches?1:1100;const f=n=>{const q=Math.min(1,Math.max(0,(n-t0)/ms)),e=q*q*(3-2*q);kt=from+(to-from)*e;$('knotp').setAttribute('d',knotD(kt));if(q<1)kr=requestAnimationFrame(f)};f(t0);kr=requestAnimationFrame(f)}
$('knotp').setAttribute('d',knotD(0));
const PANIC=[['Це тривога. Вона страшна, але <em>мине</em>','Напад паніки зазвичай триває від 5 до 20 хвилин і сам спадає. Його не треба перемагати.'],['Лишайся, де ти є, <em>якщо тут безпечно</em>','Постав стопи на підлогу. Обіприся спиною або руками.'],['Видихай <em>довше, ніж вдихаєш</em>','Вдих на 4, видих на 6. Кілька разів, без зусиль.'],...GR.map(g=>[g,'Поспішати нікуди.'])];
let wz={p:'home',s:0,t:''},wi=0,wtT=null,wtEnd=0;
const open=()=>ent('w').filter(x=>!x.done),wtime=()=>S.me.wt||'18:00';
const W=(h,b)=>`<div class="stack mid"><h2 class="big">${h}</h2></div>${b}`,back='<button class="t" data-w="home">До всіх вправ</button>';
function worry(){const n=open().length,el=$('wb'),{p,s}=wz;let k=0,h='';
 if(p==='home'){h=`<div class="opts">${[['tree','Думки крутяться по колу','Розплутати одну'],['now','Накриває просто зараз','Що робити в ці хвилини'],['check','Думка болить','Подивитися на неї чесніше'],['time','Час для турбот',n?`${n} ${plural(n,'думка чекає','думки чекають','думок чекають')} до ${wtime()}`:'Щодня 15 хвилин, решта дня вільна']].map(([a,t,d])=>`<button data-w="${a}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>`}
 else if(p==='tree'){k=[.1,.45,.8,.8,1,1][s];
  if(s===0)h=W('Що саме <em>крутиться?</em>',`<label class="sr" for="wt">Думка</label><textarea id="wt" rows="3" placeholder="Напиши одну думку, як є">${esc(wz.t)}</textarea><div class="row cen"><button class="go" data-w="n">Далі</button>${back}</div>`);
  if(s===1)h=W('Чи можна щось <em>з цим зробити?</em>',`<p class="qt">${esc(wz.t)}</p><div class="row cen"><button data-w="yes">Так, хоч трохи</button><button data-w="no">Ні, не від мене залежить</button><button data-w="no">Не знаю</button></div>`);
  if(s===2)h=W('Який <em>найменший</em> перший крок?',`<label class="sr" for="wa">Перший крок</label><input id="wa" maxlength="120" placeholder="Наприклад, знайти номер"><div class="row cen"><button class="go" data-w="do">Зробити зараз</button><button data-w="plan">Додати в план</button></div>`);
  if(s===3)h=W('Тоді це можна <em>відкласти</em>',`<p class="cenp">Не викинути, а записати й повернутися о ${wtime()}. Думати про це весь день не доведеться.</p><div class="row cen"><button class="go" data-w="park">Відкласти до ${wtime()}</button><button data-w="drop">Просто відпустити</button></div>`);
  if(s===4)h=W('Записано. До того часу <em>можна не тримати</em>','<p class="cenp">Якщо думка прийде знову, скажи їй: «Я пам\'ятаю, у тебе є час». А тепер поверни увагу до чогось тут.</p><div class="row cen"><a class="b go" href="#breathe">Подихати</a><a class="b" href="#sounds">Тихі звуки</a><button data-w="home">Готово</button></div>');
  if(s===5)h=W('Нитка <em>розплуталася</em>','<p class="cenp">Це була думка. Якщо повернеться, її можна відпустити ще раз.</p><div class="row cen"><button data-w="home">Готово</button></div>')}
 else if(p==='now'){k=s/PANIC.length;h=s<PANIC.length?W(PANIC[s][0],`<p class="cenp">${PANIC[s][1]}</p><div class="row cen"><button class="go" data-w="n">Далі</button>${s===2?'<a class="b" href="#breathe">Дихати з квіткою</a>':''}${back}</div>`):W('Ти тут. <em>Хвиля спадає</em>',`<p class="cenp">Після такого часто приходить втома. Випий води й побудь у тиші.</p><div class="row cen"><button data-w="now">Ще раз</button><button data-do="person">Написати моїй людині</button>${back}</div>`);
  h+='<p class="s cenp">Сильний біль у грудях, непритомність або не стає легше понад 20 хвилин? Дзвони <a href="tel:103">103</a>.</p>'}
 else if(p==='check'){k=[.1,.4,.7,.9,1][s];const Q=[['Яка думка <em>болить?</em>','Наприклад, «я всіх підводжу»'],['Що тут факт, <em>а що здогад?</em>','Факт: що сталося. Здогад: що я про це думаю'],['Що почув би від тебе <em>друг із такою думкою?</em>','Ті самі слова підходять і тобі'],['Як сказати це <em>чесніше?</em>','Мені зараз важко, але…']];
  h=s<4?W(Q[s][0],`${s?`<p class="qt">${esc(wz.a[0])}</p>`:''}<label class="sr" for="wt">Відповідь</label><textarea id="wt" rows="3" placeholder="${Q[s][1]}"></textarea><div class="row cen"><button class="go" data-w="n">Далі</button>${back}</div>`)
  :W('Думка та сама, <em>а нитка рівніша</em>',`${wz.a[3]?`<p class="qt">${esc(wz.a[3])}</p>`:''}<p class="cenp">Не кожну думку вдається змінити, і це нормально. Досить того, що видно її збоку.</p><div class="row cen">${wz.a.some(Boolean)?'<button class="go" data-w="keep">Зберегти в нотатник</button>':''}${back}</div>`)}
 else if(p==='time'){const a=open();
  if(s===0){k=.5;h=W('Турботам теж <em>потрібен час</em>',`<p class="cenp">Щодня 15 хвилин, не перед самим сном. Решту дня нові тривожні думки записуй сюди й відкладай.</p><div class="card stack"><label>Мій час для турбот<input type="time" id="wtm" value="${wtime()}"></label><div class="row">${a.length?'<button class="go" data-w="go">Почати 15 хвилин</button>':''}<button data-w="rem">Нагадати в календарі</button></div><ul class="links">${a.map(x=>`<li><span style="flex:1;padding:11px 0;overflow-wrap:anywhere">${esc(x.t)}</span><button class="t" data-w="rm" data-id="${esc(x.id)}" data-d="${x.d}">Відпустити</button></li>`).join('')||'<li style="padding:10px 0">Зараз жодної турботи не відкладено.</li>'}</ul></div><div class="row cen">${back}</div>`)}
  else{const x=a[wi],m=Math.max(0,Math.ceil((wtEnd-now())/6e4));k=.5+.5*(1-(a.length-wi)/Math.max(1,wz.n));
   h=x&&m?W('Чи це <em>ще турбує?</em>',`<p class="qt">${esc(x.t)}</p><div class="row cen"><button data-w="gone">Уже ні</button><button data-w="act">Можна щось зробити</button><button data-w="stay">Так, хай іще побуде</button></div><p class="s cenp" id="wmin">Лишилося ${m} хв</p>`):(k=1,W('Час для турбот <em>завершено</em>','<p class="cenp">Що лишилося, почекає до завтра. Тепер зроби щось приємне або просто звичайне.</p><div class="row cen"><button class="go" data-w="home">Готово</button></div>'))}}
 el.innerHTML=h;knot(k)}
const wGo=o=>{Object.assign(wz,o);worry();($('wb').querySelector('textarea,input:not([type=time])')||$('wb').querySelector('button'))?.focus({preventScroll:true})};
const endWt=()=>{clearInterval(wtT);wtT=null};
$('wb').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const a=b.dataset.w,v=($('wt')||$('wa'))?.value.trim()||'';
 if(danger(v)){$('wb').innerHTML=CRISIS+`<div class="row cen">${back}</div>`;return}
 if(a==='home'){endWt();return wGo({p:'home',s:0,t:'',a:[]})}
 if(['tree','now','check','time'].includes(a))return wGo({p:a,s:0,t:'',a:[]});
 if(a==='n'){if(wz.p==='tree'){if(!v)return $('wt').focus();return wGo({t:v,s:1})}if(wz.p==='check'){if(!wz.s&&!v)return $('wt').focus();wz.a[wz.s]=v}return wGo({s:wz.s+1})}
 if(a==='yes')return wGo({s:2});if(a==='no')return wGo({s:3});
 if(a==='do'||a==='plan'){if(!v)return $('wa').focus();const id=addTask(v);if(wz.from){updEnt(wz.from.id,wz.from.d,{done:true});wz.from=null}if(a==='do'){endWt();cur={id};wz={p:'home',s:0,t:''};render();worry();return focusStep()}render();toast('Крок у плані. Думку можна відпустити');return wtT?wGo({p:'time',s:1}):wGo({s:5})}
 if(a==='park'){addEnt({k:'w',t:wz.t.slice(0,600)});return wGo({s:4})}
 if(a==='drop')return wGo({s:5});
 if(a==='keep'){const L=['Думка','Факти','Другові','Чесніше'];addEnt({k:'n',t:wz.a.map((x,i)=>x?`${L[i]}: ${x}`:'').filter(Boolean).join('\n'),f:[]});noteList();toast('Збережено в нотатник');return wGo({p:'home',s:0})}
 if(a==='rem'){ptab('rembox');location.hash='plan';$('rt').value='Час для себе';$('rh').value=wtime();$('rr').value='d';return}
 if(a==='rm'){const{id,d}=b.dataset;updEnt(id,d,{done:true});worry();toast('Відпущено',()=>{updEnt(id,d,{done:false});worry()});return}
 if(a==='go'){wi=0;wtEnd=now()+9e5;clearInterval(wtT);wtT=setInterval(()=>{const m=Math.ceil((wtEnd-now())/6e4);if(m<=0){endWt();if(wz.p==='time')worry()}else if($('wmin'))$('wmin').textContent=`Лишилося ${m} хв`},5000);return wGo({s:1,n:open().length})}
 const x=open()[wi];if(!x)return;
 if(a==='gone'){updEnt(x.id,x.d,{done:true});wGo({})}else if(a==='stay'){wi++;wGo({})}else if(a==='act')wGo({p:'tree',s:2,t:x.t,from:x})};
$('wb').onchange=e=>{if(e.target.id==='wtm'&&e.target.value){S.me.wt=e.target.value;save('me');toast('Час для турбот: '+e.target.value)}};

/* ---------- ніч без сну ---------- */
const BODY=['Стисни кулаки. Потримай. <em>Відпусти</em>','Підніми плечі до вух. <em>Опусти</em>','Стисни повіки й щелепу. <em>Розслаб</em>','Напруж живіт на вдиху. <em>Видихни</em>','Потягни пальці ніг. <em>Хай важчають</em>'];
let nz='home',ns=0;function night(){const k='<button class="t" data-n="home">Назад</button>';$('nb').innerHTML=
 nz==='home'?`<h1>Сон не треба <em>змушувати</em></h1><p>Навіть просто лежати спокійно вже відпочинок. На годинник можна не дивитися.</p><div class="opts">${[['mind','Думки не дають'],['body','Тіло напружене'],['up','Лежу вже довго'],['dream','Наснилося погане']].map(([a,t])=>`<button data-n="${a}"><b>${t}</b></button>`).join('')}</div><button class="t" data-n="snd">Увімкнути тиху мелодію на 20 хвилин</button><small>Якщо сон не йде кілька тижнів поспіль або вдень небезпечно хочеться спати, поговори з лікарем. Безсоння лікують.</small>`
 :nz==='mind'?`<h1>Хай полежить тут <em>до ранку</em></h1><p>Вночі все здається більшим. Напиши одним рядком, вирішувати зараз не треба.</p><label class="sr" for="nt">Думка</label><textarea id="nt" rows="3"></textarea><div class="row"><button class="go" data-n="save">Відкласти до ранку</button>${k}</div>`
 :nz==='saved'?`<h1>Записано. <em>Можна не тримати</em></h1><p>Думка чекатиме в розділі «Думки», у часі для турбот.</p><div class="row"><button data-n="mind">Є ще одна</button><button data-n="body">Розслабити тіло</button>${k}</div>`
 :nz==='up'?`<h1>Встань <em>ненадовго</em></h1><p>Якщо здається, що минуло хвилин двадцять, вийди з ліжка. Тьмяне світло, тепла ковдра, паперова книжка або тиха музика.</p><p>Повертайся, коли очі почнуть злипатися. Так ліжко знову стає місцем для сну, а не для боротьби. Можна повторити, скільки треба.</p><div class="row">${k}</div>`
 :nz==='body'?(ns<5?`<h1>${BODY[ns]}</h1><p>Без зусиль. Там, де болить, пропусти.</p><div class="row"><button class="go" data-n="next">Далі</button>${k}</div>`:`<h1>Тіло <em>важке й тепле</em></h1><p>Більше нічого робити не треба.</p><div class="row">${k}</div>`)
 :ns<6?`<h1>${ns?GR[ns-1]:'Це був сон. <em>Ти зараз тут</em>'}</h1><p>${ns?'Повільно.':'Увімкни маленьке світло. Відчуй ковдру під руками.'}</p><div class="row"><button class="go" data-n="next">Далі</button>${k}</div>`:`<h1>Ніч тиха. <em>Ти в цій кімнаті</em></h1><p>Якщо такі сни повторюються, про це варто розповісти психологу: з ними вміють працювати.</p><div class="row">${k}</div>`}
$('nb').onclick=async e=>{const a=e.target.closest('[data-n]')?.dataset.n;if(!a)return;
 if(a==='snd'){$('sleep').value='20';if(!Sound.on.dusk)document.querySelector('[data-s=dusk]').click();else sleep();return toast('Мелодія стихне за 20 хвилин')}
 if(a==='save'){const v=$('nt').value.trim();if(!v)return $('nt').focus();if(danger(v)){$('nb').innerHTML=CRISIS+'<button class="t" data-n="home">Назад</button>';return}addEnt({k:'w',t:v.slice(0,600)});nz='saved'}
 else if(a==='next')ns++;else{nz=a;ns=0}
 night();$('nb').querySelector('textarea,button')?.focus({preventScroll:true})};

/* ---------- моя опора ---------- */
const SAFE=[['signs','Як я помічаю, що стає небезпечно','Думки, відчуття в тілі, вчинки',['не відповідаю людям','не сплю','думаю, що всім заважаю']],['self','Що можу зробити без нікого','Те, що хоч трохи відволікає або заспокоює',['холодна вода на руки','дихання з довгим видихом','улюблена пісня']],['out','Де і з ким можна відволіктися','Не обов\'язково розповідати, що сталося',['кав\'ярня поруч','парк','сусіди']],['ppl','Кому скажу, що мені погано','Ім\'я та номер',[]],['pro','Фахівці та лінії допомоги','Мій лікар, психолог, гаряча лінія',['112','0 800 210 160']],['env','Як зроблю простір безпечнішим','Що віддати, замкнути або прибрати подалі й хто допоможе',['віддати ліки близькій людині','не лишатися вдома наодинці']],['why','Заради чого варто перечекати','Люди, тварини, місця, плани',[]]];
const safe=()=>S.me.safe||{},safeN=()=>SAFE.filter(s=>safe()[s[0]]?.trim()).length;
$('safel').innerHTML=SAFE.map(([k,t,h,c],i)=>`<li><details data-k="${k}"><summary><i>${i+1}</i>${t}</summary><div class="stack"><label>${h}<textarea rows="2" id="sf-${k}" maxlength="1000"></textarea></label>${c.length?`<div class="row chips">${c.map(x=>`<button type="button" data-c="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}</div></details></li>`).join('');
let sfT;const sfSave=(k,v)=>{(S.me.safe??={})[k]=v;clearTimeout(sfT);sfT=setTimeout(()=>{save('me');careTop()},500);local()};
$('safel').oninput=e=>sfSave(e.target.id.slice(3),e.target.value);
$('safel').onclick=e=>{const c=e.target.dataset.c;if(!c)return;const k=e.target.closest('details').dataset.k,t=$('sf-'+k);if(!t.value.includes(c))t.value=(t.value.trim()?t.value.trim()+'\n':'')+c;sfSave(k,t.value)};
const careTop=()=>{const n=safeN();$('safen').textContent=n?`Заповнено ${n} з ${SAFE.length}`:'Можна почати з одного пункту';$('safec').hidden=!n};
$('safec').onclick=()=>copy('Мій план безпеки\n'+SAFE.filter(s=>safe()[s[0]]?.trim()).map(s=>`${s[1]}:\n${safe()[s[0]].trim()}`).join('\n\n'));
// скринька
const pics=()=>Object.entries(S.pics||{}).filter(([,p])=>!p.x).sort((a,b)=>a[1].c-b[1].c);
const savePic=(k,o)=>{(S.pics??={})[k]={...S.pics[k],...o,u:now()};touch(k)};
function boxView(){const w=S.me.box||[];$('boxl').innerHTML=[...pics().map(([k,p],i)=>/^data:image\/jpeg;base64,[\w+/=]+$/.test(p.src)?`<figure style="--r:${[-3,2,-1.5,3][i%4]}deg"><img src="${p.src}" alt="Моє фото"><button data-p="${esc(k)}" aria-label="Прибрати фото">${I('M6 6l12 12M18 6L6 18')}</button></figure>`:''),...w.map((x,i)=>`<blockquote style="--r:${[2,-2,1.5][i%3]}deg">${esc(x.t)}<button data-i="${esc(x.id)}" aria-label="Прибрати слова">${I('M6 6l12 12M18 6L6 18')}</button></blockquote>`)].join('')||'<p class="s">Поки порожньо. Поклади сюди фото, теплі слова, спогад або причину дочекатися ранку.</p>'}
$('boxl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){const k=b.dataset.p,o=S.pics[k].src;savePic(k,{x:true,src:''});boxView();toast('Фото прибрано',()=>{savePic(k,{x:false,src:o});boxView()})}else{const o=S.me.box;S.me.box=o.filter(x=>x.id!==b.dataset.i);save('me');boxView();toast('Прибрано',()=>{S.me.box=o;save('me');boxView()})}};
$('boxf').onsubmit=e=>{e.preventDefault();const t=$('boxt').value.trim();if(!t)return;S.me.box=[...(S.me.box||[]),{id:rid(),t}];save('me');$('boxt').value='';boxView()};
$('boxp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(pics().length>=6)return toast('У скриньці вже 6 фото. Прибери одне, щоб додати нове');
 try{const u=URL.createObjectURL(f),im=new Image();im.src=u;await im.decode();let s=640,src;do{const q=Math.min(1,s/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*q;c.height=im.height*q;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);src=c.toDataURL('image/jpeg',.7);s*=.8}while(src.length>9e4&&s>200);URL.revokeObjectURL(u);savePic('pic-'+rid(),{c:now(),src,x:false});boxView()}catch{toast('Це фото не вдалося відкрити. Спробуй JPG або PNG')}};
// лист
const letters=()=>S.me.let||[];
function letView(){const a=letters();$('letn').textContent=a.length?`${a.length} ${plural(a.length,'лист чекає','листи чекають','листів чекають')} на важкий день`:'';$('letr').hidden=!a.length}
$('letc').onclick=e=>{const c=e.target.dataset.c;if(!c)return;const t=$('lett');t.value=(t.value.trim()?t.value.trimEnd()+'\n':'')+c+' ';t.focus()};
$('lets').onclick=()=>{const t=$('lett').value.trim();if(!t)return $('lett').focus();S.me.let=[...letters(),{id:rid(),t:t.slice(0,4000),c:now()}];save('me');$('lett').value='';letView();toast('Лист запечатано')};
let li=0;function readLetter(){const a=letters();if(!a.length)return;li=(li+1)%a.length;const x=a[li];$('ltx').textContent=x.t;$('ltd').textContent=new Date(x.c).toLocaleDateString('uk',{day:'numeric',month:'long',year:'numeric'});$('ltn').hidden=a.length<2;$('dlet').showModal()}
$('letr').onclick=readLetter;$('ltn').onclick=()=>{$('dlet').close();readLetter()};
$('ltrm').onclick=()=>{const o=S.me.let,x=letters()[li];S.me.let=o.filter(y=>y.id!==x.id);save('me');$('dlet').close();letView();render();toast('Лист прибрано',()=>{S.me.let=o;save('me');letView();render()})};
// моя людина
const MSG=['Мені зараз дуже важко. Не треба нічого вирішувати, просто побудь зі мною на зв\'язку.','Мені погано. Подзвони мені, будь ласка, коли зможеш.','Мені важко бути наодинці. Можеш приїхати або побути поруч?','Поговори зі мною про щось звичайне. Мені треба відволіктися.'];
const digits=()=>(S.me.pphone||'').replace(/[^\d+]/g,'');
function perView(){const m=S.me,d=digits();$('perh').innerHTML=m.pname?`${esc(m.pname)} <em>поруч</em>`:'Моя <em>людина</em>';$('percall').hidden=!d;$('percall').href='tel:'+d;$('persms').hidden=!d;$('persms').href='sms:'+d+'?&body='+encodeURIComponent($('msg').value);
 $('carep').textContent=m.pname||d?[m.pname,m.pphone].filter(Boolean).join(', '):'Той, кому можна написати без пояснень';
 $('person').innerHTML=d||m.pname?`<b>${esc(m.pname||'Моя людина')}</b>${d?`<a class="b" href="tel:${esc(d)}">Подзвонити</a>`:''}<button data-do="person">Написати</button>`:'<button data-do="person">Записати свою людину</button>'}
function openPer(){$('pname').value=S.me.pname||'';$('pphone').value=S.me.pphone||'';$('perd').open=!S.me.pname&&!S.me.pphone;perView();if(!$('dper').open)$('dper').showModal()}
$('msgs').innerHTML=['Побудь на зв\'язку','Подзвони мені','Побудь поруч','Відволічи мене'].map((t,i)=>`<button data-i="${i}">${t}</button>`).join('');$('msg').value=MSG[0];
$('msgs').onclick=e=>{const i=e.target.dataset.i;if(i){$('msg').value=MSG[i];perView()}};$('msg').oninput=perView;
$('psave').onclick=()=>{S.me.pname=$('pname').value.trim();S.me.pphone=$('pphone').value.trim();save('me');perView();$('perd').open=false};
$('copym').onclick=()=>copy($('msg').value);
const sosPlan=()=>{const a=SAFE.filter(s=>safe()[s[0]]?.trim());$('sosplan').innerHTML=a.length?`<h3>Мій план безпеки</h3><ol>${a.map(s=>`<li><small>${s[1]}</small><br>${esc(safe()[s[0]].trim()).replace(/\n/g,', ')}</li>`).join('')}</ol>`:'';$('soslet').hidden=!letters().length;$('sosbox').hidden=!pics().length&&!S.me.box?.length};

/* ---------- ліки, їжа, день-мінімум ---------- */
const meds=()=>[...(S.me.meds||[])].sort((a,b)=>a.h<b.h?-1:1),took=m=>{const x=day().notes?.['m-'+m.id];return x&&!x.x?x:null};
function medView(){$('medl').innerHTML=meds().map(m=>{const t=took(m);return`<li class="task ${t?'done':''}"><button class="ck" role="checkbox" aria-checked="${!!t}" aria-label="${esc(m.n)}, ${m.h}" data-m="${esc(m.id)}">${t?Flower.icon('rom',36):'<i></i>'}</button><span style="overflow-wrap:anywhere"><b style="font-weight:600">${m.h}</b> ${esc(m.n)}${t?`<br><small>Прийнято о ${new Date(t.c).toLocaleTimeString('uk',{hour:'2-digit',minute:'2-digit'})}</small>`:''}</span><button class="t" data-r="${esc(m.id)}" aria-label="Прибрати ${esc(m.n)}">Прибрати</button></li>`}).join('')||'<li style="padding-bottom:10px">Тут поки порожньо. Записуй лише те, що призначив лікар.</li>'}
$('medl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){const id='m-'+b.dataset.m,on=took({id:b.dataset.m});if(on)updEnt(id,key(),{x:true});else addEnt({k:'m',x:false},id);medView();render();$('medl').querySelector(`[data-m="${b.dataset.m}"]`)?.focus()}else{const o=S.me.meds;S.me.meds=o.filter(m=>m.id!==b.dataset.r);save('me');medView();toast('Прибрано',()=>{S.me.meds=o;save('me');medView()})}};
$('medf').onsubmit=e=>{e.preventDefault();const n=$('medn').value.trim(),h=$('medh').value;if(!n||!h)return $('medn').focus();S.me.meds=[...(S.me.meds||[]),{id:rid(),n,h}];save('me');$('medn').value='';medView();render()};
$('medr').onclick=()=>{ptab('rembox');$('rt').value='Подбати про себе';$('rh').value=meds()[0]?.h||'09:00';$('rr').value='d';$('rgo').focus()};
const FOOD=[['Нічого не готувати','Дістати й з\'їсти, можна прямо з пачки',['Банан','Йогурт','Хліб із сиром','Горіхи','Печиво з молоком']],['Вистачить окропу','Залити й почекати кілька хвилин',['Швидка вівсянка','Суп із пакетика','Картопляне пюре','Локшина']],['Є десять хвилин','Одна сковорідка або каструля',['Яєчня','Вареники','Макарони з сиром']],['Їжа не лізе','Маленькими ковтками теж рахується',['Кефір','Тепле молоко','Бульйон','Кисіль','Фруктове пюре']]];
$('foodl').innerHTML=FOOD.map(([h,p,a])=>`<div class="stack" style="gap:7px"><h3>${h}</h3><small>${p}</small><div class="row chips">${a.map(x=>`<button data-f="${x}">${x}</button>`).join('')}</div></div>`).join('');
const openFood=()=>$('dfood').showModal();
$('foodl').onclick=e=>{const f=e.target.dataset.f;if(!f)return;$('dfood').close();cur={id:addTask('Поїсти: '+f.toLowerCase(),0,['Дістати й сісти','Кілька шматочків або ковтків'])};render();focusStep()};
$('foodc').onclick=()=>copy('Запас на важкі дні: банани, йогурт, хліб, сир, горіхи, печиво, швидка вівсянка, суп і пюре в пакетиках, яйця, заморожені вареники, макарони, кефір, фруктове пюре, вода.');
const isFood=t=>t.t==='З\'їсти щось просте'||t.t.startsWith('Поїсти: '),MINI=[['Вода','Випити води','#cfe6ff','#7fb2f5'],['Їжа','','#ffe3b8','#ffb199'],['Ліки','Прийняти призначені ліки','#c6f5ec','#66c5d8'],['Відпочинок','Полежати й відпочити','#d5ccff','#9c92f2']];
const minDone=i=>{const ts=tasks(key()).filter(t=>t.done);if(i===1)return ts.find(isFood);if(i===2&&meds().length)return meds().every(took);return ts.find(t=>t.t===MINI[i][1])};
const isMin=t=>isFood(t)||MINI.some(m=>m[1]===t.t);
function minView(){const n=MINI.filter((_,i)=>minDone(i)).length;focusOn('rom',n/4);$('step').innerHTML=`<h1>Сьогодні досить <em>цього</em></h1><p>Решта справ сховалася й почекає. Навіть одне коло вже багато.</p><div class="mini">${MINI.map((m,i)=>{const d=minDone(i);return`<button data-mi="${i}" aria-pressed="${!!d}" style="--a:${m[2]};--b:${m[3]}">${d?Flower.icon(['lon','mak','rom','dzv'][i],44):''}<span>${m[0]}</span></button>`}).join('')}</div>`}
$('step').addEventListener('click',e=>{const i=e.target.closest('[data-mi]')?.dataset.mi;if(i==null)return;if(i==='1'&&!minDone(1))return openFood();if(i==='2'&&meds().length){ptab('medbox');location.hash='plan';return}
 const n=MINI[i][1],t=tasks(key()).find(t=>i==='1'?isFood(t)&&t.done:t.t===n);if(t)upd(t.id,{done:!t.done});else upd(addTask(n,0),{done:true});render();$('step').querySelector(`[data-mi="${i}"]`)?.focus()});
function softView(){const h=new Date().getHours(),m=day().min;$('eq').hidden=$('energy').hidden=!!m;$('soft').innerHTML=(m?'<button data-do="min">Повернути звичайний день</button>':day().energy===0?'<button data-do="min">Лишити тільки найпростіше</button>':'')+(day().energy===0&&letters().length?'<button data-do="letter">У тебе є лист</button>':'')+(m?'':pth().cur?`<a class="b" href="#paths" data-path>${pdef(pth().cur)[1].replace(/<\/?em>/g,'')}: крок ${pdone(pth().cur)+1}</a>`:'<a class="b" href="#paths">Короткий шлях</a>')+(h>=22||h<5?'<a class="b" href="#night">Не спиться?</a>':'')}
const feelTop=()=>{const m={};for(const x of ent('n',14))for(const f of x.f||[])m[f]=(m[f]||0)+1;return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([f,n])=>n>1?`${f} (${n})`:f).join(', ')};
function careAll(){ritView();pathView();for(const[k]of SAFE){const t=$('sf-'+k);if(document.activeElement!==t)t.value=safe()[k]||''}careTop();boxView();letView();perView();medView();noteList();softView();if(!$('wb').contains(document.activeElement)&&wz.p==='home')worry()}
/* ---------- гербарій: вчимося розрізняти почуття ---------- */
const pairOf=n=>Feel.P.filter(p=>p[0]===n||p[1]===n),other=(p,n)=>p[0]===n?p[1]:p[0],cap=s=>s[0].toUpperCase()+s.slice(1),low=s=>s[0].toLowerCase()+s.slice(1);
const spec=(n,x='')=>{const f=feel(n);return`<button class="spec" data-open="${n}" style="--c:${f.c}">${Flower.icon(f.f,52)}<span>${n}</span>${x}</button>`};
const cmp=p=>`<article class="card stack cmp"><h3 class="qq">${p[2]}</h3><div class="vs">${[0,1].map(i=>`<div style="--c:${feel(p[i]).c}"><button class="t" data-open="${p[i]}">${Flower.icon(feel(p[i]).f,40)}<b>${cap(p[i])}</b></button><p>${p[3+i]}</p></div>`).join('')}</div></article>`;
let fw={m:'all',s:0,a:[],r:0},fo=null;
function herb(){const el=$('hb'),{m,s,a}=fw,bk='<button class="t" data-h="all">До гербарію</button>';let h='';
 if(m==='all')h=`<div class="opts"><button data-h="find"><b>Не знаю, що відчуваю</b><small>Три запитання, які підкажуть</small></button><button data-h="pairs"><b>Розрізнити схожі</b><small>Провина чи сором, тривога чи страх</small></button><button data-h="try"><b>Спробувати на ситуаціях</b><small>Без балів і правильних відповідей</small></button></div>${FE.map(b=>`<div class="sheetf"><h2>${b.n}</h2><div class="specs">${b.w.map(f=>spec(f.n)).join('')}</div></div>`).join('')}`;
 else if(m==='find'){if(s<3)h=`<h2 class="big cenp">${Feel.Q[s][0]}</h2><div class="row cen">${Feel.Q[s][1].map(([t],i)=>`<button data-h="ans" data-i="${i}">${t}</button>`).join('')}</div><div class="row cen"><button class="t" data-h="ans" data-i="-1">Не знаю</button>${bk}</div>`;
  else{const c={};a.forEach((i,q)=>i>=0&&Feel.Q[q][1][i][1].forEach((n,k)=>c[n]=(c[n]||0)+3-k*.4));const top=Object.entries(c).sort((x,y)=>y[1]-x[1]).slice(0,3).map(x=>x[0]);
   const p=Feel.P.find(p=>top.includes(p[0])&&top.includes(p[1]));
   h=top.length?`<h2 class="big cenp">Може, це <em>щось із цього?</em></h2><div class="specs cen">${top.map(n=>spec(n)).join('')}</div><p class="cenp">Торкнися квітки й прочитай. Може бути кілька почуттів одразу. Якщо не відгукується жодне, підказка просто не вгадала.</p>${p?cmp(p):''}<div class="row cen"><button data-h="find">Ще раз</button>${bk}</div>`:`<h2 class="big cenp">Не знати <em>теж нормально</em></h2><p class="cenp">Іноді почуття стають видні пізніше. Почни з тіла: де зараз тепло, а де стиснуто?</p><div class="row cen"><button data-h="find">Ще раз</button><a class="b" href="#breathe">Подихати</a>${bk}</div>`}}
 else if(m==='pairs')h=`<h2 class="big cenp">Схожі, <em>але різні</em></h2>${Feel.P.map(cmp).join('')}<div class="row cen">${bk}</div>`;
 else{const x=Feel.S[s%Feel.S.length];h=`<p class="qt" style="font-size:27px">${x[0]}</p><p class="cenp">Що тут могло б бути в тебе?</p><div class="specs cen" id="tryb">${x[1].map(([n],i)=>`<button class="spec" data-h="pick" data-i="${i}" aria-pressed="${a.includes(i)}" style="--c:${feel(n).c}">${Flower.icon(feel(n).f,52)}<span>${n}</span></button>`).join('')}</div>${a.map(i=>`<p class="say">${x[1][i][1]}</p>`).join('')}<div class="row cen">${a.length?'<button class="go" data-h="more">Інша ситуація</button>':''}${bk}</div>`}
 el.innerHTML=h}
$('hb').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const h=b.dataset.h,i=+b.dataset.i;
 if(h==='ans'){fw.a.push(i);fw.s++}else if(h==='pick'){if(!fw.a.includes(i))fw.a=[...fw.a,i];herb();$('hb').querySelector(`[data-h=pick][data-i="${i}"]`).focus({preventScroll:true});return}
 else if(h==='more'){fw.s++;fw.a=[]}else fw={m:h,s:h==='try'?Math.random()*Feel.S.length|0:0,a:[]};
 herb();scrollTo(0,0);$('hb').querySelector('button')?.focus({preventScroll:true})};
document.addEventListener('click',e=>{const n=e.target.closest?.('[data-open]')?.dataset.open;if(n)openFeel(n)});
function openFeel(n){fo=n;const f=feel(n),k=Feel.K[n],c=ent('n',3650).filter(x=>x.f?.includes(n)).length;
 $('dfeel').style.setProperty('--c',f.c);$('dfb').innerHTML=`<div class="press">${Flower.icon(f.f,120)}<h2 id="dfh">${cap(n)}</h2></div><p style="font-size:18px">${k[0]}</p><dl><dt>У тілі</dt><dd>${k[1]}</dd><dt>У думках</dt><dd><em>${k[2]}</em></dd><dt>Про що може казати</dt><dd>${k[3]}</dd></dl>${n==='безнадія'||n==='біль'?'<p>Якщо приходять думки не жити, не лишайся з ними наодинці. <button data-do="sos">Допомога</button></p>':''}${pairOf(n).length?`<h3>Легко сплутати</h3>${pairOf(n).slice(0,3).map(p=>`<div class="mixu"><p><b>${p[2]}</b></p><small>${cap(p[0])}: ${low(p[3])}</small><br><small>${cap(p[1])}: ${low(p[4])}</small><br><button class="t" data-open="${other(p,n)}">Подивитися: ${other(p,n)}</button></div>`).join('')}`:''}<label>Як це буває в мене<textarea id="fmy" rows="2" maxlength="500" placeholder="Коли приходить, де відчуваю, що допомагає">${esc(S.me.fl?.[n]||'')}</textarea></label>${c?`<small>У твоїх нотатках: ${c} ${plural(c,'раз','рази','разів')}</small>`:''}`;
 $('dfadd').hidden=fs.includes(n);if(!$('dfeel').open)$('dfeel').showModal();$('dfeel').scrollTop=0}
const keepMy=()=>{const t=$('fmy');if(!t||!fo)return;const v=t.value.trim();if(v!==(S.me.fl?.[fo]||'')){(S.me.fl??={})[fo]=v;save('me')}};
$('dfb').onchange=e=>{if(e.target.id==='fmy')keepMy()};$('dfeel').addEventListener('close',keepMy);
$('dfadd').onclick=()=>{if(fs.length>=3)return toast('У нотатці вже три почуття');if(!fs.includes(fo))fs=[...fs,fo];setLead();fb=null;fl=fo;feelView();$('dfeel').close();location.hash='notes'};
// підказка в нотатнику: чи це справді воно
function hint(){const n=fl&&fs.includes(fl)?fl:null;$('fcard').innerHTML=n?(()=>{const k=Feel.K[n],p=pairOf(n)[0];return`<div class="card stack" style="gap:9px"><h3>${cap(n)}. Схоже на твоє?</h3><p>${k[0]}</p><small>У тілі: ${k[1][0].toLowerCase()+k[1].slice(1)}</small>${p?`<p><b style="font-weight:600">${p[2]}</b></p><small>${cap(p[0])}: ${low(p[3])}<br>${cap(p[1])}: ${low(p[4])}</small>`:''}<div class="row">${p&&!fs.includes(other(p,n))?`<button data-swap="${other(p,n)}">Радше ${other(p,n)}</button>`:''}<button class="t" data-open="${n}">Докладніше</button></div></div>`})():''}
$('fcard').onclick=e=>{const w=e.target.dataset.swap;if(!w)return;fs=fs.map(x=>x===fl?w:x);fl=w;fb=FE.findIndex(b=>b.w.some(f=>f.n===w));setLead();feelView();$('drops').querySelector(`[data-f="${w}"]`)?.focus({preventScroll:true})};
/* ---------- ритуали: після того, що вже роблю ---------- */
const rits=()=>S.me.rit||[],mark=id=>{const x=day().notes?.[id];return x&&!x.x?x:null};let rEd=null;
function ritView(){$('ritl').innerHTML=rits().map(r=>{const m=mark('r-'+r.id)?.m||[];return`<li class="card rit" data-id="${esc(r.id)}"><p class="anc">Після того як я <em>${esc(r.a)}</em></p><ul>${r.s.map((t,i)=>{const d=m.includes(i);return`<li class="${d?'done':''}"><button class="ck" role="checkbox" aria-checked="${d}" aria-label="${esc(t)}" data-s="${i}">${d?Flower.icon(kind(r.a),34):'<i></i>'}</button><span>${esc(t)}</span></li>`}).join('')}</ul><div class="row">${m.length&&m.length<r.s.length?'<small style="flex:1">Цього вже досить.</small>':m.length?'<small style="flex:1">Є. На сьогодні все.</small>':'<span style="flex:1"></span>'}<button class="t" data-e>Змінити</button><button class="t" data-x>Прибрати</button></div></li>`}).join('');
 const p=Paths.R.filter(p=>!rits().some(r=>r.a===p[0]));$('ritp').innerHTML=p.map(x=>`<button data-i="${Paths.R.indexOf(x)}">Після того як я ${x[0]}</button>`).join('');$('ritph').hidden=!p.length}
$('ritl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.rit').dataset.id,r=rits().find(x=>x.id===id);
 if(b.dataset.s){const i=+b.dataset.s,k='r-'+id,o=mark(k)?.m||[],m=o.includes(i)?o.filter(x=>x!==i):[...o,i];if(mark(k))updEnt(k,key(),{m,x:!m.length});else addEnt({k:'r',t:cap(r.a),m,x:false},k);render();$('ritl').querySelector(`[data-id="${id}"] [data-s="${i}"]`)?.focus({preventScroll:true})}
 else if('e'in b.dataset){rEd=id;$('ra').value=r.a;$('rs').value=r.s.join('\n');$('ritd').open=true;$('ritgo').textContent='Зберегти зміни';$('ra').focus()}
 else{const o=S.me.rit;S.me.rit=o.filter(x=>x.id!==id);save('me');ritView();toast('Прибрано',()=>{S.me.rit=o;save('me');ritView()})}};
$('ritp').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const[a,s]=Paths.R[i];S.me.rit=[...rits(),{id:rid(),a,s:[...s]}];save('me');ritView();toast('Ритуал додано. Його можна змінити')};
$('ritf').onsubmit=e=>{e.preventDefault();const a=$('ra').value.trim().replace(/^після того як я\s+/i,''),s=$('rs').value.split('\n').map(x=>x.trim()).filter(Boolean);if(!a)return $('ra').focus();if(!s.length)return $('rs').focus();
 const was=rEd&&rits().find(x=>x.id===rEd),r={id:was?rEd:rid(),a,s:s.slice(0,3).map(x=>x.slice(0,100))};if(was){if(was.s.join('\n')!==r.s.join('\n')&&mark('r-'+r.id))updEnt('r-'+r.id,key(),{x:true,m:[]});S.me.rit=rits().map(x=>x.id===rEd?r:x)}else S.me.rit=[...rits(),r];
 save('me');rEd=null;e.target.reset();$('ritd').open=false;$('ritgo').textContent='Додати ритуал';render();toast(s.length>3?'Збережено перші три дії. Менше легше':'Готово')};

/* ---------- короткі шляхи: сім кроків без дат ---------- */
const pth=()=>S.me.path||{},pdone=id=>pth().done?.[id]||0,pdef=id=>Paths.P.find(p=>p[0]===id);
const NODE=[[34,196],[92,168],[156,182],[206,140],[150,104],[208,66],[282,44]];
const trail=(n,f)=>`<svg class="trail" viewBox="0 0 320 226" role="img" aria-label="Пройдено ${n} з 7"><path d="M0 206C60 186 110 214 170 196S270 176 320 192V226H0Z" fill="var(--h1)"/><path d="M0 152C70 120 150 156 210 122S290 96 320 104V200C240 176 120 220 0 206Z" fill="var(--h2)" opacity=".75"/><path d="M-6 214C10 206 20 202 34 196S70 170 92 168S134 188 156 182S210 166 206 140S146 128 150 104S184 72 208 66S260 54 282 44S310 30 326 26" fill="none" stroke="var(--tr)" stroke-width="13" stroke-linecap="round"/>${NODE.map(([x,y],i)=>i<n?`<g transform="translate(${x} ${y})"><g class="fl" transform="scale(.8)">${Flower.head(f)}</g></g>`:`<circle cx="${x}" cy="${y}" r="${i===n?9:4.500}" fill="${i===n?'var(--act)':'var(--soft)'}"${i===n?' stroke="var(--solid)" stroke-width="4"':' opacity=".55"'}/>`).join('')}</svg>`;
let pv={id:null,easy:false,just:false};
function pathView(){const el=$('ptb'),id=pv.id,p=id&&pdef(id);
 if(!p){el.innerHTML=`<div class="stack mid"><h1>Короткі <em>шляхи</em></h1><p>Сім малих кроків в один бік. Без дат: шлях чекає стільки, скільки треба.</p></div><div class="plist">${Paths.P.map(x=>{const n=pdone(x[0]);return`<button data-p="${x[0]}">${Flower.icon(x[2],54)}<span><b>${x[1]}</b><small>${n>=7?'Пройдено':n?`Крок ${n+1} з 7 чекає`:x[3]}</small></span></button>`}).join('')}</div>`;return}
 const n=pdone(id),st=p[4][n],all='<button class="t" data-a="list">Усі шляхи</button>';
 el.innerHTML=`<p class="mid s">${p[1].replace(/<\/?em>/g,'')}</p>${trail(n,p[2])}<div class="stack mid" aria-live="polite">${n>=7?`<h1>Шлях <em>пройдено</em></h1><p>Сім кроків були твої. Те, що підійшло, можна залишити собі як ритуал.</p><div class="row cen"><button class="go" data-a="rit">Зробити ритуал</button><button data-a="again">Пройти ще раз</button>${all}</div>`
 :pv.just?`<h1>Є. На сьогодні <em>цього досить</em></h1><p>Наступний крок нікуди не подінеться.</p><div class="row cen"><a class="b go" href="#today">На сьогодні все</a><button data-a="more">Ще один крок</button><button class="t" data-a="undo">Повернути крок</button></div>`
 :`<h1>${pv.easy?st[2]:duo(st[0])}</h1><p>${pv.easy?'Це той самий крок, тільки менший. Він рахується так само.':st[1]}</p><div class="row cen"><button class="go" data-a="done">Зроблено</button>${pv.easy?'<button data-a="full">Звичайний крок</button>':'<button data-a="easy">Є легше?</button>'}</div><div class="row cen"><button class="t" data-a="plan">Додати в план</button>${all}</div><small>Не сьогодні? Просто закрий. Шлях почекає.</small>`}</div>`}
const setPath=(id,n)=>{S.me.path={cur:n>=7?null:id,done:{...pth().done,[id]:n}};save('me')};
$('ptb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,id=pv.id,n=id?pdone(id):0;
 if(b.dataset.p){pv={id:b.dataset.p,easy:false,just:false}}
 else if(a==='done'){const s=pdef(id)[4][n];addEnt({k:'p',t:pv.easy?s[2]:s[0],p:id,n,x:false},`p-${id}-${n}`);setPath(id,n+1);pv={id,easy:false,just:true};render()}
 else if(a==='undo'){const m=n-1,k=`p-${id}-${m}`;if(mark(k))updEnt(k,key(),{x:true});setPath(id,m);pv.just=false;render()}
 else if(a==='more')pv.just=false;else if(a==='easy')pv.easy=true;else if(a==='full')pv.easy=false;else if(a==='list')pv={id:null};
 else if(a==='again'){setPath(id,0);pv.just=false}
 else if(a==='plan'){const s=pdef(id)[4][n];addTask(pv.easy?s[2]:s[0]);render();return toast('Додано в план')}
 else if(a==='rit'){ptab('ritbox');location.hash='plan';$('ritd').open=true;$('ra').focus();return}
 pathView();scrollTo(0,0);$('ptb').querySelector('.go,button')?.focus({preventScroll:true})};

/* ---------- замок ---------- */
const FREE=['breathe','sounds'],dl0=$('dlock');
function lockView(){const l=locked(),v=document.body.dataset.view;document.documentElement.toggleAttribute('data-locked',l);$('soslock').hidden=!l;
 if(l){$('ask').hidden=true;$('lkt').textContent=boxed&&coded()&&boxed.key.kid!==KR.kid?'Код змінився на іншому пристрої. Введи новий. Якщо тут є записи, зроблені без інтернету, спершу введи старий, інакше вони зникнуть.':boxed?'Введи свій код або запасний.':'На цьому акаунті ввімкнено код. Введи його або запасний.';
  if(FREE.includes(v)){if(dl0.open)dl0.close()}else if(!dl0.open&&!document.querySelector('dialog[open]')){dl0.showModal();$('lk').focus()}}
 else if(dl0.open){dl0.close();$('lk').value='';$('lke').textContent=''}}
dl0.addEventListener('cancel',e=>e.preventDefault());document.addEventListener('close',()=>setTimeout(()=>locked()&&lockView()),true);
$('lkf').onsubmit=async e=>{e.preventDefault();const c=$('lk').value,b=$('lkgo');if(!c)return;b.disabled=true;b.textContent='Відкриваю…';$('lke').textContent='';let good=false;
 try{const nk=boxed&&coded()&&!DK&&KR.kid!==boxed.key.kid?await Vault.open(KR,c):null;if(nk){DK=nk;boxed=null;good=true;toast('Відкрито записи з акаунта')}
  if(boxed){const d=await Vault.open(boxed.key,c);if(d){const s=await Vault.read(d,boxed.x,'local');if(coded()&&KR.kid===boxed.key.kid)DK=d;boxed=null;absorb(s);good=true}}
  if(coded()&&!DK&&!boxed){const d=await Vault.open(KR,c);if(d){DK=d;good=true}}}catch{}
 b.disabled=false;b.textContent='Відкрити';$('lk').value='';
 if(!good){$('lke').textContent='Не підійшло. Перевір мову й великі літери.';$('lk').focus();return}
 if(locked())return lockView();ready=false;lockView();render();if(document.body.dataset.view==='paths')route();local();if(snap0)apply(snap0)};
$('lkb').onclick=()=>{location.hash='breathe';lockView()};$('lkw').onclick=()=>$('dwipe').showModal();
async function lockNow(){if(!coded()||!DK||ok==='no')return;document.activeElement?.blur?.();document.querySelectorAll('dialog[open]').forEach(d=>d.close());await new Promise(r=>setTimeout(r));
 await local();const s=S,r=KR,x=await Vault.seal(DK,s,'local');boxed={key:r,x,u:now()};DK=null;S=blank();cur=null;render();lockView()}
$('locknow').onclick=lockNow;let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)away=now();else if(away&&now()-away>3e5)lockNow()});

/* код: увімкнути, змінити, вимкнути */
let cm='',fresh=null;
function codeView(m){cm=m;fresh=null;const h={menu:'Код <em>увімкнено</em>',new:'Код для <em>записів</em>',change:'Новий <em>код</em>',off:'Вимкнути <em>код?</em>'};$('cdh').innerHTML=h[m];const pw=(id,l,a)=>`<label>${l}<input id="${id}" type="password" autocomplete="${a}" maxlength="200"></label>`;
 $('cdb').innerHTML=m==='menu'?'<p>Записи замикаються, коли сторінку закрито або її не видно понад 5 хвилин.</p><div class="row"><button type="button" data-g="change">Змінити код</button><button type="button" data-g="off">Вимкнути</button></div>'
 :(m==='new'?`<p>Записи буде зашифровано. Без коду їх не прочитає ні сховище, ні людина з твоїм пристроєм.</p><p>Код доведеться вводити щоразу, коли відкриваєш сторінку. Лінії допомоги, дихання й звуки працюють без нього, а твій план безпеки ні.</p>`:'')
 +(m!=='new'?pw('c0','Теперішній код або запасний','current-password'):'')+(m!=='off'?pw('c1','Новий код, щонайменше 8 символів','new-password')+pw('c2','Ще раз','new-password')+'<small>Краще кілька слів, ніж цифри: короткий PIN легко підібрати.</small>':'<p>Записи знову зберігатимуться без шифру.</p>')+'<p id="cde" role="alert"></p>';
 $('cdgo').hidden=m==='menu';$('cdgo').textContent=m==='off'?'Вимкнути':'Далі';$('cdx').textContent=m==='menu'?'Закрити':'Скасувати'}
$('codeb').onclick=()=>{if(ok==='no'||(ok===null&&!had)){toast('Спершу обери, де зберігати записи');return}if(store&&may()&&!(ready&&cloud)){toast('Для цього потрібен зв\'язок з акаунтом. Спробуй трохи згодом');return}codeView(coded()?'menu':'new');$('dcode').showModal()};
$('cdb').onclick=e=>{const g=e.target.dataset.g;if(g){codeView(g);$('c0')?.focus()}else if(e.target.id==='cdcopy')copy(fresh.sp)};
$('dcode').addEventListener('close',()=>{fresh=null;$('cdb').innerHTML=''});
$('cdf').onsubmit=async e=>{e.preventDefault();const b=$('cdgo'),err=t=>{$('cde').textContent=t};
 if(fresh){const f=fresh,pk=KR?.kid;$('dcode').close();if(locked())return;KR={...f.kr,u:now(),...(coded()?{prev:pk}:{})};DK=f.dk;dirty.add('key');allDirty();await local();later(0);where();return toast('Записи зашифровано')}
 const v=i=>$(i)?.value||'';if(cm!=='off'){const c=v('c1').trim();if(c.length<8)return err('Замало: потрібно хоча б 8 символів.');if(/^\d+$/.test(c))return err('Самі цифри легко підібрати. Додай слово.');if(new Set(c).size<4)return err('Забагато однакових символів.');if(c!==v('c2').trim())return err('Коди не збігаються.')}
 b.disabled=true;b.textContent='Зачекай…';
 try{let dk=null;if(cm!=='new'){dk=await Vault.open(KR,v('c0'));if(!dk){err('Теперішній код не підійшов.');return}}
  if(cm==='off'){KR={u:now(),off:true,prev:KR.kid};DK=null;allDirty();dirty.add('key');$('dcode').close();await local();later(0);where();toast('Код вимкнено');return}
  // після зміни коду ключ теж новий: старий код більше нічого не відкриє
  dk=await Vault.fresh();const sp=Vault.spare(),kr=await Vault.lock(dk,v('c1'),sp);if(!$('dcode').open)return;fresh={kr,dk,sp};
  $('cdh').innerHTML='Запасний <em>код</em>';$('cdb').innerHTML=`<p>Він відкриє записи, якщо забудеш свій. Збережи його окремо: на папері або в менеджері паролів.</p><p class="spare">${sp}</p><div><button type="button" id="cdcopy">Скопіювати</button></div><p>Показуємо один раз. Без обох кодів записи не відновить ніхто.</p>`}
 catch{err('Не вийшло. Спробуй ще раз.')}finally{b.disabled=false;b.textContent=fresh?'Запасний код збережено':cm==='off'?'Вимкнути':'Далі'}};

/* повний експорт */
const LAB={n:'Нотатка',w:'Тривожна думка',m:'Прийнято ліки',r:'Ритуал',p:'Крок шляху'};
function asText(){const o=['Потроху. Мої записи',new Date().toLocaleString('uk'),''],m=S.me,sec=(t,a)=>{a=a.filter(Boolean);if(a.length)o.push(t,...a.map(x=>'- '+x),'')};
 sec('ПЛАН БЕЗПЕКИ',SAFE.map(s=>safe()[s[0]]?.trim()&&`${s[1]}: ${safe()[s[0]].trim()}`));sec('БЛИЗЬКА ЛЮДИНА',[[m.pname,m.pphone].filter(Boolean).join(', ')]);sec('ЛІКИ',(m.meds||[]).map(x=>Object.entries(x).filter(([k,v])=>k!=='id'&&v&&typeof v!=='object').map(([,v])=>v).join(', ')));
 sec('НАГАДУВАННЯ',rems().map(x=>`${x.h} ${x.t}`));sec('РИТУАЛИ',(m.rit||[]).map(r=>`Після того як я ${r.a}: ${r.s.join('; ')}`));sec('ЛИСТИ СОБІ',(m.let||[]).map(x=>x.t));sec('СКРИНЬКА',(m.box||[]).map(x=>x.t));sec('ЯК ЦЕ БУВАЄ В МЕНЕ',Object.entries(m.fl||{}).map(([k,v])=>v&&`${k}: ${v}`));sec('МУЗИКА',(m.links||[]).map(x=>Object.values(x).filter(v=>typeof v==='string').join(' ')));
 for(const k of Object.keys(S.days).sort()){const d=S.days[k],e=Object.values(d.notes||{}).filter(x=>!x.x).sort((a,b)=>a.c-b.c);sec(k,[d.energy>=0&&'Сили: '+EN[d.energy].toLowerCase(),...tasks(k).map(t=>`${t.done?'Зроблено':'У плані'}: ${t.t}`),...e.map(x=>`${LAB[x.k]||'Запис'}${x.t?': '+x.t:''}${x.f?.length?` (${x.f.join(', ')})`:''}`)])}
 return o.join('\n')}
$('exp').onclick=()=>$('dexp').showModal();
$('dexp').onclick=async e=>{const f=e.target.dataset.f;if(!f)return;if(!dl)return toast('Тут не вдається зберегти файл');const st=`potrohu-${key()}.${f}`;
 try{await dl.save({filename:st,data:f==='txt'?asText():JSON.stringify({app:'potrohu',date:new Date().toISOString(),...S},null,1)});$('dexp').close()}catch{toast('Файл не збережено')}};
$('priv').onclick=()=>$('dpriv').showModal();

feelView();worry();night();herb();

document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let tt;function toast(m,undo){const t=$('toast');t.textContent=m;if(undo){const b=document.createElement('button');b.textContent='Скасувати';b.onclick=()=>{t.hidden=true;undo()};t.append(b)}t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,undo?7000:3500)}
const VS=['today','plan','paths','breathe','worry','sounds','night','notes','feel','care','week'],GRP={paths:'plan',feel:'notes',worry:'breathe',sounds:'breathe',night:'breathe',care:'notes'};
function route(){$('toast').hidden=true;const v=VS.includes(location.hash.slice(1))?location.hash.slice(1):'today';document.body.dataset.view=v;lockView();setTimeout(askView);document.querySelectorAll('[data-v]').forEach(e=>e.hidden=e.dataset.v!==v);document.querySelectorAll('.sub a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));skyView();if(v==='paths'&&pv.id!==(pth().cur||null)&&!pv.just){pv={id:pth().cur||null,easy:false,just:false};pathView()}if(v!=='paths')pv.just=false;if(v!=='feel'&&fw.m!=='all'){fw={m:'all',s:0,a:[]};herb()}if(v==='night'&&nz!=='home'){nz='home';night()}document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(GRP[v]||v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v!=='breathe'&&bt)stopB();scrollTo(0,0)}
addEventListener('hashchange',route);
let shown;function render(){shown=key();const h=new Date().getHours();$('hi').textContent=h<5?'Не спиться? Побудьмо тут':h<12?'Доброго ранку':h<18?'Привіт. Добре, що ти тут':'Добрий вечір';
 $('energy').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',day().energy===i));scene();stepView();$('en').hidden=!!cur;planView();remView();mine();weekView();where();careAll()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&shown!==key()){cur=sug=null;render()}});
const F=['rt','newtask','thought','sname','surl','note','lett'];window.claude?.hot?.snapshot?.(()=>({cur,gi,f:F.map(i=>$(i).value)}));
const boot=d=>{if(d?.f){F.forEach((i,n)=>$(i).value=d.f[n]||'');sup();cur=d.cur;gi=d.gi??-1;ground()}render();route()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
// записи відкриваємо лише тоді, коли відомо, чиї вони
if(HOST){$('main').inert=true;setTimeout(()=>{if(!LK)$('opening').hidden=false},700);const t=setTimeout(()=>openCopy(GUEST),8000);
 (async()=>{let d,u,id;try{[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);id=await u?.id()}catch{}clearTimeout(t);
  if(!d||!id){if(!LK)openCopy(GUEST);return}uid=id;store=d;openCopy(OLD+':'+id);
  d.collection('data/users/'+uid).onSnapshot(apply,()=>{ready=cloud=false;where()})})()}
else openCopy(OLD);
}
