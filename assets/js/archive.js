(function(){
const root="../../";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function section(id,title,body){return '<section class="archive-section" id="'+id+'"><h2>'+title+'</h2>'+body+'</section>'}
function list(items){return '<ul class="archive-bullets">'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'}
function render(d,key){
 const base='';
 const navIcons={overview:'fa-house',facts:'fa-chart-simple',themes:'fa-lightbulb',highlights:'fa-star',keynotes:'fa-microphone-lines',organizers:'fa-building-columns',proceedings:'fa-book-open'};
 const nav=d.nav.map((n,i)=>'<a href="#'+esc(n[1])+'"'+(i===0?' class="active"':'')+' aria-label="'+esc(n[0])+'" title="'+esc(n[0])+'"><i class="fa-solid '+(navIcons[n[1]]||'fa-circle')+'" aria-hidden="true"></i><span>'+esc(n[0])+'</span></a>').join('');
 const facts=d.facts.map(x=>'<div class="archive-fact"><span>'+esc(x[0])+'</span><strong>'+esc(x[1])+'</strong></div>').join('');
 const topics=d.topics.map(t=>'<article class="archive-card"><h3>'+esc(t.title)+'</h3>'+list(t.items)+'</article>').join('');
 const highlights=list(d.highlights);
 const organizers=d.organizers.map(o=>'<article class="archive-card archive-organizer">'+(o.logo?'<img class="archive-institution-logo" src="'+esc(o.logo)+'" alt="'+esc(o[0])+' logo" loading="lazy">':'')+'<h3>'+esc(o[0])+'</h3><p>'+esc(o[1])+' · '+esc(o[2])+'</p></article>').join('');
 const speakers=(d.speakers||[]).map(s=>'<article class="archive-speaker">'+(s.image?'<img src="'+base+esc(s.image)+'" alt="'+esc(s.name)+'">':'')+'<div class="archive-speaker-content"><h3>'+esc(s.name)+'</h3>'+(s.affiliation?'<div class="archive-affiliation">'+esc(s.affiliation)+'</div>':'')+(s.topic?'<h4 class="archive-talk-title">'+esc(s.topic)+'</h4>':'')+(s.abstract?'<div class="archive-speaker-detail"><h4>Abstract</h4>'+s.abstract.split(/\n\n/).map(p=>'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join('')+'</div>':'')+(s.bio?'<details class="archive-bio"><summary>Speaker biography</summary>'+s.bio.split(/\n\n/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</details>':'')+'</div></article>').join('');
 const p=d.proceedings;
 const proceeding='<div class="archive-proceedings"><img src="'+base+esc(p.image)+'" alt="EIDT proceedings cover"><div><h3>'+esc(p.title)+'</h3><p>'+esc(p.subtitle)+'</p><p><strong>'+esc(p.series)+'</strong></p><p>'+esc(p.editors)+'</p><p>'+esc(p.note)+'</p><a class="archive-button" href="'+esc(p.link)+'" target="_blank" rel="noopener">View Springer proceedings <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div></div>';
 let html='<header class="archive-header"><div class="archive-header-inner"><a class="archive-brand" href="./" aria-label="'+esc(d.shortTitle)+' home"><img src="'+base+esc(d.logo)+'" alt="'+esc(d.shortTitle)+' logo"></a><div class="archive-header-links"><a href="../../index.html">EIDT 2027</a><a href="../../index.html#archive">All editions</a></div></div></header>';
 html+='<section class="archive-hero-copy"><div class="archive-hero-inner"><p class="archive-kicker">'+esc(d.edition)+' · Conference archive</p><h1>'+esc(d.title)+'</h1><p class="archive-subtitle">'+esc(d.dates)+' · '+esc(d.location)+'</p><div class="archive-meta"><span><i class="fa-regular fa-calendar"></i>'+esc(d.dates)+'</span><span><i class="fa-solid fa-location-dot"></i>'+esc(d.location)+'</span><span><i class="fa-solid fa-people-group"></i>'+esc(d.format)+'</span></div></div></section>';
 html+='<div class="archive-layout"><main class="archive-main">';
 html+=section('overview','About the conference',d.intro.map(p=>'<p class="archive-lead">'+esc(p)+'</p>').join(''));
 html+=section('facts','EIDT '+d.year+' at a glance','<div class="archive-facts">'+facts+'</div>');
 html+=section('themes','Research themes','<div class="archive-topic-grid">'+topics+'</div>');
 html+=section('highlights','Conference highlights',highlights);
 if(speakers)html+=section('keynotes','Keynote speakers','<div class="archive-keynote-grid">'+speakers+'</div>');
 html+=section('organizers','Organizing institutions','<div class="archive-card-grid">'+organizers+'</div>');
 html+=section('proceedings','Conference proceedings',proceeding);
 html+='</main><nav class="archive-side-nav" aria-label="On this page"><button class="archive-nav-toggle" type="button" aria-expanded="true" aria-label="Collapse page navigation" title="Collapse navigation"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button><p class="nav-title">On this page</p><div class="archive-nav-links">'+nav+'</div></nav></div>';
 html+='<footer class="archive-footer"><div class="archive-footer-inner"><div><strong>'+esc(d.shortTitle)+'</strong><p>International Conference on Explainable Intelligence in Digital Twins</p><p>Historical conference archive · © '+d.year+'</p><div class="archive-organized"><span>Organized by</span><a href="https://tiis-consortium.org/" target="_blank" rel="noopener noreferrer"><img src="../../assets/images/tiis-mark.svg" alt="TIIS Consortium — Transparent Intelligent Infrastructures and Systems"></a></div></div><div><div class="footer-links"><a href="../../index.html">EIDT 2027</a><a href="../../index.html#archive">Conference archive</a></div><a class="flag-counter" href="https://info.flagcounter.com/P1VI" target="_blank" rel="noopener" aria-label="View website visitor statistics"><img src="https://s01.flagcounter.com/count2/P1VI/bg_FFFFFF/txt_000000/border_CCCCCC/columns_2/maxflags_4/viewers_0/labels_0/pageviews_0/flags_0/percent_0/" alt="Visitor counter"></a></div></div></footer>';
 document.getElementById('archive-app').innerHTML=html;
 const sideNav=document.querySelector('.archive-side-nav'),toggle=sideNav.querySelector('.archive-nav-toggle');
 toggle.addEventListener('click',()=>{const collapsed=sideNav.classList.toggle('is-collapsed');toggle.setAttribute('aria-expanded',String(!collapsed));toggle.setAttribute('aria-label',collapsed?'Expand page navigation':'Collapse page navigation');toggle.title=collapsed?'Expand navigation':'Collapse navigation';toggle.innerHTML='<i class="fa-solid '+(collapsed?'fa-chevron-left':'fa-chevron-right')+'" aria-hidden="true"></i>'});
 const links=[...sideNav.querySelectorAll('.archive-nav-links a')],sections=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+e.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});}}),{rootMargin:'-20% 0px -68% 0px'});sections.forEach(s=>io.observe(s))}
}
document.addEventListener('DOMContentLoaded',function(){
 const key=document.body.dataset.archive;
 const icon=document.createElement('link');icon.rel='stylesheet';icon.href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';document.head.appendChild(icon);
 fetch(root+'data/archive/'+key+'.json').then(r=>{if(!r.ok)throw new Error('Archive data unavailable');return r.json()}).then(d=>render(d,key)).catch(()=>{document.getElementById('archive-app').innerHTML='<main class="archive-loading"><h1>Archive temporarily unavailable</h1><p>Please reload this page later.</p><a href="../../index.html">Return to EIDT 2027</a></main>'});
});
})();