/* Muted decorative video. Start only when near the viewport; respect reduced motion & data saver. */
(() => {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-motion]').forEach(container=>{
    const video=container.querySelector('video'), button=container.querySelector('button');
    if(!video||!button)return;
    let inView=false,userPaused=false,requested=false;
    const permitted=()=>!reduced.matches&&!navigator.connection?.saveData;
    const label=()=>{button.textContent=video.paused?'Play video':'Pause video';button.setAttribute('aria-label',video.paused?'Play background video':'Pause background video');};
    const play=()=>{if(!video.getAttribute('src')&&video.dataset.hd&&matchMedia('(min-width: 800px)').matches&&!navigator.connection?.saveData&&!/^(slow-)?2g|3g$/.test(navigator.connection?.effectiveType||'')){video.src=video.dataset.hd}video.play().catch(label)};
    const sync=()=>{if(document.hidden||!inView||userPaused||(!permitted()&&!requested))video.pause();else play();label();};
    button.hidden=false;
    video.addEventListener('play',label);video.addEventListener('pause',label);
    button.addEventListener('click',()=>{if(video.paused){userPaused=false;requested=true;play();}else{userPaused=true;video.pause();}label();});
    if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync();},{threshold:.12}).observe(container);
    else{inView=true;sync();}
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener?.('change',()=>{if(reduced.matches)requested=false;sync();});
    // Pause decorative banner while a reader deliberately starts an embedded lesson.
    document.querySelectorAll('video:not([data-motion] video)').forEach(lesson=>lesson.addEventListener('play',()=>{userPaused=true;video.pause();label();}));
  });
})();
