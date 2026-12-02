/* Display personalizer: theme.
   Shared by the docs site and the sandboxes. It builds its own menu at the bottom right, keeps the
   choices in localStorage ("enviolo-display"), and sets the theme on <html>. Icons are Tabler only (the ICONS table below).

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
  <button class="btn settings-trigger" data-variant="outline" data-size="icon-sm" id="modeToggle" type="button" aria-label="Switch to dark mode"><svg class="ic" data-icon="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg></button>
  <button class="btn settings-trigger" data-variant="outline" data-size="sm" id="settingsTrigger" aria-haspopup="menu" aria-expanded="false" aria-controls="settingsMenu">
    <svg class="ic" data-icon="sliders" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>Display
    <svg class="ic chev" data-icon="chevron-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>
  </button>
</div>
`);

  var ICONS={
    'chevron-down':'<path d="M6 9l6 6l6 -6"/>',
    sun:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/>',
    moon:'<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/>',
    check:'<path d="M5 12l5 5l10 -10"/>',
    'chevron-up':'<path d="M6 15l6 -6l6 6"/>',
    'chevron-left':'<path d="M15 6l-6 6l6 6"/>',
    more:'<path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    download:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/>',
    share:'<path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1"/><path d="M12 14v-11"/><path d="M9 6l3 -3l3 3"/>',
    search:'<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/>',
    plus:'<path d="M12 5l0 14"/><path d="M5 12l14 0"/>',
    sliders:'<path d="M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/>',
    trash:'<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
    settings:'<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
    copy:'<path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>',
    calendar:'<path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/>',
    filter:'<path d="M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227"/>',
    x:'<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>',
    menu:'<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/>',
    info:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 9h.01"/><path d="M11 12h1v4h1"/>',
    github:'<path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"/>',
    bike:'<path d="M5 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M19 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M12 19l0 -4l-3 -3l5 -4l2 3l3 0"/><path d="M17 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
    helmet:'<path d="M12 4a9 9 0 0 1 5.656 16h-11.312a9 9 0 0 1 5.656 -16z"/><path d="M20 9h-8.8a1 1 0 0 0 -.968 1.246c.507 2 1.596 3.418 3.268 4.254c2 1 4.333 1.5 7 1.5"/>'
  };
  function renderIcons(){
    document.querySelectorAll('svg[data-icon]').forEach(function(el){
      el.innerHTML=ICONS[el.getAttribute('data-icon')]||'';
    });
  }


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
