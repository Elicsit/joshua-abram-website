// Scroll position (inside a tall spacer) decides which item is showing
function scrub(box,items,off,on){
  box.style.setProperty('--n',items.length);
  const upd=()=>{
    const r=box.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight))),k=Math.floor(p*items.length);
    items.forEach((e,i)=>{e.classList.toggle('on',i===k);if(i!==k&&off)off(e)});if(on)on(k);
  };
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
}
// FILMS: scroll changes the film. Thumbnails swap the big still; Watch / poster / still plays the YouTube film in place
const work=document.querySelector('.work');
if(work){
  const decks=[...work.querySelectorAll('.deck')],stage=work.querySelector('.wstage');
  const dots=document.createElement('div');dots.className='dots';decks.forEach(()=>dots.append(document.createElement('i')));stage.append(dots);
  const stop=d=>{const f=d.querySelector('.frame');if(d.classList.contains('playing')){d.classList.remove('playing');f.innerHTML=f._h}};
  decks.forEach(d=>{
    const f=d.querySelector('.frame'),id=d.dataset.yt,ok=id&&!id.startsWith('VIDEO'),th=[...d.querySelectorAll('.stills .ph')];
    d.querySelector('.yt').href='https://www.youtube.com/watch?v='+id;
    th.forEach(t=>t.addEventListener('click',()=>{
      const a=t.querySelector('img');if(!a||d.classList.contains('playing'))return;
      let b=f.querySelector('img');if(!b){b=new Image();b.alt='';f.prepend(b)}
      b.src=a.src;th.forEach(x=>x.classList.toggle('act',x===t));
    }));
    const play=()=>{if(!ok||d.classList.contains('playing'))return;f._h=f.innerHTML;d.classList.add('playing');
      f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Film"></iframe>'};
    d.querySelectorAll('.watch,.poster,.frame').forEach(e=>e.addEventListener('click',play));
    d.querySelector('.close').onclick=()=>stop(d);
  });
  scrub(work,decks,stop,k=>[...dots.children].forEach((e,i)=>e.classList.toggle('on',i===k)));
}
// TIMELINE
const tl=document.querySelector('.tl');
if(tl){
  scrub(tl,[...tl.querySelectorAll('.entry')]);
  const b=document.querySelector('.tgl');
  b.onclick=()=>{const o=document.body.classList.toggle('side');document.body.classList.toggle('over',!o);b.textContent=o?'Text: next to image':'Text: over image'};
}
