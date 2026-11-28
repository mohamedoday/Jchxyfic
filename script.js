const menuToggle=document.getElementById('menuToggle');
const mobileMenu=document.getElementById('mobileMenu');
menuToggle?.addEventListener('click',()=>mobileMenu.classList.toggle('open'));
mobileMenu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileMenu.classList.remove('open')));

const steps=[
 {label:'STEP 01',title:'Pick your<br><em>stocks.</em>',text:'Your investing strategy, your rules. Choose the companies and ideas that matter to you.',image:'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=85'},
 {label:'STEP 02',title:'Users<br><em>invest.</em>',text:'Bring your community together around a shared point of view and a strategy they can understand.',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85'},
 {label:'STEP 03',title:'Monetize your<br><em>strategy.</em>',text:'Build a creator-led experience around your research, perspective, and ideas.',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85'}
];
const label=document.getElementById('stepLabel'),title=document.getElementById('stepTitle'),copy=document.getElementById('stepText'),backdrop=document.getElementById('storyBackdrop');
const progress=[...document.querySelectorAll('.step-progress span')];
let activeStep=-1;
function setStep(i){
 if(i===activeStep||!steps[i])return;activeStep=i;
 label.textContent=steps[i].label;title.innerHTML=steps[i].title;copy.textContent=steps[i].text;
 backdrop.style.backgroundImage=`url("${steps[i].image}")`;
 progress.forEach((p,n)=>p.classList.toggle('active',n===i));
 document.getElementById('phoneScene').style.transform=i===1?'translateY(-12px) scale(1.04)':i===2?'translateY(10px) scale(.94)':'translateY(0) scale(1)';
}
const triggers=[...document.querySelectorAll('.story-trigger')];
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setStep(Number(e.target.dataset.step))}),{threshold:.35});
triggers.forEach(t=>observer.observe(t));
setStep(0);

const counters=document.querySelectorAll('[data-count]');
const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting||entry.target.dataset.done)return;
 const el=entry.target;el.dataset.done='1';const target=Number(el.dataset.count),suffix=el.dataset.suffix||'';
 const start=performance.now(),duration=1600;
 function tick(now){const p=Math.min((now-start)/duration,1),value=target*(1-Math.pow(1-p,3));el.textContent='$'+value.toFixed(1)+suffix;if(p<1)requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
}),{threshold:.5});
counters.forEach(c=>countObserver.observe(c));

document.querySelectorAll('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{
 if(d.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==d)other.open=false});
}));
