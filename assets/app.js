'use strict';

function progress(ids, done, last) {
  const index = Math.max(0, ids.indexOf(last));
  const ordered = [...ids.slice(index), ...ids.slice(0, index)];
  return {
    percent: Math.round(100 * ids.filter(id => done.includes(id)).length / ids.length),
    next: ordered.find(id => !done.includes(id)) ?? null
  };
}

function prefixDistance(term, word) {
  // The last row compares the term with each possible prefix, including adjacent swaps.
  const limit = term.length < 4 ? 0 : term.length < 8 ? 1 : 2;
  if (!limit || word.length < term.length-limit) return Infinity;
  const end = Math.min(word.length,term.length+limit);
  let prev = Array.from({length:end+1},(_,i)=>i), older;
  for (let i=1;i<=term.length;i++) {
    const row = [i];
    for (let j=1;j<=end;j++) {
      row[j] = Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+Number(term[i-1]!==word[j-1]));
      if (i>1 && j>1 && term[i-1]===word[j-2] && term[i-2]===word[j-1]) {
        row[j] = Math.min(row[j],older[j-2]+1);
      }
    }
    older=prev;
    prev=row;
  }
  const distance=Math.min(...prev.slice(term.length-limit));
  return distance<=limit ? distance : Infinity;
}

function smartSearch(entries, query) {
  const tokens = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const terms = tokens(query);
  if (!terms.length || terms.length>12 || terms.some(t=>t.length>48)) return [];
  const hits = [];
  const phrase = query.trim().toLowerCase();
  for (const entry of entries) {
    const name = entry.name.toLowerCase();
    const words = [...new Set(tokens(name+' '+(entry.keywords||'')))];
    const matches = terms.map(term=>{
      const prefix = words.find(w=>w.startsWith(term));
      if (prefix) return {word:prefix, distance:0};
      let best = {distance:Infinity};
      for (const word of words) {
        const distance = prefixDistance(term,word);
        if (distance<best.distance) best={word,distance};
      }
      return best;
    });
    if (matches.some(m=>!m.word)) continue;
    const corrections = matches.map((m,i)=>m.distance ? m.word : terms[i]);
    let index=0;
    const correction = query.replace(/[a-z0-9]+/gi,word=>{
      const i=index++;
      return matches[i].distance ? corrections[i] : word;
    });
    const penalty = matches.reduce((sum,m)=>sum+m.distance*100+Number(!name.includes(m.word))*5,0);
    const rank = penalty+(name===phrase ? 0 : name.startsWith(phrase) ? 1 : 2);
    hits.push({...entry,rank,correction:correction===query ? '' : correction,highlights:corrections});
  }
  return hits.sort((a,b)=>a.rank-b.rank);
}

function learningState(ids, stored) {
  const migrate = id => id==='entrypoints'?'explorer':id==='overlaps'?'planning':id==='skills'?'agentic':id;
  const collect = (list,saved=false) => {
    const mapped=Array.isArray(list) ? list.filter(id=>saved || id!=='skills').map(migrate) : [];
    return ids.filter(id=>mapped.includes(id));
  };
  const last=migrate(stored?.last);
  return { saved:collect(stored?.saved,true), done:collect(stored?.done), last:ids.includes(last)?last:null };
}

function galleryItems(items, query, topic) {
  const pool=items.filter(s=>topic==='all' || s.topic===topic);
  if (!query.trim()) return pool;
  return smartSearch(pool.map(item=>({name:item.slug,keywords:item.summary+' '+item.use,item})),query).map(hit=>hit.item);
}

if (typeof module !== 'undefined') module.exports = { progress, smartSearch, learningState, galleryItems };

function dashboard() {
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const storageKey = 'runbook-learning-v1';

  const ids = RUNBOOK_CONTENT.en.lessons.map(item=>item.id);
  const dialog = $('dialog');
  let stored, lang;
  try {
    lang = localStorage.getItem('runbook-lang');
    stored = JSON.parse(localStorage.getItem(storageKey));
  } catch { /* Storage may be blocked or incomplete. */ }
  const state = {
    lang: lang === 'id' ? 'id' : 'en',
    theme: root.dataset.theme,
    ...learningState(ids,stored)
  };
  let skillQuery='', skillTopic='all';
  let scale = 'all', concept=0, toastTimer;
  const tr = (en, id) => state.lang === 'en' ? en : id;
  const data = () => RUNBOOK_CONTENT[state.lang];
  const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const title = id => data().lessons[ids.indexOf(id)].label;
  const files = () => data().treeNodes.filter(n => n.id);
  const icons = {
    filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2Z',
    folder:'M3 6V4h6l3 3h9v13H3zM3 10h18',
    chevron:'m6 9 6 6 6-6',
    shop:'M4 8h16l1 13H3zM8 10V7a4 4 0 1 1 8 0v3',
    github:'M12 1a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.6 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.4 4.7 18.4 5 18.4 5c.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3.1 0 4.3-2.7 5.3-5.2 5.6.4.4.8 1.1.8 2.2v2.9c0 .4.2.7.8.6A11 11 0 0 0 12 1Z',
    home:'M3 10 12 3l9 7v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2z',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    save:'M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4z',
    search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
    light:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
    dark:'M21 14A9.3 9.3 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
    arrow:'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7 7-7-7 7-7',
    open:'M5 19 19 5M6 5h13v13', close:'M5 5l14 14M5 19 19 5',
    minus:'M5 12h14',
    check:'m4 12 5 5L20 6', copy:'M8 8h12v13H8zM4 16V3h12',
    file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4',
    code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
    layers:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
    star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'
  };
  const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[key]}"/></svg>`;
  const label = text => `aria-label="${esc(text)}" title="${esc(text)}"`;
  function notify(text) {
    clearTimeout(toastTimer);
    $('[role=status]').textContent = text;
    toastTimer = setTimeout(() => $('[role=status]').textContent = '', 2600);
  }
  function persist() {
    try {
      const {lang,theme,...learning} = state;
      localStorage.setItem('runbook-lang',lang);
      localStorage.setItem('runbook-theme',theme);
      localStorage.setItem(storageKey, JSON.stringify(learning));
    }
    catch { notify(tr('Changes only last for this session.','Perubahan hanya berlaku selama sesi ini.')); }
  }
  function theme() {
    root.style.colorScheme = root.dataset.theme = state.theme;
    document.querySelectorAll('[data-theme-mode]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.themeMode === state.theme));
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 860px)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const ease = 'cubic-bezier(.2,.78,.22,1)';
  const animate = (el,frames,ms=260,delay=0) => {
    if (!el?.animate || reduced.matches) return;
    return el.animate(frames,{duration:phone.matches ? ms*.72 : ms,delay,easing:ease,fill:'backwards'});
  };

  // Keep the moving highlight separate from the links and their focus rings.
  let navPos = null;
  function positionNav(wave = false) {
    const current = $('nav [aria-current]');
    const marker = $('nav .indicator');
    if (!current || !marker) return;
    const isDesktop = !phone.matches;
    const bulge = isDesktop && current.hash === '#modules' ? 9 : 0;
    const x = current.offsetLeft + bulge;
    const y = current.offsetTop;
    marker.style.width = current.offsetWidth + 'px';
    marker.style.height = current.offsetHeight + 'px';
    const nextTransform = `translate(${x}px,${y}px)`;
    if (wave && isDesktop && navPos && (navPos.x !== x || navPos.y !== y) && marker.animate && !reduced.matches) {
      const midY = (navPos.y + y) / 2;
      const peakX = current.offsetLeft + 10;
      const midX = (navPos.x === x) ? peakX : Math.max(navPos.x, x) + 2;
      marker.style.transition = 'none';
      marker.style.transform = nextTransform;
      const anim = marker.animate([
        { transform: `translate(${navPos.x}px,${navPos.y}px)` },
        { transform: `translate(${midX}px,${midY}px)`, offset: 0.5 },
        { transform: nextTransform }
      ], { duration: 420, easing: 'cubic-bezier(.22,.79,.23,1.08)' });
      anim.finished.then(() => { marker.style.transition = ''; }, () => { marker.style.transition = ''; });
    } else {
      marker.style.transform = nextTransform;
    }
    navPos = { x, y };
  }
  function selectNav(page) {
    for (const link of document.querySelectorAll('nav a')) {
      if (link.hash === '#'+page) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    positionNav(true);
  }

  // Each snapshot is a complete palette. An interrupted reveal cannot restore an old choice.
  let reveal;
  function chooseTheme(button) {
    if (state.theme===button.dataset.themeMode) return;
    const box = button.getBoundingClientRect();
    const x = box.left+box.width/2, y = box.top+box.height/2;
    state.theme=button.dataset.themeMode;
    persist();
    reveal?.skipTransition();
    if (reduced.matches || !document.startViewTransition) { theme(); return; }
    root.style.setProperty('--origin', x+'px '+y+'px');
    root.style.setProperty('--reach', Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+'px');
    const transition = document.startViewTransition(theme);
    reveal=transition;
    // Skipping a pending capture rejects ready even when the DOM update succeeds.
    transition.ready.catch(()=>{ if (reveal===transition) theme(); });
    const finish=()=>{ if (reveal===transition) reveal=null; };
    transition.finished.then(finish,finish);
  }

  let scrollFrame=0;
  function measureScroll() {
    scrollFrame=0;
    const max=root.scrollHeight-innerHeight;
    const fraction=max>0 ? Math.max(0,Math.min(1,scrollY/max)) : 0;
    root.style.setProperty('--read',fraction);
    root.style.setProperty('--drift',reduced.matches?'0px':(-scrollY*.075 % 24)+'px');
    $('header').classList.toggle('raised',scrollY>24);
    const steps = Array.from(document.querySelectorAll('main [data-step]'));
    if (steps.length) {
      const reached = steps.filter(step=>step.getBoundingClientRect().top<=innerHeight*.43);
      const current = fraction>=.99 ? steps.at(-1) : reached.at(-1) || steps[0];
      for (const step of steps) {
        if (step===current) step.setAttribute('aria-current','step');
        else step.removeAttribute('aria-current');
      }
    }
  }
  function scheduleScroll() {
    if (!scrollFrame) scrollFrame=requestAnimationFrame(measureScroll);
  }
  addEventListener('scroll',scheduleScroll,{passive:true});
  addEventListener('resize',()=>{positionNav();scheduleScroll();});
  if (window.ResizeObserver) new ResizeObserver(scheduleScroll).observe($('main'));
  reduced.addEventListener('change',()=>{
    if (reduced.matches) {
      reveal?.skipTransition();
      document.getAnimations().forEach(a=>a.cancel());
      $('.outgoing')?.remove();
    }
    scheduleScroll();
  });

  // Leave the old frame over the freshly rendered page. Nothing waits on its exit.
  function depart(reverse) {
    $('.outgoing')?.remove();
    const old=$('main').firstElementChild;
    if (!old || reduced.matches || !old.animate) return;
    const rect=old.getBoundingClientRect();
    const cover=document.createElement('div');
    cover.className='outgoing';
    cover.inert=true;
    cover.setAttribute('aria-hidden','true');
    Object.assign(cover.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px'});
    cover.append(old);
    document.body.append(cover);
    const end=reverse?'inset(0 0 0 100%)':'inset(0 100% 0 0)';
    const exit=animate(cover,[
      {clipPath:'inset(0 0 0 0)',opacity:1},
      {clipPath:end,opacity:.75}
    ],260);
    const remove=()=>cover.remove();
    exit.finished.then(remove,remove);
  }
  function arrive(reverse,initial) {
    const main=$('main');
    if (!initial) {
      const offset=(reverse?-1:1)*(phone.matches?12:28);
      animate(main.firstElementChild,[{transform:`translateX(${offset}px)`},{transform:'none'}],360);
    }
    const sections=main.querySelectorAll('.hero,.progress,.lesson,.refs,.repo-links a,.reader>h1,.syllabus');
    sections.forEach((el,i)=>{
      animate(el,[{translate:'0 14px',opacity:.78},{translate:'0 0',opacity:1}],370,Math.min(i,6)*(phone.matches?18:36));
    });
    animate(main.querySelector('.hero img'),[
      {transform:'scale(.89) rotate(-6deg)'},
      {transform:'scale(1.025) rotate(1deg)',offset:.7},
      {transform:'none'}
    ],660);
  }

  // Tilt the illustration only. The link and the bookmark never leave their hit boxes.
  $('main').addEventListener('pointermove',e=>{
    if (!fine.matches || reduced.matches || e.pointerType==='touch') return;
    const card=e.target.closest('.lesson>a,.hero');
    if (!card) return;
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--rx',((.5-(e.clientY-rect.top)/rect.height)*8)+'deg');
    card.style.setProperty('--ry',(((e.clientX-rect.left)/rect.width-.5)*8)+'deg');
  });
  history.scrollRestoration='manual';
  let currentRoute='';
  function remember(link) {
    history.replaceState({top:scrollY,link:link.hash},'');
  }
  function navigate() {
    const route=location.hash.split('/')[0];
    const sameReader=currentRoute===route && route==='#explorer';
    const back=history.state || route==='#home' || (route==='#modules' && ids.includes(currentRoute.slice(1)));
    if (dialog.open) dialog.close();
    reveal?.skipTransition();
    if (!sameReader) depart(Boolean(back));
    render(false);
    if (sameReader) {
      animate($('.reader article'),[{opacity:.72,translate:'0 8px'},{opacity:1,translate:'0 0'}]);
    } else {
      window.scrollTo(0,history.state?.top || 0);
      arrive(Boolean(back),false);
    }
    const restored=Array.from(document.querySelectorAll('main a')).find(a=>a.hash===history.state?.link);
    const selected=sameReader && (matchMedia('(max-width:760px)').matches ? $('main [data-tree]') : $('main .tree [aria-current]'));
    (restored||selected||$('main')).focus({preventScroll:true});
    currentRoute=route;
    scheduleScroll();
  }
  function chromeUI(page) {
    if ($('nav') && root.lang===state.lang) { selectNav(page); return; }
    const links = {home:tr('Home','Beranda'),modules:tr('Modules','Modul'),saved:tr('Saved','Disimpan')};
    const themes = {light:tr('Light','Terang'),dark:tr('Dark','Gelap')};
    root.lang = state.lang;
    $('.skip').textContent = data().skipLink;
    $('.rail').innerHTML = `
      <nav aria-label="${tr('Navigation','Navigasi')}">
        <svg class="rail-shape" aria-hidden="true" viewBox="0 0 78 200" preserveAspectRatio="none">
          <path d="M0 33a33 33 0 0 1 66 0v22c0 21 12 26 12 45s-12 24-12 45v22a33 33 0 0 1-66 0Z"/>
        </svg>
        <svg class="crest" aria-hidden="true" viewBox="0 0 100 16"><path d="M0 16V14C24 14 29 1 50 1S76 14 100 14V16Z"/></svg>
        <span class="indicator" aria-hidden="true"></span>
        ${Object.entries(links).map(([key,text],i) =>
          `<a href="#${key}" ${label(text)} ${key === page ? 'aria-current="page"' : ''}>${icon(['home','grid','save'][i])}</a>`).join('')}
      </nav>
      <div class="external">
        <a href="https://github.com/naufallariff/runbook-skills" target="_blank" rel="noopener" ${label('GitHub')}>${icon('github')}</a>
        <a href="https://agensi.io/creators/naufalarif" target="_blank" rel="noopener" ${label(tr('Agensi.io shop','Toko Agensi.io'))}>${icon('shop')}</a>
      </div>`;
    const hint=tr('Search Runbook','Cari di Runbook');
    $('header').innerHTML = `
      <a href="#home" class="brand"><img src="assets/favicon.svg" alt="" width="48" height="48">Runbook</a>
      <div class="tools">
        <div class="quick-search">
          <button data-search aria-label="${hint}" aria-haspopup="dialog">${icon('search')}</button>
          <input type="search" aria-label="${hint}" placeholder="${hint}" tabindex="-1">
        </div>
        <button data-lang ${label(tr('Switch to Indonesian','Ganti ke bahasa Inggris'))}>${tr('ID','EN')}</button>
        <div class="modes" role="group" aria-label="${tr('Theme','Tema')}">${Object.keys(themes).map(mode =>
          `<button data-theme-mode="${mode}" ${label(themes[mode])}>${icon(mode)}</button>`).join('')}</div>
      </div>`;
    theme();
    positionNav();
    $('.quick-search input').addEventListener('click',()=>search());
  }
  function saveButton(id) {
    return `<button data-save="${id}" ${label(tr('Save','Simpan')+' '+title(id))} aria-pressed="${state.saved.includes(id)}">${icon('save')}</button>`;
  }
  function cards(list) {
    return `<div class="cards">${list.map(id => {
      const index = ids.indexOf(id);
      const complete = state.done.includes(id);
      return `<article class="lesson tint${data().lessons[index].art}">
        <a href="#${id}"><img src="assets/art.svg#art${data().lessons[index].art}" width="132" height="108" alt="">
        <span class="caption">${complete ? icon('check')+tr('Completed','Selesai') : tr('Module','Modul')+' 0'+(index+1)}</span>
        <h3>${title(id)}</h3><span class="circle">${icon('open')}</span></a>${saveButton(id)}
      </article>`;
    }).join('')}</div>`;
  }
  function repoLinks() {
    const items=data().skillsGallery.items;
    return `<section class="repo-links"><div class="row"><h2>${tr('Skills in this repo','Skill di repo ini')}</h2>
      <a href="#skills">${tr('Open gallery','Buka galeri')}${icon('arrow')}</a></div>
      ${items.slice(0,2).map((item,i)=>`<a href="#skills/${item.slug}">
        <span class="tint${i+3}">${icon(i?'check':'layers')}</span>
        <span>${item.slug}<small>${esc(item.summary)}</small></span>${icon('open')}</a>`).join('')}
    </section>`;
  }
  function home() {
    const {next,percent} = progress(ids, state.done, state.last);
    const resume = state.last || state.done.length;
    const heading = !next ? tr('All modules complete!','Semua modul selesai!') :
      resume ? title(next) : tr('Build your first <br><em>AI-ready</em> repo.','Siapkan repo <br>untuk <em>agen AI.</em>');
    const start = next ? Math.min(ids.length-3,ids.indexOf(next)) : 0;
    const action = !next ? tr('Review modules','Tinjau modul') : resume ? tr('Continue learning','Lanjut belajar') : tr('Start learning','Mulai belajar');
    const refs = ['agents-md','prd-md','design-md','skill-md'].map(id => files().find(n=>n.id===id));
    return `<div class="dashboard">
      <section class="hero">
        <img src="assets/art.svg#hero" alt="" width="410" height="340">
        <h1>${heading}</h1>
        <p>${!next ? tr('Revisit your examples whenever you need them.','Buka kembali contoh saat diperlukan.') :
        resume ? tr('Module ','Modul ') + (ids.indexOf(next)+1) + tr(' of ',' dari ')+ids.length+'.' :
        tr('Learn how to organize files and guide your coding agent.','Pelajari cara menata file dan memberi instruksi kepada agen.')}</p>
        <div class="hero-actions"><a class="solid" href="#${next||'modules'}"><span class="wide-action">${action}</span><span class="short-action">${!next?tr('Review','Tinjau'):resume?tr('Continue','Lanjutkan'):tr('Start','Mulai')}</span>${icon('arrow')}</a>
          <a href="#skills">${icon('layers')}${tr('Skill gallery','Galeri skill')}</a></div>
      </section>
      <section class="progress">
        <h2>${tr('Your progress','Progres belajar')}</h2>
        <div class="score"><strong>${percent}%</strong><img src="assets/art.svg#cup" alt="" width="140" height="116"></div>
        <div role="progressbar" aria-label="${tr('Progress','Progres')}" aria-valuenow="${percent}">${ids.map(id=>`<span class="${state.done.includes(id)?'done':''}"></span>`).join('')}</div>
        <p>${state.done.length} ${tr(`of ${ids.length} modules completed`,`dari ${ids.length} modul selesai`)}</p>
      </section>
      <section class="path">
        <div class="row"><h2>${tr('Learning path','Jalur belajar')}</h2><a href="#modules">${tr('View all','Lihat semua')}${icon('arrow')}</a></div>
        ${cards(ids.slice(start,start+3))}
      </section>
      <section class="refs"><h2>${tr('Quick reference','Referensi cepat')}</h2>
        ${refs.map((n,i)=>`<a href="#explorer/${n.id}"><span class="tint${[2,1,0,3][i]}">${icon(['code','file','layers','star'][i])}</span>
        <span>${esc(n.label)}<small>${tr(['Agent instructions','Product requirements','Design guidelines','Reusable workflow'],['Instruksi agen','Kebutuhan produk','Panduan desain','Alur kerja'])[i]}</small></span>${icon('open')}</a>`).join('')}
      </section>
      ${repoLinks()}
    </div>`;
  }
  const list = items => `<ul>${items.map(text=>`<li>${esc(text)}</li>`).join('')}</ul>`;
  const example = (name,code) => `<div class="sample"><div class="row"><strong>${esc(name)}</strong>
    <button data-copy ${label(data().copy+' · '+name)}>${icon('copy')}</button></div><pre><code>${esc(code)}</code></pre></div>`;
  function requirements(t) {
    const stages={all:t.scaleAll,mvp:t.scaleMvp,production:t.scaleProduction,team:t.scaleTeam};
    const status='<span class="row-status" role="img"></span>';
    return `<div class="requirements">
      <div class="matrix-tools">
        <div class="options" role="group" aria-label="${tr('Project scale','Skala proyek')}">
          ${Object.entries(stages).map(([key,name])=>`<button data-scale="${key}" aria-pressed="${key===scale}">${esc(name)}</button>`).join('')}
        </div>
        <output aria-live="polite" id="active-count"></output>
      </div>
      <table class="matrix" aria-label="${esc(t.matrixTitle)}">
        <thead><tr>${t.matrixHeaders.map(text=>`<th scope="col">${esc(text)}</th>`).join('')}</tr></thead>
        <tbody>${t.matrixRows.map((r,i)=>`<tr data-record="${i}" data-tier="${r.tierKey}">
          <th scope="row"><div>${status}${esc(r.file)}</div></th>
          <td>${esc(r.location)}</td><td class="priority">${esc(r.tier)}</td><td>${esc(r.when)}</td>
        </tr>`).join('')}</tbody>
      </table>
      <div class="matrix-list">${t.matrixRows.map((r,i)=>`<details data-record="${i}" data-tier="${r.tierKey}">
        <summary>${status}<span>${esc(r.file)}<small class="priority">${esc(r.tier)}</small></span>${icon('chevron')}</summary>
        <div>${r.location!==r.file?`<small>${esc(r.location)}</small>`:''}<p>${esc(r.when)}</p></div>
      </details>`).join('')}</div>
    </div>`;
  }
  function updateMatrix() {
    const matrix=$('main .requirements');
    if (!matrix) return;
    const rows=data().matrixRows;
    const active=rows.map(row=>scale==='all'||row.scales.includes(scale));
    matrix.querySelectorAll('[data-scale]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.scale===scale));
    for (const row of matrix.querySelectorAll('[data-record]')) {
      const on=active[row.dataset.record];
      row.classList.toggle('outside',!on);
      if (row.matches('tr')) row.setAttribute('aria-disabled',!on);
      const status=row.querySelector('.row-status');
      status.innerHTML=icon(on?'check':'minus');
      status.setAttribute('aria-label',on?tr('In scope','Dipakai'):tr('Out of scope','Tidak dipakai'));
    }
    const count=active.filter(Boolean).length;
    $('#active-count').innerHTML=`<strong>${count} / ${rows.length}</strong> ${tr('in scope','dipakai')}`;
  }
  function comparison(t) {
    const n=t.overlaps[concept];
    return `<div class="verdict">${icon('layers')}<p>${esc(n.verdict)}</p></div>
      <div class="two-sides">${['left','right'].map(side=>`<section>
        <h3>${esc(n[side+'Title'])}</h3><p>${esc(n[side+'Path'])}</p>
        ${list(n[side+'Points'])}</section>`).join('')}</div>`;
  }
  function explorer(t,file) {
    const active=files().find(item=>item.id===file) || files()[0];
    return `<div class="file-browser">
      <div class="directories">
        <button data-tree aria-expanded="false" aria-controls="file-tree">${icon('folder')}${esc(active.label)}${icon('chevron')}</button>
        <div id="file-tree" class="tree">${t.treeNodes.map(node=>node.type==='folder'
          ? `<strong>${icon('folder')}${esc(node.label)}</strong>`
          : `<a href="#explorer/${node.id}" ${node===active?'aria-current="page"':''}>${icon('file')}${esc(node.label)}</a>`).join('')}
        </div>
      </div>
      <article class="file-detail">
        <h2>${esc(active.location)}</h2><p>${esc(active.summary)}</p>
        <dl>${['tier','audience','aliases'].map(key=>`<dt>${esc(t.explorerLabels[key])}</dt><dd>${esc(active[key])}</dd>`).join('')}</dl>
        ${example(active.exampleLabel,active.example)}
      </article>
    </div>`;
  }
  function skillGallery(slug) {
    const item=data().skillsGallery.items.find(s=>s.slug===slug);
    const back=`<a href="#${item?'skills':'home'}">${icon('back')}${item?tr('Skill gallery','Galeri skill'):tr('Home','Beranda')}</a>`;
    if (item) return `<section class="gallery detail">
      ${back}
      <div class="skill-intro tint${item.topic==='review'?0:3}">
        ${icon(item.topic==='review'?'check':'layers')}<h1>${esc(item.slug)}</h1><p>${esc(item.summary)}</p>
      </div>
      <div class="install">
        <div><h2>${tr('When to use it','Kapan digunakan')}</h2><p>${esc(item.use)}</p>
          <a href="https://github.com/naufallariff/runbook-skills/tree/main/${esc(item.path)}" target="_blank" rel="noopener">${tr('View source','Lihat sumber')}${icon('open')}</a>
        </div>
        <div><h2>${tr('Installation','Instalasi')}</h2>
          <p>${tr('Run this command in your project folder.','Jalankan perintah ini di folder proyekmu.')}</p>
          ${example('Skills CLI','npx skills add naufallariff/runbook-skills --skill '+item.slug)}
          <details><summary>${tr('Download via Git','Unduh lewat Git')}</summary>
            ${example('Git','git clone --filter=blob:none --sparse https://github.com/naufallariff/runbook-skills.git\ncd runbook-skills\ngit sparse-checkout set '+item.path)}
          </details>
        </div>
      </div>
    </section>`;
    const topics={all:tr('All skills','Semua skill'),build:tr('UI design','Desain UI'),review:tr('UI review','Evaluasi UI')};
    const hint=tr('Search skills','Cari skill');
    return `<section class="gallery">${back}
      <h1>${tr('Skill gallery','Galeri skill')}</h1>
      <div class="gallery-tools">
        <label class="query">${icon('search')}<input type="search" maxlength="120" aria-label="${hint}" placeholder="${hint}" value="${esc(skillQuery)}"></label>
        <button data-filter aria-expanded="false" aria-controls="topics" ${label(tr('Filter skills','Filter skill'))}>${icon('filter')}</button>
        <div id="topics" hidden>${Object.entries(topics).map(([key,name])=>`<button data-topic="${key}">${name}${icon('check')}</button>`).join('')}</div>
      </div>
      <div class="gallery-count" aria-live="polite"></div>
      <div class="gallery-grid"></div>
    </section>`;
  }

  function refreshGallery() {
    const grid=$('main .gallery-grid');
    if (!grid) return;
    const results=galleryItems(data().skillsGallery.items,skillQuery,skillTopic);
    const filter=$('main [data-filter]');
    filter.classList.toggle('filtered',skillTopic!=='all');
    for (const option of document.querySelectorAll('main [data-topic]')) {
      option.setAttribute('aria-pressed',option.dataset.topic===skillTopic);
    }
    const name=$('main [data-topic][aria-pressed=true]').textContent;
    $('main .gallery-count').textContent=`${name} (${results.length})`;
    grid.innerHTML=results.length ? results.map(s=>{
      const review=s.topic==='review';
      return `<a href="#skills/${esc(s.slug)}">
        <span class="skill-art tint${review?0:3}"><img alt="" src="assets/art.svg#art${review?5:4}" width="148" height="122"></span>
        <h2>${esc(s.slug)}${icon('arrow')}</h2><p>${esc(s.summary)}</p></a>`;
    }).join('') : `<div><p>${tr('No matching skills.','Skill tidak ditemukan.')}</p>
      <button data-reset-skills>${tr('Show all skills','Tampilkan semua skill')}${icon('arrow')}</button></div>`;
  }

  function filterMenu(open){
    const trigger=$('main [data-filter]');
    if (!trigger) return;
    $('main #topics').hidden=!open;
    trigger.setAttribute('aria-expanded',open);
  }
  function management(t,key) {
    const topic=t.agentTopics.find(n=>n.key===key)||t.agentTopics[0];
    const sources={
      architecture:['Agent Skills','https://agentskills.io/specification'],
      orchestration:['Anthropic','https://www.anthropic.com/research/building-effective-agents'],
      memory:['OpenAI','https://developers.openai.com/api/docs/guides/conversation-state'],
      vision:['Google Research','https://research.google/blog/transformers-for-image-recognition-at-scale/']
    };
    const [source,url]=sources[topic.key];
    return `<div class="subtopics">${t.agentTopics.map(n=>`<a href="#agentic/${n.key}" ${n===topic?'aria-current="page"':''}>${esc(n.label)}</a>`).join('')}</div>
      <article class="agent-topic">
        ${topic.optional?`<strong>${tr('Optional reading','Pengetahuan opsional')}</strong>`:''}
        <h2>${esc(topic.title)}</h2>
        <ol>${topic.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>
        ${example(tr('Example prompt','Contoh prompt'),topic.example)}
        <div class="sources"><a href="${url}" target="_blank" rel="noopener">${source}${icon('open')}</a>
          ${topic.key==='vision'?`<a href="https://ai.google.dev/gemini-api/docs/video-understanding" target="_blank" rel="noopener">Gemini Video${icon('open')}</a>`:''}
          ${topic.key==='memory'?`<a href="https://help.openai.com/en/articles/8590148-memory-in-chatgpt" target="_blank" rel="noopener">ChatGPT Memory${icon('open')}</a>`:''}
        </div>
        ${topic.key==='architecture'?`<details><summary>${esc(t.skillsBento.mainTitle)}</summary><p>${esc(t.skillsBento.mainBody)}</p>
          ${list(t.skillsBento.mainList)}${example(t.skillExample.label,t.skillExample.code)}
          <a href="#skills">${tr('Browse skills','Jelajahi skill')}${icon('arrow')}</a></details>`:''}
      </article>`;
  }
  function lessonBody(id, file) {
    const t = data();
    const article = (name, desc, extra='') => `<article><h2>${esc(name)}</h2><p>${esc(desc)}</p>${extra}</article>`;
    switch(id) {
      case 'explorer':
        return explorer(t,file);
      case 'entrypoints':
        return `<div class="entry-pair">${t.entrypointsCards.map((n,i)=>`<article class="tint${i?1:0}">
          <div>${icon(i?'arrow':'file')}<h2>${esc(n.title)}</h2></div>
          <strong>${esc(n.path)}</strong><p>${esc(n.body)}</p>${list(n.points)}
          <a href="#explorer/${i?'claude':'agents'}-md">${tr('View example','Lihat contoh')}${icon('open')}</a>
        </article>`).join('')}</div>`+example(t.agentsExample.label,t.agentsExample.code);
      case 'planning':
        return `<div class="timeline">${t.planningSequence.map((n,i)=>`<article data-step>
          <span class="tint${i}" aria-hidden="true">0${i+1}</span>
          <h2>${esc(n.title)}</h2><p>${esc(n.desc)}</p>
          <a href="#explorer/${['prd','design','spec','progress'][i]}-md">${icon('file')}${esc(n.file)}${icon('open')}</a>
        </article>`).join('')}</div>`+article(t.designLocationBox.title,t.designLocationBox.p1,`<p>${esc(t.designLocationBox.p2)}</p>`);
      case 'overlaps':
        return `<div class="concepts" role="group" aria-label="${esc(t.overlapsTitle)}">
          ${t.overlaps.map((n,i)=>`<button data-concept="${i}" aria-pressed="${concept===i}">${esc(n.label)}</button>`).join('')}
        </div><div class="comparison" aria-live="polite">${comparison(t)}</div>`;
      case 'agentic':
        return management(t,file);
      case 'matrix':
        return requirements(t);
      case 'deploy':
        return `<div class="pipeline">${t.deploySteps.map((n,i)=>`<details name="release" ${i===0?'open':''}>
          <summary><span>${esc(n.num)}</span>${esc(n.title)}${icon('chevron')}</summary>
          <div><p>${esc(n.desc)}</p>${example(n.codeLabel,n.code)}</div>
        </details>`).join('')}</div>`;
    }
  }
  function reader(id,file,route) {
    const sections=id==='explorer' ? [['explorer',tr('Files','File')],['entrypoints',tr('Agent instructions','Instruksi agen')]] :
      id==='planning' ? [['planning',tr('Planning steps','Langkah perencanaan')],['overlaps',tr('Compare concepts','Bandingkan konsep')]] : [];
    const tabs=sections.length?`<div class="subtopics">${sections.map(([path,text])=>
      `<a href="#${path}" ${route===path?'aria-current="page"':''}>${text}</a>`).join('')}</div>`:'';

    const isDone = state.done.includes(id);
    const next = progress(ids, [...state.done,id],id).next;
    const rail = `<aside class="syllabus"><h2>${tr('Learning path','Jalur belajar')}</h2>
      ${ids.map((key,index)=>`<a href="#${key}" ${id===key?'aria-current="page"':''}>
        <img class="tint${data().lessons[index].art}" src="assets/art.svg#art${data().lessons[index].art}" alt="" width="52" height="52">
        ${title(key)}${state.done.includes(key)?`<span aria-label="${tr('Completed','Selesai')}">${icon('check')}</span>`:''}</a>`).join('')}
      </aside>`;
    return `<div class="workspace"><section class="reader"><div class="row"><a href="#modules">${icon('back')}${tr('All modules','Semua modul')}</a>${saveButton(id)}</div>
      <h1>${title(id)}</h1>${tabs}<p>${esc(data()[route+'Desc'])}</p>${lessonBody(route,file)}
      <div class="row actions"><button data-complete="${id}" aria-pressed="${isDone}">${icon('check')}${isDone?tr('Undo completion','Batalkan selesai'):tr('Mark complete','Tandai selesai')}</button>
      <a class="solid" href="#${next||'home'}">${next ? tr('Next module','Modul berikut') : tr('Home','Beranda')}${icon('arrow')}</a></div></section>${rail}</div>`;
  }
  function render(keepDetails=true) {
    const disclosures=keepDetails
      ? Array.from(document.querySelectorAll('main details'),element=>element.open)
      : [];
    const [route,file] = location.hash.slice(1).split('/');
    const id=route==='entrypoints'?'explorer':route==='overlaps'?'planning':route;
    const lesson=ids.includes(id);
    const gallery=route==='skills';
    root.classList.toggle('browsing',gallery);
    const page = lesson ? 'modules' : ['modules','saved'].includes(route) ? route : 'home';
    if (lesson && state.last !== id) { state.last=id; persist(); }
    chromeUI(page);
    const heading = page==='saved' ? tr('Saved modules','Modul tersimpan') : tr('All modules','Semua modul');
    const items = page==='saved' ? state.saved : ids;
    $('main').innerHTML = gallery ? skillGallery(file) : lesson ? reader(id,file,route) : page==='home' ? home() :
      `<section class="library"><h1>${heading}</h1>${items.length ? cards(items) :
        `<p>${tr('Use the bookmark on a module to save it here.','Tekan ikon penanda pada modul untuk menyimpannya di sini.')}</p><a class="solid" href="#modules">${tr('Browse modules','Lihat modul')}${icon('arrow')}</a>`}</section>`;
    document.querySelectorAll('main details').forEach((element,i)=>{
      if (i<disclosures.length) element.open=disclosures[i];
    });
    refreshGallery();
    updateMatrix();
    document.title = (gallery ? $('main h1').textContent : lesson ? title(id) : page==='home' ? tr('Build with AI agents','Belajar bersama agen AI') : heading)+' · Runbook Skills';
    scheduleScroll();
  }
  function switchLanguage(){
    const selector='main :is(h1,h2,h3,p,li,dt,dd,small,.caption,.solid,button,summary,th,td,.syllabus a,.row a),[data-lang]';
    const before=Array.from(document.querySelectorAll(selector),el=>el.textContent);
    const treeOpen=$('main [data-tree]')?.getAttribute('aria-expanded');
    state.lang=tr('id','en');
    persist();
    render();
    if (treeOpen) $('main [data-tree]').setAttribute('aria-expanded',treeOpen);
    $('[data-lang]').focus({preventScroll:true});
    if (reduced.matches) return;
    document.querySelectorAll(selector).forEach((el,i)=>{
      if (el.textContent===before[i]) return;
      const rect=el.getBoundingClientRect();
      if (!rect.height || rect.bottom<0 || rect.top>innerHeight) return;
      animate(el,[{opacity:.55,translate:'0 5px'},{opacity:1,translate:'0 0'}],260,Math.max(0,rect.top*.08));
    });
  }

  function searchEntries(){
    const module=tr('Module','Modul');
    const action=tr('Action','Aksi');
    const mode=state.theme==='dark'?'light':'dark';
    return [
      ...ids.map((path,i)=>({
        path,name:title(path),kind:module,glyph:'grid',art:data().lessons[i].art,description:data()[path+'Desc'],
        keywords:[path,module,i+1,data()[path+'Title'],RUNBOOK_CONTENT.en[path+'Title'],RUNBOOK_CONTENT.id[path+'Title']].join(' ')
      })),
      {path:'skills',name:tr('Skill gallery','Galeri skill'),kind:tr('Page','Halaman'),glyph:'layers',keywords:'skills gallery galeri'},
      ...['entrypoints','overlaps'].map(path=>({path,name:data()[path+'Title'],kind:tr('Topic','Topik'),glyph:'file',description:data()[path+'Desc']})),
      ...data().agentTopics.map(t=>({path:'agentic/'+t.key,name:t.label,kind:tr('Topic','Topik'),glyph:'star',description:t.title,keywords:t.key+' '+t.title})),
      ...data().skillsGallery.items.map(s=>({path:'skills/'+s.slug,name:s.slug,kind:'Skill',
        glyph:'layers',art:4,description:s.summary,keywords:'skill '+s.summary})),
      ...files().map(n=>({path:'explorer/'+n.id,name:n.label,kind:'File',glyph:'file',
        art:0,description:n.summary,keywords:'file '+n.location})),
      ...Array.from(document.querySelectorAll('.rail nav a'),(a,i)=>({
        path:a.hash.slice(1),name:a.title,kind:tr('Page','Halaman'),glyph:['home','grid','save'][i],keywords:a.hash
      })),
      {name:tr('Switch to Indonesian','Ganti ke bahasa Inggris'),keywords:'language bahasa en id',
        kind:action,glyph:'globe',run:switchLanguage},
      {name:mode==='dark'?tr('Dark theme','Tema gelap'):tr('Light theme','Tema terang'),
        keywords:'tema theme '+mode,kind:action,glyph:mode,run:()=>chooseTheme($(`[data-theme-mode="${mode}"]`))}
    ];
  }

  function highlighted(hit) {
    return hit.name.split(/([a-z0-9]+)/i).map(word=>{
      const term=hit.highlights?.find(t=>word.toLowerCase().startsWith(t));
      return term ? `<mark>${esc(word.slice(0,term.length))}</mark>${esc(word.slice(term.length))}` : esc(word);
    }).join('');
  }

  function search(){
    if (dialog.open) return;
    const titleText=tr('Search Runbook','Cari di Runbook');
    const hint=tr('Modules, skills, files or actions','Modul, skill, file, atau aksi');
    dialog.innerHTML=`<div class="row"><h2 id="searchTitle">${titleText}</h2><button data-close ${label(tr('Close','Tutup'))}>${icon('close')}</button></div>
      <div class="query">${icon('search')}<input type="search" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="suggestions" autofocus aria-label="${hint}" autocomplete="off" spellcheck="false" maxlength="120" placeholder="${hint}"></div>
      <div class="search-grid"><div>
        <div class="search-meta" aria-live="polite"></div>
        <div class="results" id="suggestions" role="listbox" aria-label="${tr('Suggestions','Saran')}"></div>
      </div><aside class="preview" aria-hidden="true"></aside></div>`;
    const input=$('dialog input'), menu=$('#suggestions'), meta=$('.search-meta'), preview=$('.preview');
    const entries=searchEntries();
    const byPath=new Map(entries.filter(e=>e.path).map(e=>[e.path,e]));
    const historyKey='runbook-recent-v1';
    let recent=[];
    try {
      const saved=JSON.parse(localStorage.getItem(historyKey));
      if (Array.isArray(saved)) recent=[...new Set(saved.filter(path=>byPath.has(path)))].slice(0,3);
    } catch { /* Browsing without storage still supports search. */ }
    function rememberPath(path,remove=false){
      recent=recent.filter(p=>p!==path);
      if (!remove) recent=[path,...recent].slice(0,3);
      try { localStorage.setItem(historyKey,JSON.stringify(recent)); } catch {}
    }

    let timer, active=-1, rows=[], options=[], showRecent=false;
    function select(index,scroll=true){
      if (!rows.length) return;
      const i=(index+rows.length)%rows.length;
      if (i===active) return;
      const old=options[active];
      old?.setAttribute('aria-selected','false');
      active=i;
      const option=options[i], hit=rows[i];
      option.setAttribute('aria-selected','true');
      input.setAttribute('aria-activedescendant',option.id);
      if (scroll) option.scrollIntoView({block:'nearest'});
      if (old) animate(option.parentElement.querySelector('.selection'),[
        {translate:`0 ${old.parentElement.offsetTop-option.parentElement.offsetTop}px`},{translate:'0 0'}
      ],160);
      const art=hit.art==null ? icon(hit.glyph) : `<img alt="" src="assets/art.svg#art${hit.art}" width="144" height="116">`;
      preview.innerHTML=`<div class="tint${hit.art??3}">${art}</div><small>${hit.kind}</small>
        <h3>${esc(hit.name)}</h3><p>${esc(hit.description||'')}</p>`;
      animate(preview.firstElementChild.firstElementChild,[{transform:'scale(.92) rotate(-4deg)'},{transform:'none'}],200);
    }
    function filter(){
      clearTimeout(timer);
      timer=null;
      const q=input.value.trim();
      showRecent=!q && recent.length>0;
      rows=q ? smartSearch(entries,q) : (showRecent ? recent : ['explorer/agents-md','matrix','skills']).map(p=>byPath.get(p)).filter(Boolean);
      const correction=rows[0]?.correction;
      meta.textContent=!q ? (showRecent ? tr('Recent','Terakhir dibuka') : tr('Suggestions','Saran')) :
        rows.length ? tr(`Results (${rows.length})`,`Hasil (${rows.length})`) : tr('No matches. Try a file or a module.','Belum ada hasil. Coba file atau modul.');
      if (correction) meta.innerHTML=`<button data-correct>${tr('Did you mean','Maksudmu')} <span><strong>${esc(correction)}</strong>?</span></button>`;
      if (!rows.length) meta.innerHTML+=`<div class="retry">${['AGENTS.md',title('planning'),'SKILL.md'].map(name=>`<button data-retry>${esc(name)}</button>`).join('')}</div>`;
      menu.innerHTML=rows.map((hit,i)=>{
        const attrs=`id="result-${i}" role="option" tabindex="-1" aria-selected="false" data-index="${i}"`;
        const body=`${icon(hit.glyph)}<span>${highlighted(hit)}</span><small>${hit.kind}</small>`;
        return `<div class="result-row" role="presentation"><span class="selection"></span>
          ${hit.path ? `<a ${attrs} href="#${esc(hit.path)}">${body}</a>` : `<button ${attrs}>${body}</button>`}
          ${showRecent?`<button data-forget="${i}" ${label(tr('Remove ','Hapus ')+hit.name)}>${icon('close')}</button>`:''}
        </div>`;
      }).join('');
      preview.hidden=!rows.length;
      active=-1;
      options=menu.querySelectorAll('[role=option]');
      input.removeAttribute('aria-activedescendant');
      menu.scrollTop=0;
      select(0,false);
    }
    function remove(i){
      rememberPath(rows[i].path,true);
      filter();
      select(Math.min(i,rows.length-1));
      input.focus();
    }
    menu.onpointermove=e=>{
      const item=e.target.closest('[data-index]');
      if (item && e.pointerType==='mouse') select(Number(item.dataset.index),false);
    };
    menu.onclick=e=>{
      const forget=e.target.closest('[data-forget]');
      if (forget) return remove(Number(forget.dataset.forget));
      const item=e.target.closest('[data-index]');
      if (!item) return;
      const hit=rows[item.dataset.index];
      if (hit.path) rememberPath(hit.path);
      else {dialog.close();hit.run();}
    };
    meta.onclick=e=>{
      const button=e.target.closest('button');
      if (!button) return;
      input.value=button.hasAttribute('data-correct') ? rows[0].correction : button.textContent;
      filter();
      input.focus();
    };
    input.oninput=e=>{
      clearTimeout(timer);
      if (!e.isComposing) timer=setTimeout(filter,160);
    };
    input.oncompositionend=filter;
    input.onkeydown=e=>{
      if (e.isComposing) return;
      if (e.key==='Escape') {e.preventDefault();dialog.close();return;}
      if (e.key==='Delete' && !input.value && showRecent) {
        e.preventDefault();
        remove(active);
        return;
      }
      if (!['ArrowUp','ArrowDown','Enter'].includes(e.key)) return;
      e.preventDefault();
      if (timer) filter();
      if (e.key==='Enter') options[active]?.click();
      else select(active+(e.key==='ArrowDown'?1:-1));
    };
    const inline=$('.quick-search input');
    input.value=inline.value;
    inline.value='';
    $('[data-search]').focus({preventScroll:true});
    dialog.onclose=()=>clearTimeout(timer);
    dialog.showModal();
    input.focus();
    filter();
  }
  function toggle(key,id) {
    const active=state[key].includes(id);
    state[key]=active?state[key].filter(item=>item!==id):[...state[key],id];
    persist();
    render();
    const target=key==='saved'?`[data-save="${id}"]`:'[data-complete]';
    const control=$(target);
    (control||$('main')).focus({preventScroll:true});
    animate(control?.querySelector('.icon'),[{transform:'scale(.65)'},{transform:'scale(1.25)',offset:.55},{transform:'none'}],300);
    notify(key==='saved' ? (active ? tr('Bookmark removed','Penanda dihapus') : tr('Module saved','Modul disimpan')) :
      (active ? tr('Completion undone','Modul belum selesai') : tr('Module completed','Modul selesai')));
  }
  $('main').addEventListener('input',e=>{
    if (e.target.matches('.gallery-tools input')) {
      skillQuery=e.target.value;
      refreshGallery();
    }
  });
  document.addEventListener('focusin',e=>{
    if (!e.target.closest('.gallery-tools')) filterMenu(false);
  });
  document.addEventListener('click',async e=>{
    if (!e.target.closest('#topics,[data-filter]')) filterMenu(false);
    const button=e.target.closest('button');
    if(e.target.closest('.skip')) { e.preventDefault(); $('main').focus(); return; }
    const link=e.target.closest('a[href^="#"]');
    if (link && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      if (link.hash!==location.hash) remember(link);
      else if (link.closest('.tree')) {
        $('main [data-tree]').setAttribute('aria-expanded','false');
        $('main [data-tree]').focus({preventScroll:true});
      } else window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
      if (dialog.open) dialog.close();
    }
    if (e.target===dialog) {
      const r=dialog.getBoundingClientRect();
      if (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
    }
    if(!button)return;
    const d=button.dataset;
    if ('filter' in d) filterMenu(button.getAttribute('aria-expanded')!=='true');
    if (d.topic || 'resetSkills' in d) {
      skillTopic=d.topic||'all';
      if (!d.topic) skillQuery=$('main .gallery-tools input').value='';
      filterMenu(false);
      refreshGallery();
      $(d.topic?'main [data-filter]':'main .gallery-tools input').focus({preventScroll:true});
    }
    if(d.themeMode) chooseTheme(button);
    if('lang' in d) switchLanguage();
    if('search' in d) search();
    if('close' in d) dialog.close();
    if(d.save) toggle('saved',d.save);
    if(d.complete) toggle('done',d.complete);
    if ('tree' in d) button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')!=='true');
    if ('concept' in d) {
      concept=Number(d.concept);
      document.querySelectorAll('main [data-concept]').forEach(el=>el.setAttribute('aria-pressed',el===button));
      $('main .comparison').innerHTML=comparison(data());
      animate($('main .comparison'),[{opacity:.75,translate:'0 8px'},{opacity:1,translate:'0 0'}],240);
    }
    if (d.scale) {scale=d.scale;updateMatrix();}
    if('copy' in d){
      const pre=button.closest('.sample').querySelector('pre');
      try { await navigator.clipboard.writeText(pre.textContent);notify(data().copied); }
      catch {
        const range=document.createRange();
        range.selectNodeContents(pre);
        const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
        notify(tr('Text selected. Copy manually.','Teks terpilih. Salin secara manual.'));
      }
    }
  });
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !dialog.open && $('main #topics:not([hidden])')) {
      filterMenu(false);
      $('main [data-filter]').focus();
    }
    if(!e.isComposing && !e.altKey && !e.shiftKey && (e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){
      e.preventDefault();
      if(dialog.open) dialog.close();
      else search();
    }
  });
  window.addEventListener('hashchange',navigate);
  currentRoute=location.hash.split('/')[0];
  render();
  arrive(false,true);
}

if (typeof document !== 'undefined') dashboard();
