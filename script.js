// Scroll position (inside a tall spacer) decides which item is showing
function scrub(box,items,after){
  box.style.setProperty('--n',items.length);
  const upd=()=>{
    const r=box.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight))),k=Math.floor(p*items.length);
    items.forEach((e,i)=>{e.classList.toggle('on',i===k);if(i!==k&&after)after(e)});
  };
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
}
// FILMS: colour + images change; click the frame to play the YouTube film in place
const work=document.querySelector('.work');
if(work){
  const decks=[...work.querySelectorAll('.deck')];
  decks.forEach(d=>{
    const f=d.querySelector('.frame'),id=d.dataset.yt;
    d.querySelectorAll('.stills .ph').forEach(s=>s.addEventListener('click',()=>{
      const a=s.querySelector('img'),b=f.querySelector('img');if(a&&b&&!f.classList.contains('playing'))b.src=a.src;
    }));
    const play=()=>{if(!id||id.startsWith('VIDEO')||f.classList.contains('playing'))return;f._h=f.innerHTML;f.classList.add('playing');
      f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Film"></iframe>'};
    f.addEventListener('click',play);f.addEventListener('keydown',e=>e.key==='Enter'&&play());
  });
  const g=document.querySelector('.tgl');
  g.onclick=()=>{const c=document.body.classList.toggle('cinema');g.textContent=c?'Layout: full-screen still':'Layout: colour deck'};
  scrub(work,decks,d=>{const f=d.querySelector('.frame');if(f.classList.contains('playing')){f.classList.remove('playing');f.innerHTML=f._h}});
}
// TIMELINE
const tl=document.querySelector('.tl');
if(tl){
  scrub(tl,[...tl.querySelectorAll('.entry')]);
  const b=document.querySelector('.tgl');
  b.onclick=()=>{const o=document.body.classList.toggle('side');document.body.classList.toggle('over',!o);b.textContent=o?'Text: next to image':'Text: over image'};
}
