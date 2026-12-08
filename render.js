/* Builds each page from content.js. You shouldn't need to edit this file for text changes. */
(function(){
  const S=SITE,P=document.body.dataset.page;
  const img=s=>s?`<img src="${s}" alt="" onerror="this.remove()">`:'';
  const nav=`<nav class="nav"><a href="index.html">${S.name.toUpperCase()}</a><div>`+
    [['index.html','About','index'],['work.html','Films','work'],['timeline.html','Timeline','timeline']]
    .map(l=>`<a href="${l[0]}"${l[2]===P?' class="on"':''}>${l[1]}</a>`).join('')+`</div></nav>`;
  const bar=`<div class="bar"><span>${S.name}</span><span>${S.year}</span></div>`;
  const slide=(c,k,n,body)=>`<section class="slide ${c}"><div class="k"><span>${k}</span><span>${n}</span></div><div class="sb">${body}</div>${bar}</section>`;
  const dot='<span class="dot">.</span>';
  const list=(a,link)=>{const t=link?'a href="work.html"':'div',e=link?'a':'div';
    return `<div class="list">${a.map(r=>`<${t} class="row"><b>${r[0]}</b><span>${r[1]}</span><span>${r[2]||''}</span></${e}>`).join('')}</div>`};
  let main='';
  if(P==='index'){
    const A=S.about,K=S.skills,L=S.selected,C=S.contact,sel=S.films.slice(0,L.max||99).map(f=>[f.title,f.role||'',f.year||'']);
    main='<main>'+
      slide('a',S.role,S.year,`<h1>${S.name.split(' ').join('<br>')}${dot}</h1><div class="ph hero" data-label="hero photo">${img(S.cover.image)}</div>`)+
      slide('b',A.kicker,A.note,`<h2>${A.heading}${dot}</h2><div class="two"><p>${A.text}</p><div class="ph" data-label="portrait">${img(A.image)}</div></div>`)+
      slide('a',K.kicker,K.note,`<h2>${K.heading}${dot}</h2>${list(K.items)}`)+
      slide('b',L.kicker,L.note,`<h2>${L.heading}${dot}</h2>${list(sel,1)}<a class="link" href="work.html">${L.linkText}</a>`)+
      slide('a',C.kicker,C.note,`<h2>${C.heading}${dot}</h2>${list(C.items)}`)+'</main>';
  }
  if(P==='work'){
    const pal=['#d9902b','#44709f','#5f8f63','#c9553f','#7a5fa0','#2f8f9d'],th=(s)=>`<img src="${s}" alt="" onerror="this.parentNode.remove()">`;
    main='<main class="work"><div class="wstage">'+S.films.map((f,i)=>{const n=i+1,p='images/film'+n+'-';
      const main=f.main||p+'main.jpg',poster=f.poster||p+'poster.jpg',stills=f.stills||[1,2,3,4,5,6].map(k=>p+'still'+k+'.jpg');
      return `<section class="deck" style="--bg:${f.colour||pal[i%pal.length]}" data-yt="${f.youtube}"><div class="frame ph"><i class="play"></i></div>`+
      `<div class="info"><h2>${f.title}</h2><p class="m">${f.meta||''}</p><p class="d">${f.desc}</p><div class="acts"><button class="watch">Watch film</button><a class="yt" href="#" target="_blank" rel="noopener">Open on YouTube</a></div></div>`+
      `<div class="poster ph" data-label="cover art">${img(poster)}</div>`+
      `<div class="stills">${[main,...stills].map(s=>`<div class="ph" data-label="still">${th(s)}</div>`).join('')}</div></section>`}).join('')+'</div></main>';
  }
  if(P==='timeline'){
    main='<main class="tl"><div class="stage">'+S.timeline.entries.map((t,i)=>
      `<article class="entry"><div class="pic">${img(t.image||'images/timeline-'+(i+1)+'.jpg')}</div><div class="txt"><b>${t.year}</b><h3>${t.title}</h3><p>${t.text}</p></div></article>`).join('')+
      `<img class="cam" src="${S.timeline.figure}" alt=""></div></main><button class="tgl">Text: over image</button>`;
  }
  document.title=S.name+({index:' | Filmmaker',work:' | Films',timeline:' | Timeline'}[P]||'');
  document.body.insertAdjacentHTML('afterbegin',nav+main);
})();
