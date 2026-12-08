// Scroll position (inside a tall spacer) decides which item is showing
function scrub(box,items,off,on){
  box.style.setProperty('--n',items.length);
  const upd=()=>{
    const r=box.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight))),k=Math.floor(p*items.length);
    items.forEach((e,i)=>{e.classList.toggle('on',i===k);if(i!==k&&off)off(e)});if(on)on(k);
  };
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
}
// FILMS: scroll changes the film. Stills crossfade slowly on their own (thumbnails jump to one). Watch plays the YouTube film full screen
const work=document.querySelector('.work');
if(work){
  const decks=[...work.querySelectorAll('.deck')],stage=work.querySelector('.wstage'),B=document.body;
  const dots=document.createElement('div');dots.className='dots';decks.forEach(()=>dots.append(document.createElement('i')));stage.append(dots);
  const ctl=document.createElement('div');ctl.className='ctl';ctl.innerHTML='<span>Press Esc to go back</span><button>Close film</button>';
  const hot=document.createElement('div');hot.className='hot';B.append(hot,ctl);B.tabIndex=-1;
  let hideT,rest=0;
  const showCtl=()=>{ctl.classList.add('show');clearTimeout(hideT);hideT=setTimeout(()=>ctl.classList.remove('show'),1800)};
  const stop=d=>{if(!d.classList.contains('playing'))return;d.classList.remove('playing');const x=d.querySelector('iframe');if(x)x.remove();B.classList.remove('watching');ctl.classList.remove('show')};
  const stopAll=()=>decks.forEach(stop);
  hot.addEventListener('mousemove',showCtl);hot.addEventListener('touchstart',showCtl);ctl.querySelector('button').onclick=stopAll;
  addEventListener('keydown',e=>{if(e.key==='Escape')stopAll()});
  // keep keyboard focus on the page (not inside the video) so Esc always works, including after returning from another app
  const grab=()=>{if(B.classList.contains('watching'))B.focus({preventScroll:true})};
  addEventListener('blur',()=>setTimeout(grab,50));
  addEventListener('focus',()=>{if(B.classList.contains('watching')){grab();showCtl()}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&B.classList.contains('watching')){grab();showCtl()}});
  decks.forEach(d=>{
    const f=d.querySelector('.frame'),id=d.dataset.yt,ok=id&&!id.startsWith('VIDEO'),th=[...d.querySelectorAll('.stills .ph')];
    const A=new Image(),C=new Image();[A,C].forEach(x=>{x.className='bg';x.alt='';f.prepend(x)});A.classList.add('on');
    const live=()=>th.filter(t=>t.isConnected&&t.querySelector('img'));
    let cur=0;
    const show=i=>{const L=live();if(!L.length)return;cur=(i+L.length)%L.length;const s=L[cur].querySelector('img').src,on=f.querySelector('.bg.on'),inc=on===A?C:A;
      th.forEach(x=>x.classList.toggle('act',x===L[cur]));
      if(inc.src===s){inc.classList.add('on');on.classList.remove('on')}else{inc.onload=()=>{inc.classList.add('on');on.classList.remove('on')};inc.src=s}};
    d._next=()=>show(cur+1);
    th.forEach(t=>t.addEventListener('click',()=>{if(d.classList.contains('playing'))return;show(live().indexOf(t));rest=1}));
    const first=th[0]&&th[0].querySelector('img');if(first)A.src=first.src;
    addEventListener('load',()=>show(0));
    d.querySelector('.yt').href='https://www.youtube.com/watch?v='+id;
    const play=()=>{if(!ok||d.classList.contains('playing'))return;d.classList.add('playing');B.classList.add('watching');
      const x=document.createElement('iframe');x.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';x.allow='autoplay; encrypted-media; fullscreen';x.allowFullscreen=true;x.setAttribute('aria-label','Film');f.append(x);showCtl()};
    d.querySelectorAll('.watch,.poster,.frame').forEach(e=>e.addEventListener('click',play));
  });
  setInterval(()=>{if(rest){rest=0;return}const d=decks.find(x=>x.classList.contains('on'));if(d&&!d.classList.contains('playing'))d._next()},4000);
  const dotsOn=k=>[...dots.children].forEach((e,i)=>e.classList.toggle('on',i===k));
  if(matchMedia('(pointer:coarse)').matches){
    // touch screens: no scrolling, one swipe moves exactly one film
    B.classList.add('paged');let idx=0,y0=0;
    const go=k=>{idx=Math.max(0,Math.min(decks.length-1,k));decks.forEach((e,i)=>{e.classList.toggle('on',i===idx);if(i!==idx)stop(e)});dotsOn(idx)};
    go(0);
    stage.addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});
    stage.addEventListener('touchend',e=>{if(B.classList.contains('watching'))return;const dy=y0-e.changedTouches[0].clientY;if(Math.abs(dy)>50)go(idx+(dy>0?1:-1))},{passive:true});
  }else scrub(work,decks,stop,dotsOn);
}
// TIMELINE
const tl=document.querySelector('.tl');
if(tl){
  scrub(tl,[...tl.querySelectorAll('.entry')]);
  const b=document.querySelector('.tgl');
  b.onclick=()=>{const o=document.body.classList.toggle('side');document.body.classList.toggle('over',!o);b.textContent=o?'Text: next to image':'Text: over image'};
}
