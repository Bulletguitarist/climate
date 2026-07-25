// Reveal on scroll + local per-element animation triggers
document.addEventListener('DOMContentLoaded', ()=>{
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        triggerLocalAnimations(e.target);
      }
    });
  },{threshold:0.15});
  revealEls.forEach(el=>io.observe(el));

  // Active nav link based on current file name
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav .links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === current) a.classList.add('active');
  });

  // Hero wind line animation (if present)
  document.querySelectorAll('.windline').forEach((l,i)=>{
    l.style.opacity = 0.5;
    l.style.animation = `flow ${6+i}s linear infinite`;
  });
});

const styleSheet = document.createElement('style');
styleSheet.textContent = `@keyframes flow{ to{ stroke-dashoffset:-160; } }`;
document.head.appendChild(styleSheet);

function triggerLocalAnimations(root){
  root.querySelectorAll('.bar-fill').forEach(b=>{
    if(!b.dataset.done){ b.style.width = b.dataset.w + '%'; b.dataset.done='1'; }
  });
  root.querySelectorAll('.rain-bar').forEach(b=>{
    if(!b.dataset.done){ b.style.height = b.dataset.h + '%'; b.dataset.done='1'; }
  });
  if(root.id === 'timelineWrap'){
    const fill = document.getElementById('timelineFill');
    if(fill) fill.style.width = '100%';
    const pts = document.querySelectorAll('.tpoint');
    pts.forEach((p,i)=> setTimeout(()=>p.classList.add('lit'), i*260) );
  }
}
