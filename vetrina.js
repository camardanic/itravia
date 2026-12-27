/* Copia del pannello da guardare: i pulsanti che salverebbero qualcosa lo spiegano e basta */
const spiega=(e,dove)=>{e.preventDefault();document.querySelector('#solo')?.remove();const p=document.createElement('p');p.id='solo';p.className='avviso';p.setAttribute('role','status');p.textContent='Qui il pulsante non salva nulla: funzionerà nel pannello vero.';dove.after(p);p.scrollIntoView({block:'nearest'})};
document.addEventListener('submit',e=>spiega(e,e.submitter?.closest('.barra-p')?document.querySelector('.prova'):e.submitter||e.target));
document.addEventListener('click',e=>{const a=e.target.closest('[data-ferma]');if(a)spiega(e,a)});
/* App installata: al posto delle istruzioni compare la notifica di prova */
const app=document.querySelector('.app');
if(app&&(matchMedia('(display-mode: standalone)').matches||navigator.standalone)){app.querySelector('[data-installa]').hidden=true;const n=app.querySelector('[data-notifica]'),dico=t=>n.querySelector('[role=status]').textContent=t;n.hidden=false;
  n.querySelector('button').onclick=async()=>{try{
    if(!('Notification' in window&&'serviceWorker' in navigator))return dico('Questo telefono non permette le notifiche alle app web. Serve iOS 16.4 o successivo.');
    if(await Notification.requestPermission()!=='granted')return dico('Le notifiche sono spente. Puoi riattivarle in Impostazioni, Notifiche, Itravia.');
    await navigator.serviceWorker.register('notifica.js');const r=await navigator.serviceWorker.ready,a=document.querySelector('.dubbie a');
    await r.showNotification('Nuova prenotazione da confermare',{body:a.querySelector('b').textContent+', '+a.querySelector('span').innerText.replace('\n',', '),icon:'../img/icona-180.png',data:a.href,tag:'prova'});
    navigator.setAppBadge?.(document.querySelectorAll('.dubbie a').length).catch(()=>{});
    dico('Inviata. Se non la vedi in alto, apri il Centro Notifiche.')}catch(e){dico('La notifica non è partita: '+e.message)}}}
