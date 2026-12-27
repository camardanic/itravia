/* Avvisa se arriva una prenotazione mentre il pannello e' aperto, senza ricaricare da solo la pagina */
const avviso=document.querySelector('#novita'),titolo=document.title;
if(avviso)setInterval(async()=>{try{const r=await fetch('pannello.php?novita=1');if(!r.ok)return;
  if(await r.json()>+avviso.dataset.ultima&&avviso.hidden){avviso.hidden=false;document.title='(!) '+titolo}}catch{}},10000);
/* Numero delle prenotazioni da decidere sull'icona dell'app */
if(document.querySelector('.barra-p'))navigator.setAppBadge?.(parseInt(document.querySelector('.barra-p nav b')?.textContent)||0).catch(()=>{});
/* Regole della password, spuntate mentre si scrive */
const una=document.querySelector('#una');
if(una){una.oninput=()=>document.querySelectorAll('#regole li').forEach(l=>l.classList.toggle('si',RegExp(l.dataset.r,'u').test(una.value)));
  document.querySelector('#mostra').onchange=e=>document.querySelectorAll('[autocomplete=new-password]').forEach(i=>i.type=e.target.checked?'text':'password')}
/* Numeri dei grafici al passaggio del mouse, al tocco e da tastiera */
const colonne=document.querySelectorAll('.col[data-t]');
if(colonne.length){const f=document.createElement('div');f.id='fumetto';f.hidden=true;document.body.append(f);
  const mostra=c=>{f.textContent=c.dataset.t;f.hidden=false;const r=c.getBoundingClientRect();f.style.left=Math.max(8,Math.min(innerWidth-f.offsetWidth-8,r.left+r.width/2-f.offsetWidth/2))+'px';f.style.top=Math.max(8,r.top-f.offsetHeight-4)+'px'};
  colonne.forEach(c=>{c.onpointerenter=c.onfocus=()=>mostra(c);c.onpointerleave=c.onblur=()=>f.hidden=true});addEventListener('scroll',()=>{const c=document.activeElement.closest('.col');c?mostra(c):f.hidden=true},{passive:true})}
/* Tabella delle statistiche: euro o notti, ordine per colonna, soggiorni di ogni mese */
const dati=document.querySelector('.dati');
if(dati){const teste=[...dati.tHead.rows[0].cells],euroNotti=document.querySelectorAll('[data-mostra]');let vista='e';
  const ordina=(i,verso)=>{teste.forEach(t=>t.removeAttribute('aria-sort'));teste[i].setAttribute('aria-sort',verso);const s=verso==='ascending'?1:-1,v=b=>+b.rows[0].cells[i].dataset[vista];
    [...dati.tBodies].sort((a,b)=>s*(v(a)-v(b))||a.id.slice(1)-b.id.slice(1)).forEach(b=>dati.insertBefore(b,dati.tFoot));
    document.querySelector('#ordine').textContent='Ordinata per '+teste[i].textContent+(s>0?', dal più basso':', dal più alto')};
  teste.forEach((t,i)=>t.firstChild.onclick=()=>{const ora=t.getAttribute('aria-sort');ordina(i,ora?(ora==='ascending'?'descending':'ascending'):(i?'descending':'ascending'))});
  euroNotti.forEach(b=>b.onclick=()=>{vista=b.dataset.mostra;dati.classList.toggle('notti',vista==='n');euroNotti.forEach(x=>x.setAttribute('aria-pressed',x===b));const i=teste.findIndex(t=>t.hasAttribute('aria-sort'));ordina(i,teste[i].getAttribute('aria-sort'))});
  const apri=(b,si)=>{b.setAttribute('aria-expanded',si);document.getElementById(b.getAttribute('aria-controls')).hidden=!si};
  dati.querySelectorAll('[aria-expanded]').forEach(b=>b.onclick=()=>apri(b,b.getAttribute('aria-expanded')==='false'));
  document.querySelectorAll('.anno a').forEach(a=>a.onclick=e=>{e.preventDefault();const b=document.querySelector(a.hash+' button');apri(b,true);b.focus({preventScroll:true});b.closest('tbody').scrollIntoView({block:'center'})})}
/* Elenco lungo: porta in vista la prenotazione aperta */
document.querySelector('.lista [aria-current]')?.scrollIntoView({block:'nearest'});
/* Calendario: toccando una data si vede chi c'e' */
const chi=document.querySelector('#chi');
if(chi){const corpo=document.querySelector('#chi-c');
  document.querySelectorAll('[data-giorno]').forEach(b=>b.onclick=()=>{const d=b.dataset;document.querySelector('#chi-t').textContent=d.casa+', '+d.giorno;corpo.replaceChildren();
    if(d.parte){const p=document.createElement('p');p.className='avviso';p.textContent='In partenza questo giorno: '+d.parte;corpo.append(p)}
    if(!d.qui){const p=document.createElement('p');p.textContent='Questa notte la casa è libera.';corpo.append(p)}
    d.qui.split(' ').filter(Boolean).forEach(n=>{const a=document.createElement('article');a.append(document.querySelector('#b'+n).content.cloneNode(true));corpo.append(a)});chi.showModal();chi.scrollTop=0});
  document.querySelector('.x').onclick=()=>chi.close();chi.onclick=e=>{if(e.target===chi)chi.close()}}
