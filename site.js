// Nothing from YouTube/Vimeo plays or sets anything until the visitor presses play.
(function(){
  var S=window.SITE,$=function(s){return document.querySelector(s)};
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
  function dir(t){return /[֐-׿]/.test(t)?'rtl':'ltr'}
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
    if(!o.bare){var c=el('figcaption','',o.title);c.dir=dir(o.title);[o.sub,o.sub2].forEach(function(t){if(t){var s=el('small','',t);s.dir=dir(t);c.append(s)}});f.append(c)}
    return f;
  }
  // v = one video from data.js
  function vid(v,x){
    var o={title:v.title,sub:v.by||(v.client?'לקוח: '+v.client:''),sub2:v.producer?(v.role||'הפקה')+': '+v.producer:(v.did||[]).join(', ')},p=v.id&&'/work/'+v.id;
    if(v.yt){o.src='https://www.youtube-nocookie.com/embed/'+v.yt+'?autoplay=1&rel=0'+(v.start?'&start='+v.start:'');o.img='https://i.ytimg.com/vi/'+v.yt+'/maxres'+(v.pic||'default')+'.jpg';o.img2='https://i.ytimg.com/vi/'+v.yt+'/hq'+(v.pic||'default')+'.jpg'}
    else if(v.vimeo)o.src='https://player.vimeo.com/video/'+v.vimeo+'?autoplay=1&dnt=1';
    else o.file=p+'.mp4';
    if(p){o.img=p+'.jpg';o.img2=null}
    for(var k in x)o[k]=x[k];
    return card(o);
  }
  document.querySelectorAll('[data-list]').forEach(function(g){
    var k=g.dataset.list,l=S[k]||[];
    l.forEach(function(v){g.append(vid(v))});
    if(!l.length)g.closest('section').hidden=true;
  });
  // several ads of one campaign, or clips of one artist ("Name: title") = one tile with a button for each; after a file (not YouTube) the next one plays by itself
  function campaign(name,vs,word){
    var w=el('div','camp'),box=el('div'),nav=el('div','pick'),bs;
    function show(i,play){
      var c=vid(vs[i],{title:name}),b=c.querySelector('.play');
      if(!play)b.append(el('span','count',vs.length+' '+word));
      b.addEventListener('click',function(){mark(i)});
      box.replaceChildren(c);if(play)b.click();
    }
    function mark(i){bs.forEach(function(b,j){b.setAttribute('aria-pressed',i===j)})}
    bs=vs.map(function(v,i){var b=el('button','',v.short);b.type='button';b.dir=dir(v.short);b.onclick=function(){show(i,1)};nav.append(b);return b});mark(-1);
    box.addEventListener('ended',function(){var i=bs.findIndex(function(b){return b.getAttribute('aria-pressed')==='true'});if(vs[i+1])show(i+1,1)},true);
    show(0);w.append(box,nav);return w;
  }
  function bundle(list){
    var by={},out=[];
    list.forEach(function(v){var m=/^(.+?): (.+)$/.exec(v.title),k=m&&m[1];
      if(!k)return out.push([v]);
      v.short=m[2];if(by[k])by[k].push(v);else out.push(by[k]=[v]),by[k].name=k});
    return out;
  }
  function groups(w,list,cls){(list||[]).forEach(function(p){if(!p.videos.length)return;var s=el('section'),bun=p.campaigns&&bundle(p.videos),n=(bun||p.videos).length,g=el('div',cls?cls(n):n>2?'grid':'grid big');if(p.title)s.append(el('h2','',p.title));s.append(g);if(bun)bun.forEach(function(c){g.append(c.length>1?campaign(c.name,c,p.campaigns):vid(c[0]))});else p.videos.forEach(function(v){g.append(vid(v))});w.append(s)})}
  var w=$('#work');if(w){
    groups(w,S.portfolio,function(n){return n===3?'grid':'grid four'});
    var pl=S.portfolioLink;if(pl){
      var a=el('a','tile');a.href=pl.href;a.append(el('span','',pl.text));
      var h=[].filter.call(w.querySelectorAll('h2'),function(x){return x.textContent===pl.group})[0];
      (h?h.nextSibling:w).append(a);
    }
  }
  w=$('#cast');if(w){
    groups(w,S.casting,'');
  }
  // one video at a time
  document.addEventListener('play',function(e){document.querySelectorAll('video').forEach(function(v){if(v!==e.target)v.pause()})},true);
  var m=$('#latest');if(m)m.append(card({title:'הכי חדש בערוץ',eager:1,img:'/family-d.jpg',src:'https://www.youtube-nocookie.com/embed/videoseries?list='+S.musicUploads+'&autoplay=1&rel=0'}));
  m=$('#bgt');if(m)m.append(vid(S.bgt,{eager:1}));
  m=$('#reel');if(m){if(S.showreel&&S.showreel.vimeo)m.append(card({title:S.showreel.title,bare:1,eager:1,img:'/img/showreel.jpg?v=2',src:'https://player.vimeo.com/video/'+S.showreel.vimeo+'?autoplay=1&dnt=1'}));else m.hidden=true;if(!m.hidden){var w=el('p'),k=el('a','','לצפייה ב-SHOWREEL');k.href='https://vimeo.com/'+S.showreel.vimeo;w.style.cssText='margin:10px 0 0;font-size:16px';w.append(k);m.append(w)}}
  function line(p,t,href){var e=el('p'),a=el('a','',t);a.dir='ltr';a.href=href;e.append(a);p.append(e)}
  function tel(n){return 'tel:'+n.replace(/[^\d+]/g,'')}
  document.querySelectorAll('[data-me]').forEach(function(c){if(S.phone)line(c,S.phone,tel(S.phone));line(c,S.email,'mailto:'+S.email)});
  m=$('#agent');if(m){var a=S.agent||{};if(a.site||a.phone||a.email){[a.name,a.company].forEach(function(t){if(t){var p=el('p');p.append(el('bdi','',t));m.append(p)}});if(a.site)line(m,a.site.replace(/^https?:\/\/(www\.)?|\/$/g,''),a.site);if(a.phone)line(m,a.phone,tel(a.phone));if(a.email)line(m,a.email,'mailto:'+a.email)}else m.hidden=true}
})();
