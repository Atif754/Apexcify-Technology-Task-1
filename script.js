// ======= Mobile Nav Toggle =======
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Close nav on link click (mobile)
nav.addEventListener('click', (e) => {
  if(e.target.tagName === 'A' && nav.classList.contains('open')){
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// ======= Hero Slider (Next/Prev + Dots) =======
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.querySelector('.hero-nav.prev');
const nextBtn = document.querySelector('.hero-nav.next');
const dotsWrap = document.querySelector('.hero-dots');
let idx = 0, autoTimer;

function renderDots(){
  dotsWrap.innerHTML = '';
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    if(i === idx) b.classList.add('active');
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
  });
}

function go(newIndex){
  slides[idx].classList.remove('current');
  idx = (newIndex + slides.length) % slides.length;
  slides[idx].classList.add('current');
  renderDots();
  resetAuto();
}

function next(){ go(idx+1) }
function prev(){ go(idx-1) }

prevBtn?.addEventListener('click', prev);
nextBtn?.addEventListener('click', next);
renderDots();
slides[0].classList.add('current');

function resetAuto(){
  clearInterval(autoTimer);
  autoTimer = setInterval(next, 6000);
}
resetAuto();

// Pause autoplay on hover
document.querySelector('.hero')?.addEventListener('mouseenter', ()=> clearInterval(autoTimer));
document.querySelector('.hero')?.addEventListener('mouseleave', resetAuto);

// ======= Reveal on Scroll (IntersectionObserver) =======
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('revealed');
      io.unobserve(entry.target);
    }
  });
}, {threshold: .1});

document.querySelectorAll('.reveal-up').forEach(el => io.observe(el));

// ======= Filters for Gallery =======
const filterButtons = document.querySelectorAll('.filters .chip');
const items = document.querySelectorAll('.gallery .item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    items.forEach(item => {
      const cat = item.dataset.cat.split(' ');
      const show = filter === 'all' || cat.includes(filter);
      item.style.display = show ? '' : 'none';
    });
  });
});

// ======= Lightbox Viewer with Next/Prev & Keyboard =======
const lightbox = document.querySelector('.lightbox');
const lbImg = document.querySelector('.lb-image');
const lbClose = document.querySelector('.lb-close');
const lbPrev = document.querySelector('.lb-prev');
const lbNext = document.querySelector('.lb-next');
const lbCounter = document.querySelector('.lb-counter');
let gallery = Array.from(document.querySelectorAll('.gallery .item img'));
let gIndex = 0;

function openLightbox(i){
  gIndex = i;
  updateLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function updateLightbox(){
  const total = gallery.length;
  const img = gallery[gIndex];
  lbImg.src = img.src;
  lbImg.alt = img.alt || 'Project image';
  lbCounter.textContent = `${gIndex+1} / ${total}`;
}

function gNext(){ gIndex = (gIndex + 1) % gallery.length; updateLightbox(); }
function gPrev(){ gIndex = (gIndex - 1 + gallery.length) % gallery.length; updateLightbox(); }

gallery.forEach((img, i) => {
  img.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbNext.addEventListener('click', gNext);
lbPrev.addEventListener('click', gPrev);

// Close on backdrop click
lightbox.addEventListener('click', (e)=>{
  if(e.target === lightbox) closeLightbox();
});

// Keyboard controls
window.addEventListener('keydown', (e)=>{
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowRight') gNext();
  if(e.key === 'ArrowLeft') gPrev();
});

// ======= Footer year =======
document.getElementById('year').textContent = new Date().getFullYear();
