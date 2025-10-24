const playBtn = document.getElementById('playBtn');
const arenaAudio = document.getElementById('arenaAudio');
const confettiPop = document.getElementById('confettiPop');
const headline = document.getElementById('headline');
const bgBefore = document.getElementById('bgBefore');
const bgAfter = document.getElementById('bgAfter');
const placeholders = document.querySelectorAll('.placeholder');

// Arena audio: autoplay muted initially
arenaAudio.volume = 0.3;
arenaAudio.play().catch(()=>{});

// ===== Celebrate Button =====
playBtn.addEventListener('click', async () => {
  // Unmute arena audio
  arenaAudio.muted = false;
  await arenaAudio.play().catch(()=>{});

  // Background fade
  bgBefore.style.opacity = 0;
  bgAfter.style.opacity = 1;

  // Show headline
  headline.classList.add('show');

  // Show placeholders with pop animation
  placeholders.forEach(ph => ph.classList.add('show'));

  // Start floating items and confetti
  startConfetti();
  startKisses();
  startGems();
  startExtraFloating();

  // Play confetti pop sound
  confettiPop.currentTime = 0;
  confettiPop.play();

  // Hide Celebrate button
  playBtn.style.display = 'none';
});

// ===== Confetti & Floating Items =====
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;
window.addEventListener('resize', ()=>{ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; });

function random(min,max){return Math.random()*(max-min)+min;}

class Confetto{
  constructor(){this.reset();}
  reset(){this.x=random(0,W); this.y=random(-H,0); this.size=random(3,6); this.speedY=random(1,3); this.color=['#007bff','#ffffff','#ffd36b'][Math.floor(random(0,3))];}
  update(){this.y+=this.speedY;if(this.y>H)this.reset();}
  draw(){ctx.fillStyle=this.color;ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();}
}
let confetti=[], confettiAnimating=false;
function startConfetti(){
  if(confettiAnimating) return;
  confettiAnimating=true;
  confetti=Array.from({length:200},()=>new Confetto());
  (function animate(){
    if(!confettiAnimating) return;
    ctx.clearRect(0,0,W,H);
    confetti.forEach(c=>{c.update();c.draw();});
    requestAnimationFrame(animate);
  })();
}

// Floating items
function createKiss(){const kisses=document.getElementById('kisses'); const kiss=document.createElement('div'); kiss.classList.add('kiss'); kiss.textContent='💋'; kiss.style.left=`${random(0,W-50)}px`; kiss.style.top=`${random(H*0.3,H*0.9)}px`; kisses.appendChild(kiss); setTimeout(()=>kiss.remove(),4000);}
function startKisses(){setInterval(createKiss,400);}
function createGem(){const gems=document.getElementById('gems'); const gem=document.createElement('div'); gem.classList.add('gem'); gem.style.left=`${random(0,W-30)}px`; gem.style.top=`${random(H*0.3,H*0.9)}px`; gem.style.setProperty('--moveX',`${random(-200,200)}px`); gems.appendChild(gem); setTimeout(()=>gem.remove(),6000);}
function startGems(){setInterval(createGem,600);}
function createExtraFloat(cls){const el=document.createElement('div'); el.classList.add(cls); el.style.left=`${random(0,W-60)}px`; el.style.top=`${random(H*0.3,H*0.9)}px`; el.style.setProperty('--moveX',`${random(-200,200)}px`); document.getElementById('extra-floating').appendChild(el); setTimeout(()=>el.remove(),6000);}
function startExtraFloating(){setInterval(()=>createExtraFloat('trophy'),1400); setInterval(()=>createExtraFloat('flag'),1700);}

// ===== Placeholders Description Boxes =====
function closeExistingDesc(){const existing=document.querySelector('.desc-box'); if(existing) existing.remove();}
function createDescBox(icon,text){
  const box=document.createElement('div');
  box.className='desc-box';
  box.innerHTML=`<img src="${icon}" alt="icon"><div><p>${text}</p></div><div class="desc-close">✕</div>`;
  box.querySelector('.desc-close').onclick=()=>box.remove();
  setTimeout(()=>box.classList.add('show'),40);
  return box;
}
placeholders.forEach(ph=>{
  ph.addEventListener('click',()=>{
    closeExistingDesc();
    const box=createDescBox(ph.dataset.icon,ph.dataset.title);
    ph.parentNode.insertBefore(box,ph.nextSibling);
  });
});







