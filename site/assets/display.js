/* Display personalizer: theme.
   Shared by the docs site and the sandboxes. It builds its own menu at the bottom right, keeps the
   choices in localStorage ("enviolo-display"), and sets the theme on <html>. Icons come from tokens/icons.js (load it before this file).

   Pages react to changes with: EnvioloDisplay.onChange(function () { ... })   (also runs once now) */
(function(){
  var root=document.documentElement;
  var hooks=[];
  function runHooks(){hooks.forEach(function(h){h();});}

  document.body.insertAdjacentHTML('beforeend',`
<div class="settings" id="settings">
  <div class="menu" id="settingsMenu" role="menu" aria-label="Display settings" hidden>
    <div class="menu-label" id="lbl-theme">Theme</div>
    <div role="group" aria-labelledby="lbl-theme">
      <button class="menu-item" role="menuitemradio" aria-checked="false" data-group="theme" data-value="system"><svg class="ic check" data-icon="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg><span>Match system</span><span class="def">Default</span></button>
      <button class="menu-item" role="menuitemradio" aria-checked="false" data-group="theme" data-value="light"><svg class="ic check" data-icon="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg><span>Light</span></button>
      <button class="menu-item" role="menuitemradio" aria-checked="false" data-group="theme" data-value="dark"><svg class="ic check" data-icon="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg><span>Dark</span></button>
    </div>
  </div>
  <button class="btn settings-trigger" data-variant="outline" data-size="icon" id="modeToggle" type="button" aria-label="Switch to dark mode"><svg class="ic" data-icon="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg></button>
  <button class="btn settings-trigger" data-variant="outline" id="settingsTrigger" aria-haspopup="menu" aria-expanded="false" aria-controls="settingsMenu">
    <svg data-inline="start" class="ic" data-icon="adjustments-horizontal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>Display
    <svg data-inline="end" class="ic chev" data-icon="chevron-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>
  </button>
</div>
`);

  function renderIcons(){ if(window.EnvioloIcons) window.EnvioloIcons.render(); } /* icons live in tokens/icons.js */


  var state={theme:'system'};
  try{var saved=JSON.parse(localStorage.getItem('enviolo-display')||'{}'); if(saved.theme) state.theme=saved.theme; }catch(e){}
  var settings=document.getElementById('settings');
  var trigger=document.getElementById('settingsTrigger'), menu=document.getElementById('settingsMenu');
  var radios=[].slice.call(menu.querySelectorAll('.menu-item[data-group]'));

  function iconSvg(n,c){return '<svg class="'+(c||'ic')+'" data-icon="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>';}

  var modeToggle=document.getElementById('modeToggle');
  var darkMQ=window.matchMedia('(prefers-color-scheme: dark)');
  function isDark(){return state.theme==='dark'||(state.theme==='system'&&darkMQ.matches);}
  function syncModeToggle(){
    var d=isDark(), label=d?'Switch to light mode':'Switch to dark mode';
    modeToggle.querySelector('svg').setAttribute('data-icon',d?'sun':'moon');
    modeToggle.setAttribute('aria-label',label);
  }
  modeToggle.addEventListener('click',function(){state.theme=isDark()?'light':'dark';apply();});
  if(darkMQ.addEventListener) darkMQ.addEventListener('change',function(){if(state.theme==='system'){root.classList.toggle('dark',isDark());syncModeToggle();renderIcons();runHooks();}});
  function apply(){
    if(state.theme==='system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme',state.theme);
    root.classList.toggle('dark',isDark()); /* sandboxes use the .dark class (tokens.css) */
    radios.forEach(function(i){i.setAttribute('aria-checked',String(state[i.dataset.group]===i.dataset.value));});
    syncModeToggle();
    runHooks();
    renderIcons();
    try{localStorage.setItem('enviolo-display',JSON.stringify(state));}catch(e){}
  }

  function open(){menu.hidden=false;trigger.setAttribute('aria-expanded','true');(menu.querySelector('[aria-checked="true"]')||radios[0]).focus();}
  function close(focus){menu.hidden=true;trigger.setAttribute('aria-expanded','false');if(focus)trigger.focus();}

  trigger.addEventListener('click',function(){menu.hidden?open():close(false);});
  radios.forEach(function(i){i.addEventListener('click',function(){state[i.dataset.group]=i.dataset.value;apply();});});
  function navKeys(container,e,onLeft,onRight){
    var list=[].slice.call(container.querySelectorAll('.menu-item')).filter(function(x){return x.offsetParent!==null;});
    var idx=list.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();list[(idx+1)%list.length].focus();}
    else if(e.key==='ArrowUp'){e.preventDefault();list[(idx-1+list.length)%list.length].focus();}
    else if(e.key==='Home'){e.preventDefault();list[0].focus();}
    else if(e.key==='End'){e.preventDefault();list[list.length-1].focus();}
    else if(e.key==='ArrowLeft'&&onLeft){e.preventDefault();onLeft();}
    else if(e.key==='ArrowRight'&&onRight){e.preventDefault();onRight();}
  }
  menu.addEventListener('keydown',function(e){
    if(e.key==='Escape'){close(true);return;}
    if(e.key==='Tab'){close(false);return;}
    navKeys(menu,e,null,null);
  });
  document.addEventListener('click',function(e){if(!menu.hidden&&e.composedPath().indexOf(settings)===-1)close(false);});
  apply();

  window.EnvioloDisplay={state:state,isDark:isDark,renderIcons:renderIcons,
    onChange:function(fn){hooks.push(fn);fn();}};
})();
