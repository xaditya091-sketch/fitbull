/* NAVIGATION */
function gp(n){
  document.querySelectorAll('.pg').forEach(p=>p.classList.remove('act'));
  const pg=document.getElementById('pg-'+n);
  if(pg){pg.classList.add('act');window.scrollTo({top:0,behavior:'smooth'});}
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('act'));
  const nl=document.getElementById('nl-'+n);
  if(nl)nl.classList.add('act');
  closeMob();
  setTimeout(()=>{initRv();if(n==='home'||n==='about')runCtrs();},120);
}
/* PRODUCT DATABASE — real FitBulls/Premier Rubbers catalog */
const PRODUCTS={
  1:{cat:'Dumbbells',name:'FitBulls Bouncer Dumbbell',price:'₹1,499',img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80&fit=crop&sat=-100&con=30',
    gallery:['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=80&fit=crop&sat=-100&con=30'],
    weights:['5 kg','10 kg','15 kg'],
    overview:'A pair of unisex vinyl dumbbells ideal for women and beginners. Superior quality cast iron topped with a smooth vinyl coating provides an anti-slip grip and prevents damage to the floor. Ergonomic and compact design makes it a great product for home workout — easy to carry and clean, can be used while travelling.',
    specs:[['Material','Cast Iron + Vinyl Coating'],['Available Weights','1kg – 25kg pairs'],['Grip','Anti-slip, ergonomic'],['Finish','Smooth vinyl coating'],['Use','Home & Commercial Gym'],['Max User Weight','180 kg (machine-rated)']]},
  2:{cat:'Weight Plates',name:'7 Hole Weight Lifting Plate',price:'₹85/kg',img:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80&fit=crop&sat=-100&con=30',
    gallery:['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80&fit=crop&sat=-100&con=30'],
    weights:['1.25 kg','2.5 kg','5 kg','10 kg'],
    overview:'A 7 Hole Weight Lifting Plate is a flat, heavy object used in combination with barbells or dumbbells to produce a bar with a desired total weight for physical exercise. Rubber-coated construction protects flooring and reduces noise during racking and unracking.',
    specs:[['Material','Cast Iron + Rubber Coating'],['Hole Pattern','7 Hole design'],['Bore Diameter','50mm Olympic standard'],['Finish','Rubber coated, low odor'],['Use','Commercial & Home Gym'],['Max User Weight','180 kg (machine-rated)']]},
  3:{cat:'Rigs & Racks',name:'Rogue Series Power Rack',price:'₹38,500',img:'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=700&q=80&fit=crop&sat=-100&con=30',
    gallery:['https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1576678927484-cc907957088c?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=200&q=80&fit=crop&sat=-100&con=30'],
    weights:['Standard','Heavy Duty','Commercial'],
    overview:'The Rogue Series Power Rack is built for serious strength training — squats, bench press, pull-ups and more. Heavy-gauge steel construction with a powder-coated finish ensures durability for years of commercial or home gym use.',
    specs:[['Frame','11-gauge steel, powder coated'],['Footprint','48" x 48" base'],['Height','Adjustable, up to 7ft'],['Attachments','Pull-up bar, J-cups, safety arms included'],['Use','Commercial & Home Gym'],['Max User Weight','180 kg (machine-rated)']]},
  4:{cat:'Dumbbells',name:'Hexagon Rubber Dumbbell',price:'₹110/kg',img:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80&fit=crop&sat=-100&con=30',
    gallery:['https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=200&q=80&fit=crop&sat=-100&con=30'],
    weights:['2 kg','5 kg','10 kg','15 kg'],
    overview:'FitBulls Hexagon Rubber Dumbbells feature a hex-shaped head that prevents rolling on the floor — perfect for commercial gyms and home setups alike. The rubber coating protects flooring and equipment while offering a secure, sweat-resistant grip.',
    specs:[['Material','Cast Iron + Rubber Coating'],['Shape','Hexagonal (anti-roll)'],['Handle','Knurled steel, chrome finish'],['Finish','Rubber coated'],['Use','Commercial & Home Gym'],['Max User Weight','180 kg (machine-rated)']]},
  5:{cat:'Benches',name:'Flat / Incline Bench',price:'₹7,800',img:'https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=700&q=80&fit=crop&sat=-100&con=30',
    gallery:['https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=200&q=80&fit=crop&sat=-100&con=30'],
    weights:['Standard','Heavy Duty'],
    overview:'A heavy-duty, multi-position Flat/Incline Bench built on a robust steel frame. Adjustable backrest allows flat, incline and decline positions for chest, shoulder and core training. High-density foam padding with durable upholstery for long-lasting comfort.',
    specs:[['Frame','Heavy-gauge steel'],['Positions','Flat, Incline, Decline'],['Padding','High-density foam'],['Upholstery','Tear-resistant vinyl'],['Use','Commercial & Home Gym'],['Max User Weight','180 kg (machine-rated)']]},
  6:{cat:'Cardio',name:'Commercial Spin Bike',price:'₹24,900',img:'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=700&q=80&fit=crop&sat=-100&con=30',
    gallery:['https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=200&q=80&fit=crop&sat=-100&con=30','https://images.unsplash.com/photo-1570829460005-c840387bb1ca?w=200&q=80&fit=crop&sat=-100&con=30'],
    weights:['Standard','Pro Edition'],
    overview:'A commercial-grade Spin Bike engineered for high-intensity cardio training. Heavy flywheel delivers smooth, consistent resistance while the adjustable seat and handlebars accommodate riders of all sizes. Built for daily use in professional gym settings.',
    specs:[['Flywheel','18kg, belt-driven'],['Resistance','Adjustable friction brake'],['Seat','4-way adjustable'],['Display','LCD with speed, distance, calories'],['Use','Commercial & Home Gym'],['Max User Weight','180 kg (machine-rated)']]}
};

/* Thumbnail gallery state — kept in sync with the product currently shown */
let currentGallery=PRODUCTS[1].gallery;

/* PRODUCT NAVIGATION — populates detail page dynamically */
function gpd(id){
  const p=PRODUCTS[id]||PRODUCTS[1];
  gp('product-detail');
  document.getElementById('pdCat').textContent=p.cat;
  document.getElementById('pdName').textContent=p.name;
  document.getElementById('pdPrice').textContent=p.price;
  document.getElementById('pdmi').src=p.img;
  document.getElementById('pdmi').alt=p.name;
  document.getElementById('pdAddBtn').setAttribute('onclick',`ac('${p.name}')`);
  document.getElementById('pdStickyPrice').textContent=p.price;
  document.getElementById('pdStickyBtn').setAttribute('onclick',`ac('${p.name}')`);
  /* Thumbnail gallery — rebuilt per product so images always match */
  currentGallery=p.gallery;
  const thumbWrap=document.getElementById('pdThumbs');
  thumbWrap.innerHTML=currentGallery.map((src,i)=>`<div class="pd-th${i===0?' act':''}" onclick="pdt(${i},this)" tabindex="0"><img src="${src}" alt="${p.name} view ${i+1}"></div>`).join('');
  /* Weight buttons */
  const wWrap=document.getElementById('pdWeights');
  wWrap.innerHTML=p.weights.map((w,i)=>`<button class="wb${i===1?' act':''}" onclick="sw2(this)">${w}</button>`).join('');
  /* Overview tab */
  document.querySelector('#pt-ov').textContent=p.overview;
  /* Specs table */
  const specsTable=document.getElementById('pdSpecsTable');
  specsTable.innerHTML=p.specs.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('');
  /* Reset to overview tab */
  document.querySelectorAll('.pt').forEach((b,i)=>{b.classList.toggle('act',i===0);b.setAttribute('aria-selected',i===0?'true':'false');});
  document.querySelectorAll('.ptc').forEach((c,i)=>c.classList.toggle('act',i===0));
}

/* MOBILE MENU */
const hbgBtn=document.getElementById('hbg'),mob=document.getElementById('mobMenu');
hbgBtn.addEventListener('click',()=>{
  const o=mob.classList.toggle('open');
  hbgBtn.classList.toggle('open',o);
  hbgBtn.setAttribute('aria-expanded',String(o));
});
function closeMob(){mob.classList.remove('open');hbgBtn.classList.remove('open');hbgBtn.setAttribute('aria-expanded','false');}

/* SCROLL */
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('nav');
  nav.classList.toggle('on',scrollY>60);
  document.getElementById('sp').style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';
  document.getElementById('btt').classList.toggle('vis',scrollY>400);
});
document.getElementById('btt').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* HERO BG */
setTimeout(()=>{const b=document.getElementById('hbg2');if(b)b.classList.add('rdy');},100);
window.addEventListener('scroll',()=>{
  const b=document.getElementById('hbg2');
  if(b&&scrollY<innerHeight)b.style.transform=`scale(1) translateY(${scrollY*.28}px)`;
});

/* REVEAL */
function initRv(){
  const els=document.querySelectorAll('.rv:not(.vis)');
  const ob=new IntersectionObserver((en)=>{en.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('vis'),i*65);ob.unobserve(e.target);}});},{threshold:.1,rootMargin:'0px 0px -35px 0px'});
  els.forEach(el=>ob.observe(el));
}
initRv();

/* COUNTERS */
let cRan=false;
function runCtrs(){
  if(cRan)return;cRan=true;
  document.querySelectorAll('.counter').forEach(el=>{
    const t=parseInt(el.getAttribute('data-t'));
    let c=0,dur=1350,step=t/(dur/16);
    const iv=setInterval(()=>{c=Math.min(c+step,t);el.textContent=Math.floor(c).toLocaleString();if(c>=t)clearInterval(iv);},16);
  });
}
const hero=document.getElementById('hero');
if(hero)new IntersectionObserver(en=>{if(en[0].isIntersecting)runCtrs();},{threshold:.3}).observe(hero);

/* CAROUSEL — full-width, always fits */
let ci=0,cAuto;
function getTrack(){return document.getElementById('ttrack');}
function moveC(d){
  const tr=getTrack();if(!tr)return;
  const total=tr.querySelectorAll('.tc').length;
  ci=(ci+d+total)%total;
  applyC();
}
function goC(i){ci=i;applyC();}
function applyC(){
  const tr=getTrack();if(!tr)return;
  tr.style.transform='translateX(-'+(ci*100)+'%)';
  document.querySelectorAll('.cdot2').forEach((d,i)=>d.classList.toggle('act',i===ci));
}
function startAuto(){
  clearInterval(cAuto);
  cAuto=setInterval(()=>{
    const tr=getTrack();if(!tr)return;
    const total=tr.querySelectorAll('.tc').length;
    ci=(ci+1)%total;applyC();
  },5000);
}
startAuto();
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(cAuto);else startAuto();});
/* Pause on hover */
const ttrackEl=document.getElementById('ttrack');
if(ttrackEl){
  ttrackEl.addEventListener('mouseenter',()=>clearInterval(cAuto));
  ttrackEl.addEventListener('mouseleave',()=>startAuto());
}
/* Touch/swipe support */
(function(){
  const wrap=document.querySelector('.t-track-w');
  if(!wrap)return;
  let sx=0;
  wrap.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
  wrap.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-sx;
    if(Math.abs(dx)>40){moveC(dx<0?1:-1);}
    startAuto();
  },{passive:true});
})();

/* GALLERY — driven by the currently loaded product's images */
function pdt(i,el){
  document.getElementById('pdmi').src=currentGallery[i];
  document.querySelectorAll('.pd-th').forEach((t,j)=>t.classList.toggle('act',j===i));
}

/* WEIGHT */
function sw2(btn){document.querySelectorAll('.wb').forEach(b=>{b.classList.remove('act');b.setAttribute('aria-pressed','false')});btn.classList.add('act');btn.setAttribute('aria-pressed','true');}

/* TABS */
function pttab(btn,id){document.querySelectorAll('.pt').forEach(b=>{b.classList.remove('act');b.setAttribute('aria-selected','false')});document.querySelectorAll('.ptc').forEach(c=>c.classList.remove('act'));btn.classList.add('act');btn.setAttribute('aria-selected','true');document.getElementById(id).classList.add('act');}

/* FAQ */
function tfaq(btn){const it=btn.closest('.faq-it');const op=it.classList.toggle('op');btn.setAttribute('aria-expanded',String(op));}

/* TOAST */
let tTimer;
function st(ic,title,sub){
  document.getElementById('tic').textContent=ic;
  document.getElementById('tt').textContent=title;
  document.getElementById('ts').textContent=sub||'';
  const t=document.getElementById('toast');
  t.classList.add('sh');
  clearTimeout(tTimer);
  tTimer=setTimeout(()=>t.classList.remove('sh'),3200);
}

/* CART / WISHLIST */
function ac(n){st('🛒','Added to Cart!',n+' is ready for checkout.');}
function wl(n){st('♥','Saved!',n+' added to your wishlist.');}

/* BUNDLE */
const bd={rack:{sel:true,p:38500,n:'Rogue Series Power Rack'},bar:{sel:true,p:4200,n:'Weight Lifting Rod'},plates:{sel:false,p:8500,n:'7 Hole Weight Plate Set'},dumbs:{sel:false,p:6000,n:'FitBulls Bouncer Dumbbell Pair'},bench:{sel:false,p:7800,n:'Flat/Incline Bench'},mat:{sel:false,p:1800,n:'Rubber Gym Flooring'}};
function tbi(k,p,n){bd[k].sel=!bd[k].sel;document.getElementById('bi-'+k).classList.toggle('sel',bd[k].sel);rBundle();}
function inr(n){return '₹'+Number(n).toLocaleString('en-IN');}
function rBundle(){
  const sel=Object.values(bd).filter(i=>i.sel);
  const sub=sel.reduce((s,i)=>s+i.p,0);
  const disc=sel.length>=3?Math.round(sub*.12):0;
  const tot=sub-disc;
  document.getElementById('blines').innerHTML=sel.length?sel.map(i=>`<div class="b-line"><span class="bl-n">${i.n}</span><span class="bl-v">${inr(i.p)}</span></div>`).join(''):'<div style="padding:.85rem 0;color:var(--muted);font-size:.86rem">Select items to build your gym</div>';
  document.getElementById('btotval').textContent=inr(tot);
  const dr=document.getElementById('bdiscrow');dr.style.display=disc>0?'flex':'none';
  document.getElementById('bdiscval').textContent='-'+inr(disc);
  document.getElementById('btip').textContent=sel.length>=3?`You're saving ${inr(disc)} with the bundle deal!`:sel.length>0?`Add ${3-sel.length} more item${3-sel.length===1?'':'s'} to unlock 12% off`:'';
}
rBundle();
function abundle(){const sel=Object.values(bd).filter(i=>i.sel);if(!sel.length){st('⚠️','Nothing Selected','Pick at least one item.');return;}st('🛒','Bundle Added!',`${sel.length} items added to cart.`);}

/* FORMS */
function hnl(e){e.preventDefault();st('🎉','Subscribed!','Welcome to the FitBulls herd.');e.target.reset();}
function hct(e){e.preventDefault();st('✉️','Message Sent!','We\'ll reply within 24 hours.');e.target.reset();}