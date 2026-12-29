document.documentElement.classList.add('js');
const spots=JSON.parse(document.getElementById('spot-data').textContent);
const picture=document.getElementById('spot-image');
const setSpot=(index)=>{
  const p=spots[index];if(!p)return;
  picture.src=p.image;picture.alt=p.alt;picture.style.objectPosition=p.position;
  document.getElementById('spot-title').textContent=p.title;
  document.getElementById('spot-meta').textContent=p.format+' · '+p.region+(index===0?' · 2026':' · In development');
  document.getElementById('spot-description').textContent=p.spotlight;
  document.getElementById('spot-deck').href=p.links[0].href;
  document.getElementById('spot-treatment').href=p.links[1].href;
  document.getElementById('spot-caption').textContent=p.title+(index===0?' — film still':' — development imagery');
  document.querySelectorAll('[data-spot]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.spot)===index)));
};
document.querySelectorAll('[data-spot]').forEach(b=>b.addEventListener('click',()=>setSpot(Number(b.dataset.spot))));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  const filter=b.dataset.filter;let n=0;
  document.querySelectorAll('[data-format]').forEach(x=>{x.hidden=filter!=='all'&&filter!==x.dataset.format;if(!x.hidden)n++;});
  document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  document.getElementById('filter-status').textContent=n+(n===1?' film':' films');
}));
