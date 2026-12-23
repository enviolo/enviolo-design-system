/* Enviolo dropdown menu: the behaviour for the Basecoat-shaped markup styled in components.css.
   No dependencies. Finds every .dropdown-menu on load; call EnvioloMenu.init(root) for markup added later.

   Trigger: the first button in .dropdown-menu (aria-haspopup="menu", aria-expanded, aria-controls).
   Popover: [data-popover] (aria-hidden), with data-side="bottom|top" and data-align="start|center|end".
   Items:   [role="menuitem"] (also menuitemcheckbox / menuitemradio); aria-disabled="true" is skipped.

   Keyboard: Enter, Space or ArrowDown on the trigger opens and focuses the first item (ArrowUp the last);
   ArrowUp/ArrowDown move, Home/End jump, Enter or Space activates, Esc closes and returns focus, Tab closes.
   A click outside, a scroll or a resize closes the menu. An activated item closes it and fires a "select"
   event (bubbles) on the item. The popover is position:fixed and placed here, flipped above when there is no room. */
(function(){
  var open=null;
  var ITEMS='[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
  function items(pop){return [].slice.call(pop.querySelectorAll(ITEMS)).filter(function(i){return i.getAttribute('aria-disabled')!=='true';});}
  function place(trigger,pop){
    var r=trigger.getBoundingClientRect(), w=pop.offsetWidth, h=pop.offsetHeight, gap=4, m=8;
    var side=pop.getAttribute('data-side')||'bottom', align=pop.getAttribute('data-align')||'start';
    var top=side==='top'?r.top-gap-h:r.bottom+gap;
    if(side==='bottom'&&top+h>window.innerHeight-m&&r.top-gap-h>m) top=r.top-gap-h; /* flip above */
    if(side==='top'&&top<m&&r.bottom+gap+h<window.innerHeight-m) top=r.bottom+gap; /* flip below */
    var left=align==='end'?r.right-w:align==='center'?r.left+(r.width-w)/2:r.left;
    left=Math.max(m,Math.min(left,window.innerWidth-w-m));
    pop.style.top=Math.max(m,Math.min(top,window.innerHeight-h-m))+'px'; /* stay on screen, over the trigger if needed */ pop.style.left=left+'px';
  }
  function show(root,focus){
    if(open&&open!==root) hide(open,false);
    var t=root._trigger,p=root._popover; p.setAttribute('aria-hidden','false'); t.setAttribute('aria-expanded','true'); place(t,p); open=root;
    var list=items(p); var el=focus==='last'?list[list.length-1]:list[0]; if(focus&&el) el.focus(); else p.querySelector('[role="menu"]').focus();
  }
  function hide(root,back){
    var t=root._trigger,p=root._popover; p.setAttribute('aria-hidden','true'); t.setAttribute('aria-expanded','false');
    [].slice.call(p.querySelectorAll('[data-active]')).forEach(function(i){i.removeAttribute('data-active');});
    if(open===root) open=null; if(back) t.focus();
  }
  function init(scope){
    [].slice.call((scope||document).querySelectorAll('.dropdown-menu')).forEach(function(root){
      if(root._enviolo) return; root._enviolo=true;
      var t=root.querySelector('button'), p=root.querySelector('[data-popover]'); if(!t||!p) return;
      root._trigger=t; root._popover=p;
      var menu=p.querySelector('[role="menu"]'); if(menu&&!menu.hasAttribute('tabindex')) menu.setAttribute('tabindex','-1');
      [].slice.call(p.querySelectorAll(ITEMS)).forEach(function(i){i.setAttribute('tabindex','-1');});
      t.addEventListener('click',function(e){ if(open===root) hide(root,false); else show(root,e.detail===0?'first':undefined); }); /* detail 0 = Enter or Space, not a pointer */
      t.addEventListener('keydown',function(e){
        if(e.key==='ArrowDown'){e.preventDefault(); show(root,'first');}
        else if(e.key==='ArrowUp'){e.preventDefault(); show(root,'last');}
      });
      p.addEventListener('keydown',function(e){
        var list=items(p), idx=list.indexOf(document.activeElement);
        if(e.key==='ArrowDown'){e.preventDefault(); (list[(idx+1)%list.length]||list[0]).focus();}
        else if(e.key==='ArrowUp'){e.preventDefault(); (list[(idx-1+list.length)%list.length]||list[list.length-1]).focus();}
        else if(e.key==='Home'){e.preventDefault(); list[0].focus();}
        else if(e.key==='End'){e.preventDefault(); list[list.length-1].focus();}
        else if(e.key==='Escape'){e.preventDefault(); hide(root,true);}
        else if(e.key==='Tab'){hide(root,false);}
        else if((e.key==='Enter'||e.key===' ')&&idx>-1){e.preventDefault(); list[idx].click();}
      });
      p.addEventListener('click',function(e){
        var item=e.target.closest(ITEMS); if(!item||item.getAttribute('aria-disabled')==='true') return;
        item.dispatchEvent(new CustomEvent('select',{bubbles:true})); hide(root,true);
      });
    });
  }
  document.addEventListener('click',function(e){ if(open&&!open.contains(e.target)) hide(open,false); });
  window.addEventListener('resize',function(){ if(open) hide(open,false); });
  window.addEventListener('scroll',function(e){ if(open&&!open._popover.contains(e.target)) hide(open,false); },true);
  window.EnvioloMenu={init:init};
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){init();}); else init();
})();
