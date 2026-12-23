/* Enviolo sheet (shadcn's Sheet): a panel sliding in from a screen edge, built on <dialog class="sheet">, so focus
   stays inside, Esc closes and focus returns to the opener. No dependencies.
   Open:  <button data-sheet-open="sheet-id">     Close: any [data-sheet-close] inside, or a click on the backdrop. */
(function(){
  document.addEventListener('click',function(e){
    var opener=e.target.closest('[data-sheet-open]');
    if(opener){ var d=document.getElementById(opener.getAttribute('data-sheet-open')); if(d&&!d.open) d.showModal(); return; }
    var closer=e.target.closest('[data-sheet-close]'); if(closer){ var own=closer.closest('dialog.sheet'); if(own) own.close(); return; }
    var t=e.target; /* the backdrop reports the dialog itself, at a point outside its box */
    if(t.matches&&t.matches('dialog.sheet[open]')){ var r=t.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) t.close(); }
  });
})();
