/* Terapi Araçları: sahneler ve adımlar.
   Araçlara yazılanlar yalnızca ziyaretçinin tarayıcısında (sessionStorage) durur.
   Sayfanın güvenlik kuralı (connect-src 'none') dışarıya veri göndermeyi engeller. */
/* Bu sekmede giriş yapmamış ziyaretçi forma yönlendirilir. */
try{if(!sessionStorage.getItem("meslektas-giris"))location.replace("./")}catch(e){}
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let siz=false;
/* {sen|siz}: hitaba göre metin */
const t=s=>s.replace(/\{([^{}|]*)\|([^{}]*)\}/g,(m,a,b)=>siz?b:a);

/* ---------- çizim yardımcıları (sahne alanı 600 x 420) ---------- */
const R=(x,y,w,h,f,r=0,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ex}/>`;
const C=(x,y,r,f,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`;
const P=(d,f,ex='')=>`<path d="${d}" fill="${f}" ${ex}/>`;
const L=(d,c,w,ex='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const G=(s,st='',ex='')=>`<g style="${st}" ${ex}>${s}</g>`;
const mv=(x,y,s=1,r=0)=>`transform:translate(${x}px,${y}px) rotate(${r}deg) scale(${s});`;
const sky=(a,b,y)=>R(-2000,-1500,4600,1500+y,a)+R(-2000,y,4600,2500,b);
const wrap=(s,n,max)=>{const o=[];let l='';for(let w of String(s).trim().split(/\s+/)){while(w.length>n){if(l){o.push(l);l=''}o.push(w.slice(0,n-1)+'-');w=w.slice(n-1)}if((l+' '+w).trim().length>n){o.push(l);l=w}else l=(l+' '+w).trim()}if(l)o.push(l);if(o.length>max){o.length=max;o[max-1]=o[max-1].slice(0,n-1)+'…'}return o};
const T=(s,x,y,z=24,f='#fff',n=18,max=2,a='middle',halo='')=>{const o=wrap(s,n,max),y0=y-(o.length-1)*z*.58+z*.35;return`<text text-anchor="${a}" font-size="${z}" font-weight="700" font-family="Onest,sans-serif" fill="${f}" ${halo?`stroke="${halo}" stroke-width="${z*.28}" stroke-linejoin="round" paint-order="stroke"`:''}>${o.map((l,i)=>`<tspan x="${x}" y="${(y0+i*z*1.16).toFixed(1)}">${esc(l)}</tspan>`).join('')}</text>`};
const box=(s,x,y,o={})=>{if(!s)return'<g></g>';const {z=22,n=18,max=3,bg='#fff',f='#1a1e2b',tail,al=0}=o,ln=wrap(s,n,max),w=Math.max(...ln.map(l=>l.length))*z*.58+32,h=ln.length*z*1.16+18,cx=x+al*w/2;return`<g>${tail?P(`M${cx-16} ${y+h/2-4} L${tail[0]} ${tail[1]} L${cx+16} ${y+h/2-4}Z`,bg):''}${R(cx-w/2,y-h/2,w,h,bg,14)}${T(s,cx,y,z,f,n,max)}</g>`};
const face=(r,c,m)=>C(0,0,r,c)+C(-r*.36,-r*.16,r*.12,'#1a1e2b')+C(r*.36,-r*.16,r*.12,'#1a1e2b')+(m==='shout'?`<ellipse cx="0" cy="${r*.38}" rx="${r*.3}" ry="${r*.3}" fill="#1a1e2b"/>`:L(m==='glad'?`M${-r*.35} ${r*.25} Q0 ${r*.62} ${r*.35} ${r*.25}`:`M${-r*.28} ${r*.42} H${r*.28}`,'#1a1e2b',r*.11));
const man=(c,o={})=>{const{sk='#e9b48f',hr='#3a2518',m='glad',legs=1}=o;return(legs?R(-26,86,20,34,'#2b3350',6)+R(6,86,20,34,'#2b3350',6):'')+P('M-36 94 V34 Q-36 2 0 2 Q36 2 36 34 V94Z',c)+R(-9,-10,18,20,sk,6)+G(face(27,sk,m),mv(0,-32))+P('M-28 -36 Q-30 -64 0 -64 Q30 -64 28 -36 Q14 -50 -28 -36Z',hr)};

/* ---------- denetim yardımcıları ---------- */
let d,cur=null;
const get=k=>k.split('.').reduce((o,p)=>o?.[p],d),put=(k,v)=>{const a=k.split('.'),z=a.pop();a.reduce((o,p)=>o[p],d)[z]=v};
const inp=(k,lab,ph='')=>`<label for="i-${k}">${t(lab)}<input type="text" id="i-${k}" data-k="${k}" maxlength="90" autocomplete="off" placeholder="${esc(ph)}" value="${esc(get(k))}"></label>`;
const sug=(k,a)=>`<div class="row">${a.map(v=>`<button type="button" class="chip" data-a="set" data-key="${k}" data-v="${esc(v)}" aria-pressed="${get(k)===v}">${esc(v)}</button>`).join('')}</div>`;
const btn=(a,s,c='',v='')=>`<button type="button" class="btn ${c}" data-a="${a}" data-v="${v}">${t(s)}</button>`;
const rng=(k,lab,a,b,max=100)=>`<label for="i-${k}">${t(lab)}<input type="range" id="i-${k}" data-k="${k}" data-n="1" min="0" max="${max}" value="${get(k)}"></label><div class="ends"><span>${a}</span><span>${b}</span></div>`;
const list=(k,lab,ph,max,pre=[])=>{const a=get(k),f=a.length>=max;return`<form class="add" data-add="${k}" data-max="${max}"><label for="i-${k}">${t(lab)}<input type="text" id="i-${k}" maxlength="60" autocomplete="off" placeholder="${esc(ph)}" ${f?'disabled':''}></label><button class="btn pri" ${f?'disabled':''}>Ekle</button></form>${a.length?`<div class="row">${a.map((s,i)=>`<button type="button" class="tag" data-a="del" data-key="${k}" data-v="${i}" aria-label="Kaldır: ${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}${f?'':`<div class="row">${pre.filter(p=>!a.includes(p)).map(p=>`<button type="button" class="chip" data-a="push" data-key="${k}" data-v="${esc(p)}">${esc(p)}</button>`).join('')}</div>`}`};
const pick=(a,arr,sel)=>`<div class="opts">${arr.map(([v,s])=>`<button type="button" class="btn" data-a="${a}" data-v="${v}" aria-pressed="${sel===v}">${t(s)}</button>`).join('')}</div>`;
const out=s=>s?`<p class="out">${t(s)}</p>`:'';

/* ---------- duygu çarkı verisi ---------- */
const FAM=[['Sevinç','#ffc928','neşe,coşku,heyecan,gurur,umut,keyif,şükran,hafiflik'],['Sevgi','#ff8fab','şefkat,yakınlık,güven,bağlılık,merhamet,hayranlık,minnet,sıcaklık'],['Huzur','#7ed3a4','sakinlik,rahatlama,dinginlik,ferahlık,memnuniyet,doygunluk,emniyet,kabulleniş'],['Şaşkınlık','#66d3e0','merak,hayret,kafa karışıklığı,afallama,kararsızlık,tereddüt,şok,ilgi'],['Korku','#9b8cf2','kaygı,tedirginlik,panik,endişe,gerginlik,çaresizlik,güvensizlik,ürkeklik'],['Üzüntü','#6ea3f5','hayal kırıklığı,yalnızlık,özlem,umutsuzluk,kırgınlık,keder,boşluk,tükenmişlik'],['Utanç','#d59a78','suçluluk,pişmanlık,mahcubiyet,yetersizlik,değersizlik,küçük düşmüşlük,sıkılganlık,kendine kızgınlık'],['Öfke','#ff7759','kızgınlık,engellenmişlik,kıskançlık,bıkkınlık,haksızlığa uğramışlık,içerleme,tiksinti,huzursuzluk']].map(f=>[f[0],f[1],f[2].split(',')]);
const pol=(r,a)=>[(300+r*Math.sin(a)).toFixed(1),(300-r*Math.cos(a)).toFixed(1)];
const seg=(r0,r1,a,b)=>{const p=.008,A=a+p,B=b-p;return`M${pol(r0,A)} L${pol(r1,A)} A${r1} ${r1} 0 0 1 ${pol(r1,B)} L${pol(r0,B)} A${r0} ${r0} 0 0 0 ${pol(r0,A)}Z`};
const TAU=Math.PI*2,INK='#1a1e2b';
const wheel=d=>{let s='';FAM.forEach(([n,c,ws],i)=>{const a=TAU*(i-.5)/8,b=a+TAU/8,m=(a+b)/2,on=d.fam===i,has=k=>d.sec.some(e=>e.ad===k);
  s+=`<g data-a="fam" data-v="${i}" role="button" tabindex="0" aria-label="${n}">${P(seg(58,d.tum?150:168,a,b),c,on&&!d.tum?'stroke="#fff" stroke-width="6"':'')}${T(n,...pol(d.tum?110:120,m).map(Number),d.tum?18:21,INK,10,1)}</g>`;
  if(d.tum)ws.forEach((w,j)=>{const x=a+TAU/64*j,y=x+TAU/64,q=(x+y)/2,l=q>Math.PI,deg=q*180/Math.PI+(l?90:-90),h=has(w);s+=`<g data-a="sec" data-v="${i}.${j}" role="button" tabindex="0" aria-label="${w}">${P(seg(154,294,x,y),c,h?'stroke="#fff" stroke-width="4"':'opacity=".82"')}<text transform="translate(${pol(162,q)}) rotate(${deg.toFixed(1)})" text-anchor="${l?'end':'start'}" dy="5" font-size="13.5" font-weight="${h?800:600}" font-family="Onest,sans-serif" fill="${INK}">${w}</text></g>`});
  else if(d.fam==null)s+=P(seg(176,292,a,b),c,'opacity=".28"')});
  if(!d.tum&&d.fam!=null){const[,c,ws]=FAM[d.fam];ws.forEach((w,j)=>{const a=TAU*(j-.5)/8,h=d.sec.some(e=>e.ad===w);s+=`<g data-a="sec" data-v="${d.fam}.${j}" role="button" tabindex="0" aria-label="${w}">${P(seg(176,294,a,a+TAU/8),h?'#fff':c,h?`stroke="${c}" stroke-width="7"`:'')}${T(w,...pol(236,a+TAU/16).map(Number),w.length>11?18:20,INK,12,2)}</g>`})}
  return s+C(300,300,48,'#fff')+T(d.sec.length?'seçilen '+d.sec.length:'şu an',300,300,18,INK,8,2)};
const body=(d,br)=>P('M300 40 C340 40 356 72 352 106 C349 132 334 146 328 156 L330 176 C380 184 414 200 422 246 L446 396 C450 420 420 428 412 404 L384 280 L380 392 L372 700 L308 700 L300 440 L292 700 L228 700 L220 392 L216 280 L188 404 C180 428 150 420 154 396 L178 246 C186 200 220 184 270 176 L272 156 C266 146 251 132 248 106 C244 72 260 40 300 40Z','#3d4c78')+`<g>${d.sec.map((e,i)=>`<g style="${mv(e.x,e.y)}"><g class="${br?'br':''}">${C(0,0,14+e.boy*.75,e.c,`opacity=".88" ${i===d.ak?'stroke="#fff" stroke-width="5"':''}`)}${T(e.ad,0,0,20,INK,12,2,'middle',e.c)}</g></g>`).join('')}</g>`;

/* ---------- araçlar ---------- */
const PC=['#7d9bff','#ff7759','#b78cf0','#ffa24a'];
const BUS={kavga:'Otobüs kenarda durdu. Tartışma uzadıkça yolcunun sesi de yükseldi.',uy:'Yolcu şimdilik sustu. Tabela ise başka bir yönü gösteriyor.',at:'Kapı açıldı, yolcu yerinden kalkmadı. Bu sırada otobüs yol almadı.',sur:'Yolcu hâlâ konuşuyor. Otobüs seçilen yönde bir parça ilerledi.'};
const LAY=['Yine mi geldi bu his?','Bunu hissetmemem gerekirdi.','Neden bir türlü geçmiyor?','Bende bir sorun var galiba.'];
const YON=['Aile','Arkadaşlık','Okul ve iş','Sağlık','Maneviyat','Dinlenme','Katkı','Öğrenme'];
const H99='Hayes, Strosahl ve Wilson (1999), Acceptance and Commitment Therapy',REV='https://contextualscience.org/files/Psychological%20Flexibility%20Exercises%20and%20Metaphors_%20A%20Review%20of%20ACT%20English%20Language%20Books_0.pdf';
const DUY=['Kaygı','Öfke','Utanç','Üzüntü','Sıkıntı'];
let tick=null;
const swBtn=()=>`<div class="row">${btn('dugme',d.on?'Düğmeyi kapat{|ın}':'Düğmeyi aç{|ın}','pri big')}${d.on?`<button type="button" class="btn big" data-a="kat" ${d.k>3?'disabled':''}>${t('Biraz daha bekle{|yin}')}</button>`:''}</div>${d.on?out(LAY.slice(0,d.k).map(s=>`"${s}"`).join('<br>')):''}`;

const TOOLS=[
{id:'otobus',ad:'Otobüsteki yolcular',alt:'Yolcular konuşurken direksiyonda kalmak',p:['Kabul','Ayrışma','Değerler','Kararlı adım'],g:'#39404f',
 init:()=>({yon:'',yolcu:[],who:0,out:'',pos:0,etki:'',durak:''}),demo:{yon:'Arkadaşlık',yolcu:['Rezil olursun','Bir video daha','Karnımdaki düğüm'],who:0,pos:0,out:'sur',durak:''},dst:2,
 f:[['yon','Yön'],['yolcu','Yolcular'],['etki','En çok yoldan çıkaran'],['durak','Bu haftanın durağı']],
 draw(d,st){const y=d.yolcu.length?d.yolcu:st>1?['Geri dön!']:[],w=Math.min(d.who,y.length-1),o=st===2?d.out:'',px=i=>114+88*i;
  return sky('#8ed1f2','#39404f',330)+G(P('M-1200 330 Q-1000 190 -760 330 Q-560 210 -330 330 Q-100 160 130 330 Q330 200 540 330 Q760 150 1000 330 Q1200 210 1420 330 Q1640 170 1900 330 Q2100 220 2300 330Z','#5fb2d8')+C(480,70,34,'#fff3b8'),mv(-d.pos*.2,0))
  +G(Array.from({length:44},(_,i)=>R(-1400+i*110,374,60,9,'#ffd75e',4)).join('')+R(1190,112,10,224,'#e8ecf4',3)+box(d.durak||'Durak',1150,112,{bg:'#d63a22',f:'#fff',n:13,z:21}),mv(-d.pos,0))
  +G(R(46,150,490,168,'#ffc62b',28)+R(46,244,490,12,'#e59d00')+[0,1,2,3].map(i=>R(76+i*88,168,76,68,'#dff3ff',12)).join('')+R(436,168,86,80,'#dff3ff',14)+G(face(22,'#e9b48f',o==='sur'?'glad':''),mv(472,212))+L('M500 222 L514 246','#1a1e2b',6)+R(446,262,64,54,o==='at'?'#1a1e2b':'#f2b112',6)
   +`<g>${y.map((s,i)=>G(face(27,PC[i%4],st===2&&i===w&&o!=='uy'?'shout':''),mv(px(i),208,st===2&&i===w?(o==='kavga'?1.6:o==='uy'?.95:1.25):1))).join('')}</g>`
   +R(192,262,206,46,'#1a1e2b',9)+T(o==='uy'?'başka bir yön':d.yon||'yön',295,285,24,o==='uy'?'#ff9d86':'#ffd75e',15,1)
   +C(150,320,33,'#1a1e2b')+C(150,320,13,'#cfd6e2')+C(430,320,33,'#1a1e2b')+C(430,320,13,'#cfd6e2'),mv(0,o==='uy'?16:0,1,o==='uy'?-4:0))
  +(st===2&&y[w]&&o!=='uy'?box(y[w],Math.max(160,Math.min(440,px(w))),72,{z:o==='kavga'?30:24,n:17,tail:[px(w),166]}):'<g></g>')},
 steps:[['Bir otobüsün şoförü olduğun{u|uzu} hayal et{|in}. Bu otobüs {senin hayatın|sizin hayatınız} gibi. Tabelasında gitmek istediğin{|iz} yön yazıyor.',()=>inp('yon','Tabelada ne yazsın?')+sug('yon',['Aile','Arkadaşlık','Sağlık',siz?'Meslek':'Okul','Maneviyat','Öğrenme'])],
  ['Yol boyunca yolcular biniyor: düşünceler, duygular, anılar, dürtüler. Kimi sessiz oturuyor, kimi hiç susmuyor. {Senin otobüsünde|Sizin otobüsünüzde} kimler var?',()=>list('yolcu','Yolcu ne söylüyor?','En fazla dört yolcu',4,siz?['Başaramayacaksın','Ya kötü bir şey olursa?','Ne düşünecekler?','Önce biraz rahatla']:['Rezil olursun','Bir video daha','Yarın yaparsın','Karnımdaki düğüm'])],
  ['Yolculardan biri öne doğru bağırıyor. Şoför koltuğunda ne yapabilirsin{|iz}? İstersen{|iz} hepsini dene{|yin}.',()=>(d.yolcu.length>1?`<div class="row">${d.yolcu.map((s,i)=>`<button type="button" class="chip" data-a="who" data-v="${i}" aria-pressed="${d.who===i}">${esc(s)}</button>`).join('')}</div>`:'')+pick('bus',[['kavga','Durup tartış{|ın}'],['uy','Dediğini yap{|ın}'],['at','Kapıdan indirmeyi dene{|yin}'],['sur','Duy{|un} ve sürmeye devam et{|in}']],d.out)+out(BUS[d.out])],
  ['Yolcular çok ses çıkarabiliyor, korkutabiliyor da. Direksiyona baktığın{da|ızda} orada kimin elini görüyorsun{|uz}?',()=>inp('etki','Hangi yolcu {seni|sizi} en çok yoldan çıkarıyor olabilir?')],
  ['Yolcular otururken de yol alınabilir. Bu hafta otobüs hangi durağa doğru bir parça ilerleyebilir?',()=>inp('durak','Bu haftanın durağı','Örneğin: salı akşamı yarım saat yürüyüş')+btn('son','Durağa sür{|ün}','pri big')]],
 oyun:2,soru:'Bu yolculuktan {aklında|aklınızda} ne kalıyor?',
 f2:[['yan','Yakın bir an'],['oan','O an yapılan',{kavga:'Durup tartışmak',uy:'Yolcunun dediğini yapmak',at:'Kapıdan indirmeye çalışmak',sur:'Sürmeye devam etmek'}],['kisa','O an kolaylaştırdığı'],['uzun','Sonrasında'],['soz','Direksiyondayken söylenecek söz']],
 deep:[['Bu yolcunun sesinin yükseldiği yakın bir anı düşün{|ün}. {Neredeydin|Neredeydiniz}, otobüs hangi duraktaydı?',()=>kimler()+inp('yan','O an','Örneğin: dün akşam, odada, telefon elimdeyken'),2,{out:''}],
  ['O an otobüs ne yaptı? Bu, o sırada neyi kolaylaştırdı, sonrasında ne oldu?',()=>pick('oan',[['kavga','Durup tartıştım'],['uy','Dediğini yaptım'],['at','İndirmeye çalıştım'],['sur','Sürmeye devam ettim']],d.oan)+inp('kisa','O anda kolaylaşan')+inp('uzun','Sonrasında olan'),2,()=>({out:d.oan||''})],
  ['Aynı an yeniden gelse ve yolcu yine bağırsa, bu kez direksiyonda ne yapmak {istersin|istersiniz}?',()=>pick('yeni',[['kavga','Durup tartış{|ın}'],['uy','Dediğini yap{|ın}'],['at','İndirmeyi dene{|yin}'],['sur','Duy{|un} ve sür{|ün}']],d.yeni)+out(BUS[d.yeni])+inp('soz','Direksiyonu tutarken {kendine|kendinize} ne söyleyebilirsin{|iz}?'),2,()=>({out:d.yeni||''})]],
 act:{oan(v){d.oan=v},yeni(v){d.yeni=v;if(v==='sur')d.pos=Math.min(640,d.pos+130)},who(v){d.who=+v;d.out=''},bus(v){d.out=v;d.pos=Math.max(0,Math.min(640,d.pos+({sur:130,uy:-70}[v]||0)))},son(){d.pos=640}},
 n:{ne:'Kabul, ayrışma, değerler ve kararlı adım aynı hikâyede ele alınabilir. Birkaç süreci birlikte tanıtmak ya da toparlamak için uygun.',nasil:'Yolcuları danışanın kendi cümleleriyle yazmak metaforu yakınlaştırabilir. Üçüncü adımda yolcunun cümlesi yüksek sesle okunabilir, danışan da dört seçeneği sırayla deneyebilir.',dikkat:'Trafikle ilgili zorlayıcı bir yaşantı varsa tekne, bisiklet ya da yürüyüş yolu daha uygun olabilir. Kendine zarar verme düşüncelerini canlandırmaya almadan önce güvenlik konuşması öne alınabilir.',sor:['Otobüs şu an hangi yöne gidiyor?','Bu yolcu ilk ne zaman binmiş olabilir?','Dediğini yapınca kısa vadede ne kolaylaşıyor, uzun vadede ne oluyor?','Yolcular inmeden yola çıkılan bir an oldu mu?'],
  kay:[[H99+', s. 157-158','https://www.med.unc.edu/psych/epi-nc/wp-content/uploads/sites/720/2025/12/Acceptance-and-Commitment-Therapy-and-Mindfulness-for-Psychosis-2013-Morris-Passengers‐on‐the‐Bus-Metaphor.pdf']]}},

{id:'cark',ad:'Duygu çarkı',alt:'Duyguya bir ad ve bedende bir yer bulmak',p:['Duygular','Şimdiki an'],g:'#18223f',vb:'0 0 600 600',tall:1,
 init:()=>({fam:null,sec:[],ak:0,tum:false}),demo:{fam:4,sec:[],ak:0,tum:false},dst:0,f:[],
 sum:d=>d.sec.map(e=>['Duygu',e.ad+(e.ne?` (${e.ne})`:'')]),
 draw:(d,st)=>R(-2000,-1500,4600,4600,'#18223f')+(st===0?wheel(d):body(d,st===3)),
 steps:[['Şu an {içinde|içinizde} hangi duygu var? Önce bir renge, sonra {sana|size} yakın gelen kelimeye dokun{|un}.',()=>(d.sec.length?`<div class="row">${d.sec.map((e,i)=>`<button type="button" class="tag" style="background:${e.c};color:${INK}" data-a="cik" data-v="${i}" aria-label="Kaldır: ${e.ad}">${e.ad}</button>`).join('')}</div>`:'<p class="small">Birden fazla duygu seçilebilir, en fazla beş.</p>')+(innerWidth>=640?btn('tum',d.tum?'Adım adım göster':'Bütün kelimeleri göster'):'')],
  ['Bu duygu {bedeninde|bedeninizde} nerede duruyor olabilir? Şeklin üzerinde bir yere dokun{|un}.',()=>d.sec.length?`<div class="row">${d.sec.map((e,i)=>`<button type="button" class="chip" data-a="ak" data-v="${i}" aria-pressed="${d.ak===i}">${e.ad}</button>`).join('')}</div>`+rng(`sec.${d.ak}.boy`,'Ne kadar yer kaplıyor?','az','çok'):bos()],
  ['Bu duygu {sana|size} ne söylüyor, ne yaptırmak istiyor olabilir?',()=>d.sec.length?d.sec.map((e,i)=>inp(`sec.${i}.ne`,e.ad[0].toLocaleUpperCase('tr')+e.ad.slice(1),'Örneğin: oradan uzaklaşmamı istiyor')).join(''):bos()],
  ['Cümleyi bir de böyle söylemeyi deneyebilirsin{|iz}. Nefes alırken duyguya biraz yer açmak nasıl geliyor?',()=>d.sec.length?d.sec.map(e=>`<p class="say">İçimde ${e.ad} olduğunu fark ediyorum.</p>`).join(''):bos()]],
 oyun:0,kst:3,soru:'Bu duyguya bakınca {aklında|aklınızda} ne kalıyor?',
 f2:[['yan','Yakın bir an'],['yap','Duygu gelince ilk yapılan'],['uzun','Sonrasında'],['deger','Duygunun işaret ettiği']],
 deep:[['Bu duygu son günlerde en çok ne zaman geldi? O sırada neler oluyordu?',()=>inp('yan','O an','Örneğin: pazartesi sabahı, sınıfa girerken'),2],
  ['Duygu gelince ilk ne {yaptın|yaptınız}? Ardından duyguya ne oldu?',()=>inp('yap','İlk yapılan')+inp('uzun','Ardından olan'),2],
  ['Bir duygu, önemli bir şeye işaret ediyor olabilir. Bu duygu {senin|sizin} için neyin değerli olduğunu gösteriyor olabilir?',()=>inp('deger','Değerli olan')+sug('deger',['Yakınlık','Saygı görmek','Adalet','Güvende olmak','Başarmak','Özgürlük']),3]],
 act:{fam(v){d.fam=+v;d.tum=d.tum&&innerWidth>=640},sec(v){const[f,j]=v.split('.').map(Number),ad=FAM[f][2][j],i=d.sec.findIndex(e=>e.ad===ad);if(i>=0)d.sec.splice(i,1);else if(d.sec.length<5)d.sec.push({ad,c:FAM[f][1],x:300,y:[250,330,110,200,390][d.sec.length],boy:35,ne:''});d.ak=Math.max(0,d.sec.length-1)},cik(v){d.sec.splice(+v,1);d.ak=0},ak(v){d.ak=+v},tum(){d.tum=!d.tum},carka(){S.st.cark=0}},
 tap(x,y){if(S.st.cark>0&&S.st.cark<4&&d.sec[d.ak]){d.sec[d.ak].x=Math.round(Math.max(120,Math.min(480,x)));d.sec[d.ak].y=Math.round(Math.max(40,Math.min(590,y)));return true}},
 n:{ne:'"Kötüyüm" gibi genel bir ifadeden daha belirgin bir duygu adına geçmeye yardım edebilir. Görüşme başında ya da bir olay anlatılırken kullanılabilir.',nasil:'Önce geniş aileyi seçmek, kelime bulmakta zorlanan danışan için kolaylaştırıcı olabilir. Aynı anda birden fazla duygu seçilebilir. Son adımdaki cümle, duyguyla arasına küçük bir mesafe koymayı denemek için.',dikkat:'Kelime listesi bu sayfa için derlendi, geçerliği sınanmış bir ölçme aracı sayılmaz. Bedene dönmek bazı danışanlarda zorlayıcı olabilir, bu adım atlanabilir.',sor:['Bu kelime ne kadar uyuyor, daha yakın bir kelime var mı?','Bu duygunun altında başka bir duygu olabilir mi?','Bu duygu neyin önemli olduğunu gösteriyor olabilir?'],kay:[['Willcox (1982), The Feeling Wheel, Transactional Analysis Journal','https://journals.sagepub.com/doi/10.1177/036215378201200411'],['Cleveland Clinic, duygu çarkının kullanımı','https://health.clevelandclinic.org/feelings-wheel']]}},

{id:'halat',ad:'Canavarla halat çekmek',alt:'Mücadelenin bedeli ve halatı bırakmak',p:['Kabul'],g:'#5a2438',
 init:()=>({ad:'',c:0,bedel:[],b:false,el:''}),demo:{ad:'Kaygı',c:3,b:false},dst:1,f:[['ad','Canavarın adı'],['bedel','Çekişmenin götürdükleri'],['el','Boşalan ellerle']],
 draw(d,st){const c=d.b?0:d.c,x=70+c*14;return sky('#f6a56f','#5a2438',310)+C(300,170,96,'#fbc592')+P('M205 310 H395 L350 1900 H250Z','#270c18')
  +G(P('M-84 120 Q-100 -14 -54 -56 L-66 -104 L-28 -74 Q0 -84 28 -74 L66 -104 L54 -56 Q100 -14 84 120Z','#7a45b8')+P('M-50 120 Q-58 34 0 30 Q58 34 50 120Z','#a878df')+C(-26,-28,17,'#fff')+C(26,-28,17,'#fff')+C(-31,-26,8,INK)+C(21,-26,8,INK)+P('M-32 2 Q0 26 32 2 Z',INK)+P('M-16 5 l7 11 l7 -9Z M4 8 l7 9 l7 -12Z','#fff')+T(d.ad,0,82,24,INK,9,2)+(d.b?'':L('M-70 40 Q-92 44 -86 52','#7a45b8',24)),mv(488,190,1+c*.045))
  +(d.b?L(`M96 306 Q170 300 206 330 Q300 470 396 318 Q410 304 424 306`,'#ffe9b5',9):L(`M${x+56} 246 L${404-c*3} 246`,'#ffe9b5',9))
  +G((d.b?L('M-30 26 Q-62 40 -58 4','#2f8f9d',17)+L('M30 26 Q62 40 58 4','#2f8f9d',17)+C(-58,-4,10,'#e9b48f')+C(58,-4,10,'#e9b48f'):L('M24 30 Q40 52 56 52','#2f8f9d',17)+C(60,50,10,'#e9b48f'))+man('#3aa6b5',{m:d.b?'glad':c>2?'shout':''}),mv(d.b?84:x,190,1,d.b?0:-6-c))},
 steps:[['Güçlü bir canavarla halat çektiğin{i|izi} düşün{|ün}. Aranızda derin bir çukur var. Bu canavarın bir adı olsa ne olurdu?',()=>inp('ad','Canavarın adı')+sug('ad',['Kaygı','Öfke','Utanç','Dürtü','Yetersizlik'])],
  ['Şimdi halata asıl{|ın}, birkaç kez daha çek{|in}. Neler oluyor?',()=>btn('cek','Halatı çek{|in}','pri big')+out(d.b?'':['','Canavar da kendine doğru çekti.','Çukur bir adım daha yakın.','Canavar biraz daha büyümüş görünüyor.','Kollar yoruldu, çukur iyice yakın.','Eller, gözler, bütün dikkat halatta.','Eller, gözler, bütün dikkat halatta.'][d.c])],
  ['Bu çekişme bugüne kadar {senden|sizden} neler götürmüş olabilir?',()=>list('bedel','Çekişmenin götürdükleri','',8,['Uyku','Zaman',siz?'İş':'Dersler','Arkadaşlar','Neşe','Sağlık'])],
  ['Çekmeye devam etmenin yanında başka ne yapılabilir?',()=>d.b?out('Canavar hâlâ orada, sesi de çıkabilir. {Ellerin|Elleriniz} ve {ayakların|ayaklarınız} ise serbest.')+btn('al','Halatı yeniden al{|ın}')+'<p class="small">Halat zaman zaman yeniden ele gelebilir. Fark edince tekrar bırakmak da mümkün.</p>':btn('birak','Halatı bırak{|ın}','pri big')],
  ['Eller boşalınca bu hafta ne yapmak {isterdin|isterdiniz}?',()=>inp('el','Boşalan ellerle')]],
 oyun:1,soru:'Halatı bırakmak {sana|size} neyi düşündürdü?',
 f2:[['yan','Yakın bir an'],['kisa','O an kolaylaştırdığı'],['uzun','Sonrasında'],['isaret','Halatın ele alındığını fark ettiren']],
 deep:[['Canavarla en son ne zaman halat {çektin|çektiniz}? Halatı {eline|elinize} aldıran ne oldu?',()=>inp('yan','O an','Örneğin: mesajıma cevap gelmeyince'),1,{b:false,c:3}],
  ['Çekmek o anda ne sağladı? Günün geri kalanında ne oldu?',()=>inp('kisa','O anda sağladığı')+inp('uzun','Günün geri kalanında'),1,{b:false,c:6}],
  ['Canavar halatın ucunu yeniden uzatıyor. Bu kez ne yapmak {istersin|istersiniz}?',()=>pick('tek',[['al','Halatı al{|ın}'],['birak','Yerde bırak{|ın}']],d.tek)+out({al:'Eller yine halatta. Bunu fark etmek de bir başlangıç olabilir.',birak:'Canavar bekliyor. Eller boş, başka bir şeye uzanabilir.'}[d.tek])+inp('isaret','{Halatı eline aldığını sana|Halatı elinize aldığınızı size} ne fark ettirebilir?','Örneğin: omuzlarımın gerilmesi'),3]],
 act:{tek(v){d.tek=v;d.b=v==='birak';d.c=v==='al'?3:0},cek(){d.b=false;d.c=Math.min(6,d.c+1)},birak(){d.b=true},al(){d.b=false;d.c=2}},
 n:{ne:'Duyguyu denetleme çabasının bedelini görmek ve kabule bir kapı açmak için kullanılabilir. Çoğu kaynakta yaratıcı umutsuzluk çalışmasında geçiyor.',nasil:'Gerçek bir ip ya da havluyla canlandırmak deneyimi güçlendirebilir. Danışan halatı bırakma fikrine kendisi ulaşırsa etkisi artabilir, bu yüzden dördüncü adımda biraz beklemek iyi olabilir.',dikkat:'Halatı bırakmak değişimden vazgeçmek gibi duyulabilir, son adımla birlikte ele almak bunu dengeleyebilir. İkna etmeye çalışmadan danışanın kendi deneyimine dönmek öneriliyor. Çukur imgesi zorlayıcı gelirse yerine geniş bir hendek anlatılabilir.',sor:['Çekerken eller başka ne yapabiliyor?','Bu canavarla ne zamandır çekişiliyor?','Halat en çok hangi anlarda yeniden ele geliyor?'],kay:[[H99+', s. 109',REV],['ACBS, yaratıcı umutsuzluk teknikleri','https://contextualscience.org/book/export/html/29']]}},

{id:'dugme',ad:'Mücadele düğmesi',alt:'Duygunun etrafına eklenen halkalar',p:['Kabul'],g:'#42143a',
 init:()=>({duygu:'',on:false,k:0,acan:'',an:''}),demo:{duygu:'Kaygı',on:true,k:3},dst:1,f:[['duygu','Duygu'],['acan','Düğmeyi açan'],['an','Kapalı kaldığı an']],
 draw(d){return sky('#66235a','#42143a',372)+[3,2,1,0].map(i=>G(C(0,0,88+i*32,['#ff9d6b','#f4694f','#d8405f','#a32c66'][i]),mv(400,208,d.on&&i<d.k?1:.3)+`opacity:${d.on&&i<d.k?1:0}`)).join('')
  +G(G(C(0,0,64,'#ffd34d')+T(d.duygu||'duygu',0,0,24,INK,10,2),'','class="br"'),mv(400,208))
  +R(56,86,140,244,'#f7f1ec',20)+R(96,116,60,142,'#d8cdc6',30)+G(C(0,0,25,d.on?'#e0402a':'#2f9271')+C(-7,-8,7,'#ffffff66'),mv(126,d.on?148:226))+T(d.on?'açık':'kapalı',126,294,26,INK)},
 steps:[['Son günlerde {seni|sizi} zorlayan bir duygu seç{|in}.',()=>inp('duygu','Duygunun adı')+sug('duygu',DUY)],
  ['Zihnin arka tarafında bir düğme olduğunu düşün{|ün}. Düğme açıkken gelen duyguyla bir mücadele başlıyor. Düğmeyi aç{|ın} ve biraz bekle{|yin}.',swBtn_],
  ['Şimdi düğmeyi kapat{|ın}. Duygu hâlâ yerinde. Etrafındaki halkalara ne oldu?',swBtn_],
  ['Bu düğmeyi günlük yaşamda en çok ne açıyor olabilir? Kapalı kaldığı bir an hatırlıyor musun{|uz}?',()=>inp('acan','Düğmeyi en çok açan')+inp('an','Kapalı kaldığı bir an')]],
 oyun:1,kp:{on:false,k:0},soru:'Duygunun etrafında yer açılınca {aklında|aklınızda} ne kaldı?',
 f2:[['yan','Yakın bir an'],['ek','Ardından eklenen'],['kisa','O an kolaylaştırdığı'],['uzun','Sonrasında'],['beden','Bedende fark edilen']],
 deep:[['Düğmenin en son açıldığı anı düşün{|ün}. Duygunun ardından hemen ne eklendi?',()=>inp('yan','O an','Örneğin: gece yatağa girince')+inp('ek','Ardından eklenen','Örneğin: kendime kızdım'),1,{on:true,k:2}],
  ['Halkalar büyürken neler {yaptın|yaptınız}? Bu, o an neyi kolaylaştırdı, sonra neyi zorlaştırdı?',()=>inp('kisa','O anda kolaylaşan')+inp('uzun','Sonra zorlaşan'),1,{on:true,k:4}],
  ['Aynı ana geri {döndüğünü|döndüğünüzü} düşün{|ün}. Düğmeyi bu kez yavaşça kapat{|ın}, duygunun etrafında biraz yer aç{|ın}. {Bedeninde|Bedeninizde} neler oluyor?',()=>swBtn()+inp('beden','Bedende fark edilen'),2]],
 act:{dugme(){d.on=!d.on;d.k=d.on?1:0},kat(){d.k=Math.min(4,d.k+1)}},
 n:{ne:'İlk gelen duygu ile ona karşı verilen mücadelenin eklediklerini ayırt etmeye yardım edebilir. Kaygı, öfke ve utanç konuşulurken uygun.',nasil:'"Biraz daha bekle" düğmesine her basışta danışana o anda zihninden ne geçtiği sorulabilir. Ekrandaki cümleler yalnızca örnek, danışanın cümlesi onların yerine geçebilir.',dikkat:'Düğmeyi kapatmak duyguyu yok etme yöntemi olarak anlaşılabilir. Kapatınca sarı dairenin yerinde kaldığına birlikte bakmak bu beklentiyi yumuşatabilir.',sor:['Kaygıyla ilgili kaygı ya da öfkeyle ilgili utanç tanıdık geliyor mu?','Düğme açıkken gün nasıl geçiyor?','Düğme kapalıyken duygu kendi haline kalınca ne oluyor?'],kay:[['Harris (2007), The Happiness Trap. Hayes ve ark. (1999) içindeki "iki ölçek" metaforundan uyarlama',REV]]}},

{id:'yaprak',ad:'Deredeki yapraklar',alt:'Düşünceleri kıyıdan izlemek',p:['Ayrışma','Şimdiki an'],g:'#2c6642',
 init:()=>({y:[],kal:0,pes:''}),demo:{y:['Yetişemeyeceğim','Akşam ne yesek','Keşke demeseydim']},dst:1,f:[['y','Yapraklar'],['pes','Peşine takılınan yaprak']],
 draw(d){const c=['#ffbf3f','#f2954a','#e9dc66'];return sky('#c3e9ef','#4f9f66',130)+[-500,-380,-250,-130,-20,90,210,330,440,560,680,800,930,1060].map((x,i)=>R(x-5,100,10,40,'#6b4a35')+C(x,78+(i%3)*8,38+(i%2)*10,i%2?'#2f7d52':'#3b9160')).join('')
  +P('M-2000 176 Q-900 150 0 172 T1200 168 T2600 176 V346 Q1500 372 600 348 T-800 352 T-2000 346Z','#2f9fc6')+G([0,1,2,3].map(i=>Array.from({length:22},(_,j)=>L(`M${-1100+j*120+i*37} ${196+i*42} q18 -9 36 0 t36 0`,'#86d6ea',4)).join('')).join(''),'','class="wave"')
  +`<g>${d.y.map((s,i)=>`<g style="${mv(0,[216,262,308][i%3])}"><g class="leaf" style="transform:translateX(${130+(i%3)*165}px)">${P('M-96 0 Q-56 -34 18 -29 Q74 -24 98 0 Q74 24 18 29 Q-56 34 -96 0Z',c[i%3])}${L('M-96 0 L-118 8','#8a5a2b',5)}${T(s,0,0,20,'#3a2412',15,2)}</g></g>`).join('')}</g>`
  +P('M-2000 366 Q-900 340 0 362 T1200 366 T2600 360 V2500 H-2000Z','#2c6642')+G(P('M-46 84 V30 Q-46 0 0 0 Q46 0 46 30 V84Z','#d9572f')+C(0,-28,27,'#3a2518'),mv(86,346))},
 steps:[['Yavaş bir derenin kıyısında oturduğun{u|uzu} hayal et{|in}. Suyun üzerinde yapraklar geçiyor.',()=>''],
  ['{Zihninden|Zihninizden} ne geçiyorsa bir yaprağa bırak{|ın}. Hoş gelen de olabilir, zorlayan da.',()=>list('y','Şu an geçen düşünce','Aklına gelen ilk cümle olabilir'.replace('Aklına',siz?'Aklınıza':'Aklına'),12,['Aklıma bir şey gelmiyor','Bu çok saçma'])],
  ['Şimdi bir süre yalnızca izle{|yin}. Yapraklar kendi hızında geçebilir.',()=>btn('izle',d.kal>0?'Durdur{|un}':'Bir dakika izle{|yin}','pri big')+(d.kal>0?`<p class="say" id="sn">${d.kal}</p>`:d.kal<0?out('Bir dakika doldu. İzlerken neler oldu?'):'')],
  ['Kıyıdan suya girip bir yaprağın peşine {takıldığın|takıldığınız} oldu mu? Hangi yapraktı?',()=>inp('pes','Peşine takılınan yaprak')]],
 oyun:2,soru:'Kıyıdan bakmaktan {aklında|aklınızda} ne kalıyor?',
 f2:[['sik','Sık geçen yaprak'],['yan','Yakın bir an'],['kisa','Peşinden gidince yapılan'],['uzun','Bu arada kaçan'],['isaret','Kıyıya dönmeyi hatırlatan']],
 deep:[['Yapraklardan hangisi daha sık geçiyor? En son ne zaman geldi?',()=>(d.y.length?sug('sik',d.y):inp('sik','Sık geçen düşünce'))+inp('yan','En son geldiği an'),2],
  ['O yaprağın peşinden suya girince ne oldu? Nereye {sürüklendin|sürüklendiniz}?',()=>inp('kisa','Peşinden gidince yapılan','Örneğin: bir saat bunu düşündüm')+inp('uzun','Bu arada kaçan'),2],
  ['Aynı düşünceyi yeniden bir yaprağa koy{|un}, bu kez başına "fark ediyorum" ekle{|yin}. Kıyıdan nasıl görünüyor?',()=>`<p class="say">"${esc(d.sik||d.y[0]||'...')}" diye bir düşünce geldiğini fark ediyorum.</p>`+btn('fark','Yaprağa bırak{|ın}','pri big')+inp('isaret','Gün içinde kıyıya dönmeyi ne hatırlatabilir?'),2]],
 act:{fark(){if(d.y.length<14)d.y.push('Fark ediyorum: '+(d.sik||d.y[0]||'...'))},izle(){clearInterval(tick);if(d.kal>0){d.kal=0;return}d.kal=60;const me=d;tick=setInterval(()=>{me.kal--;if(me.kal<=0){clearInterval(tick);me.kal=-1;if(cur?.id==='yaprak')panel()}else if($('#sn'))$('#sn').textContent=me.kal},1000)}},
 n:{ne:'Düşüncenin içinden bakmakla düşünceye bakmak arasındaki farkı deneyimlemeye yardım edebilir. Farkındalık çalışmasına somut bir giriş olarak da kullanılabilir.',nasil:'Yönergeler yavaş okunup aralara sessizlik bırakılabilir. Gözlerini kapatmak istemeyen danışan yalnızca ekranı izleyebilir.',dikkat:'Dereyi hızlandırıp düşünceleri uzaklaştırma isteği doğabilir. Amaç düşüncelerin kendi hızında gelip geçmesine izin vermek olduğu için bu istek de bir yaprağa konabilir. Çalışmadan kopmak sık görülen bir durum, fark edip kıyıya dönmek çalışmanın parçası sayılabilir.',sor:['Hangi yaprakta dere durdu ya da suya girildi?','Hoş bir yaprağı tutmak isteği geldi mi?','Gün içinde kıyıya dönmeyi hatırlatacak bir işaret ne olabilir?'],kay:[[H99+', s. 158-162',REV],['ABD Gaziler Dairesi, egzersiz metni','https://ptsd.va.gov/PTSD/gethelp/captions/Track03_LeavesOnTheStream.pdf'],['Houston Clear Lake Üniversitesi, uygulama notları','https://WWW.UHCL.EDU/cmhc/resources/documents/visualization-files/leaves-on-a-stream-transcript.pdf']]}},

{id:'el',ad:'Ellerin ardındaki oda',alt:'Düşünce yaklaşınca görünmeyenler',p:['Ayrışma'],g:'#8f4722',
 init:()=>({dus:'',s1:'',s2:'',s3:'',v:10,an:''}),demo:{dus:'Yapamam',s1:'',s2:'',s3:'',v:34},dst:0,f:[['dus','Ellerdeki düşünce'],['s1','Odadaki kişi'],['s2','Odadaki uğraş'],['s3','Odadaki sorumluluk'],['an','Elleri indirmenin işe yarayabileceği an']],
 draw(d){const v=d.v/100,sk='#e9b08a',sd='#cf8d64',h=s=>`<g transform="scale(${s} 1)">${R(30,80,104,420,'#2f6f9f',20)}${[0,1,2,3].map(i=>R(12+i*35,-158+[16,0,8,34][i],32,140,sk,16)).join('')}${R(10,-52,142,160,sk,44)}<g transform="translate(140 40) rotate(38)">${R(-18,-96,36,110,sk,18)}</g>${L('M34 60 Q70 8 126 0 M30 88 Q60 44 100 40',sd,4)}</g>`;
  return sky('#f9cb63','#b9622f',296)+R(36,44,140,126,'#fff',8)+R(46,54,120,106,'#a9dcf0')+R(102,54,8,106,'#fff')+P('M226 296 V216 Q226 190 252 190 H408 Q434 190 434 216 V296Z','#c8412f')+G(man('#3a7ca5',{legs:0}),mv(290,186,.86))+G(man('#f0e6d8',{hr:'#7a4a2a',legs:0}),mv(372,190,.8))+R(214,250,232,56,'#e25a45',16)+R(478,226,120,12,'#7a4326',4)+R(490,238,10,72,'#7a4326')+R(576,238,10,72,'#7a4326')+R(496,206,58,20,'#2f8f7d',3)+R(502,190,50,16,'#f4f0e6',3)+C(110,306,30,'#fff')+P('M110 290 l13 10 l-5 15 h-16 l-5 -15Z',INK)
  +box(d.s1,330,96,{n:16,max:2})+box(d.s2,110,240,{n:14,max:2})+box(d.s3,530,152,{n:12,max:2})
  +R(-2000,-1500,4600,4000,'#2a120a',0,`opacity="${(v*.82).toFixed(2)}"`)
  +G(h(-1)+h(1)+T(d.dus,0,30,30,'#4a1c0c',17,3,'middle',sk),mv(300,470-v*250,.86+v*1.75))},
 steps:[['{Ellerini|Ellerinizi} açık bir kitap gibi yan yana getir{|in}. Üzerlerinde {seni|sizi} sık sık yakalayan bir düşünce yazıyor olsun.',()=>inp('dus','Ellerde yazan düşünce')+sug('dus',['Yapamam','Yeterince iyi değilim','Ya kötü giderse?'])],
  ['Karşıdaki odada {senin|sizin} için önemli olanlar var. Neler görmek {istersin|istersiniz}?',()=>inp('s1','Bir kişi')+inp('s2','Sevilen bir uğraş')+inp('s3','Bir sorumluluk')],
  ['Şimdi {ellerini yavaşça yüzüne|ellerinizi yavaşça yüzünüze} yaklaştır{|ın}. Oda nasıl görünüyor?',()=>rng('v','Eller','kucakta','yüzün önünde')],
  ['{Ellerini kucağına|Ellerinizi kucağınıza} indir{|in}. Düşünce hâlâ burada. Şimdi odada neler seçiliyor?',()=>rng('v','Eller','kucakta','yüzün önünde')],
  ['Bu hafta hangi anda elleri biraz indirmek işe yarayabilir?',()=>inp('an','O an')]],
 oyun:2,kp:{v:8},soru:'Eller {kucağındayken|kucağınızdayken} görünenlerden {aklında|aklınızda} ne kalıyor?',
 f2:[['yan','Yakın bir an'],['kacan','O an görülemeyen'],['kisa','O an kolaylaştırdığı'],['uzun','Sonrasında'],['ilk','Eller inince ilk yapılacak']],
 deep:[['Bu düşünce en son ne zaman {yüzüne|yüzünüze} kadar yaklaştı? O sırada odada görülemeyen ne vardı?',()=>inp('yan','O an')+inp('kacan','Görülemeyen','Örneğin: arkadaşımın gülümsemesi'),2,{v:88}],
  ['Eller yüzün önündeyken ne {yaptın|yaptınız}? Bu, o an neyi kolaylaştırdı, sonra neye mal oldu?',()=>inp('kisa','O anda kolaylaşan')+inp('uzun','Sonrasında olan'),2,{v:97}],
  ['Şimdi aynı ana elleri indirerek bak{|ın}. Düşünce {kucağında|kucağınızda} dururken ilk ne {yapardın|yapardınız}?',()=>rng('v','Eller','kucakta','yüzün önünde')+inp('ilk','İlk yapılacak')]],
 act:{},
 n:{ne:'Bir düşünceye kapılmanın dikkati nasıl daralttığını göstermek için kullanılabilir. Ergenlerle de kolay anlaşılabilen, kısa bir çalışma.',nasil:'Danışan kendi elleriyle aynı hareketi yaparken ekran eşlik edebilir. Yazarı uzun sürümün danışanla yaklaşık dört dakika aldığını belirtiyor.',dikkat:'"Elleri tamamen kaldırayım" isteği gelebilir. Eller aynı zamanda iş gören parçalar olduğu için, düşüncenin bazen yararlı bilgi taşıyabildiği de konuşulabilir.',sor:['Eller yüzün önündeyken karşıdaki kişiyle konuşmak nasıl olurdu?','Bu düşünce günün hangi saatinde yüze yaklaşıyor?','Eller kucaktayken ilk ne yapmak istenirdi?'],kay:[['Harris (2009), ACT Made Simple. Genişletilmiş sürüm ikinci baskıda','https://res.cloudinary.com/psychwire/image/upload/fl_attachment/v1697688227/free-resources-production/oerurrbh5fj4i3kh1m1g.pdf']]}},

{id:'satranc',ad:'Satranç tahtası',alt:'Taşların mücadelesi ve onları taşıyan tahta',p:['Gözlemleyen benlik'],g:'#4d0f1b',
 init:()=>({ak:[],kr:[],vur:0,th:false,not:''}),demo:{ak:['İyi bir arkadaşım'],kr:['Beceriksizim'],vur:0,th:false},dst:0,f:[['ak','Beyaz taşlar'],['kr','Siyah taşlar'],['not','Tahtayı hatırlatan']],
 draw(d,st){const X=(u,v)=>300+(u-.5)*(330+190*v),Y=v=>136+212*v,q=[];for(let i=0;i<6;i++)for(let j=0;j<8;j++){const a=j/8,b=(j+1)/8,c=i/6,e=(i+1)/6;q.push(P(`M${X(a,c)} ${Y(c)} L${X(b,c)} ${Y(c)} L${X(b,e)} ${Y(e)} L${X(a,e)} ${Y(e)}Z`,(i+j)%2?'#6b3a2a':'#f3dfba'))}
  const pawn=(c,e)=>`<ellipse cx="0" cy="2" rx="27" ry="9" fill="#0005"/>`+P('M-24 0 Q-22 -16 -11 -20 Q-9 -40 -8 -46 H8 Q9 -40 11 -20 Q22 -16 24 0Z',c)+C(0,-58,17,c)+C(-6,-63,5,e),V=[.2,.52,.86],down=st===1&&d.vur%2?(d.vur>>1)%Math.max(1,d.kr.length):-1,s=d.th&&st===2?.8:1.05,ex=st===1?Math.min(3,d.vur>>1):0,A=d.ak.length?d.ak:st?['']:[],K=d.kr.length?d.kr:st?['']:[];
  return R(-2000,-1500,4600,4600,'#8f2233')+R(-2000,348,4600,2500,'#6f1726')+P(`M${X(0,0)-14} ${Y(0)-10} H${X(1,0)+14} L${X(1,1)+20} ${Y(1)+8} H${X(0,1)-20}Z`,d.th&&st>1?'#ffd34d':'#3a1c14')+P(`M${X(0,1)-20} ${Y(1)+8} H${X(1,1)+20} V${Y(1)+42} H${X(0,1)-20}Z`,d.th&&st>1?'#e0a92a':'#28120c')+q.join('')+(d.th&&st>1?T(siz?'siz':'sen',300,Y(1)+26,24,INK):'<g></g>')
  +`<g>${A.map((w,i)=>G(pawn('#fff6e2','#fff'),mv(X(.4,V[i]),Y(V[i])+8,s))+box(w,X(.4,V[i])-30,Y(V[i])-22,{z:19,n:14,max:2,al:-1})).join('')}</g><g>${K.map((w,i)=>G(pawn('#1f1a24','#5a5268'),mv(X(.6,V[i]),Y(V[i])+8,s,down===i?74:0)+(down===i?'opacity:.55':''))+box(w,X(.6,V[i])+30,Y(V[i])-22,{z:19,n:14,max:2,al:1,bg:'#1f1a24',f:'#fff'})).join('')}</g><g>${Array.from({length:ex},(_,i)=>G(pawn('#1f1a24','#5a5268'),mv(X(.5,[.05,.34,.68][i]),Y([.05,.34,.68][i])+6,.8))).join('')}</g>`},
 steps:[['Üzerinde taşlar olan bir satranç tahtası düşün{|ün}. Beyaz taşlar hoş gelen, siyah taşlar zorlayan düşünceler ve duygular olsun. {Senin taşların|Sizin taşlarınız} neler?',()=>list('ak','Beyaz taş','En fazla üç',3,['Elimden geleni yapıyorum'])+list('kr','Siyah taş','En fazla üç',3,['Beceriksizim'])],
  ['İki taraf uzun süredir mücadele ediyor. Siyah taşlardan birini devirmeyi dene{|yin}.',()=>btn('vur','Bir taş devir{|in}','pri big')+out(!d.vur?'':d.vur%2?'Taş devrildi.':d.vur>7?'Devrilen taş yine ayakta.':'Taş yeniden ayağa kalktı, yanına bir taş daha geldi.')],
  ['Bu oyunda taşlardan biri olmak tek seçenek olmayabilir. Ya {sen tahta olsaydın|siz tahta olsaydınız}?',()=>btn('tahta',d.th?'Taşların arasına dön{|ün}':'Tahtanın gözünden bak{|ın}','pri big')+(d.th?out('Tahta her taşa dokunuyor ve hepsini taşıyor. Kimin kazandığı tahtayı pek değiştirmiyor.'):'')],
  ['Bu tahta bugüne kadar pek çok oyun görmüş olabilir. Zor bir anda tahta {olduğunu sana|olduğunuzu size} ne hatırlatabilir?',()=>inp('not','Hatırlatan şey')]],
 oyun:1,kst:2,kp:{th:true},soru:'Tahta olarak bakmaktan {aklında|aklınızda} ne kalıyor?',
 f2:[['yan','Yakın bir an'],['karsi','Verilen karşılık'],['kisa','Hamlenin kazandırdığı'],['uzun','Beklemede kalan'],['ilk','Tahtadan bakınca yapılacak']],
 deep:[['Siyah bir taşın en son öne çıktığı anı düşün{|ün}. Beyaz taşlar ona nasıl karşılık verdi?',()=>inp('yan','O an')+inp('karsi','Verilen karşılık','Örneğin: kendimi ikna etmeye çalıştım'),1,{vur:0}],
  ['Bu hamle o an ne kazandırdı? Oyun sürerken hayatta neler beklemede kaldı?',()=>inp('kisa','Kazandırdığı')+inp('uzun','Beklemede kalan'),1,{vur:6}],
  ['Aynı taşlar yeniden dizildi. Bir de tahtanın gözünden bak{|ın}. Taşlar yerindeyken şimdi ne yapmak {istersin|istersiniz}?',()=>btn('tahta',d.th?'Taşların arasına dön{|ün}':'Tahtanın gözünden bak{|ın}','pri big')+inp('ilk','Yapmak istenen'),2]],
 act:{vur(){d.vur++},tahta(){d.th=!d.th}},
 n:{ne:'Düşünce ve duyguları fark eden, onları taşıyan benliğe yer açmak için kullanılabilir. Kendini tek bir tanımla anlatan danışanlarla uygun olabilir.',nasil:'Gerçek bir tahta ve taşlarla da canlandırılabilir. Tahtanın taşları taşımak için ne kadar az çaba harcadığına bakmak istekliliği konuşmaya kapı açabilir.',dikkat:'Bazı danışanlar taşları tahtadan süpürmek isteyebiliyor. Bu istek geldiğinde bunun yeni bir hamle olup olmadığına birlikte bakılabilir. Soyut gelirse gökyüzü ve hava durumu benzetmesi daha kolay olabilir.',sor:['Oyun sürerken bunu kim fark ediyor?','Beyaz taşlar kazansın diye neler yapıldı?','On yıl önceki taşlarla bugünküler aynı mı, tahta?'],kay:[[H99+', s. 190-192','https://contextualscience.org/act_book_summary_pages_187_192'],['Providence, satranç tahtası el notu','https://providence.org/-/media/project/psjh/providence/or/files/act-group-handouts/the-chessboard-metaphor.pdf']]}},

{id:'misafir',ad:'Davetsiz misafir',alt:'Kapıyı tutmak ya da sofraya dönmek',p:['Kabul'],g:'#121a38',
 init:()=>({kim:'',ad:'',m:'',sofra:''}),demo:{ad:'Utanç',m:''},dst:1,f:[['kim','Sofradakiler'],['ad','Misafirin adı'],['sofra','Kalınmak istenen sofra']],
 draw(d,st){const m=st>1?d.m:'',dim=m==='tut'||m==='pesinden',gx={tut:62,pesinden:236,buyur:536}[m]??62,yx={tut:226,pesinden:300}[m]??416;
  return sky('#1f2c5c','#121a38',346)+C(70,48,26,'#fff0b8')+[[-60,90],[170,30],[520,20],[660,80],[-200,40],[760,30]].map(([x,y])=>C(x,y,3,'#fff')).join('')+P('M130 118 L366 10 L602 118Z','#a33442')+R(156,116,420,230,dim?'#b0793f':'#ffd17c')+R(156,330,420,16,'#7a4326')+L('M416 116 V146','#5a3320',4)+P('M388 164 Q416 128 444 164Z',dim?'#8a5a34':'#e0402a')
  +(m==='tut'||!m?R(156,206,16,124,'#5a2f20',2):R(156,206,46,124,'#5a2f20',4))
  +G(man('#3a9c86',{hr:'#6b3d22'}),mv(340,220,.86))+G(man('#e58a3a',{hr:'#1d1512'}),mv(492,220,.86))+G(man('#e0402a',{m:dim?'':'glad'}),mv(yx,220,.9))
  +R(306,268,220,14,'#7a4326',5)+R(320,282,12,52,'#7a4326')+R(502,282,12,52,'#7a4326')+[340,416,490].map(x=>`<ellipse cx="${x}" cy="265" rx="19" ry="5" fill="#fff"/>`).join('')
  +G(man('#77864f',{sk:'#c9c6a8',hr:'#4a5230',m:''})+box(d.ad,0,-92,{n:12,max:2}),mv(gx,m==='buyur'?232:220,m==='buyur'?.72:.9)+`opacity:${st>0?1:0}`)+box(st<2?d.kim:'',416,92,{n:22,max:1,z:20})},
 steps:[['{Evinde|Evinizde} bir davet {veriyorsun|veriyorsunuz}. {Sevdiklerin|Sevdikleriniz} sofrada, sohbet güzel.',()=>inp('kim','Sofrada kimler var?')],
  ['Kapı çalıyor. Pek de beklenmeyen bir misafir gelmiş. Adı ne olabilir?',()=>inp('ad','Misafirin adı')+sug('ad',DUY)],
  ['Ne {yapabilirsin|yapabilirsiniz}? Her birini dene{|yin} ve odaya bak{|ın}.',()=>pick('mis',[['tut','Kapıyı tut{|un}'],['pesinden','İçeri al{|ın}, peşinden dolaş{|ın}'],['buyur','Buyur et{|in}, sofraya dön{|ün}']],d.m)+out({tut:'Misafir dışarıda kaldı, {sen|siz} de kapıda. Sofradaki sohbet {sensiz|sizsiz} sürüyor.',pesinden:'Misafir içeride. {Gözün|Gözünüz} hep onun üzerinde, sofra yine uzakta.',buyur:'Misafir bir köşede oturuyor, arada sesi de geliyor. {Sen sofradasın|Siz sofradasınız}.'}[d.m])],
  ['Birini buyur etmek, gelişine sevinmek anlamına gelmeyebilir. Bu hafta hangi sofrada kalmak {istersin|istersiniz}?',()=>inp('sofra','Kalınmak istenen sofra')]],
 oyun:2,kst:2,kp:{m:'buyur'},soru:'Bu sofradan {aklında|aklınızda} ne kalıyor?',
 f2:[['yan','Yakın bir an'],['oan','O an yapılan',{tut:'Kapıyı tutmak',pesinden:'Peşinden dolaşmak',buyur:'Buyur edip sofraya dönmek'}],['kisa','O an kolaylaştırdığı'],['uzun','Sonrasında'],['yer','Misafire gösterilecek yer'],['soz','Buyur ederken söylenecek söz']],
 deep:[['Bu misafir kapıyı en son ne zaman çaldı? Evde o sırada neler oluyordu?',()=>inp('yan','O an','Örneğin: akşam yemeğinde, telefonum çalınca'),2,{m:''}],
  ['O zaman ne {yaptın|yaptınız}? Bu, o an neyi kolaylaştırdı, sonra neye mal oldu?',()=>pick('oan',[['tut','Kapıyı tuttum'],['pesinden','Peşinden dolaştım'],['buyur','Buyur ettim']],d.oan)+inp('kisa','O anda kolaylaşan')+inp('uzun','Sonrasında olan'),2,()=>({m:d.oan||''})],
  ['Kapı yeniden çalıyor. Misafire evde nasıl bir yer {gösterebilirsin|gösterebilirsiniz}?',()=>inp('yer','Gösterilecek yer')+sug('yer',['Kapının yanındaki sandalye','Köşedeki koltuk','Sofranın ucu'])+inp('soz','Buyur ederken söylenebilecek bir söz'),2,()=>({m:d.yer?'buyur':''})]],
 act:{oan(v){d.oan=v},mis(v){d.m=v}},
 n:{ne:'İsteklilik ile hoşlanma arasındaki farkı konuşmak için kullanılabilir. Duygudan hoşlanmadan ona yer açma fikrini gündelik bir sahneye taşıyor.',nasil:'Üç seçenek sırayla denenip her birinde odanın nasıl göründüğü sorulabilir. Kendi ailesindeki misafirlik deneyimi metaforu yakınlaştırabilir.',dikkat:'Özgün metinde misafir evsiz bir komşu olarak anlatılıyor. Damgalayıcı olmaması için burada nötr bir misafir kullanıldı. Gerçek yaşamda sınır koyması gereken birini düşünen danışanda metaforun yalnızca iç yaşantılar için kurulduğunu belirtmek yararlı olabilir.',sor:['Kapıyı tutarken sofrada neler kaçıyor?','Misafirin gitmesini beklemek ne kadar sürebilir?','Onu buyur etmek ile onaylamak arasında nasıl bir fark var?'],kay:[[H99+', "Joe the Bum" metaforundan uyarlama','https://contextualscience.org/acceptance'],['Hayes ve Smith (2005), s. 125-126, benzer bir misafir örneği','https://providence.org/-/media/project/psjh/providence/or/files/act-group-handouts/what-is-willingness.pdf']]}},

{id:'pusula',ad:'Değer pusulası',alt:'Yönü seçmek ve küçük bir adım atmak',p:['Değerler','Kararlı adım'],g:'#0a4c55',
 init:()=>({y:null,nasil:'',yol:0,adim:''}),demo:{y:1,yol:3},dst:0,f:[['alan','Yön'],['nasil','Nasıl biri olmak'],['adim','Küçük adım']],
 draw(d){const a=d.y==null?-14:d.y*45,at=(r,i)=>[300+r*Math.sin(i*Math.PI/4),210-r*Math.cos(i*Math.PI/4)];
  return R(-2000,-1500,4600,4600,'#0f7280')+[[-260,60,1],[720,300,1.2],[860,40,.8],[-420,330,1.1]].map(([x,y,s])=>G(P('M-90 0 Q-70 -50 -10 -44 Q40 -70 84 -30 Q120 10 70 40 Q10 60 -40 44 Q-96 40 -90 0Z','#e9c46a'),mv(x,y,s))).join('')+C(300,214,206,'#0a4c55')+C(300,210,200,'#f2b632')+C(300,210,184,'#fff')+`<g transform="translate(0 -90)">${[1,2,3,4,5].map(k=>P(seg((k-1)*36+1,k*36,((d.y??0)-.5)*Math.PI/4,((d.y??0)+.5)*Math.PI/4),'#ffc94d',`opacity="${d.y!=null&&k<=d.yol?1:0}"`)).join('')}</g>`
  +YON.map((n,i)=>{const[x,y]=at(140,i),on=d.y===i;return`<g data-a="yon" data-v="${i}" role="button" tabindex="0" aria-label="${n}">${C(x,y,46,on?'#fff3d6':'#e6eff0',on?'stroke="#1a1e2b" stroke-width="3"':'')}${T(n,x,y,n.length>8?16.5:20,INK,10,2)}</g>`}).join('')
  +G(P('M0 -92 L17 0 H-17Z','#e0402a')+P('M0 92 L17 0 H-17Z',INK)+C(0,0,13,'#f2b632'),mv(300,210,1,a))},
 steps:[['Pusulanın her yönü yaşamın bir alanını gösteriyor. Şu sıralar hangi yön {sana|size} daha önemli geliyor?',()=>`<div class="row">${YON.map((n,i)=>`<button type="button" class="chip" data-a="yon" data-v="${i}" aria-pressed="${d.y===i}">${n}</button>`).join('')}</div>`],
  ['Batıya yürüyen biri batıya varıp yolu bitirmiş olmuyor, yön ona yol boyunca eşlik ediyor. Bu alanda nasıl biri olmak {istersin|istersiniz}?',()=>inp('nasil','Nasıl biri')+sug('nasil',['Güvenilir','Sabırlı','Cesur','Şefkatli','Meraklı','Dürüst'])],
  ['Son haftalarda bu yöne ne kadar {yürüyebildin|yürüyebildiniz}?',()=>rng('yol','Atılan adımlar','henüz başlamadım','epeyce yürüdüm',5)],
  ['Bu yönde atılabilecek küçük bir adım ne olabilir?',()=>inp('adim','Küçük bir adım','Örneğin: kardeşimle on dakika oturmak')]],
 oyun:0,soru:'Bu yöne bakınca {aklında|aklınızda} ne kalıyor?',
 f2:[['yan','Yakın bir an'],['engel','Araya giren'],['uzun','Uzak durunca kaçan'],['yarim','Yarıya inmiş adım'],['zaman','Ne zaman']],
 deep:[['Bu yönde yürürken iyi gelen küçük bir an hatırla{|yın}. Kimler vardı, neler oluyordu?',()=>inp('yan','O an'),3],
  ['Bu yöne yürürken araya neler giriyor? Onlardan uzak durmak {senden|sizden} neler götürüyor olabilir?',()=>inp('engel','Araya giren','Örneğin: yorgunluk, reddedilme korkusu')+inp('uzun','Uzak durunca kaçan'),3],
  ['{Önündeki|Önünüzdeki} adımı yarıya indir{|in}. Araya giren şey yine orada olsa bile atılabilecek kadar küçük ne olabilir?',()=>inp('yarim','Yarıya inmiş adım')+inp('zaman','Ne zaman?','Örneğin: yarın okuldan sonra'),3]],
 act:{yon(v){d.y=+v;d.alan=YON[+v]}},
 n:{ne:'Değer ile hedef arasındaki farkı konuşmak ve haftaya küçük bir adım bağlamak için kullanılabilir. Diğer metaforlardan sonra kapanış aracı olarak da uygun.',nasil:'Önce tek bir yönde kalmak konuşmayı sadeleştirebilir. "Bunu kimse bilmeseydi de önemli olur muydu?" sorusu, beklentiyle değeri ayırt etmeye yardım edebilir.',dikkat:'Yürünmemiş bir yön suçluluk uyandırabilir. O yönün hâlâ önemli olduğunu fark etmek başlangıç olarak yeterli olabilir. Aileye ya da çevreye ait değerlerle danışanın kendi değerleri iç içe geçmiş olabilir.',sor:['Bu yön ne zamandan beri önemli?','Bu adımı atarken hangi yolcular ya da canavarlar ortaya çıkabilir?','Adım yarıya indirilse nasıl görünürdü?'],kay:[['Pusula metaforu ve yaşam pusulası, ACT kitapları derlemesi',REV],['Harris, Life Compass formu','https://www.actmindfully.com.au/wp-content/uploads/2018/06/2018_COMPLETE_WORKSHEETS_FOR_RUSS_HARRIS_BOOKS.pdf']]}}
];
function swBtn_(){return swBtn()}
const kimler=()=>d.yolcu.length>1?`<div class="row">${d.yolcu.map((s,i)=>`<button type="button" class="chip" data-a="who" data-v="${i}" aria-pressed="${d.who===i}">${esc(s)}</button>`).join('')}</div>`:'';
/* bir araçta yazılanlar: [başlık, metin] */
const rows=(T,x)=>{const g=([k,n,m])=>{const v=x[k];return(Array.isArray(v)?v.length:v)?[[n,Array.isArray(v)?v.join(', '):m?m[v]:v]]:[]};return[...(T.sum?T.sum(x):[]),...T.f.flatMap(g),...T.f2.flatMap(g),...g(['kalan','Akılda kalan'])]};
/* kapanış: sahne ekranda kalır, danışanın kendi sözleri yanında toplanır */
const kapanis=()=>{const y=rows(cur,{...d,kalan:''});return inp('kalan','{Aklında|Aklınızda} kalan')+`<div class="row">${d.derin?'':btn('dahaKal','Biraz daha kalalım','pri big')}${btn('sahne','Sahneye dön{|ün}','big')}</div>`+(y.length?`<div class="kap">${y.map(([a,b])=>`<div><small>${esc(a)}</small><b>${esc(b)}</b></div>`).join('')}</div>`:'')};
/* sıra: temel adımlar, istenirse derinleşme, kapanış. Her adım: [metin, denetimler, sahne no, sahneye eklenecek durum] */
const sira=T=>[...T.steps,...(dat(T).derin?T.deep:[]),[T.soru,kapanis,T.kst??T.steps.length-1,T.kp]];
const yer=T=>Math.min(S.st[T.id]||0,sira(T).length-1);
function bos(){return'<p class="small">Önce çarktan bir duygu seçilebilir.</p>'+btn('carka','Çarka dön{|ün}','big')}

/* ---------- durum: yalnızca bu sekme ---------- */
const KEY='meslektas-araclari-v1';
let S={d:{},st:{}},proc='Tümü',last=null;
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const dat=T=>S.d[T.id]??=T.init();

/* sahneyi yerinde güncelle, geçişler korunsun */
const morph=(a,b)=>{if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}for(const x of[...a.attributes])if(!b.hasAttribute(x.name))a.removeAttribute(x.name);for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);const A=[...a.childNodes],B=[...b.childNodes];B.forEach((n,i)=>{const o=A[i];if(!o)a.append(n);else if(o.nodeName!==n.nodeName)o.replaceWith(n);else morph(o,n)});A.slice(B.length).forEach(o=>o.remove())};
const scene=()=>{const T=cur,i=yer(T),[,,no,ek]=sira(T)[i],sv=$('#sv'),k=document.createElement('template');k.innerHTML=`<svg id="sv" role="img" aria-label="${T.ad}" viewBox="${T.vb||'0 0 600 420'}">${T.draw({...d,...(typeof ek==='function'?ek():ek)},no??i)}</svg>`;morph(sv,k.content.firstChild)};
const panel=()=>{const T=cur,L=sira(T),i=yer(T),f=document.activeElement?.id;$('#story').textContent=t(L[i][0]);$('#ctl').innerHTML=L[i][1]();$('#dots').innerHTML=L.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('');$('#prev').disabled=!i;$('#next').textContent=i===L.length-1?'Başka araç':'Devam';if(f?.startsWith('i-'))document.getElementById(f)?.focus()};
const all=()=>{scene();panel();save()};
const step=n=>{const T=cur,i=yer(T)+n;if(i<0)return;if(i>=sira(T).length){save();location.hash='';return}S.st[T.id]=i;if(T.id==='yaprak'){clearInterval(tick);d.kal=0}all();$('.pane').scrollTop=0};

const notes=()=>{const n=cur.n;$('#note').innerHTML=`<div class="row"><h2>${cur.ad}</h2><button class="btn" type="button" id="nx">Kapat</button></div><h3>Ne için</h3><p>${n.ne}</p><h3>Nasıl sunulabilir</h3><p>${n.nasil}</p><h3>Dikkat edilebilecekler</h3><p>${n.dikkat}</p><h3>Biraz daha kalmak için</h3><p>Kapanış ekranındaki "Biraz daha kalalım" düğmesi üç adım daha açıyor: yakın bir an, o anın getirdikleri ve götürdükleri, ardından yeniden deneme. Hatırlanan an çok zorlayıcı gelirse kısa sürümde kalmak daha uygun olabilir.</p><h3>Sorulabilecekler</h3><ul>${n.sor.map(s=>`<li>${s}</li>`).join('')}</ul><h3>Kaynak</h3><ul>${n.kay.map(([a,u])=>`<li><a target="_blank" rel="noopener" href="${esc(u)}">${a}</a></li>`).join('')}</ul><div class="row" style="margin-top:24px"><button class="btn" type="button" id="rst">Bu aracı baştan başlat</button></div>`};
const note=on=>{if(on)notes();$('#note').hidden=!on;$('#nb').setAttribute('aria-expanded',on)};

const summary=()=>{const o=[];TOOLS.forEach(T=>{const x=S.d[T.id];if(!x)return;const l=rows(T,x).map(([a,b])=>`${a}: ${b}`);if(l.length)o.push(T.ad+'\n'+l.map(s=>'- '+s).join('\n'))});return o.join('\n\n')};
const home=()=>{document.querySelectorAll('[data-h]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.h==='1')===siz));
  const ps=['Tümü',...new Set(TOOLS.flatMap(T=>T.p))];$('#filt').innerHTML=ps.map(p=>`<button type="button" class="chip" data-p="${p}" aria-pressed="${p===proc}">${p}</button>`).join('');
  $('#wall').innerHTML=TOOLS.filter(T=>proc==='Tümü'||T.p.includes(proc)).map(T=>`<a class="card ${T.id==='otobus'?'w':''}" href="#${T.id}" style="--g:${T.g}"><div class="pic"><svg viewBox="${T.vb||'0 0 600 420'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${T.draw({...T.init(),...T.demo},T.dst)}</svg></div><div class="cap"><h2>${T.ad}</h2><p>${T.alt}</p></div></a>`).join('');
  const s=summary();$('#sum').textContent=s||'Henüz bir şey yazılmadı. Araçlarda yazılan cümleler burada toplanıyor.';$('#copy').disabled=$('#fresh').disabled=!s&&!Object.keys(S.d).length;
  $('#src').innerHTML=TOOLS.map(T=>`<li><b>${T.ad}</b><br>${T.n.kay.map(([a,u])=>`<a target="_blank" rel="noopener" href="${esc(u)}">${a}</a>`).join('<br>')}</li>`).join('')};
const route=()=>{const T=TOOLS.find(x=>'#'+x.id===location.hash);clearInterval(tick);note(false);cur=T||null;$('#home').hidden=!!T;$('#tool').hidden=!T;if(T){d=dat(T);if(d.kal)d.kal=0;$('#tt').textContent=T.ad;$('#stage').className='stage'+(T.tall?' tall':'');$('#sv').replaceChildren();all()}else home();scrollTo(0,0)};
const toast=(s,undo)=>{const e=$('#toast');e.hidden=false;e.firstElementChild.textContent=s;e.lastElementChild.hidden=!undo;last=undo;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,6000)};

/* ---------- olaylar ---------- */
const act=e=>{const b=e.target.closest('[data-a]');if(!b||!cur||b.disabled)return false;const{a,v,key}=b.dataset;
  if(a==='set')put(key,get(key)===v?'':v);else if(a==='push')get(key).push(v);else if(a==='del')get(key).splice(+v,1);else if(a==='dahaKal'){d.derin=true;S.st[cur.id]=cur.steps.length;$('.pane').scrollTop=0}else if(a==='sahne'){S.st[cur.id]=cur.oyun;$('.pane').scrollTop=0}else cur.act[a]?.(v);
  if(a==='del'&&key==='yolcu')d.who=0;all();return true};
$('#ctl').addEventListener('click',act);
$('#ctl').addEventListener('input',e=>{const x=e.target;if(!x.dataset.k)return;put(x.dataset.k,x.dataset.n?+x.value:x.value);scene();save()});
$('#ctl').addEventListener('submit',e=>{e.preventDefault();const f=e.target,x=f.querySelector('input'),k=f.dataset.add,v=x.value.trim();if(v&&get(k).length<+f.dataset.max){get(k).push(v);x.focus();all()}});
$('#stage').addEventListener('click',e=>{if(cur.tap){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform($('#sv').getScreenCTM().inverse());if(cur.tap(p.x,p.y)){all();return}}act(e)});
$('#stage').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){if(act(e))e.preventDefault()}});
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
addEventListener('keydown',e=>{if(!cur||/INPUT/.test(e.target.tagName))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);if(e.key==='Escape')note(false)});
$('#nb').onclick=()=>note($('#note').hidden);
$('#note').addEventListener('click',e=>{if(e.target.id==='nx')note(false);if(e.target.id==='rst'){const T=cur,o=S.d[T.id];S.d[T.id]=T.init();S.st[T.id]=0;note(false);route();toast('Araç baştan başladı.',()=>{S.d[T.id]=o;save();route()})}});
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(e){$('#full').hidden=true}};
$('#home').addEventListener('click',e=>{const h=e.target.closest('[data-h]'),p=e.target.closest('[data-p]');if(h){siz=h.dataset.h==='1';try{localStorage.setItem(KEY+'-hitap',siz?'1':'0')}catch(x){}home()}if(p){proc=p.dataset.p;home()}});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(summary());toast('Yazılanlar kopyalandı.')}catch(e){toast('Kopyalanamadı. Metin seçilerek alınabilir.')}};
$('#fresh').onclick=()=>{const o=S;S={d:{},st:{}};save();home();toast('Yeni görüşme için ekran temizlendi.',()=>{S=o;save();home()})};
$('#toast button').onclick=()=>{last?.();$('#toast').hidden=true};
$('#back').onclick=e=>{e.preventDefault();location.hash=''};
addEventListener('hashchange',route);
const start=()=>{try{siz=localStorage.getItem(KEY+'-hitap')==='1'}catch(e){}try{S=JSON.parse(sessionStorage.getItem(KEY))||S}catch(e){}route()};
start();
}
