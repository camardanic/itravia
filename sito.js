/* Itravia. CASE arriva dalla pagina (generata da fai-sito.py), qui ci sono solo i comandi e le loro scritte */
const L=document.documentElement.lang,R=document.documentElement.dataset.base,QUI=document.documentElement.dataset.casa||'';
const T={it:{va:'Fai partire il video',ferma:'Ferma il video',notte:'1 notte',notti:'notti',quando:'Quando <em>partiamo?</em>',cancella:'Cancella',conferma:'Conferma',scegli:'Scegli i giorni',sett:['lun','mar','mer','gio','ven','sab','dom'],poi:g=>`Arrivo ${g}. Ora tocca il giorno di partenza.`,tocca:'Tocca il giorno di arrivo.',occ:'occupato',barrati:'I giorni barrati sono occupati.',forse:'Le disponibilità sono da confermare.',presa:c=>`${c.nome} è occupata in queste date.`,nessuna:'In queste date non c’è una casa libera per voi. Prova altri giorni.',dal:g=>`Dal ${g}`,prec:'Mese precedente',succ:'Mese successivo',stanza:'Scegli la stanza',meno:'Meno ospiti',piu:'Più ospiti',chiudi:'Chiudi',
  troppi:(c,n)=>`${c.nome} ospita fino a ${c.max} persone. Per ${n} c’è Villa Estia.`,troppiQui:c=>`${c.nome} ospita fino a ${c.max} persone.`,mostra:c=>`${c.nome} ospita fino a ${c.max} persone: ti mostriamo Villa Estia.`,ospiti:n=>n==1?'1 ospite':n+' ospiti',prezzo:'€ 000 a notte, fac-simile',richiedi:'Prenota',le:'Le case per le tue date',
  ric:'Prenota',ricP:'Blocchiamo l’importo ma lo incassiamo solo quando confermiamo, entro 24 ore. Se non possiamo confermare, torna disponibile.',quanto:'Quanto vuoi pagare adesso?',parte:'Il 60%',resto:x=>`Il resto, ${x}, lo paghi in struttura.`,tutto:'Tutto il soggiorno',nulla:'In struttura non paghi altro.',totale:x=>`Prezzo totale: ${x}`,canc:'Condizioni di cancellazione:',def:'da definire',casa:'Casa',fino:n=>`fino a ${n} ospiti`,arrivo:'Arrivo',partenza:'Partenza',adulti:'Adulti',bambini:'Bambini',nome:'Nome',cognome:'Cognome',nascita:'Data di nascita',adulto:'Chi prenota deve avere almeno 18 anni.',tel:'Telefono',email:'Email',msg:'Messaggio (facoltativo)',priv:'Usiamo questi dati solo per la tua prenotazione.',privL:'Leggi come',invia:'Vai al pagamento',dopo:'La partenza deve essere dopo l’arrivo.',lunga:'Dal sito puoi prenotare fino a 30 notti. Per un soggiorno più lungo scrivici.',accetto:'Ho letto e accetto le',accettoL:'condizioni di prenotazione',manda:'Controlliamo le date…',esiti:{paga:'Ti portiamo al pagamento…',presa:'Queste date sono state appena occupate. Prova altri giorni.',dati:'Controlla i dati: qualcosa non è compilato bene.',troppe:'Hai già fatto diversi tentativi. Riprova tra un’ora.',prova:'Il sito è ancora in prova: non si può ancora prenotare.',errore:'Qualcosa non ha funzionato. Riprova tra poco: non hai pagato nulla.'},foto:'Foto',fprec:'Foto precedente',fsucc:'Foto successiva'},
 en:{va:'Play the video',ferma:'Pause the video',notte:'1 night',notti:'nights',quando:'When shall <em>we go?</em>',cancella:'Clear',conferma:'Confirm',scegli:'Choose your dates',sett:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],poi:g=>`Arriving ${g}. Now choose your departure date.`,tocca:'Choose your arrival date.',occ:'booked',barrati:'Crossed-out days are booked.',forse:'Availability is still to be confirmed.',presa:c=>`${c.nome} is booked on these dates.`,nessuna:'No home is free for your group on these dates. Try other days.',dal:g=>`From ${g}`,prec:'Previous month',succ:'Next month',stanza:'Choose a room',meno:'Fewer guests',piu:'More guests',chiudi:'Close',
  troppi:(c,n)=>`${c.nome} sleeps up to ${c.max}. For ${n} guests, there is Villa Estia.`,troppiQui:c=>`${c.nome} sleeps up to ${c.max}.`,mostra:c=>`${c.nome} sleeps up to ${c.max}, so here is Villa Estia.`,ospiti:n=>n==1?'1 guest':n+' guests',prezzo:'€ 000 per night, placeholder',richiedi:'Book',le:'Homes for your dates',
  ric:'Book',ricP:'We place a hold on the amount and only charge it when we confirm, within 24 hours. If we cannot confirm, it is released.',quanto:'How much would you like to pay now?',parte:'60%',resto:x=>`You pay the remaining ${x} at the property.`,tutto:'The whole stay',nulla:'Nothing more to pay at the property.',totale:x=>`Total price: ${x}`,canc:'Cancellation terms:',def:'to be confirmed',casa:'Home',fino:n=>`up to ${n} guests`,arrivo:'Arrival',partenza:'Departure',adulti:'Adults',bambini:'Children',nome:'First name',cognome:'Last name',nascita:'Date of birth',adulto:'You must be at least 18 to book.',tel:'Phone',email:'Email',msg:'Message (optional)',priv:'We use these details only for your booking.',privL:'Read how',invia:'Go to payment',dopo:'Departure must be after arrival.',lunga:'You can book up to 30 nights on this site. For a longer stay, please write to us.',accetto:'I have read and accept the',accettoL:'booking terms',manda:'Checking the dates…',esiti:{paga:'Taking you to the payment page…',presa:'These dates have just been booked. Please try other days.',dati:'Please check your details: something is not filled in correctly.',troppe:'You have already tried several times. Please try again in an hour.',prova:'This site is still being tested: booking is not open yet.',errore:'Something went wrong. Please try again shortly: you have not paid anything.'},foto:'Photos',fprec:'Previous photo',fsucc:'Next photo'}}[L];
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const casa=id=>CASE.find(c=>c.id==id),foto=(c,i,p='')=>`${R}foto/${c.id}-${String(i+1).padStart(2,'0')}${p}.webp`;
const giorno=d=>new Date(d+'T12:00').toLocaleDateString(L=='en'?'en-GB':L,{day:'numeric',month:'long'}),iso=d=>d.toLocaleDateString('sv');
const X=`<button class="chiudi" type="button" aria-label="${T.chiudi}"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l14 14M16 2 2 16"/></svg></button>`;
function finestra(html,nome){
  const d=document.createElement('dialog');d.setAttribute('aria-label',nome);d.setAttribute('closedby','any');d.innerHTML=X+html;document.body.append(d);
  $('.chiudi',d).onclick=()=>d.close();d.onclick=e=>{if(!('closedBy' in d)&&e.target==d)d.close()};d.onclose=()=>d.remove();d.showModal();return d}
/* Disponibilita': notti occupate per casa. Se il server non risponde si puo' chiedere comunque, con un avviso */
let OCC={};
const pronte=fetch(R+'disponibilita.php').then(r=>r.ok?r.json():{}).catch(()=>({})).then(x=>OCC=x);
const libera=(c,a,b)=>!(OCC[c.id]?.occupato||[]).some(([x,y])=>a<y&&b>x),dopo=(d,n=1)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
/* Galleria a tutto schermo */
function galleria(id,i=0){
  const c=casa(id),fr=(d,n)=>`<button class="va" type="button" aria-label="${n}"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
  const d=finestra(`<div class="galleria"><div class="rullo" tabindex="0" role="group" aria-label="${T.foto}, ${c.nome}">${c.foto.map((a,k)=>`<figure><img src="${foto(c,k)}" alt="" loading="lazy" width="1024" height="683"><figcaption>${a} <span aria-hidden="true">· ${k+1}/${c.foto.length}</span></figcaption></figure>`).join('')}</div>${fr('M11 3 5 9l6 6',T.fprec)}${fr('m7 3 6 6-6 6',T.fsucc)}</div>`,`${T.foto}, ${c.nome}`);
  const r=$('.rullo',d),[a,b]=$$('.va',d),va=n=>r.scrollBy({left:n*r.clientWidth,behavior:calmo.matches?'auto':'smooth'});
  r.scrollLeft=i*r.clientWidth;a.onclick=()=>va(-1);b.onclick=()=>va(1);
  r.onscroll=()=>{a.disabled=r.scrollLeft<4;b.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-4};r.onscroll();
  r.onkeydown=e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();va(n)}}}
/* Prezzo del soggiorno, calcolato dal server. Vuoto se i prezzi non ci sono ancora */
const euro=x=>'€\u00a0'+new Intl.NumberFormat(L=='en'?'en-GB':'it-IT',{minimumFractionDigits:2,maximumFractionDigits:2}).format(x),costo=(c,a,b)=>fetch(`${R}prezzo.php?casa=${c}&dal=${a}&al=${b}`).then(r=>r.json()).catch(()=>({}));
/* Modulo di prenotazione: lo riceve richiesta.php, che risponde con la pagina di pagamento */
function richiedi({id='villa',dal='',al='',ospiti=2}={}){
  const num=(a,b,s)=>Array.from({length:b-a+1},(_,k)=>`<option${k+a==s?' selected':''}>${k+a}</option>`).join('');
  const d=finestra(`<form class="ric"><h2 class="largo">${T.ric}</h2><p class="largo">${T.ricP}</p>
  <label class="largo">${T.casa}<select name="casa">${CASE.map(c=>`<option value="${c.id}"${c.id==id?' selected':''}>${c.nome}, ${T.fino(c.max)}</option>`).join('')}</select></label>
  <label>${T.arrivo}<input type="date" name="dal" required min="${iso(new Date)}" value="${dal}"></label><label>${T.partenza}<input type="date" name="al" required value="${al}"></label>
  <label>${T.adulti}<select name="adulti">${num(1,9,ospiti)}</select></label><label>${T.bambini}<select name="bambini">${num(0,8,0)}</select></label>
  <label>${T.nome}<input name="nome" autocomplete="given-name" maxlength="100" required></label><label>${T.cognome}<input name="cognome" autocomplete="family-name" maxlength="100" required></label>
  <label>${T.nascita}<input type="date" name="nascita" autocomplete="bday" min="1900-01-01" required></label><label>${T.tel}<input type="tel" name="tel" autocomplete="tel" maxlength="40" required></label>
  <label class="largo">${T.email}<input type="email" name="email" autocomplete="email" required></label><label class="largo">${T.msg}<textarea name="msg" rows="3" maxlength="2000"></textarea></label>
  <fieldset class="largo paga" hidden><legend>${T.quanto}</legend><p></p>${['parte','tutto'].map((k,i)=>`<label><input type="radio" name="quota" value="${k}"${i?'':' checked'}><span>${T[k]}, <b></b><small></small></span></label>`).join('')}</fieldset><p class="largo canc">${T.canc} <span class="da">${T.def}</span></p>
  <label class="largo ok"><input type="checkbox" name="accetto" value="1" required><span>${T.accetto} <a href="condizioni.html" target="_blank">${T.accettoL}</a>.</span></label>
  <input name="sito_web" tabindex="-1" autocomplete="off" aria-hidden="true" class="trappola"><small class="largo">${T.priv} <a href="privacy.html">${T.privL}</a>.</small><button class="bt largo">${T.invia}</button><output class="largo"></output></form>`,T.ric);
  const f=$('form',d),e=f.elements,ok=()=>{const c=casa(e.casa.value),n=+e.adulti.value+ +e.bambini.value;
    e.adulti.setCustomValidity(n>c.max?T.troppiQui(c):'');const m=new Date;m.setFullYear(m.getFullYear()-18);e.nascita.setCustomValidity(e.nascita.value>iso(m)?T.adulto:'');const a=e.dal.value,b=e.al.value;e.al.setCustomValidity(!a||!b?'':b<=a?T.dopo:b>dopo(a,30)?T.lunga:libera(c,a,b)?'':T.presa(c))};
  let ultimo;const conto=async()=>{const k=[e.casa.value,e.dal.value,e.al.value],q=$('.paga',f);if(k+''==ultimo)return;ultimo=k+'';q.hidden=true;if(!k[1]||k[2]<=k[1])return;
    const p=await costo(...k);if(k+''!=ultimo||!p.totale)return;const [a,b]=$$('label',q);$('p',q).textContent=T.totale(euro(p.totale));
    $('b',a).textContent=euro(p.acconto);$('small',a).textContent=T.resto(euro(p.totale-p.acconto));$('b',b).textContent=euro(p.totale);$('small',b).textContent=T.nulla;q.hidden=false};
  f.oninput=()=>{ok();conto()};ok();conto();addEventListener('pageshow',()=>{$('.bt',f).disabled=false;$('output',f).className='largo';$('output',f).textContent=''});
  f.onsubmit=async x=>{x.preventDefault();const o=$('output',f),b=$('.bt',f),dati=new FormData(f);dati.set('lingua',L);b.disabled=true;o.className='largo fatto';o.textContent=T.manda;
    const {esito:s,vai}=await fetch(R+'richiesta.php',{method:'POST',body:dati}).then(r=>r.json()).catch(()=>({esito:location.protocol=='file:'?'prova':'errore'}));
    o.textContent=T.esiti[s]||T.esiti.errore;o.classList.toggle('male',!vai);b.disabled=!!vai;if(vai)location.href=vai}}
/* Mappa */
function vola(id){const c=casa(id),t=$('.terra');t.style.transform=c?`scale(2.6) translate(${50-c.punto[0]}%,${50-c.punto[1]}%)`:'';t.style.setProperty('--z',c?2.6:1);$('.tutte').hidden=!c;$$('.spillo').forEach(s=>s.toggleAttribute('data-su',s.dataset.vola==id))}
document.addEventListener('click',e=>{
  const v=e.target.closest('[data-vola]');if(v){vola(v.dataset.vola);if(!v.dataset.vola)$('.spillo').focus({preventScroll:true})}
  const f=e.target.closest('[data-foto]');if(f)galleria(f.dataset.c,+f.dataset.foto)});
function passo(el,v,min,max,cambia){el.innerHTML=`<button type="button" aria-label="${T.meno}">−</button><output aria-live="polite"></output><button type="button" aria-label="${T.piu}">+</button>`;const [a,b]=$$('button',el),m=x=>{v=x;$('output',el).textContent=v;a.disabled=v<=min;b.disabled=v>=max;cambia(v)};a.onclick=()=>m(v-1);b.onclick=()=>m(v+1);m(v)}

const calmo=matchMedia('(prefers-reduced-motion:reduce)');
/* Da qui in poi: pagine con l'apertura video (home e case) */
if($('.apre')){
let id=QUI,dal='',al='',ospiti=2;
/* L'arco si apre dal rettangolo "da" fino a coprire tutto "el" */
function apriArco(el,da,fine){
  if(calmo.matches)return fine();if(!da)return el.animate([{opacity:0},{opacity:1}],600).finished.then(fine,fine);
  const b=el.getBoundingClientRect(),r=da.width/2;
  el.animate([{clipPath:`inset(${da.top-b.top}px ${b.right-da.right}px ${b.bottom-da.bottom}px ${da.left-b.left}px round ${r}px ${r}px 0 0)`},{clipPath:'inset(0 0 0 0 round 0 0 0 0)'}],{duration:850,easing:'cubic-bezier(.7,0,.2,1)'}).finished.then(fine,fine)}
/* Video: partono da soli senza audio, si fermano fuori schermo, con il pulsante o se il dispositivo chiede meno movimento */
const stretto=matchMedia('(max-width:760px)'),ICO='<svg class="i" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 2h3.4v12H3zM9.6 2H13v12H9.6z"/></svg><svg class="ii" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 1.6 14 8 4 14.4z"/></svg>';
const leggero=()=>calmo.matches||!!navigator.connection?.saveData;
const segno=(b,fermo)=>{b.toggleAttribute('data-fermo',fermo);b.setAttribute('aria-label',fermo?T.va:T.ferma)};
const scene=$('.scene'),prima=scene.firstElementChild.cloneNode(true),moto=$('.moto');moto.innerHTML=ICO;
let fermo=leggero(),inVista=true;
function anima(n){n??=scene.lastElementChild;let v=$('video',n);segno(moto,fermo);if(fermo||!inVista)return v&&v.pause();
  if(!v){v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,width:1920,height:1080,src:`${R}video/apre-${n.dataset.s}${stretto.matches?'-tel':innerWidth*devicePixelRatio>2000?'-hd':''}.mp4`});v.setAttribute('aria-hidden','true');v.style.opacity=0;v.addEventListener('playing',()=>v.style.opacity=1,{once:true});n.append(v)}
  v.play().catch(()=>{})}
moto.onclick=()=>{fermo=!fermo;anima()};
new IntersectionObserver(([x])=>{inVista=x.isIntersecting;anima()}).observe($('.apre'));
const avviso=t=>$('#avviso').textContent=t;
if(!QUI){ /* Home: le due porte cambiano la scena */
  const base={id:'valle',meta:$('#meta').textContent,riga:$('#riga').textContent};
  var vaiA=k=>{
    const s=casa(k)||base;id=k;$('#casa').value=k;if(stretto.matches)return; /* su telefono la scena resta sulla valle */
    $('#meta').textContent=s.meta;$('#riga').textContent=s.riga;$$('.porta').forEach(p=>p.setAttribute('aria-pressed',p.dataset.porta==k));
    if(scene.lastElementChild.dataset.s==s.id)return;
    const n=k?document.createElement('div'):prima.cloneNode(true);
    if(k){n.dataset.s=k;n.innerHTML=`<img src="${R}img/apre-${k}${stretto.matches?'-tel':''}.webp" alt="">`}
    const vecchie=[...scene.children];scene.append(n);
    $('img',n).decode().catch(()=>{}).then(()=>apriArco(n,k&&$(`[data-porta=${k}] span`).getBoundingClientRect(),()=>{vecchie.forEach(v=>v.remove());anima()}))};
  const scegli=k=>{const c=casa(k);if(c&&ospiti>c.max){avviso(T.troppi(c,ospiti));k='villa'}else avviso('');vaiA(k)};
  $('.porte').onclick=e=>{const p=e.target.closest('.porta');if(p)scegli(p.dataset.porta==id?'':p.dataset.porta)}; /* un secondo tocco torna alla valle */
  $('#casa').value='';$('#casa').onchange=e=>scegli(e.target.value)}
passo($('.passo'),2,1,QUI?casa(QUI).max:9,v=>{ospiti=v;const c=casa(id);if(!QUI&&c&&v>c.max){avviso(T.mostra(c));vaiA('villa')}});
/* Date */
const notti=()=>Math.round((new Date(al+'T12:00')-new Date(dal+'T12:00'))/864e5),breve=d=>new Date(d+'T12:00').toLocaleDateString(L=='en'?'en-GB':L,{day:'numeric',month:'short'}),periodo=()=>`${giorno(dal)} – ${giorno(al)}`,quante=()=>notti()==1?T.notte:`${notti()} ${T.notti}`;
function calendario(poi){
  const oggi=iso(new Date);let m=new Date((dal||oggi).slice(0,7)+'-01T12:00');
  const d=finestra(`<div class="cale" data-c="${id||'villa'}"><h2>${T.quando}</h2><p class="stato" role="status"></p><div class="mesi"></div><p class="nota"></p><div class="sotto"><button class="testo-b" type="button">${T.cancella}</button><button class="bt" type="button">${T.conferma}</button></div></div>`,T.scegli);
  const fr=(a,n)=>`<button class="freccia" type="button" aria-label="${n}"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="${a}"/></svg></button>`;
  const c=id||'villa',mese=x=>{const y=x.getFullYear(),k=x.getMonth(),n=new Date(y,k+1,0).getDate(),v=(new Date(y,k,1).getDay()+6)%7;
    return `<div><h3>${x.toLocaleDateString(L=='en'?'en-GB':L,{month:'long',year:'numeric'})}</h3><div class="gg">${T.sett.map(g=>`<small>${g}</small>`).join('')}${Array.from({length:n},(_,i)=>{const g=iso(new Date(y,k,i+1,12));return `<button type="button" data-g="${g}"${i?'':` style="grid-column:${v+1}"`} data-n="${giorno(g)} ${y}"><svg class="linea" aria-hidden="true"><use href="#c-${c}-l"/></svg><svg class="piena" aria-hidden="true"><use href="#c-${c}"/></svg><i>${i+1}</i></button>`}).join('')}</div></div>`};
  const scelte=id?[casa(id)]:CASE.filter(c=>c.max>=ospiti),puo=(g,a=dal)=>a&&!al&&g>a?scelte.some(c=>libera(c,a,g)):scelte.some(c=>libera(c,g,dopo(g)));
  const posa=(f=al)=>$$('[data-g]',d).forEach(b=>{const g=b.dataset.g,su=!!dal&&g>=dal&&g<=(f||dal);b.className=(su?'su':'')+(g==dal||g==al?' capo':'');b.setAttribute('aria-pressed',su);b.style.setProperty('--k',su&&al?Math.min(14,Math.round((new Date(g)-new Date(dal))/864e5)):0)});
  const segna=()=>{posa();$$('[data-g]',d).forEach(b=>{const g=b.dataset.g,no=g>=oggi&&!puo(g)&&g!=al;b.disabled=g<oggi||no;b.setAttribute('aria-label',b.dataset.n+(no?', '+T.occ:''))});
    $('.nota',d).textContent=(scelte.some(c=>OCC[c.id]?.occupato.length)?T.barrati+' ':'')+(scelte.every(c=>OCC[c.id]?.aggiornato)?'':T.forse);
    $('.stato',d).textContent=al?`${periodo()}, ${quante()}`:dal?T.poi(giorno(dal)):T.tocca;$('.sotto .bt',d).disabled=!al;
    $('#date b').textContent=al?`${breve(dal)} – ${breve(al)}`:dal?T.dal(breve(dal)):T.scegli};
  const disegna=()=>{$('.mesi',d).innerHTML=mese(m)+mese(new Date(m.getFullYear(),m.getMonth()+1,1,12))+fr('M11 3 5 9l6 6',T.prec)+fr('m7 3 6 6-6 6',T.succ);
    const [a,b]=$$('.freccia',d),gira=(n,i)=>{m=new Date(m.getFullYear(),m.getMonth()+n,1,12);disegna();const f=$$('.freccia',d)[i];(f.disabled?$$('.freccia',d)[1]:f).focus()};
    a.disabled=iso(m).slice(0,7)<=oggi.slice(0,7);a.onclick=()=>gira(-1,0);b.onclick=()=>gira(1,1);segna()};
  $('.mesi',d).addEventListener('click',e=>{const g=e.target.closest('[data-g]')?.dataset.g;if(!g||!puo(g))return;if(dal&&!al&&g>dal)al=g;else{dal=g;al=''}segna()});
  $('.mesi',d).addEventListener('pointerover',e=>{const g=e.target.closest('[data-g]')?.dataset.g;if(g&&dal&&!al&&e.pointerType=='mouse'&&puo(g))posa(g>dal?g:dal)});
  $('.testo-b',d).onclick=()=>{dal=al='';segna()};$('.sotto .bt',d).onclick=()=>{d.close();poi&&poi()};disegna();pronte.then(()=>d.open&&segna())}
function risultati(){
  if(!al)return calendario(risultati);
  const adatte=(id?[casa(id)]:CASE.filter(c=>c.max>=ospiti)),libere=adatte.filter(c=>libera(c,dal,al));avviso('');
  if(!libere.length)return avviso(id?T.presa(casa(id)):T.nessuna);
  if(id)return richiedi({id,dal,al,ospiti});
  const d=finestra(`<div class="esiti"><h2>${periodo()}</h2><p>${quante()}, ${T.ospiti(ospiti)}</p><ul>${adatte.map(c=>`<li><img src="${foto(c,c.volto,'-p')}" alt=""><div><h3>${c.nome}</h3><p>${c.dove}</p><p data-p="${c.id}">${T.prezzo}</p></div>${libere.includes(c)?`<button class="bt" type="button" data-r="${c.id}">${T.richiedi}</button>`:`<b>${T.presa(c)}</b>`}</li>`).join('')}</ul></div>`,T.le);
  $$('[data-p]',d).forEach(async p=>{const x=await costo(p.dataset.p,dal,al);if(x.totale)p.textContent=T.totale(euro(x.totale))});
  $$('[data-r]',d).forEach(b=>b.onclick=()=>{d.close();richiedi({id:b.dataset.r,dal,al,ospiti})})}
$('#date').onclick=()=>calendario();$('#vai').onclick=$('.fisso').onclick=risultati;
/* La visita: un video per casa, diviso in stanze. Ognuno va per conto suo */
$$('.film').forEach(el=>{
  const k=el.dataset.f,S=casa(k).visita;let mio=leggero();
  el.innerHTML=`<video src="${R}video/visita-${k}${stretto.matches?'-tel':''}.mp4" poster="${R}img/visita-${k}.webp" width="1280" height="720" muted loop playsinline preload="none" loading="lazy" aria-hidden="true"></video><div class="cap" role="group" aria-label="${T.stanza}">${S.map(x=>`<button type="button" aria-label="${x[0]}"><i><b></b></i></button>`).join('')}</div><figcaption><span>${S[0][0]}</span><button class="tondo" type="button">${ICO}</button></figcaption>`;
  const v=$('video',el),b=$('.tondo',el),B=$$('.cap button',el);v.muted=true;segno(b,true);
  const mostra=t=>{const i=Math.max(0,S.findLastIndex(x=>t>=x[1]-.02));$('span',el).textContent=S[i][0];B.forEach((x,j)=>{x.setAttribute('aria-current',j==i);const f=S[j+1]?.[1]??(v.duration||S[j][1]+2.6);$('b',x).style.scale=`${j<i?1:j>i?0:Math.min(1,(t-S[j][1])/(f-S[j][1]))} 1`})};
  const passo=()=>{mostra(v.currentTime);if(!v.paused)requestAnimationFrame(passo)};
  const va=()=>v.play().catch(()=>{});
  v.onplay=()=>{segno(b,false);passo()};v.onpause=()=>segno(b,true);v.onseeked=()=>mostra(v.currentTime);
  b.onclick=()=>{if(v.paused){mio=false;va()}else{mio=true;v.pause()}};
  B.forEach((x,i)=>x.onclick=()=>{const t=S[i][1]+.04,vai=()=>{v.currentTime=t};mostra(t);if(v.readyState)vai();else{v.addEventListener('loadedmetadata',vai,{once:true});v.load()}if(!leggero()){mio=false;va()}});
  new IntersectionObserver(([x])=>{if(!x.isIntersecting)v.pause();else if(!mio)va()},{threshold:.6}).observe(el)});
/* Itinerari (solo in home) */
const quadri=$('.quadri');if(quadri){const tappe=$$('.tappa');
  $('.giro .scegli').onchange=e=>{const t=tappe[+e.target.value];tappe.forEach(x=>x.classList.toggle('su',x==t));
    const v=$$('img',quadri),n=new Image,f=$('figcaption',quadri);n.src=t.dataset.img;n.alt='';f.before(n);f.textContent=t.dataset.nota;
    const b=quadri.getBoundingClientRect(),w=b.width*.3;n.decode().catch(()=>{}).then(()=>apriArco(n,{left:b.left+b.width/2-w/2,right:b.left+b.width/2+w/2,top:b.bottom-w*1.4,bottom:b.bottom,width:w},()=>v.forEach(x=>x.remove())))}}
/* Pulsante fisso sul telefono */
const vede=new Set,occhio=new IntersectionObserver(x=>{x.forEach(y=>y.isIntersecting?vede.add(y.target):vede.delete(y.target));$('.fisso').classList.toggle('via',vede.size>0)});['.barra','.apre'].forEach(s=>occhio.observe($(s)));
}
