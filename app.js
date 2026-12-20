// Scroll reveal with stagger
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

// Editorial collage mouse parallax (desktop, motion-safe)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover:hover)').matches) {
  const hero = document.querySelector('.hero'), zone = document.getElementById('collage');
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    zone.style.setProperty('--px', (x * -12) + 'px');
    zone.style.setProperty('--py', (y * -10) + 'px');
  });
  hero.addEventListener('mouseleave', () => { zone.style.setProperty('--px','0px'); zone.style.setProperty('--py','0px'); });
}

// Enquiry form -> WhatsApp / email with prefilled text
function enquiryText() {
  const name = document.getElementById('f-name').value.trim();
  const need = document.getElementById('f-need').value;
  const budget = document.getElementById('f-budget').value.trim();
  const msg = document.getElementById('f-msg').value.trim();
  let lines = ['Hi Rithish, I saw your portfolio.'];
  if (name) lines.push('My name is ' + name + '.');
  lines.push('I need: ' + need);
  if (budget) lines.push('My budget: ' + budget);
  if (msg) lines.push('Details: ' + msg);
  return lines.join('\n');
}
document.getElementById('enquiry').addEventListener('submit', function (e) {
  e.preventDefault();
  window.open('https://wa.me/918072392551?text=' + encodeURIComponent(enquiryText()), '_blank');
});
document.getElementById('send-mail').addEventListener('click', function () {
  const subject = 'Portfolio enquiry — ' + document.getElementById('f-need').value;
  window.location.href = 'mailto:vkrithish25@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(enquiryText());
});

// Scroll progress
const prog=document.getElementById('progress');
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
// Count-up stats
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
    const end=parseFloat(e.target.dataset.count),dec=parseInt(e.target.dataset.dec||0),t0=performance.now();
    const tick=t=>{const k=Math.min((t-t0)/1200,1);e.target.textContent=(end*(1-Math.pow(1-k,3))).toFixed(dec);if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);setTimeout(()=>e.target.textContent=end.toFixed(dec),1500)}),{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
}

// Nav glass on scroll + active section
const navEl=document.querySelector('nav');
addEventListener('scroll',()=>navEl.classList.toggle('scrolled',scrollY>24),{passive:true});
const secIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}}),{rootMargin:'-38% 0px -55% 0px'});
['work','services','skills','contact'].forEach(id=>{const el=document.getElementById(id);if(el)secIO.observe(el)});
// Rotating role word
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const words=['Full Stack Developer','AI Engineer','Product Builder'];let wi=0;const rw=document.getElementById('role-word');
  setInterval(()=>{rw.classList.add('out');setTimeout(()=>{wi=(wi+1)%words.length;rw.textContent=words[wi];rw.classList.remove('out')},360)},2800);
}
// Project card tilt (desktop)
if(matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(1100px) rotateX(${y*-3.5}deg) rotateY(${x*3.5}deg) translateY(-7px)`});
    card.addEventListener('mouseleave',()=>card.style.transform='');
  });
}
// Budget chips
document.querySelectorAll('.budget-chips button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.budget-chips button').forEach(x=>x.classList.remove('sel'));
  b.classList.add('sel');document.getElementById('f-budget').value=b.textContent;}));
// Sticky mobile bar: show after hero, hide at contact/footer
(function(){
  const bar=document.getElementById('sticky-bar');let pastHero=false,atEnd=false;
  const upd=()=>{bar.classList.toggle('show',pastHero&&!atEnd);document.querySelector('.chatbot').classList.toggle('dock-show',pastHero&&!atEnd)};
  new IntersectionObserver(es=>es.forEach(e=>{pastHero=!e.isIntersecting&&e.boundingClientRect.top<0;upd()}),{threshold:0}).observe(document.querySelector('.hero'));
  const endState=new Map();const endIO=new IntersectionObserver(es=>{es.forEach(e=>endState.set(e.target,e.isIntersecting));atEnd=[...endState.values()].some(Boolean);upd()},{threshold:.12});
  endIO.observe(document.getElementById('contact'));endIO.observe(document.querySelector('footer'));
})();
// FAQ aria-expanded sync
document.querySelectorAll('.faq-list details').forEach(d=>{
  const sm=d.querySelector('summary');sm.setAttribute('aria-expanded','false');
  d.addEventListener('toggle',()=>sm.setAttribute('aria-expanded',String(d.open)));
});
;
// ===== round 4 additions =====
(function(){
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const toastEl=document.getElementById('toast');let toastT;
function toast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('show'),2600)}

// Project filter
const grid=document.getElementById('work-grid');
document.querySelectorAll('.filter-chip').forEach(chip=>chip.addEventListener('click',()=>{
  document.querySelectorAll('.filter-chip').forEach(c=>{c.classList.remove('sel');c.setAttribute('aria-pressed','false')});
  chip.classList.add('sel');chip.setAttribute('aria-pressed','true');
  const f=chip.dataset.filter;grid.classList.toggle('filtered',f!=='all');
  grid.querySelectorAll('.card').forEach(card=>{
    const show=f==='all'||card.dataset.cat===f;
    card.classList.toggle('hide',!show);
    if(show){card.classList.add('in');card.classList.remove('pop');void card.offsetWidth;if(!reduced)card.classList.add('pop')}
  });
}));

// Copy email / share
document.getElementById('copy-email').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText('vkrithish25@gmail.com');toast('Email copied — vkrithish25@gmail.com')}
  catch(e){const ta=document.createElement('textarea');ta.value='vkrithish25@gmail.com';document.body.appendChild(ta);ta.select();
    try{document.execCommand('copy');toast('Email copied — vkrithish25@gmail.com')}catch(_){toast('Email: vkrithish25@gmail.com')}ta.remove()}
});
document.getElementById('share-site').addEventListener('click',async()=>{
  const data={title:'Rithish Krishna A — Full Stack Developer + AI Engineer',text:'Premium websites, AI chatbots and tutoring — 6 live products, clear prices.',url:'https://portfolio-premium-v2-pheonix17.vercel.app/'};
  if(navigator.share){try{await navigator.share(data)}catch(e){}}
  else{try{await navigator.clipboard.writeText(data.url);toast('Link copied — share it anywhere')}catch(e){toast(data.url)}}
});

// Back to top + nav dots
const topBtn=document.getElementById('to-top-btn');
addEventListener('scroll',()=>topBtn.classList.toggle('show',scrollY>1200),{passive:true});
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
const dotIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  document.querySelectorAll('.nav-dots a').forEach(a=>a.classList.toggle('active',a.dataset.sec===e.target.id))}}),{rootMargin:'-38% 0px -55% 0px'});
['about','work','services','skills','contact'].forEach(id=>{const el=document.getElementById(id);if(el)dotIO.observe(el)});

// Cursor ambient glow + magnetic CTAs (desktop, motion-safe)
if(matchMedia('(hover:hover)').matches&&!reduced){
  const glow=document.getElementById('cursor-glow');let gx=-600,gy=-600,cx=-600,cy=-600;
  addEventListener('mousemove',e=>{gx=e.clientX;gy=e.clientY},{passive:true});
  (function loop(){cx+=(gx-cx)*.08;cy+=(gy-cy)*.08;glow.style.left=cx+'px';glow.style.top=cy+'px';requestAnimationFrame(loop)})();
  document.querySelectorAll('.hero-cta .btn,nav .btn-amber').forEach(btn=>{
    btn.addEventListener('mousemove',e=>{const r=btn.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      btn.style.transform=`translate(${x*10}px,${y*7-2}px) scale(1.02)`});
    btn.addEventListener('mouseleave',()=>btn.style.transform='');
  });
}

// AI demo chatbot (rule-based, real site facts only)
const launcher=document.getElementById('chat-launcher'),panel=document.getElementById('chat-panel'),
      msgs=document.getElementById('chat-msgs'),form=document.getElementById('chat-form'),
      input=document.getElementById('chat-input');
let greeted=false;
function addMsg(text,who){const d=document.createElement('div');d.className='msg '+who;d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function botSay(text){
  const t=addMsg('','bot typing');t.innerHTML='<i></i><i></i><i></i>';
  setTimeout(()=>{t.remove();addMsg(text,'bot')},reduced?60:650);
}
const ANSWERS=[
 [/price|cost|charge|rate|how much|fees|budget/, 'Here are my starting prices, shown up front:\n• Premium website — ₹6,999+\n• Google Business Profile — ₹499 (combo with WhatsApp Catalogue ₹999)\n• AI chatbot / RAG MVP — ₹7,999+\n• React / Next.js bug fixes — ₹1,499+\n• Coding tutoring — ₹299/hour, first demo free\nYour exact quote is fixed before work starts.'],
 [/website|site|landing|business page/, 'I build premium, mobile-first websites for small businesses with a WhatsApp enquiry button — starting ₹6,999, delivered in 5–7 days. 50% advance, balance at launch, and you see a live preview before final payment. Domain/hosting extra at actuals, told upfront.'],
 [/google|maps|profile|catalogue|catalog/, 'Google Business Profile setup is ₹499 — profile, verification help, photos, hours and services, done in 2–3 days. Best value: Google + WhatsApp Catalogue combo at ₹999, so customers can browse and order on WhatsApp.'],
 [/chatbot|chat bot|\bai\b|rag|bot/, 'I build AI chatbots trained on your own business documents — they answer customer questions instantly, day and night. MVP starting ₹7,999, ready in 7–10 days. This little demo answers from my portfolio info; yours would answer from your data.'],
 [/bug|fix|error|broken|slow|react|next/, 'React / Next.js bug fixes and UI polish start at ₹1,499. I quote a fixed price after seeing the issue, before I start — most fixes are done in 1–3 days.'],
 [/tutor|teach|class|course|learn|python|java|sql/, 'One-to-one online coding tutoring at ₹299/hour — Python, Web Development, Java, JavaScript, React and SQL, in Tamil or English (basic Telugu too). First demo class is free. I am also listed on TeacherOn and UrbanPro.'],
 [/project|work|portfolio|built|vannam|warranty|campus|edugen|mill|peakguard/, 'I have 6 featured live products — all self-built, all open to try:\n• Vannam Studio — design platform, 1,12,585 templates, 61 tools\n• WarrantyOS — QR warranty platform\n• CampusGen AI — college ERP (a college has asked for it)\n• EduGen AI — AI academic platform\n• Mill Recruitment AI — Tamil voice hiring\n• PeakGuard AI — demand forecasting (synthetic data)\nScroll to Selected Work to open any demo.'],
 [/intern|job|hire|resume|cv|recruit/, 'I am a Full Stack Web Development Intern at Tarcin (Nov 2026 – May 2027) and open to remote internship opportunities alongside. Recruiters: the Resume (PDF) and GitHub buttons are right in the hero section.'],
 [/timeline|how long|days|when|fast|deliver/, 'Timelines: Google profile 2–3 days · premium website 5–7 days · AI chatbot MVP 7–10 days · bug fixes usually 1–3 days. Your exact timeline is fixed in the quote before work starts.'],
 [/pay|advance|upi|payment/, 'For websites and chatbots: 50% advance to start, balance at launch — and you see a live preview before final payment. Small services are paid per task/class. Domain, hosting or AI usage, if needed, is extra at actual cost and always told upfront.'],
 [/tamil|english|language|telugu|pesu/, 'We can talk in Tamil (my native language) or English — whichever you are comfortable in. I also understand basic Telugu. Explanations stay simple, no jargon.'],
 [/where|location|rajapalayam|remote|based/, 'I am based in Rajapalayam, Tamil Nadu, and I work remotely with clients anywhere. Fastest reply is on WhatsApp — usually within a few hours (college hours may delay it a bit).'],
 [/who|about|student|college|cgpa|rank|ncat/, 'I am Rithish Krishna A — a 3rd-year B.Tech AI & Data Science student at Ramco Institute of Technology (CGPA 8.2, graduating 2028), NCAT All India Rank 27 in 2025, and a Full Stack Intern at Tarcin. I build complete, live products end to end.'],
 [/contact|whatsapp|email|phone|call|number/, 'Fastest: WhatsApp +91 80723 92551 — tap the green button below. Email: vkrithish25@gmail.com. GitHub: github.com/Rithishkrish25.'],
 [/support|after|maintain|break/, 'Every website/chatbot launch includes 14 days of bug-fix support, and I stay reachable on WhatsApp after that. Small changes are discussed honestly — no surprise bills.'],
 [/hello|hi|hey|vanakkam/, 'Vanakkam! I am Rithish\'s demo bot. Ask me about prices, websites, AI chatbots, tutoring or my projects — or tap a quick question below.'],
 [/thank|nandri|super|nice|great/, 'Nandri! If you want the real thing for your business, tap the WhatsApp button below and Rithish will reply himself.'],
];
function answer(q){
  const s=q.toLowerCase();
  for(const [re,a] of ANSWERS) if(re.test(s)) return a;
  return 'Good question — I only answer from Rithish\'s portfolio info, so I don\'t want to guess. Try asking about prices, websites, AI chatbots, tutoring or projects. For anything else, tap the WhatsApp button below and Rithish will answer himself.';
}
function ask(q){if(!q.trim())return;addMsg(q,'user');botSay(answer(q))}
function openChat(){
  panel.hidden=false;launcher.setAttribute('aria-expanded','true');
  if(!greeted){greeted=true;botSay('Vanakkam! I\'m a demo of the AI chatbot Rithish builds for businesses. Ask me about his services, prices or projects — or tap a quick question.')}
  setTimeout(()=>input.focus(),60);
}
function closeChat(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus()}
launcher.addEventListener('click',()=>panel.hidden?openChat():closeChat());
document.getElementById('chat-close').addEventListener('click',closeChat);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closeChat()});
form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);input.value=''});
document.querySelectorAll('#chat-chips button').forEach(b=>b.addEventListener('click',()=>ask(b.textContent)));
})();

// Round 5: gentle scroll parallax on hero ghost word (motion-safe)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const ghost=document.querySelector('.hero-ghost');let ticking=false;
  addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{
    if(scrollY<900)ghost.style.setProperty('--ghost-y',(scrollY*.14)+'px');
    ticking=false;});},{passive:true});
}
