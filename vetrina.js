/* Copia del pannello da guardare: i pulsanti che salverebbero qualcosa lo spiegano e basta */
const spiega=(e,dove)=>{e.preventDefault();document.querySelector('#solo')?.remove();const p=document.createElement('p');p.id='solo';p.className='avviso';p.setAttribute('role','status');p.textContent='Qui il pulsante non salva nulla: funzionerà nel pannello vero.';dove.after(p);p.scrollIntoView({block:'nearest'})};
document.addEventListener('submit',e=>spiega(e,e.submitter?.closest('.barra-p')?document.querySelector('.prova'):e.submitter||e.target));
document.addEventListener('click',e=>{const a=e.target.closest('[data-ferma]');if(a)spiega(e,a)});
