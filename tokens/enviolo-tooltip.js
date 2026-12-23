/* Enviolo tooltip (shadcn's Tooltip): shows the text of data-tooltip on hover and keyboard focus. Styled in components.css.
   No dependencies, and it covers elements added later. data-side="top" (default) | "right" | "bottom" | "left".
   Esc hides. The element needs its own accessible name: the tooltip is a visual hint, linked with aria-describedby.
   Inside an expanded .sidebar the label is already visible, so no tooltip is shown. */
(function(){
  var tip=null, owner=null;
  function hide(){ if(!tip) return; tip.remove(); tip=null; if(owner) owner.removeAttribute('aria-describedby'); owner=null; }
  function show(el){
    if(el===owner) return; hide();
    var side=el.closest('.sidebar'); if(side&&side.getAttribute('data-state')!=='collapsed') return;
    tip=document.createElement('div'); tip.className='tooltip'; tip.id='enviolo-tooltip'; tip.setAttribute('role','tooltip'); tip.textContent=el.getAttribute('data-tooltip');
    (el.closest('dialog')||document.body).appendChild(tip); owner=el; el.setAttribute('aria-describedby',tip.id);
    var r=el.getBoundingClientRect(), w=tip.offsetWidth, h=tip.offsetHeight, g=6, s=el.getAttribute('data-side')||'top';
    var top=s==='bottom'?r.bottom+g:s==='top'?r.top-g-h:r.top+(r.height-h)/2;
    var left=s==='right'?r.right+g:s==='left'?r.left-g-w:r.left+(r.width-w)/2;
    if(s==='top'&&top<4) top=r.bottom+g;
    tip.style.top=top+'px'; tip.style.left=Math.max(4,Math.min(left,document.documentElement.clientWidth-w-4))+'px';
  }
  function target(e){ return e.target.closest?e.target.closest('[data-tooltip]'):null; }
  document.addEventListener('mouseover',function(e){ var el=target(e); if(el) show(el); else hide(); });
  document.addEventListener('focusin',function(e){ var el=target(e); if(el&&el.matches(':focus-visible')) show(el); });
  document.addEventListener('focusout',hide);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') hide(); });
  document.addEventListener('click',hide);
  window.addEventListener('scroll',hide,true);
})();
