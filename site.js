// Nothing from YouTube/Vimeo plays or sets anything until the visitor presses play.
(function(){
  var S=window.SITE,$=function(s){return document.querySelector(s)};
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
  function frame(src,title){var f=el('iframe');f.src=src;f.title=title;f.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';return f}
  function card(o){
    var f=el('figure','vid'),b=el('button','play'),i=el('img');
    b.type='button';b.setAttribute('aria-label','▶ '+o.title);
    i.alt='';i.loading=o.eager?'eager':'lazy';i.src=o.img;
    // YouTube answers a missing large picture with a tiny grey one
    if(o.img2){var alt=function(){if(i.src!==o.img2&&(!i.naturalWidth||i.naturalWidth<200))i.src=o.img2};i.onload=alt;i.onerror=alt}
    b.onclick=function(){
      var p;
      if(o.file){p=el('video');p.src=o.file;p.controls=p.autoplay=p.playsInline=true}
      else p=frame(o.src,o.title);
      b.replaceWith(p);p.focus();
    };
    b.append(i);f.append(b);
    if(!o.bare){var c=el('figcaption','',o.title);c.dir='auto';if(o.sub){var s=el('small','',o.sub);s.dir='auto';c.append(s)}f.append(c)}
    return f;
  }
  function yt(v,x){var o={title:v[1],sub:v[2],src:'https://www.youtube-nocookie.com/embed/'+v[0]+'?autoplay=1&rel=0',img:'https://i.ytimg.com/vi/'+v[0]+'/maxresdefault.jpg',img2:'https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg'};for(var k in x)o[k]=x[k];return card(o)}
  document.querySelectorAll('[data-list]').forEach(function(g){
    var k=g.dataset.list,only=g.dataset.only&&g.dataset.only.split(' '),l=S[k]||[];
    if(only)l=only.map(function(id){return l.find(function(v){return v[0]===id})}).filter(Boolean);
    l.forEach(function(v){g.append(Array.isArray(v)?yt(v):card({title:v.title,sub:v.sub,file:v.file,img:v.poster}))});
    if(!l.length)g.closest('section').hidden=true;
  });
  var m=$('#latest');if(m)m.append(card({title:'הכי חדש בערוץ',eager:1,img:'/family-d.jpg',src:'https://www.youtube-nocookie.com/embed/videoseries?list='+S.musicUploads+'&autoplay=1&rel=0'}));
  m=$('#bgt');if(m)m.append(yt(S.bgt,{eager:1}));
  m=$('#reel');if(m){if(S.showreel&&S.showreel.vimeo)m.append(card({title:S.showreel.title,bare:1,eager:1,img:'/img/reel-wide.jpg',src:'https://player.vimeo.com/video/'+S.showreel.vimeo+'?autoplay=1&dnt=1'}));else m.hidden=true;if(!m.hidden){var w=el('p'),k=el('a','','לצפייה ב-Vimeo');k.href='https://vimeo.com/'+S.showreel.vimeo;w.style.cssText='margin:10px 0 0;font-size:16px';w.append(k);m.append(w)}}
  function line(p,t,href){var e=el('p'),a=el('a','',t);a.dir='ltr';a.href=href;e.append(a);p.append(e)}
  function tel(n){return 'tel:'+n.replace(/[^\d+]/g,'')}
  document.querySelectorAll('[data-me]').forEach(function(c){if(S.phone)line(c,S.phone,tel(S.phone));line(c,S.email,'mailto:'+S.email)});
  m=$('#agent');if(m){var a=S.agent||{};if(a.name||a.phone||a.email){[a.name,a.company].forEach(function(t){if(t)m.append(el('p','',t))});if(a.phone)line(m,a.phone,tel(a.phone));if(a.email)line(m,a.email,'mailto:'+a.email)}else m.hidden=true}
})();
