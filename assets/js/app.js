const couple=document.getElementById("couple");
const guest=document.getElementById("guest");
const venue=document.getElementById("venue");
const maps=document.getElementById("maps");
const gift=document.getElementById("gift");
const openBtn=document.getElementById("open");
const app=document.getElementById("app");
const cd=document.getElementById("cd");
if(couple) couple.textContent=CONFIG.bride+' & '+CONFIG.groom;
if(guest) guest.textContent=new URLSearchParams(location.search).get('to')||'Tamu Undangan';
if(venue) venue.textContent=CONFIG.venue;
if(maps) maps.href=CONFIG.maps;
if(gift) gift.textContent=CONFIG.gift;
if(openBtn){openBtn.addEventListener('click',()=>{if(app)app.classList.remove('hide');openBtn.style.display='none';window.scrollTo({top:window.innerHeight,behavior:'smooth'});});}
function countdown(){if(!cd)return;const diff=new Date(CONFIG.date)-Date.now();if(diff<=0){cd.textContent='Acara Sedang Berlangsung';return;}const D=Math.floor(diff/86400000),H=Math.floor(diff%86400000/3600000),M=Math.floor(diff%3600000/60000),S=Math.floor(diff%60000/1000);cd.textContent=`${D} Hari ${H} Jam ${M} Menit ${S} Detik`;}
countdown();setInterval(countdown,1000);
