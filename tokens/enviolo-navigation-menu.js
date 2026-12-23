/* Enviolo navigation menu (shadcn's Navigation Menu): the behaviour for the markup styled in components.css.
   No dependencies. Finds every .navigation-menu-trigger on load; call EnvioloNavigationMenu.init(root) for markup added later.

   Trigger: .navigation-menu-trigger, a link or a button, with aria-controls (the panel's id) and aria-expanded.
   Panel:   .navigation-menu-content[hidden] holding .navigation-menu-link anchors. It may sit anywhere in the page.

   With a mouse, hover opens and leaving closes. A button trigger also toggles on click; a link trigger follows its link.
   Keyboard: ArrowDown on the trigger opens and focuses the first link; ArrowUp/ArrowDown move, Home/End jump,
   Esc closes and returns focus, Tab closes. A click outside closes. */
(function(){
  var open=null, timer;
  var canHover=window.matchMedia('(hover:hover) and (pointer:fine)');
  function panel(t){return document.getElementById(t.getAttribute('aria-controls'));}
  function place(t,p){
    var r=t.getBoundingClientRect(), m=8, op=p.offsetParent;
    var base=(!op||(op===document.body&&getComputedStyle(op).position==='static'))?{top:-window.scrollY,left:-window.scrollX}:op.getBoundingClientRect();
    var left=Math.max(m,Math.min(r.left,document.documentElement.clientWidth-p.offsetWidth-m));
    p.style.top=(r.bottom+6-base.top)+'px'; p.style.left=(left-base.left)+'px';
  }
  function show(t,focus){
    clearTimeout(timer);
    if(open&&open!==t) hide(false);
    var p=panel(t); p.hidden=false; place(t,p); t.setAttribute('aria-expanded','true'); open=t;
    if(focus){var first=p.querySelector('a'); if(first) first.focus();}
  }
  function hide(back){
    if(!open) return; var t=open; panel(t).hidden=true; t.setAttribute('aria-expanded','false'); open=null;
    if(back) t.focus();
  }
  function init(scope){
    [].slice.call((scope||document).querySelectorAll('.navigation-menu-trigger')).forEach(function(t){
      var p=panel(t); if(t._enviolo||!p) return; t._enviolo=true;
      t.addEventListener('click',function(){ if(t.tagName!=='A'&&!(open===t&&!canHover.matches)) show(t); else hide(false); });
      t.addEventListener('keydown',function(e){
        if(e.key==='ArrowDown'){e.preventDefault();show(t,true);}
        else if(e.key==='Escape'){hide(true);}
      });
      [t,p].forEach(function(el){
        el.addEventListener('mouseenter',function(){ if(canHover.matches) show(t); });
        el.addEventListener('mouseleave',function(){ if(canHover.matches){clearTimeout(timer);timer=setTimeout(function(){if(open===t)hide(false);},160);} });
      });
      p.addEventListener('keydown',function(e){
        var links=[].slice.call(p.querySelectorAll('a')), i=links.indexOf(document.activeElement);
        if(e.key==='ArrowDown'){e.preventDefault();links[(i+1)%links.length].focus();}
        else if(e.key==='ArrowUp'){e.preventDefault();links[(i-1+links.length)%links.length].focus();}
        else if(e.key==='Home'){e.preventDefault();links[0].focus();}
        else if(e.key==='End'){e.preventDefault();links[links.length-1].focus();}
        else if(e.key==='Escape'){e.preventDefault();hide(true);}
        else if(e.key==='Tab'){hide(false);}
      });
      p.addEventListener('click',function(e){ if(e.target.closest('a')) hide(false); });
    });
  }
  document.addEventListener('click',function(e){ if(open&&!open.contains(e.target)&&!panel(open).contains(e.target)) hide(false); });
  window.addEventListener('resize',function(){ if(open) place(open,panel(open)); });
  window.EnvioloNavigationMenu={init:init};
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){init();}); else init();
})();
