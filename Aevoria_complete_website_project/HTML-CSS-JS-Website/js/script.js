// Cursor
const cursor=document.getElementById('cursor');
const trail=document.getElementById('cursor-trail');
let mx=0,my=0,tx=0,ty=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.style.left=mx+'px';cursor.style.top=my+'px';});
setInterval(()=>{tx+=(mx-tx)*0.15;ty+=(my-ty)*0.15;trail.style.left=tx+'px';trail.style.top=ty+'px';},16);
document.querySelectorAll('button,a,.service-card,.work-card,.port-card,.skill-card,.sw-card,.ai-card,.contact-info-card,.social-icon,.filter-btn,.modal-close').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.width='20px';cursor.style.height='20px';cursor.style.background='#9ED9C2';});
  el.addEventListener('mouseleave',()=>{cursor.style.width='12px';cursor.style.height='12px';cursor.style.background='#9ED9C2';});
});

// Page navigation
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  const el=document.getElementById('nav-'+id);
  if(el)el.classList.add('active');
  window.scrollTo(0,0);
}

// Mobile nav
function toggleMobileNav(){document.getElementById('mobileNav').classList.toggle('open');}

// Portfolio filter
function filterPortfolio(cat,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.port-card').forEach(c=>{
    if(cat==='all'||c.dataset.cat===cat){c.style.display='block';}
    else{c.style.display='none';}
  });
  document.querySelectorAll('.portfolio-category').forEach(section=>{
    const visible=[...section.querySelectorAll('.port-card')].some(card=>card.style.display!=='none');
    section.style.display=visible?'block':'none';
  });
}

// Modal
function openModal(emoji,cat,desc){
  const parts=cat.split('—');
  document.getElementById('modalPreview').textContent=emoji;
  document.getElementById('modalCat').textContent=parts[0]?.trim()||cat;
  document.getElementById('modalTitle').textContent=parts[1]?.trim()||cat;
  document.getElementById('modalDesc').textContent=desc;
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(e){if(e.target===document.getElementById('modalOverlay'))closeModalDirect();}
function closeModalDirect(){document.getElementById('modalOverlay').classList.remove('open');}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModalDirect();});

// Form submit
function submitForm(){
  const name=document.getElementById('fname').value;
  if(!name){document.getElementById('fname').focus();return;}
  const toast=document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),3500);
  ['fname','fphone','femail','faddress','fgender','fmessage'].forEach(id=>{
    const el=document.getElementById(id);if(el)el.value='';
  });
}

// Animated counters
function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el=>{
    const target=+el.getAttribute('data-target');
    let count=0;
    const inc=target/40;
    const timer=setInterval(()=>{
      count+=inc;
      if(count>=target){el.textContent=target+'+';clearInterval(timer);}
      else{el.textContent=Math.floor(count)+'+';}
    },40);
  });
}
// Run counters when home visible
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){animateCounters();observer.disconnect();}});
});
const statsEl=document.querySelector('.stats-section');
if(statsEl)observer.observe(statsEl);

// Scroll nav shadow
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  if(window.scrollY>20){nav.style.boxShadow='0 4px 30px rgba(168,213,194,0.15)';}
  else{nav.style.boxShadow='none';}
});