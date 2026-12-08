/* Resume sidebar behavior adapted from Start Bootstrap Resume, MIT. */
document.addEventListener('DOMContentLoaded',()=>{
 const root=document.documentElement;
 const update=()=>{const light=root.dataset.theme==='light';document.querySelectorAll('.theme-toggle').forEach(b=>{b.setAttribute('aria-pressed',String(light));b.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');b.querySelector('.theme-symbol').textContent=light?'☾':'☀';b.querySelector('.theme-label').textContent=light?'Dark mode':'Light mode';});document.querySelector('meta[name="theme-color"]')?.setAttribute('content',light?'#F8FAFC':'#0A192F');};
 update();
 document.querySelectorAll('.theme-toggle').forEach(b=>b.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('rahadul-portfolio-theme',root.dataset.theme);}catch(e){}update();}));
 const toggle=document.querySelector('.navbar-toggler'),panel=document.getElementById('navbarResponsive');
 function close(){panel?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}
 toggle?.addEventListener('click',()=>{const open=panel.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 const links=[...document.querySelectorAll('#sideNav .nav-link')];
 const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 links.forEach(a=>a.addEventListener('click',close));
 function active(){let current=sections[0];const offset=window.innerHeight*.34;for(const s of sections){if(s.getBoundingClientRect().top<=offset)current=s;}if(!current)return;links.forEach(a=>{const yes=a.hash==='#'+current.id;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
 let pending=false;window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{active();pending=false;});}},{passive:true});window.addEventListener('resize',active);active();
 // Optional analytics. No network request before affirmative consent.
 const id='G-PZPL67SBPR',key='portfolio-analytics-consent';let loaded=false,choice=null;
 function get(){try{return localStorage.getItem(key)||choice;}catch(e){return choice;}}
 function set(v){choice=v;try{localStorage.setItem(key,v);}catch(e){}}
 function start(){window['ga-disable-'+id]=false;if(loaded)return;loaded=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer?document.referrer.split(/[?#]/)[0]:''});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);}
 const note=document.getElementById('analytics-note'),accept=document.getElementById('analytics-accept'),decline=document.getElementById('analytics-decline');
 function refresh(){if(!note)return;const v=get();note.textContent=v==='yes'?'Analytics enabled. You may withdraw consent below.':v==='no'?'Analytics declined.':'Optional analytics helps measure visits. Google Analytics uses cookies and receives usage and device information. No meeting form data is collected by this tag.';}
 accept?.addEventListener('click',()=>{set('yes');start();refresh();});decline?.addEventListener('click',()=>{set('no');window['ga-disable-'+id]=true;if(loaded)location.reload();else refresh();});
 if(note&&get()==='yes')start();refresh();
});