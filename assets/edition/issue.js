(() => {
 const search=document.querySelector('#find4 input');
 const normal=s=>s.toLowerCase().replace(/[’']/g,'').trim();
 search.addEventListener('input',()=>{
  const q=normal(search.value);
  let n=0;
  for(const link of document.querySelectorAll('#find4 a')){
   link.hidden=!normal(link.textContent+' '+link.pathname.replaceAll('-',' ')).includes(q);
   if(!link.hidden)n++;
  }
  document.querySelector('#find4 p').textContent=n?n+' '+(n===1?'story':'stories'):'No results. Try another word.';
 });
 document.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=()=>{
  btn.closest('dialog')?.close();
  const dialog=document.getElementById(btn.dataset.open);
  dialog.showModal();
  if(dialog.id==='find4')search.focus();
 });
 document.querySelectorAll('[data-close]').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
 document.querySelectorAll('.ed-dialog').forEach(d=>d.addEventListener('click',e=>{
  if(e.target===d && !d.getBoundingClientRect().toJSON) return;
  const r=d.getBoundingClientRect();
  if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
 }));
 const cover=document.querySelector('.cover4');if(!cover)return;
 const slides=JSON.parse(document.querySelector('#covers4').textContent);
 const get=s=>cover.querySelector(s),video=get('video'),poster=get('img');
 const [prev,next,toggle]=cover.querySelectorAll('button');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const limited=()=>navigator.connection?.saveData||/^(slow-)?2g|3g$/.test(navigator.connection?.effectiveType||'');
 let i=0, visible=false, stopped=motion.matches||limited();
 function label(){
  toggle.toggleAttribute('data-still',video.paused);
  toggle.setAttribute('aria-label',video.paused?'Play video':'Pause video');
 }
 function sync(){
  if(stopped||!visible||document.hidden){video.pause();label();return}
  if(!video.getAttribute('src'))video.src=matchMedia('(min-width:800px)').matches&&!limited()?video.dataset.hd:video.dataset.src;
  video.muted=true;video.play().catch(label);
 }
 function turn(delta){
  i=(i+delta+slides.length)%slides.length;
  const s=slides[i];video.pause();video.removeAttribute('src');video.load();
  video.dataset.hd=s.media+'-hd.mp4';video.dataset.src=s.media+'.mp4';poster.src=s.media+'.webp';
  get('small').textContent=i===slides.length-1?s.topic:'Cover story  /  '+s.topic;
  get('h1 span').textContent=s.first;get('h1 i').textContent=s.second;
  get('.copy4 p').textContent=s.dek;get('.read4').href=s.href;get('.read4 span').textContent=s.cta;
  get('.issue-actions > span').textContent=s.mins;get('.issue-tools span').textContent=(i+1)+' / '+slides.length;
  sync();
 }
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);
 toggle.onclick=()=>{stopped=!video.paused;sync()};
 video.onplaying=video.onpause=label;
 video.onerror=()=>{if(video.src===new URL(video.dataset.hd,location.href).href){video.src=video.dataset.src;sync()}else label()};
 get('.issue-tools').hidden=false;
 motion.addEventListener?.('change',()=>{if(motion.matches){stopped=true;sync()}});
 document.addEventListener('visibilitychange',sync);
 if('IntersectionObserver' in window)new IntersectionObserver(([v])=>{visible=v.isIntersecting;sync()}).observe(cover);
 else{visible=true;sync()}
})();
