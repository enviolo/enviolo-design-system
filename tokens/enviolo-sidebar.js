/* Enviolo sidebar (shadcn's Sidebar): collapse to an icon rail and back. Styled in components.css.
   <button data-sidebar-trigger aria-controls="sidebar-id" aria-expanded="true"> toggles data-state on the sidebar
   and fires "toggle" on it, detail {collapsed}. Remembering the choice is up to the page. */
(function(){
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-sidebar-trigger]'); if(!t) return;
    var side=document.getElementById(t.getAttribute('aria-controls')); if(!side) return;
    var collapsed=side.getAttribute('data-state')!=='collapsed';
    side.setAttribute('data-state',collapsed?'collapsed':'expanded'); t.setAttribute('aria-expanded',String(!collapsed));
    side.dispatchEvent(new CustomEvent('toggle',{detail:{collapsed:collapsed}}));
  });
})();
