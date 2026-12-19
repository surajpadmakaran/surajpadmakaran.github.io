(function () {
  const live = /^(www\.)?surajpadmakaran\.com$/.test(location.hostname);
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('script[data-mag-live-src]').forEach(node=>{
      if(!live) return;
      const script=document.createElement('script');
      script.src=node.dataset.magLiveSrc;script.async=true;
      if(node.dataset.goatcounter)script.dataset.goatcounter=node.dataset.goatcounter;
      document.head.append(script);
    });
    document.querySelectorAll('[data-mag-motion]').forEach(hero=>{
      const video=hero.querySelector('video'), button=hero.querySelector('button');
      if(!video || !button) return;
      const lessons = Array.from(document.querySelectorAll('video.post-video'));
      lessons.forEach(lesson => lesson.addEventListener('play', () => {
        userPaused=true;
        video.pause();
        lessons.forEach(other => { if(other !== lesson && !other.paused) other.pause(); });
        try {
          if(lesson.requestFullscreen) lesson.requestFullscreen()?.catch(()=>{});
          else lesson.webkitEnterFullscreen?.();
        } catch (_) {}
      }));
      video.addEventListener('play',()=>lessons.forEach(lesson=>{if(!lesson.paused)lesson.pause();}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      let inView=false, userPaused=false, requested=false;
      const canAuto=()=>!reduced.matches&&!navigator.connection?.saveData;
      const chooseSource=()=> {
        const desktop=matchMedia('(min-width: 800px)').matches;
        const limited=navigator.connection?.saveData||/^(slow-)?2g|3g$/.test(navigator.connection?.effectiveType||'');
        return desktop&&!limited&&video.dataset.hd ? video.dataset.hd : video.dataset.src;
      };
      function play(){video.muted=true;if(!video.getAttribute('src'))video.src=chooseSource();video.play().catch(syncLabel);}
      function syncLabel(){button.textContent=video.paused?'Play background':'Pause background';button.setAttribute('aria-label',video.paused?'Play background video':'Pause background video');}
      function sync(){if(document.hidden||!inView||userPaused||(!canAuto()&&!requested))video.pause();else play();syncLabel();}
      button.hidden=false;syncLabel();
      button.addEventListener('click',()=>{if(video.paused){userPaused=false;requested=true;play()}else{userPaused=true;video.pause()}syncLabel()});
      ['playing','pause','error'].forEach(e=>video.addEventListener(e,syncLabel));
      if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{threshold:.12}).observe(hero);
      else {inView=true;sync()}
      document.addEventListener('visibilitychange',sync);
      reduced.addEventListener?.('change',()=>{if(reduced.matches){requested=false;video.pause()}else sync()});
    });
  });
})();
