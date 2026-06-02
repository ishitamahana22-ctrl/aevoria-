import { useEffect } from 'react';
import './App.css';

function App() {
  useEffect(() => {
    // Website interaction script from uploaded HTML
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
    window.showPage = function(id){
      document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
      document.getElementById(id).classList.add('active');
      document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
      const el=document.getElementById('nav-'+id);
      if(el)el.classList.add('active');
      window.scrollTo(0,0);
    }
    
    // Mobile nav
    window.toggleMobileNav = function(){document.getElementById('mobileNav').classList.toggle('open');}
    
    // Portfolio filter
    window.filterPortfolio = function(cat,btn){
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
    window.openModal = function(emoji,cat,desc){
      const parts=cat.split('—');
      document.getElementById('modalPreview').textContent=emoji;
      document.getElementById('modalCat').textContent=parts[0]?.trim()||cat;
      document.getElementById('modalTitle').textContent=parts[1]?.trim()||cat;
      document.getElementById('modalDesc').textContent=desc;
      document.getElementById('modalOverlay').classList.add('open');
    }
    window.closeModal = function(e){if(e.target===document.getElementById('modalOverlay'))closeModalDirect();}
    window.closeModalDirect = function(){document.getElementById('modalOverlay').classList.remove('open');}
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModalDirect();});
    
    // Form submit
    window.submitForm = function(){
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
    window.animateCounters = function(){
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
  }, []);

  return (
    <div dangerouslySetInnerHTML={{ __html: `<!-- Custom Cursor -->
<div id="cursor"></div>
<div id="cursor-trail"></div>

<!-- Toast -->
<div class="toast" id="toast">Message sent successfully ✨</div>

<!-- ===== NAV ===== -->
<nav id="navbar">
  <a class="nav-logo" href="#" onclick="showPage('home')">
    <svg viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#B7E8D4"/>
          <stop offset="100%" stop-color="#7CC4A8"/>
        </linearGradient>
      </defs>
      <circle cx="21" cy="21" r="20" fill="url(#lg1)" opacity="0.2" stroke="#B7E8D4" stroke-width="1"/>
      <path d="M21 8 L30 32 H25 L21 20 L17 32 H12 Z" fill="url(#lg1)"/>
      <path d="M15 24 H27" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
    <span class="logo-text">Aevoria</span>
  </a>
  <ul class="nav-links">
    <li><a href="#" onclick="showPage('home')" id="nav-home" class="active">Home</a></li>
    <li><a href="#" onclick="showPage('portfolio')" id="nav-portfolio">Portfolio</a></li>
    <li><a href="#" onclick="showPage('contact')" id="nav-contact">Contact</a></li>
    <li><a href="#" onclick="showPage('about')" id="nav-about">About</a></li>
  </ul>
  <div class="hamburger" onclick="toggleMobileNav()"><span></span><span></span><span></span></div>
</nav>

<!-- Mobile Nav -->
<div class="mobile-nav" id="mobileNav">
  <button class="mobile-close" onclick="toggleMobileNav()">×</button>
  <a href="#" onclick="showPage('home');toggleMobileNav()">Home</a>
  <a href="#" onclick="showPage('portfolio');toggleMobileNav()">Portfolio</a>
  <a href="#" onclick="showPage('contact');toggleMobileNav()">Contact</a>
  <a href="#" onclick="showPage('about');toggleMobileNav()">About</a>
</div>

<!-- Modal -->
<div class="modal-overlay" id="modalOverlay" onclick="closeModal(event)">
  <div class="modal-box">
    <div class="modal-close" onclick="closeModalDirect()">×</div>
    <div class="modal-preview" id="modalPreview">🎨</div>
    <div class="modal-cat" id="modalCat">Category</div>
    <div class="modal-title" id="modalTitle">Project Title</div>
    <div class="modal-desc" id="modalDesc">Project description goes here.</div>
  </div>
</div>

<!-- ===== HOME PAGE ===== -->
<div id="home" class="page active">

  <!-- Hero -->
  <section class="hero">
    <div class="hero-bg-blob blob1"></div>
    <div class="hero-bg-blob blob2"></div>
    <div class="hero-bg-blob blob3"></div>

    <div class="hero-left">
      <div class="hero-tag fade-up">✦ Creative Visual Designer</div>
      <h1 class="hero-title fade-up delay-1">Crafting Visual Stories<br/><span>That Inspire</span></h1>
      <p class="hero-sub fade-up delay-2">I'm Ishita, a creative artist exploring the world of VFX, animation, and AI-powered visuals. I enjoy creating cinematic edits, immersive visual experiences, and storytelling-driven content that combines creativity with modern digital techniques.<br/><br/>With experience across multiple creative projects, I focus on bringing ideas to life through motion, effects, design, and visual storytelling.</p>
      <div class="hero-btns fade-up delay-3">
        <button class="btn-primary" onclick="showPage('portfolio')">View Portfolio</button>
        <button class="btn-secondary" onclick="showPage('contact')">Contact Me</button>
      </div>
      <div class="hero-social fade-up delay-4">
        <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></div>
        <div class="social-icon"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></div>
        <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg></div>
        <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></div>
      </div>
    </div>

    <div class="hero-right">
      <div class="hero-visual">
        <div class="visual-ring ring1"></div>
        <div class="visual-ring ring2"></div>
        <div class="visual-center">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="vg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#B7E8D4"/>
                <stop offset="100%" stop-color="#7CC4A8"/>
              </linearGradient>
            </defs>
            <path d="M50 10 L72 70 H62 L50 38 L38 70 H28 Z" fill="url(#vg)"/>
            <path d="M34 55 H66" stroke="white" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="float-card fc1"><span class="fc-dot"></span>VFX Artist</div>
        <div class="float-card fc2"><span class="fc-dot"></span>Motion Graphics</div>
        <div class="float-card fc3"><span class="fc-dot"></span>AI Visuals</div>
      </div>
    </div>

    <div class="scroll-indicator">
      <div class="scroll-line"></div>
      <span class="scroll-text">Scroll</span>
    </div>
  </section>

  <!-- Services -->
  <section class="section">
    <div class="section-header">
      <p class="section-label">What I Do</p>
      <h2 class="section-title">Services & Expertise</h2>
      <p class="section-sub">Crafting premium visual experiences with artistry and technical precision across multiple creative disciplines.</p>
    </div>
    <div class="services-grid">
      <div class="service-card">
        <div class="service-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 12l2 2 4-4"/></svg></div>
        <div class="service-name">Graphic Design</div>
        <div class="service-desc">From brand identities to social media, creating visual systems that communicate with elegance and impact.</div>
      </div>
      <div class="service-card">
        <div class="service-icon"><svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></div>
        <div class="service-name">Video Editing</div>
        <div class="service-desc">Transforming raw footage into polished cinematic stories with seamless transitions and color grading.</div>
      </div>
      <div class="service-card">
        <div class="service-icon"><svg viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"/></svg></div>
        <div class="service-name">Motion Graphics</div>
        <div class="service-desc">Bringing static designs to life with fluid animation and dynamic visual storytelling techniques.</div>
      </div>
      <div class="service-card">
        <div class="service-icon"><svg viewBox="0 0 24 24"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/><path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/><path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/><path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/><path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/><path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/><path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/></svg></div>
        <div class="service-name">Digital Filmmaking</div>
        <div class="service-desc">Directing and producing short films and visual narratives with a distinctive cinematic aesthetic.</div>
      </div>
      <div class="service-card">
        <div class="service-icon"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
        <div class="service-name">Branding</div>
        <div class="service-desc">Developing cohesive brand identities that tell your story with authenticity, beauty, and purpose.</div>
      </div>
    </div>
  </section>

  <!-- Featured Work -->
  <section class="section section-alt">
    <div class="section-header">
      <p class="section-label">Selected Works</p>
      <h2 class="section-title">Featured Projects</h2>
    </div>
    <div class="work-grid">
      <div class="work-card" onclick="openModal('💳','Graphic Design','Business Card — A clean premium card layout designed for strong identity and professional first impression.')">
        <div class="work-placeholder"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h6M7 14h10"/></svg><span class="work-placeholder-text">Business Card</span></div>
        <div class="work-card-overlay"><div class="work-card-title">Business Card</div><div class="work-card-cat">Graphic Design</div></div>
      </div>
      <div class="work-card" onclick="openModal('🎬','Digital Filmmaking','AI Story — A video-based storytelling project built for cinematic flow, AI visuals, and emotional presentation.')">
        <div class="work-placeholder"><svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg><span class="work-placeholder-text">AI Story</span></div>
        <div class="work-card-overlay"><div class="work-card-title">AI Story</div><div class="work-card-cat">Digital Filmmaking</div></div>
      </div>
      <div class="work-card" onclick="openModal('🎞️','Audio & Video Editing','Movie Trailer — A dramatic trailer edit with rhythm, pacing, title cards, sound design, and cinematic build-up.')">
        <div class="work-placeholder"><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M8 4v16M16 4v16M4 8h16M4 16h16"/></svg><span class="work-placeholder-text">Movie Trailer</span></div>
        <div class="work-card-overlay"><div class="work-card-title">Movie Trailer</div><div class="work-card-cat">Audio & Video Editing</div></div>
      </div>
      <div class="work-card" onclick="openModal('📦','Motion & VFX','Product Animation — A polished product motion piece with clean movement, studio-like presentation, and premium reveal style.')">
        <div class="work-placeholder"><svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg><span class="work-placeholder-text">Product Animation</span></div>
        <div class="work-card-overlay"><div class="work-card-title">Product Animation</div><div class="work-card-cat">Motion & VFX</div></div>
      </div>
    </div>
  </section>

  <!-- Skills -->
  <section class="section">
    <div class="section-header">
      <p class="section-label">Tools & Skills</p>
      <h2 class="section-title">Creative Arsenal</h2>
    </div>
    <div class="skills-grid">
      <div class="skill-card"><span class="skill-emoji">🎬</span><div class="skill-name">Premiere Pro</div></div>
      <div class="skill-card"><span class="skill-emoji">✨</span><div class="skill-name">After Effects</div></div>
      <div class="skill-card"><span class="skill-emoji">🎨</span><div class="skill-name">Photoshop</div></div>
      <div class="skill-card"><span class="skill-emoji">🖊️</span><div class="skill-name">Illustrator</div></div>
      <div class="skill-card"><span class="skill-emoji">🎞️</span><div class="skill-name">DaVinci Resolve</div></div>
      <div class="skill-card"><span class="skill-emoji">📐</span><div class="skill-name">Canva</div></div>
      <div class="skill-card"><span class="skill-emoji">📱</span><div class="skill-name">CapCut</div></div>
      <div class="skill-card"><span class="skill-emoji">🔷</span><div class="skill-name">Blender</div></div>
      <div class="skill-card"><span class="skill-emoji">🤖</span><div class="skill-name">Claude AI</div></div>
      <div class="skill-card"><span class="skill-emoji">💬</span><div class="skill-name">ChatGPT</div></div>
      <div class="skill-card"><span class="skill-emoji">💎</span><div class="skill-name">Gemini</div></div>
      <div class="skill-card"><span class="skill-emoji">🎵</span><div class="skill-name">ElevenLabs</div></div>
    </div>
  </section>

  <!-- Stats -->
  <div class="stats-section">
    <div>
      <div class="stat-num" data-target="7">0</div>
      <div class="stat-label">Months of Creative Experience</div>
    </div>
    <div>
      <div class="stat-num" data-target="20">0</div>
      <div class="stat-label">Designs Created</div>
    </div>
    <div>
      <div class="stat-num">∞</div>
      <div class="stat-label">Creative Possibilities</div>
    </div>
  </div>
  <br/><br/>

  <!-- Footer Home -->
  <footer class="footer-home">
    <div class="footer-grid">
      <div class="footer-logo-area">
        <a class="nav-logo" href="#" onclick="showPage('home')">
          <svg viewBox="0 0 42 42" fill="none" width="38" height="38"><defs><linearGradient id="flg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#B7E8D4"/><stop offset="100%" stop-color="#7CC4A8"/></linearGradient></defs><circle cx="21" cy="21" r="20" fill="url(#flg)" opacity="0.2" stroke="#B7E8D4" stroke-width="1"/><path d="M21 8 L30 32 H25 L21 20 L17 32 H12 Z" fill="url(#flg)"/><path d="M15 24 H27" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>
          <span class="logo-text">Aevoria</span>
        </a>
        <p class="footer-desc">Creative visual designer crafting immersive digital experiences with artistry and intention.</p>
        <div class="footer-social">
          <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></div>
          <div class="social-icon"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></div>
          <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg></div>
        </div>
      </div>
      <div>
        <div class="footer-col-title">Navigation</div>
        <ul class="footer-links">
          <li><a href="#" onclick="showPage('home')">Home</a></li>
          <li><a href="#" onclick="showPage('portfolio')">Portfolio</a></li>
          <li><a href="#" onclick="showPage('contact')">Contact</a></li>
          <li><a href="#" onclick="showPage('about')">About</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">Contact</div>
        <div class="footer-contact-item">✉️ ishitamahana22@gmail.com</div>
        <div class="footer-contact-item">📞 9990000000</div>
        <div class="footer-contact-item">📍 Delhi, India</div>
      </div>
    </div>
    <div class="footer-divider"></div>
    <p class="footer-copy">© 2026 Aevoria. Made with imagination & aesthetic vision.</p>
  </footer>
</div>

<!-- ===== PORTFOLIO PAGE ===== -->
<div id="portfolio" class="page">
  <div class="portfolio-header">
    <p class="section-label">Creative Works</p>
    <h1 class="section-title">My Portfolio</h1>
    <p class="section-sub" style="margin:0 auto;text-align:center;">A curated collection of visual stories, designs, and creative expressions.</p>
  </div>

  <div class="filter-bar">
    <button class="filter-btn active" onclick="filterPortfolio('all',this)">All Works</button>
    <button class="filter-btn" onclick="filterPortfolio('graphic',this)">Graphic Design</button>
    <button class="filter-btn" onclick="filterPortfolio('film',this)">Digital Filmmaking</button>
    <button class="filter-btn" onclick="filterPortfolio('audio',this)">Audio & Video Editing</button>
    <button class="filter-btn" onclick="filterPortfolio('motion',this)">Motion & VFX</button>
  </div>

  <div class="portfolio-shell">
    <div class="portfolio-category">
      <div class="portfolio-category-head"><div><div class="portfolio-category-title">Graphic Design</div><div class="portfolio-category-note">Design uploads</div></div></div>
      <div class="portfolio-grid">
        <div class="port-card" data-cat="graphic" data-type="image" onclick="openModal('💳','Graphic Design — Business Card','Business Card — Upload your business card design here. Premium identity layout with clean typography and strong brand presentation.')"><div class="port-inner"><div class="port-cat-badge">Graphic Design</div><div class="port-icon">💳</div><div class="port-label">Business Card</div><div class="port-upload">Image Upload</div><div class="port-title-overlay"><div class="port-title">Business Card</div><div class="port-sub">Graphic Design</div></div></div></div>
        <div class="port-card" data-cat="graphic" data-type="image" onclick="openModal('📰','Graphic Design — Magazine Cover','Magazine Cover — Upload your magazine cover design here. Editorial-style layout for a polished portfolio presentation.')"><div class="port-inner"><div class="port-cat-badge">Graphic Design</div><div class="port-icon">📰</div><div class="port-label">Magazine Cover</div><div class="port-upload">Image Upload</div><div class="port-title-overlay"><div class="port-title">Magazine Cover</div><div class="port-sub">Graphic Design</div></div></div></div>
        <div class="port-card" data-cat="graphic" data-type="image" onclick="openModal('📱','Graphic Design — Social Media Post','Social Media Post — Upload your post design here. Made for clean composition, readable text, and scroll-stopping visual impact.')"><div class="port-inner"><div class="port-cat-badge">Graphic Design</div><div class="port-icon">📱</div><div class="port-label">Social Media Post</div><div class="port-upload">Image Upload</div><div class="port-title-overlay"><div class="port-title">Social Media Post</div><div class="port-sub">Graphic Design</div></div></div></div>
        <div class="port-card" data-cat="graphic" data-type="image" onclick="openModal('☕','Graphic Design — Starbucks Mood Board','Starbucks Mood Board — Upload your mood board here. A brand-inspired visual board with colors, textures, references, and aesthetic direction.')"><div class="port-inner"><div class="port-cat-badge">Graphic Design</div><div class="port-icon">☕</div><div class="port-label">Starbucks Mood Board</div><div class="port-upload">Image Upload</div><div class="port-title-overlay"><div class="port-title">Starbucks Mood Board</div><div class="port-sub">Graphic Design</div></div></div></div>
      </div>
    </div>

    <div class="portfolio-category">
      <div class="portfolio-category-head"><div><div class="portfolio-category-title">Digital Filmmaking</div><div class="portfolio-category-note">Video + image uploads</div></div></div>
      <div class="portfolio-grid">
        <div class="port-card" data-cat="film" data-type="video" onclick="openModal('📢','Digital Filmmaking — AI Advertisement','AI Advertisement — Upload your video here. A creative advertisement concept made with AI visuals and cinematic storytelling.')"><div class="port-inner"><div class="port-cat-badge">Digital Filmmaking</div><div class="port-icon">📢</div><div class="port-label">AI Advertisement</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">AI Advertisement</div><div class="port-sub">Digital Filmmaking</div></div></div></div>
        <div class="port-card" data-cat="film" data-type="video" onclick="openModal('🎬','Digital Filmmaking — AI Story','AI STORY — Upload your video here. A story-driven AI film section for your cinematic narrative project.')"><div class="port-inner"><div class="port-cat-badge">Digital Filmmaking</div><div class="port-icon">🎬</div><div class="port-label">AI STORY</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">AI STORY</div><div class="port-sub">Digital Filmmaking</div></div></div></div>
        <div class="port-card" data-cat="film" data-type="image" onclick="openModal('🌿','Digital Filmmaking — Little Journey','Little Journey — Upload your image here. A visual still or poster-style image for the story project.')"><div class="port-inner"><div class="port-cat-badge">Digital Filmmaking</div><div class="port-icon">🌿</div><div class="port-label">Little Journey</div><div class="port-upload">Image Upload</div><div class="port-title-overlay"><div class="port-title">Little Journey</div><div class="port-sub">Image Section</div></div></div></div>
        <div class="port-card" data-cat="film" data-type="image" onclick="openModal('📋','Digital Filmmaking — Little Journey Storyboard','Little Journey. Storyboard — Upload your storyboard image here. A scene-by-scene visual plan for the story flow.')"><div class="port-inner"><div class="port-cat-badge">Digital Filmmaking</div><div class="port-icon">📋</div><div class="port-label">Little Journey. Storyboard</div><div class="port-upload">Image Upload</div><div class="port-title-overlay"><div class="port-title">Little Journey. Storyboard</div><div class="port-sub">Image Section</div></div></div></div>
      </div>
    </div>

    <div class="portfolio-category">
      <div class="portfolio-category-head"><div><div class="portfolio-category-title">Audio & Video Editing</div><div class="portfolio-category-note">Video section</div></div></div>
      <div class="portfolio-grid">
        <div class="port-card" data-cat="audio" data-type="video" onclick="openModal('🎥','Audio & Video Editing — Movie Teaser','Movie Teaser — Upload your teaser video here. Short, powerful, cinematic editing with sound, pacing, and title impact.')"><div class="port-inner"><div class="port-cat-badge">Audio & Video Editing</div><div class="port-icon">🎥</div><div class="port-label">Movie Teaser</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">Movie Teaser</div><div class="port-sub">Video Section</div></div></div></div>
        <div class="port-card" data-cat="audio" data-type="video" onclick="openModal('🎞️','Audio & Video Editing — Movie Trailer','Movie Trailer — Upload your trailer video here. A complete trailer section for cinematic storytelling and editing skills.')"><div class="port-inner"><div class="port-cat-badge">Audio & Video Editing</div><div class="port-icon">🎞️</div><div class="port-label">Movie Trailer</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">Movie Trailer</div><div class="port-sub">Video Section</div></div></div></div>
      </div>
    </div>

    <div class="portfolio-category">
      <div class="portfolio-category-head"><div><div class="portfolio-category-title">Motion & VFX</div><div class="portfolio-category-note">Motion VFX video section</div></div></div>
      <div class="portfolio-grid">
        <div class="port-card" data-cat="motion" data-type="video" onclick="openModal('📦','Motion & VFX — Product Animation','Product Animation — Upload your motion/VFX video here. Premium product reveal with clean movement and studio presentation.')"><div class="port-inner"><div class="port-cat-badge">Motion & VFX</div><div class="port-icon">📦</div><div class="port-label">Product Animation</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">Product Animation</div><div class="port-sub">Motion VFX</div></div></div></div>
        <div class="port-card" data-cat="motion" data-type="video" onclick="openModal('✨','Motion & VFX — Logo Animation','Logo Animation — Upload your motion/VFX video here. Brand reveal with smooth transitions, glow, and motion graphics polish.')"><div class="port-inner"><div class="port-cat-badge">Motion & VFX</div><div class="port-icon">✨</div><div class="port-label">Logo Animation</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">Logo Animation</div><div class="port-sub">Motion VFX</div></div></div></div>
        <div class="port-card" data-cat="motion" data-type="video" onclick="openModal('📺','Motion & VFX — Screen Replacement','Screen Replacement — Upload your motion/VFX video here. A clean VFX replacement section for tracking, compositing, and realism.')"><div class="port-inner"><div class="port-cat-badge">Motion & VFX</div><div class="port-icon">📺</div><div class="port-label">Screen Replacement</div><div class="port-upload">Video Upload</div><div class="port-title-overlay"><div class="port-title">Screen Replacement</div><div class="port-sub">Motion VFX</div></div></div></div>
      </div>
    </div>
  </div>

  <footer class="footer-minimal">
    <p>© 2026 Aevoria. Made with imagination & aesthetic vision.</p>
  </footer>
</div>

<!-- ===== CONTACT PAGE ===== -->
<div id="contact" class="page">
  <div class="contact-wrapper">
    <div>
      <div class="contact-form-card">
        <div class="contact-title">Let's Create Together</div>
        <div class="contact-sub">Have a project in mind? Let's bring your vision to life.</div>
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input class="form-input" type="text" placeholder="Your full name" id="fname"/>
        </div>
        <div class="form-group">
          <label class="form-label">Mobile Number</label>
          <input class="form-input" type="tel" placeholder="+91 00000 00000" id="fphone"/>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input class="form-input" type="email" placeholder="your@email.com" id="femail"/>
        </div>
        <div class="form-group">
          <label class="form-label">Address</label>
          <input class="form-input" type="text" placeholder="Your city, country" id="faddress"/>
        </div>
        <div class="form-group">
          <label class="form-label">Gender</label>
          <select class="form-select" id="fgender">
            <option value="">Select gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Message</label>
          <textarea class="form-textarea" placeholder="Tell me about your project…" id="fmessage"></textarea>
        </div>
        <button class="submit-btn" onclick="submitForm()">Send Message ✦</button>
      </div>
    </div>
    <div class="contact-right">
      <div class="contact-info-card">
        <div class="ci-icon"><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
        <div class="ci-label">Email</div>
        <div class="ci-value">ishitamahana22@gmail.com</div>
      </div>
      <div class="contact-info-card">
        <div class="ci-icon"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.82-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
        <div class="ci-label">Phone</div>
        <div class="ci-value">9990000000</div>
      </div>
      <div class="contact-info-card">
        <div class="ci-icon"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
        <div class="ci-label">Location</div>
        <div class="ci-value">Delhi, India</div>
      </div>
      <div class="map-placeholder">
        <svg viewBox="0 0 24 24"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
        <span>Delhi, India</span>
      </div>
      <div class="contact-info-card" style="text-align:center;">
        <div class="ci-label" style="text-align:center;margin-bottom:14px;">Connect on Social</div>
        <div style="display:flex;justify-content:center;gap:12px;">
          <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></div>
          <div class="social-icon"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></div>
          <div class="social-icon"><svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg></div>
        </div>
      </div>
    </div>
  </div>
  <footer class="footer-minimal">
    <p>© 2026 Aevoria. Made with imagination & aesthetic vision.</p>
  </footer>
</div>

<!-- ===== ABOUT PAGE ===== -->
<div id="about" class="page">
  <div class="about-hero">
    <div class="about-img-area">
      <div class="about-img-frame">
        <svg class="vfx-illustration" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="VFX creative illustration">
          <defs>
            <linearGradient id="vfxGlow" x1="30" y1="20" x2="230" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#B7E8D4"/>
              <stop offset="48%" stop-color="#9EE7FF"/>
              <stop offset="100%" stop-color="#BFA5FF"/>
            </linearGradient>
            <radialGradient id="vfxOrb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="white" stop-opacity="1"/>
              <stop offset="45%" stop-color="#B7E8D4" stop-opacity=".85"/>
              <stop offset="100%" stop-color="#BFA5FF" stop-opacity=".2"/>
            </radialGradient>
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          <circle class="orbit orbit-one" cx="130" cy="148" r="88" stroke="url(#vfxGlow)" stroke-width="2" stroke-dasharray="10 12"/>
          <circle class="orbit orbit-two" cx="130" cy="148" r="58" stroke="white" stroke-opacity=".38" stroke-width="1.5" stroke-dasharray="5 8"/>
          <ellipse cx="130" cy="150" rx="112" ry="38" stroke="url(#vfxGlow)" stroke-opacity=".55" stroke-width="2"/>

          <rect x="56" y="78" width="148" height="94" rx="22" fill="rgba(255,255,255,.13)" stroke="url(#vfxGlow)" stroke-width="3" filter="url(#softGlow)"/>
          <path d="M91 140V109L119 124.5L91 140Z" fill="url(#vfxGlow)"/>
          <path d="M134 109H177M134 126H187M134 143H165" stroke="white" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/>

          <path d="M72 202 C98 184 121 213 146 194 C169 177 187 193 204 179" stroke="url(#vfxGlow)" stroke-width="6" stroke-linecap="round" filter="url(#softGlow)"/>
          <path d="M58 228 H204" stroke="white" stroke-opacity=".42" stroke-width="4" stroke-linecap="round"/>
          <path d="M88 248 H172" stroke="white" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>

          <g class="sparkles" filter="url(#softGlow)">
            <circle cx="48" cy="74" r="5" fill="url(#vfxOrb)"/>
            <circle cx="218" cy="98" r="7" fill="url(#vfxOrb)"/>
            <circle cx="218" cy="205" r="5" fill="url(#vfxOrb)"/>
            <circle cx="43" cy="185" r="4" fill="url(#vfxOrb)"/>
            <path d="M36 118 L51 118 M43.5 110.5 L43.5 125.5" stroke="white" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>
            <path d="M209 242 L224 242 M216.5 234.5 L216.5 249.5" stroke="white" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
          </g>

          <path d="M54 54 L72 72 M207 53 L188 72 M225 154 L244 158 M16 154 L35 150" stroke="url(#vfxGlow)" stroke-width="4" stroke-linecap="round" opacity=".9"/>
          <path d="M101 283 C118 273 139 273 157 283" stroke="url(#vfxGlow)" stroke-width="5" stroke-linecap="round" opacity=".75"/>
        </svg>
      </div>
      <div class="about-badge">
        <div class="about-badge-num">7+</div>
        <div class="about-badge-text">Months Creating</div>
      </div>
    </div>
    <div class="about-text-area">
      <div class="about-tagline">About Me</div>
      <h1 class="about-heading">Hello, I'm Ishita — Creative Visual Designer</h1>
      <p class="about-bio">I'm a creative visual designer focused on graphic design, video editing, motion graphics, branding, and digital storytelling. I enjoy transforming ideas into engaging visuals that connect, inspire, and create memorable experiences.<br/><br/>My journey began with a deep fascination for the intersection of art and technology. I believe every visual has the power to tell a story — and I dedicate my craft to making those stories unforgettable. With an eye for aesthetic detail and a passion for innovation, I constantly push my creativity further with every project I create.<br/><br/>My work is inspired by aesthetics, emotion, and innovation — always aiming to create visuals that feel engaging, dynamic, and truly memorable.</p>
      <div class="hero-btns">
        <button class="btn-primary" onclick="showPage('portfolio')">View My Work</button>
        <button class="btn-secondary" onclick="showPage('contact')">Get in Touch</button>
      </div>
    </div>
  </div>

  <!-- Exp Cards -->
  <div class="exp-cards">
    <div class="exp-card">
      <div class="exp-num">7+</div>
      <div class="exp-label">Months Crafting</div>
    </div>
    <div class="exp-card">
      <div class="exp-num">20+</div>
      <div class="exp-label">Designs Created</div>
    </div>
    <div class="exp-card">
      <div class="exp-num">∞</div>
      <div class="exp-label">More Creativity Loading…</div>
    </div>
  </div>

  <!-- Software Skills -->
  <div class="software-section">
    <div class="section-header">
      <p class="section-label">Tools I Use</p>
      <h2 class="section-title">Software Skills</h2>
    </div>
    <div class="software-grid">
      <div class="sw-card"><span class="sw-emoji">🎬</span><div class="sw-name">Premiere Pro</div></div>
      <div class="sw-card"><span class="sw-emoji">✨</span><div class="sw-name">After Effects</div></div>
      <div class="sw-card"><span class="sw-emoji">🎞️</span><div class="sw-name">DaVinci Resolve</div></div>
      <div class="sw-card"><span class="sw-emoji">🎨</span><div class="sw-name">Photoshop</div></div>
      <div class="sw-card"><span class="sw-emoji">📐</span><div class="sw-name">Canva</div></div>
      <div class="sw-card"><span class="sw-emoji">📱</span><div class="sw-name">CapCut</div></div>
      <div class="sw-card"><span class="sw-emoji">🖊️</span><div class="sw-name">Illustrator</div></div>
      <div class="sw-card"><span class="sw-emoji">🌐</span><div class="sw-name">Dreamweaver</div></div>
      <div class="sw-card"><span class="sw-emoji">📝</span><div class="sw-name">WordPress</div></div>
      <div class="sw-card"><span class="sw-emoji">🎭</span><div class="sw-name">Adobe Animate</div></div>
      <div class="sw-card"><span class="sw-emoji">💫</span><div class="sw-name">Alight Motion</div></div>
      <div class="sw-card"><span class="sw-emoji">🔷</span><div class="sw-name">Blender</div></div>
      <div class="sw-card"><span class="sw-emoji">🏗️</span><div class="sw-name">3ds Max</div></div>
      <div class="sw-card"><span class="sw-emoji">🏠</span><div class="sw-name">Revit</div></div>
      <div class="sw-card"><span class="sw-emoji">📏</span><div class="sw-name">AutoCAD</div></div>
      <div class="sw-card"><span class="sw-emoji">✦</span><div class="sw-name">& More</div></div>
    </div>

    <div style="margin-top:56px;">
      <div class="section-header">
        <p class="section-label">AI Tools</p>
        <h2 class="section-title">AI Arsenal</h2>
      </div>
      <div class="ai-grid">
        <div class="ai-card"><span class="ai-emoji">🤖</span><div class="ai-name">Claude AI</div></div>
        <div class="ai-card"><span class="ai-emoji">💬</span><div class="ai-name">ChatGPT</div></div>
        <div class="ai-card"><span class="ai-emoji">💎</span><div class="ai-name">Google Gemini</div></div>
        <div class="ai-card"><span class="ai-emoji">🎬</span><div class="ai-name">Kling</div></div>
        <div class="ai-card"><span class="ai-emoji">⚡</span><div class="ai-name">Grok</div></div>
        <div class="ai-card"><span class="ai-emoji">▶️</span><div class="ai-name">YouTube Create</div></div>
        <div class="ai-card"><span class="ai-emoji">🎵</span><div class="ai-name">ElevenLabs</div></div>
        <div class="ai-card"><span class="ai-emoji">📹</span><div class="ai-name">Video AI</div></div>
        <div class="ai-card"><span class="ai-emoji">🦅</span><div class="ai-name">Koyal AI</div></div>
        <div class="ai-card"><span class="ai-emoji">🌊</span><div class="ai-name">Flow AI</div></div>
        <div class="ai-card"><span class="ai-emoji">✦</span><div class="ai-name">& More</div></div>
      </div>
    </div>
  </div>

  <footer class="footer-minimal">
    <p>© 2026 Aevoria. Made with imagination & aesthetic vision.</p>
  </footer>
</div>

` }} />
  );
}

export default App;
