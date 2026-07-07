document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.querySelector('.nav-dots');
  const progressFill = document.getElementById('progress-fill');
  const mFill = document.querySelector('#mobile-bar .m-fill');
  const mCount = document.querySelector('#mobile-bar .m-count');
  const total = slides.length;

  // build side-nav dots (octahedron glyph per slide, colored by category)
  slides.forEach((s, i) => {
    const color = getComputedStyle(s).getPropertyValue('--accent').trim() || '#9b6bc9';
    const btn = document.createElement('button');
    btn.className = 'nav-dot';
    btn.setAttribute('aria-label', `Go to slide ${i+1}: ${s.dataset.title || ''}`);
    btn.innerHTML = VIZ.octahedron(color, 22, false);
    btn.addEventListener('click', () => s.scrollIntoView({ behavior: 'smooth' }));
    dotsWrap.appendChild(btn);
  });
  const dotEls = Array.from(dotsWrap.children);

  function setActive(index){
    dotEls.forEach((d,i)=> d.classList.toggle('active', i===index));
    const pct = ((index) / (total-1)) * 100;
    progressFill.style.width = pct + '%';
    if (mFill) mFill.style.width = pct + '%';
    if (mCount) mCount.textContent = `${String(index+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
  }

  // IntersectionObserver: active-slide tracking + reveal-on-scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const idx = slides.indexOf(entry.target);
      if(entry.isIntersecting){
        if(entry.intersectionRatio > 0.5) setActive(idx);
        entry.target.querySelectorAll('.reveal').forEach(el=> el.classList.add('in'));
      }
    });
  }, { threshold: [0.5] });
  slides.forEach(s=> io.observe(s));

  // keyboard navigation
  document.addEventListener('keydown', (e)=>{
    const current = slides.findIndex(s=> s.classList.contains('is-active')) ;
    let idx = dotEls.findIndex(d=> d.classList.contains('active'));
    if(idx === -1) idx = 0;
    if(e.key === 'ArrowDown' || e.key === 'PageDown'){
      e.preventDefault();
      slides[Math.min(idx+1, total-1)].scrollIntoView({behavior:'smooth'});
    }
    if(e.key === 'ArrowUp' || e.key === 'PageUp'){
      e.preventDefault();
      slides[Math.max(idx-1, 0)].scrollIntoView({behavior:'smooth'});
    }
  });

  // mobile prev/next buttons
  const prevBtn = document.getElementById('m-prev');
  const nextBtn = document.getElementById('m-next');
  function currentIndex(){
    let idx = dotEls.findIndex(d=> d.classList.contains('active'));
    return idx === -1 ? 0 : idx;
  }
  if(prevBtn) prevBtn.addEventListener('click', ()=> slides[Math.max(currentIndex()-1,0)].scrollIntoView({behavior:'smooth'}));
  if(nextBtn) nextBtn.addEventListener('click', ()=> slides[Math.min(currentIndex()+1,total-1)].scrollIntoView({behavior:'smooth'}));

  setActive(0);
});
