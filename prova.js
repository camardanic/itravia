/* Solo per la prova su github.io, dove non c'e' un server: calendario, prezzi e pagamento si calcolano qui. Niente viene salvato o spedito. */
{const base=document.documentElement.dataset.base,it=document.documentElement.lang=='it',vera=window.fetch.bind(window);
const fra=n=>{const d=new Date;d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const occupato={villa:[[5,9],[14,17],[24,31]],suite:[[2,4],[9,12],[19,22]]},prezzi={villa:[100,150],suite:[50,80]};
const totale=(casa,dal,al)=>{let t=0;for(const d=new Date(dal+'T12:00');d.toLocaleDateString('sv')<al;d.setDate(d.getDate()+1)){const g=d.toLocaleDateString('sv').slice(5);t+=prezzi[casa][g>='06-15'&&g<='09-15'?1:0]}return t};
window.fetch=async(u,o)=>{const q=new URL(u,location.href),file=q.pathname.split('/').pop(),dai=x=>new Response(JSON.stringify(x));
  if(file=='disponibilita.php')return dai(Object.fromEntries(Object.entries(occupato).map(([c,p])=>[c,{occupato:p.map(x=>x.map(fra)),aggiornato:true}])));
  if(file=='prezzo.php'){const t=totale(q.searchParams.get('casa'),q.searchParams.get('dal'),q.searchParams.get('al'));return dai({totale:t,acconto:t*.6})}
  if(file=='richiesta.php'){const f=o.body;return dai({esito:'paga',vai:'pagamento.html?'+new URLSearchParams(['casa','dal','al','quota'].map(k=>[k,f.get(k)]))})}
  return vera(u,o)};
addEventListener('DOMContentLoaded',()=>{T.priv=it?'Versione di prova: scrivi pure dati inventati, non vengono spediti a nessuno.':'Trial version: feel free to use made-up details, nothing is sent to anyone.';
  /* Pagine di pagamento e di conferma */
  const m=document.querySelector('[data-passo]');if(!m)return;
  const q=new URLSearchParams(location.search),c=CASE.find(x=>x.id==q.get('casa')),dal=q.get('dal'),al=q.get('al'),giusta=/^\d{4}-\d\d-\d\d$/;
  if(!c||!giusta.test(dal)||!giusta.test(al)||al<=dal){location.replace('index.html');return}
  const t=totale(c.id,dal,al),ora=q.get('quota')=='tutto'?t:t*.6,metti=(k,v)=>m.querySelectorAll(`[data-v=${k}]`).forEach(e=>e.textContent=v);
  metti('casa',c.nome);metti('date',`${giorno(dal)} – ${giorno(al)}`);metti('totale',euro(t));metti('ora',euro(ora));metti('resto',euro(t-ora));
  m.querySelectorAll('[data-saldo]').forEach(e=>e.hidden=t==ora);m.querySelectorAll('[data-paga]').forEach(b=>b.onclick=()=>location.href='prenotazione.html?'+q)})}
