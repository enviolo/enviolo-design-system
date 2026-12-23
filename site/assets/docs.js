/* Enviolo design system docs: shared shell and behaviour (nav, copy, page behaviour; the Display menu is display.js). Built from the former single-file site. */
(function(){
  var root=document.documentElement;
  /* The Display personalizer lives in display.js (loaded first); the docs pages read its theme and icons */
  var D=window.EnvioloDisplay, isDark=D.isDark;
  /* Ramp values are read from the loaded tokens (tokens/tokens.css), so they live in one place */
  var STEPS=[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950], RAMP_LABELS={dawn:'Dawn',nocturne:'Nocturne'};
  function ramp(name){var cs=getComputedStyle(root);return STEPS.map(function(st){return cs.getPropertyValue('--'+name+'-'+st).trim();});}
  /* ---------- Site shell: nav and toast are built here so every page stays small ---------- */
  var PAGE=document.body.dataset.page||'overview';
  /* The Overview is the repo's root index.html; every other page lives in site/<topic>/.
     Links are relative, so the site works from a folder, a local server or an embedded browser. */
  var IN_DOCS=PAGE!=='overview', DEPTH=PAGE.split('/').length;
  var TO_ROOT=IN_DOCS?new Array(DEPTH+1).join('../'):'';
  var TO_DOCS=IN_DOCS?new Array(DEPTH).join('../'):'site/';
  function homeHref(){return TO_ROOT+'index.html';}
  function href(p){return TO_DOCS+p;} /* p is relative to site/ */
  var TOPICS=[
    {key:'foundations',label:'Foundations',items:[
      {path:'foundations/colour.html',label:'Colour',desc:'Brand ramp, gradients, brand neutrals, status'},
      {path:'foundations/effects.html',label:'Effects',desc:'Blur and shadows'},
      {path:'foundations/icons.html',label:'Icons',desc:'Tabler set, names, sizes, rules'},
      {path:'foundations/layout.html',label:'Layout',desc:'Grid, breakpoints, spacing, radius'},
      {path:'foundations/typography.html',label:'Typography',desc:'Families, roles, scale, weights, rules'}]},
    {key:'components',label:'Components',items:[
      {path:'components/alert.html',label:'Alert',desc:'A callout for an error, warning, confirmation or information'},
      {path:'components/buttons.html',label:'Buttons',desc:'Variants, sizes, states and usage'},
      {path:'components/calendar.html',label:'Calendar',desc:'Single date, range, and month and year selector'},
      {path:'components/card.html',label:'Card',desc:'A bordered card or borderless panel with header, content and footer'},
      {path:'components/dropdown-menu.html',label:'Dropdown menu',desc:'A menu of actions or options opened from a button'},
      {path:'components/item.html',label:'Item',desc:'A row with media, title, description and actions'},
      {path:'components/table.html',label:'Table',desc:'Rows of data with thin dividers, optional footer and caption'}]},
    {key:'patterns',label:'Patterns',items:[
      {path:'patterns/buttons.html',label:'Buttons',desc:'Choosing a variant, in-context examples, rules of thumb'},
      {path:'patterns/hero.html',label:'Hero',desc:'Sunrise backdrop for the page that introduces the product'}]}
  ];
  function pageKey(i){return i.path.replace(/\.html$/,'');}
  var CHEV='<svg class="ic nav-chev" data-icon="chevron-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>';
  var navLinks=TOPICS.map(function(t){
    return '<a class="btn nav-trigger" data-variant="ghost" data-size="sm" href="'+href(t.key+'/index.html')+'" data-nav="'+t.key+'" data-menu="'+t.key+'" aria-expanded="false" aria-controls="navdd-'+t.key+'">'+t.label+CHEV+'</a>';}).join('');
  var navPanels=TOPICS.map(function(t){
    return '<div class="navdd" id="navdd-'+t.key+'" hidden>'+t.items.map(function(i){return '<a href="'+href(i.path)+'" data-sub="'+pageKey(i)+'"><b>'+i.label+'</b>'+(t.key==='components'?'':'<span>'+i.desc+'</span>')+'</a>';}).join('')+'</div>';}).join('');
  var BRAND=`<a class="brandmark" href="{{HOME}}" aria-label="Enviolo Design System, overview"><svg viewBox="0 0 496.06 112.06" fill="currentColor" aria-hidden="true"><path d="M276.93,32.01c-4.39,0-7.98,3.56-7.98,8.02v64.02c0,4.4,3.6,8.02,7.98,8.02s7.98-3.61,7.98-8.02V40.03c-.06-4.46-3.6-8.02-7.98-8.02Z"/><path d="M336.71,32.01c-21.99,0-39.87,17.9-39.87,40.03s17.82,40.03,39.87,40.03,39.87-17.9,39.87-40.03-17.88-40.03-39.87-40.03ZM336.65,96.09c-13.21,0-23.95-10.78-23.95-24.05s10.68-24.05,23.95-24.05,23.95,10.78,23.95,24.05-10.74,24.05-23.95,24.05Z"/><path d="M456.2,32.01c-21.99,0-39.87,17.9-39.87,40.03s17.82,40.03,39.87,40.03,39.87-17.9,39.87-40.03-17.82-40.03-39.87-40.03ZM456.2,96.09c-13.21,0-23.95-10.78-23.95-24.05s10.68-24.05,23.95-24.05,23.95,10.78,23.95,24.05-10.74,24.05-23.95,24.05Z"/><path d="M396.42,0c-4.39,0-7.98,3.56-7.98,8.02v96.03c0,4.4,3.54,8.02,7.98,8.02s7.98-3.61,7.98-8.02V8.02c0-4.4-3.54-8.02-7.98-8.02Z"/><path d="M131.47,32.01c-21.99,0-39.87,17.9-39.87,40.03v32.01c0,4.4,3.6,8.02,7.98,8.02s7.98-3.61,7.98-8.02v-32.01h0c0-13.27,10.68-23.99,23.9-23.99s23.9,10.73,23.95,23.99h0v32.01c0,4.4,3.6,8.02,7.98,8.02s7.98-3.61,7.98-8.02v-32.01c-.11-22.13-17.94-40.03-39.92-40.03Z"/><path d="M252.59,32.86c-3.94-1.98-8.72-.4-10.68,3.56l-24.74,49.68-24.74-49.68c-1.97-3.95-6.75-5.53-10.68-3.56s-5.57,6.77-3.6,10.73l31.88,64.02h0c1.29,2.6,3.99,4.4,7.14,4.4s5.79-1.81,7.14-4.46h0l31.88-64.02c1.91-3.9.34-8.69-3.6-10.67Z"/><path d="M71.52,81.18c-3.77-2.26-8.6-1.02-10.91,2.71-4.1,7.28-11.86,12.19-20.81,12.19-13.21,0-23.95-10.78-23.95-24.05s10.68-24.05,23.95-24.05c8.72,0,16.31,4.69,20.52,11.69l-20.47,12.36h39.87c0-22.07-17.82-40.03-39.87-40.03-22.04,0-39.87,17.9-39.87,40.03s17.82,40.03,39.87,40.03c14.73,0,27.61-8.02,34.53-19.98,2.14-3.84.9-8.69-2.87-10.9Z"/></svg><span>Design System</span></a>`.replace('{{HOME}}',homeHref());
  var INFO_PANEL='<div class="info-panel" id="infoPanel" role="dialog" aria-label="About this site" hidden>'
    +'<h3>About this site</h3>'
    +'<p>Plain HTML, CSS and a little vanilla JavaScript, with no framework and no build step. No component library is loaded. Buttons, inputs and status pills come from <code>tokens/components.css</code>, the same stylesheet websites use; the rest of this site\'s CSS is documentation only.</p>'
    +'<p>Markup is a base class plus attributes (<code>class="btn" data-variant="secondary"</code>), the same split shadcn/ui makes with <code>&lt;Button variant="secondary"&gt;</code>. Colour and radius tokens use <a class="btn" data-variant="link" href="https://ui.shadcn.com/docs/theming" rel="noopener">shadcn/ui</a> naming (<code>--primary</code>, <code>--secondary</code>, <code>--muted</code>, <code>--border</code>), so the same tokens drop into a React shadcn setup or a Figma variables file. The visual style is based on Luma, which brings the pill-shaped controls. Enviolo-specific choices on top: a two-ramp neutral system for light and dark, and the Enviolo colour ramp.</p>'
    +'<p>New components start from <a class="btn" data-variant="link" href="https://basecoatui.com" rel="noopener">Basecoat</a> as a reference, then get ported into our own stylesheet and checked in both modes, so every state follows the same rules.</p>'
    +'</div>';
  var INFO_TOGGLE='<button class="btn settings-trigger" data-variant="outline" data-size="icon-sm" id="infoToggle" type="button" aria-expanded="false" aria-controls="infoPanel" aria-label="About this site" data-tip="About this site"><svg class="ic" data-icon="info-circle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg></button>';
  var MENU_TOGGLE='<button class="btn menu-toggle" data-variant="outline" data-size="icon-sm" id="menuToggle" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Open menu" title="Menu"><svg class="ic" data-icon="menu-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg></button>';
  var mobileMenu='<div class="mobile-menu" id="mobileMenu" hidden>'+TOPICS.map(function(t){return '<p class="mobile-label">'+t.label+'</p>'+t.items.map(function(i){return '<a class="mobile-link" href="'+href(i.path)+'" data-sub="'+pageKey(i)+'">'+i.label+'</a>';}).join('');}).join('')+'</div>';
  var GITHUB_LINK='<a class="btn settings-trigger" data-variant="outline" data-size="icon-sm" href="https://github.com/enviolo/enviolo-design-system" target="_blank" rel="noopener" aria-label="Enviolo design system on GitHub" data-tip="Open GitHub"><svg class="ic" data-icon="brand-github" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg></a>';
  /* Version selector next to the brand: every git tag, newest first, each opening its GitHub release page. Add the new tag here at release (CLAUDE.md). */
  var VERSIONS=[
    ['v0.8.2','2026-12-23'],
    ['v0.8.1','2026-12-23'],
    ['v0.8','2026-12-22'],
    ['v0.7.7','2026-12-10'],
    ['v0.7.6','2026-12-10'],
    ['v0.7.5','2026-12-02'],
    ['v0.7.4','2026-12-02'],
    ['v0.7.3','2026-12-02'],
    ['v0.7.2','2026-12-02'],
    ['v0.7.1','2026-12-02'],
    ['v0.7','2026-12-02'],
    ['v0.6.2','2026-12-01'],
    ['v0.6.1','2026-11-27'],
    ['v0.6','2026-11-27'],
    ['v0.5.1','2026-11-26'],
    ['v0.5','2026-11-25'],
    ['v0.4.1','2026-11-24'],
    ['v0.4','2026-11-24'],
    ['v0.3.12','2026-10-09'],
    ['v0.3.11','2026-10-09'],
    ['v0.3.10','2026-10-09'],
    ['v0.3.9','2026-10-09'],
    ['v0.3.8','2026-10-09'],
    ['v0.3.7','2026-10-09'],
    ['v0.3.6','2026-10-09'],
    ['v0.3.5','2026-10-09'],
    ['v0.3.4','2026-10-09'],
    ['v0.2','2026-10-08']
  ];
  var REPO='https://github.com/enviolo/enviolo-design-system';
  var VERSION_MENU='<div class="dropdown-menu version-menu"><button type="button" class="btn" data-variant="ghost" data-size="sm" id="versionTrigger" aria-haspopup="menu" aria-controls="versionMenu" aria-expanded="false" aria-label="Version '+VERSIONS[0][0]+', list all versions">'+VERSIONS[0][0]+CHEV+'</button>'
    +'<div data-popover aria-hidden="true" data-side="bottom" data-align="start"><div role="menu" id="versionMenu" aria-labelledby="versionTrigger">'
    +VERSIONS.map(function(v,i){return '<a role="menuitem" href="'+REPO+'/releases/tag/'+v[0]+'" target="_blank" rel="noopener"><span>'+v[0]+(i?'':' · latest')+'</span><span class="version-date">'+v[1]+'</span></a>';}).join('')
    +'<hr role="separator"><a role="menuitem" href="'+REPO+'/blob/main/docs/CHANGELOG.md" target="_blank" rel="noopener">Full changelog</a></div></div></div>';
  document.body.insertAdjacentHTML('afterbegin','<header class="topnav"><div class="topnav-inner"><div class="brand-group">'+BRAND+VERSION_MENU+'</div><nav class="mainnav" aria-label="Main">'+navLinks+'</nav>'+MENU_TOGGLE+'</div>'+mobileMenu+navPanels+'</header>');
  /* The menu's behaviour script: most pages don't include it, so load it here (a plain script tag, works from file://). */
  if(window.EnvioloMenu) window.EnvioloMenu.init(document);
  else { var menuScript=document.createElement('script'); menuScript.src=TO_ROOT+'tokens/enviolo-menu.js'; document.head.appendChild(menuScript); }
  /* The "about this site" info toggle lives in the bottom-right settings cluster display.js builds, not the top nav. */
  var modeToggleEl=document.getElementById('modeToggle');
  if(modeToggleEl) modeToggleEl.insertAdjacentHTML('beforebegin',GITHUB_LINK+INFO_TOGGLE+INFO_PANEL);
  document.body.insertAdjacentHTML('beforeend','<div class="toast" id="toast" role="status" hidden></div>');
  var top=PAGE.split('/')[0];
  /* Left sidebar: the pages inside the current topic. Flush to the viewport edge, sticky under the top nav. */
  var topic=TOPICS.filter(function(t){return t.key===top;})[0];
  var topicList=document.querySelector('[data-topic-grid]');
  if(topicList){
    var listTopic=TOPICS.filter(function(t){return t.key===topicList.dataset.topicGrid;})[0];
    topicList.innerHTML=listTopic.items.map(function(i){return '<li><a class="ghost-card" href="'+href(i.path)+'"><b>'+i.label+'</b><span>'+i.desc+'</span></a></li>';}).join('');
  }
  if(IN_DOCS&&topic){
    document.body.classList.add('has-sidenav');
    var sidenavHTML='<nav class="sidenav" aria-label="'+topic.label+' pages"><p class="sidenav-label">'+topic.label+'</p><ul class="sidenav-list">'+topic.items.map(function(i){
      return '<li><a href="'+href(i.path)+'" data-sub="'+pageKey(i)+'"'+(pageKey(i)===PAGE?' aria-current="page"':'')+'>'+i.label+'</a></li>';
    }).join('')+'</ul>'+'</nav>';
    document.querySelector('.topnav').insertAdjacentHTML('afterend',sidenavHTML);
  }
  /* ---------- Code blocks: copy icon top right; long example snippets show 2 lines, then a centred outlined "See code" button ---------- */
  [].slice.call(document.querySelectorAll('pre.code-block')).forEach(function(pre,n){
    var wrap=document.createElement('div'); wrap.className='code-wrap';
    pre.parentNode.insertBefore(wrap,pre); wrap.appendChild(pre);
    var copy=document.createElement('button'); copy.type='button'; copy.className='btn code-copy'; copy.setAttribute('data-variant','ghost'); copy.setAttribute('data-size','icon-sm'); copy.setAttribute('aria-label','Copy code'); copy.title='Copy code';
    copy.innerHTML='<svg class="ic" data-icon="copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>';
    wrap.appendChild(copy);
    if(window.EnvioloIcons) window.EnvioloIcons.render(copy);
    copy.addEventListener('click',function(){ var c=pre.textContent; writeClipboard(c,function(){showToast('Copied code');},function(){showToast('Copy failed');}); });
    if(!wrap.parentNode.classList.contains('example')||pre.textContent.split('\n').length<=8) return; /* short snippets stay open */
    if(!pre.id) pre.id='code-'+n+'-'+Math.random().toString(36).slice(2,7);
    var bar=document.createElement('div'); bar.className='code-toggle';
    bar.innerHTML='<button type="button" class="btn" data-variant="outline" data-size="sm" aria-expanded="false" aria-controls="'+pre.id+'">See code</button>';
    var b=bar.firstChild; pre.setAttribute('data-collapsed',''); wrap.parentNode.insertBefore(bar,wrap.nextSibling);
    b.addEventListener('click',function(){ var open=pre.hasAttribute('data-collapsed'); if(open) pre.removeAttribute('data-collapsed'); else pre.setAttribute('data-collapsed',''); b.setAttribute('aria-expanded',String(open)); b.textContent=open?'Hide code':'See code'; });
  });
  /* ---------- "On this page": a right-hand table of contents built from the page's headings ---------- */
  (function(){
    if(!IN_DOCS||topicList||!document.body.classList.contains('has-sidenav')) return;
    var heads=[].slice.call(document.querySelectorAll('.view section > .section-head > h2, .view section section > .section-head > h3, .view section > h3'));
    if(heads.length<2) return;
    var used={};
    var items=heads.map(function(h){
      var c=h.cloneNode(true); [].forEach.call(c.querySelectorAll('.badge,small'),function(x){x.remove();});
      var label=c.textContent.replace(/\s+/g,' ').trim();
      if(!h.id){
        var base=label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section', id=base, n=2;
        while(used[id]||document.getElementById(id)) id=base+'-'+(n++);
        h.id=id;
      }
      used[h.id]=1;
      return {el:h,id:h.id,label:label,level:h.tagName==='H3'?3:2};
    });
    var aside=document.createElement('aside'); aside.className='toc'; aside.setAttribute('aria-label','On this page');
    var ul=document.createElement('ul'); aside.appendChild(ul);
    var links=items.map(function(it){
      var li=document.createElement('li'), a=document.createElement('a');
      li.className='toc-l'+it.level; a.href='#'+it.id; a.textContent=it.label; li.appendChild(a); ul.appendChild(li); return a;
    });
    document.querySelector('main').insertAdjacentElement('afterend',aside);
    document.body.classList.add('has-toc');
    var ticking=false;
    function spy(){
      ticking=false;
      var y=(parseInt(getComputedStyle(root).getPropertyValue('--topnav-h'),10)||56)+32, cur=0;
      items.forEach(function(it,i){ if(it.el.getBoundingClientRect().top<=y) cur=i; });
      if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2) cur=items.length-1;
      links.forEach(function(a,i){ a.classList.toggle('is-active',i===cur); if(i===cur) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
    }
    function queue(){ if(!ticking){ ticking=true; requestAnimationFrame(spy); } }
    window.addEventListener('scroll',queue,{passive:true}); window.addEventListener('resize',queue); spy();
  })();
  function setTopnavH(){ document.documentElement.style.setProperty('--topnav-h',document.querySelector('.topnav').offsetHeight+'px'); }
  setTopnavH(); window.addEventListener('resize',setTopnavH);
  (function(){
    document.querySelectorAll('.mainnav [data-nav]').forEach(function(a){ if(a.dataset.nav===top) a.setAttribute('aria-current','page'); });
    document.querySelectorAll('.navdd a').forEach(function(a){ if(a.dataset.sub===PAGE) a.setAttribute('aria-current','page'); });
    document.querySelectorAll('.mobile-menu a').forEach(function(a){ if(a.dataset.sub===PAGE) a.setAttribute('aria-current','page'); });
  })();
  D.renderIcons(); /* the nav chevrons were just added */
  /* ---------- Mobile menu: the topic links, behind a menu button under 640px ---------- */
  (function(){
    var toggle=document.getElementById('menuToggle'), panel=document.getElementById('mobileMenu');
    if(!toggle) return;
    function set(open){ panel.hidden=!open; toggle.setAttribute('aria-expanded',String(open)); toggle.setAttribute('aria-label',open?'Close menu':'Open menu'); setTopnavH(); }
    toggle.addEventListener('click',function(){ set(panel.hidden); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!panel.hidden){ set(false); toggle.focus(); } });
  })();
  /* ---------- Info panel: "About this site", a dropdown off the i icon in the bottom-right settings cluster ---------- */
  (function(){
    var toggle=document.getElementById('infoToggle'), panel=document.getElementById('infoPanel');
    if(!toggle) return;
    function show(){ panel.hidden=false; toggle.setAttribute('aria-expanded','true'); }
    function hide(focusBack){ panel.hidden=true; toggle.setAttribute('aria-expanded','false'); if(focusBack) toggle.focus(); }
    toggle.addEventListener('click',function(){ panel.hidden?show():hide(false); });
    toggle.addEventListener('keydown',function(e){ if(e.key==='Escape') hide(true); });
    panel.addEventListener('keydown',function(e){ if(e.key==='Escape') hide(true); });
    document.addEventListener('click',function(e){ if(!panel.hidden&&!e.target.closest('#infoToggle')&&!e.target.closest('#infoPanel')) hide(false); });
  })();
  document.querySelectorAll('.seg').forEach(function(g){
    g.addEventListener('click',function(ev){
      var b=ev.target.closest('button'); if(!b) return;
      g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});
      b.setAttribute('aria-pressed','true');
    });
  });

  document.addEventListener('click',function(e){var a=e.target.closest('a[href="#"]'); if(a) e.preventDefault();});

  /* ---------- Docs: live bits ---------- */
  /* Which neutral steps components use, per mode. Mirrors tokens.css; labels are short, tokens are the full list. */
  function markNeutrals(){
    var mode=isDark()?'dark':'light';
    var ROLES={
      light:{50:[[],'--primary-foreground'],100:[['Muted','Accent'],'--muted, --secondary, --accent'],200:[['Border'],'--border, --input, --secondary-hover'],500:[['Muted text'],'--muted-foreground'],800:[['Primary hover'],'--primary-hover'],900:[[],'--secondary-foreground'],950:[['Text','Primary'],'--foreground, --primary']},
      dark:{50:[['Text','Primary'],'--foreground, --primary, --secondary-foreground'],200:[['Primary hover'],'--primary-hover'],400:[['Muted text'],'--muted-foreground'],700:[['Secondary hover'],'--secondary-hover'],800:[['Border','Accent'],'--border, --input, --secondary, --accent'],900:[['Card','Muted'],'--card, --muted, --popover, --primary-foreground'],950:[['Background'],'--background']}
    }[mode];
    [['neutralLight','light'],['neutralDark','dark']].forEach(function(r){
      var row=document.getElementById(r[0]); if(!row) return;
      [].slice.call(row.querySelectorAll('button')).forEach(function(b){
        if(!b.dataset.baseTitle){b.dataset.baseTitle=b.title;b.dataset.baseLabel=b.getAttribute('aria-label');}
        var step=parseInt(b.dataset.baseTitle,10), role=r[1]===mode?ROLES[step]:null;
        b.classList.toggle('used',!!role);
        b.innerHTML=role?role[0].map(function(t){return '<span>'+t+'</span>';}).join(''):'';
        b.style.color='';
        if(role){var hx=toHex(b), rr=parseInt(hx.substr(1,2),16), gg=parseInt(hx.substr(3,2),16), bb=parseInt(hx.substr(5,2),16); b.style.color=(0.299*rr+0.587*gg+0.114*bb)>150?'#1c1917':'#FFFFFF';}
        b.title=b.dataset.baseTitle+(role?' · '+role[1]:'');
        b.setAttribute('aria-label',b.dataset.baseLabel+(role?', used for '+role[1]+' in '+mode+' mode':''));
      });
    });
    var key=document.getElementById('neutralKey');
    if(key){
      key.innerHTML='Labelled for <b>'+mode+' mode</b>, the steps components use: '+Object.keys(ROLES).map(function(k){return '<b>'+k+'</b> <code>'+ROLES[k][1].split(', ').join('</code> <code>')+'</code>';}).join(' · ')+(mode==='light'?' · <code>--background</code> is white by default.':'.')+' Labels follow the Display theme.';
    }
  }
  /* Which brand ramp steps carry the chart series and the focus ring, per mode. Mirrors tokens.css (--chart-1…5, --ring defaults). */
  function markBrand(){
    var mode=isDark()?'dark':'light';
    var ROLES={
      light:{100:[['Chart 1'],'--chart-1'],200:[['Chart 2'],'--chart-2'],300:[['Ring'],'--ring'],400:[['Chart 3'],'--chart-3'],600:[['Chart 4'],'--chart-4'],900:[['Chart 5'],'--chart-5']},
      dark:{50:[['Chart 1'],'--chart-1'],100:[['Chart 2'],'--chart-2'],200:[['Chart 3','Ring'],'--chart-3, --ring'],400:[['Chart 4'],'--chart-4'],600:[['Chart 5'],'--chart-5']}
    }[mode];
    [].slice.call(document.querySelectorAll('.ramp .swatch-btn')).forEach(function(b){
      var chip=b.querySelector('.chip'); if(!chip) return;
      if(!b.dataset.step){b.dataset.step=chip.textContent.trim();b.dataset.baseLabel=b.getAttribute('aria-label');}
      var step=parseInt(b.dataset.step,10), role=ROLES[step];
      b.classList.toggle('used',!!role);
      chip.innerHTML=(role?'<span class="roles">'+role[0].map(function(t){return '<span>'+t+'</span>';}).join('')+'</span>':'')+'<span class="step">'+b.dataset.step+'</span>';
      b.title=role?b.dataset.step+' \u00b7 '+role[1]:'';
      b.setAttribute('aria-label',b.dataset.baseLabel+(role?', used for '+role[1]+' in '+mode+' mode':''));
    });
    var key=document.getElementById('brandKey');
    if(key) key.innerHTML='Labelled for <b>'+mode+' mode</b>, the steps the charts and the focus ring use: '+Object.keys(ROLES).map(function(k){return '<b>'+k+'</b> <code>'+ROLES[k][1].split(', ').join('</code> <code>')+'</code>';}).join(' \u00b7 ')+'. They follow the Display theme.';
  }
  /* Semantic token cards: show the mapping for the current mode only */
  function markTokens(){
    var mode=isDark()?'dark':'light';
    [].forEach.call(document.querySelectorAll('.token span[data-light]'),function(s){s.textContent=s.getAttribute('data-'+mode);});
  }
  function markStatus(){
    var mode=isDark()?'dark':'light', m=mode==='dark'?{bg:950,text:300,border:900}:{bg:50,text:700,border:200}; /* --{status}-bg / -text / -border steps, design.md 3.3 */
    document.querySelectorAll('.status-block .neutral-row button').forEach(function(b){
      if(!b.dataset.base) b.dataset.base=b.getAttribute('aria-label');
      var step=parseInt(b.title,10), roles=[['Bg',m.bg,'background'],['Text',m.text,'text'],['Border',m.border,'border']].filter(function(r){return r[1]===step;}), role=roles.length;
      b.classList.toggle('used',!!role);
      b.innerHTML=roles.map(function(r){return '<span>'+r[0]+'</span>';}).join('');
      b.style.color='';
      if(role){var hx=toHex(b), r=parseInt(hx.substr(1,2),16), g=parseInt(hx.substr(3,2),16), bl=parseInt(hx.substr(5,2),16); b.style.color=(0.299*r+0.587*g+0.114*bl)>150?'#1c1917':'#FFFFFF';}
      b.setAttribute('aria-label',b.dataset.base+(role?', '+roles.map(function(r){return r[2];}).join(' and ')+' colour in '+mode+' mode':''));
    });
    var key=document.getElementById('statusKey');
    if(key) key.innerHTML='Outlined for <b>'+mode+' mode</b>: <b>Bg</b> is step '+m.bg+' (<code>--{status}-bg</code>), <b>Text</b> is step '+m.text+' (<code>--{status}-text</code>), <b>Border</b> is step '+m.border+' (<code>--{status}-border</code>, used by Alert). They follow the Display theme.';
  }
  function renderDocs(){
    function row(id,titleId,key,mode){
      var el=document.getElementById(id); if(!el) return;
      el.innerHTML=ramp(key).map(function(v,i){return '<button type="button" data-copy-color style="background:'+v+'" title="'+STEPS[i]+' · '+v+' · select to copy hex" aria-label="Copy '+RAMP_LABELS[key]+' '+STEPS[i]+' hex"></button>';}).join('');
      document.getElementById(titleId).innerHTML=mode+' <small>'+RAMP_LABELS[key]+'</small>';
    }
    row('neutralLight','nl-title','dawn','Light mode');
    row('neutralDark','nd-title','nocturne','Dark mode');
    markStatus();
    markNeutrals();
    markBrand();
    markTokens();
  }

  D.onChange(renderDocs);

  var toast=document.getElementById('toast'), toastT;
  function showToast(msg){toast.textContent=msg;toast.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){toast.hidden=true;},1600);}
  function toHex(el){
    try{
      var c=getComputedStyle(el).backgroundColor, x=document.createElement('canvas').getContext('2d');
      x.fillStyle='#000'; x.fillStyle=c; x.fillRect(0,0,1,1);
      var d=x.getImageData(0,0,1,1).data;
      return '#'+[0,1,2].map(function(i){return ('0'+d[i].toString(16)).slice(-2);}).join('').toUpperCase();
    }catch(e){return getComputedStyle(el).backgroundColor;}
  }
  var TYPE_PROPS=['font-family','font-size','font-weight','line-height','letter-spacing'];
  function copyValue(b){
    if(b.hasAttribute('data-copy-color')) return toHex(b.querySelector('i')||b);
    if(b.hasAttribute('data-copy-style')){
      var st=b.closest('.scale-row').querySelector('.sample').style;
      return TYPE_PROPS.filter(function(k){return st.getPropertyValue(k);}).map(function(k){return k+': '+st.getPropertyValue(k)+';';}).join('\n');
    }
    if(b.hasAttribute('data-copy-font')){
      var v=getComputedStyle(root).getPropertyValue(b.dataset.copyFont).trim();
      return 'font-family: '+v+';';
    }
    return b.dataset.copy||b.dataset.copyCss;
  }
  function writeClipboard(v,done,fail){
    function fallback(){
      try{var t=document.createElement('textarea');t.value=v;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();var ok=document.execCommand('copy');document.body.removeChild(t);ok?done():fail();}catch(e){fail();}
    }
    try{ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done,fallback); else fallback(); }catch(e){fallback();}
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-copy],[data-copy-color],[data-copy-css],[data-copy-style],[data-copy-font]'); if(!b) return;
    var v=copyValue(b); if(!v) return;
    var label=v.length>34||v.indexOf('\n')>-1?(b.dataset.copyLabel||'CSS'):v;
    writeClipboard(v,function(){showToast('Copied '+label);},function(){showToast('Copy failed');});
  });

  var bpName=document.getElementById('bpName'), bpWidth=document.getElementById('bpWidth'), bpSpec=document.getElementById('bpSpec');
  function bp(){if(!bpName) return; var w=window.innerWidth;var b=w<600?['Mobile',4,16,16]:(w<880?['Tablet',8,20,24]:['Desktop',12,24,24]);bpName.textContent=b[0];bpWidth.textContent=w+'px';bpSpec.textContent=b[1]+' columns · '+b[2]+'px gutter · '+b[3]+'px margin';}
  window.addEventListener('resize',bp); bp();

  var ovBtn=document.getElementById('overlayToggle'), ov=document.getElementById('gridOverlay');
  if(ovBtn) ovBtn.addEventListener('click',function(){var on=ovBtn.getAttribute('aria-pressed')!=='true';ovBtn.setAttribute('aria-pressed',String(on));ov.hidden=!on;ovBtn.textContent=on?'Hide grid overlay':'Show grid overlay';});

  /* ---------- Top nav dropdowns ---------- */
  var topnav=document.querySelector('.topnav'), navTriggers=[].slice.call(document.querySelectorAll('.nav-trigger')), openDD=null, ddTimer;
  function ddPanel(t){return document.getElementById('navdd-'+t.dataset.menu);}
  function placeDD(t,p){
    var tr=t.getBoundingClientRect(), nr=topnav.getBoundingClientRect();
    p.style.top=(tr.bottom-nr.top+6)+'px';
    var w=Math.min(280,window.innerWidth-16), left=Math.min(tr.left,window.innerWidth-w-8);
    p.style.left=Math.max(8,left)-nr.left+'px';
  }
  function showDD(t,focus){
    clearTimeout(ddTimer);
    if(openDD&&openDD!==t) hideDD(false);
    var p=ddPanel(t); placeDD(t,p); p.hidden=false; t.setAttribute('aria-expanded','true'); openDD=t;
    if(focus){var f=p.querySelector('a'); if(f) f.focus();}
  }
  function hideDD(focusBack){
    if(!openDD) return; var t=openDD; ddPanel(t).hidden=true; t.setAttribute('aria-expanded','false'); openDD=null;
    if(focusBack) t.focus();
  }
  var canHover=window.matchMedia('(hover:hover) and (pointer:fine)');
  navTriggers.forEach(function(t){
    var p=ddPanel(t);
    t.addEventListener('click',function(){ hideDD(false); });
    t.addEventListener('keydown',function(e){ if(e.key==='ArrowDown'){e.preventDefault();showDD(t,true);} else if(e.key==='Escape'){hideDD(true);} });
    [t,p].forEach(function(el){
      el.addEventListener('mouseenter',function(){ if(canHover.matches) showDD(t,false); });
      el.addEventListener('mouseleave',function(){ if(canHover.matches){clearTimeout(ddTimer);ddTimer=setTimeout(function(){if(openDD===t)hideDD(false);},160);} });
    });
    p.addEventListener('keydown',function(e){
      var links=[].slice.call(p.querySelectorAll('a')), i=links.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();links[(i+1)%links.length].focus();}
      else if(e.key==='ArrowUp'){e.preventDefault();links[(i-1+links.length)%links.length].focus();}
      else if(e.key==='Escape'){e.preventDefault();hideDD(true);}
      else if(e.key==='Tab'){hideDD(false);}
    });
    p.addEventListener('click',function(e){ if(e.target.closest('a')) hideDD(false); });
  });
  document.addEventListener('click',function(e){ if(openDD&&!e.target.closest('.nav-trigger')&&!e.target.closest('.navdd')) hideDD(false); });
  window.addEventListener('resize',function(){ if(openDD) placeDD(openDD,ddPanel(openDD)); });
})();
