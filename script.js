const toggle=document.getElementById('menuToggle');
const mobile=document.getElementById('mobileNav');
toggle?.addEventListener('click',()=>mobile.classList.toggle('open'));
mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));

const tabs=[...document.querySelectorAll('.menu-tabs button')];
const items=[...document.querySelectorAll('.menu-item')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.toggle('active',t===tab));
  const filter=tab.dataset.filter;
  items.forEach(item=>item.classList.toggle('hidden',filter!=='all'&&item.dataset.category!==filter));
}));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
