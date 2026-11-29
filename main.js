(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* smooth scroll (Lenis if it loaded, native smooth otherwise) */
if(window.Lenis&&!rm){const l=new Lenis({lerp:.09,smoothWheel:true});document.documentElement.classList.add('lenis');
(function r(t){l.raf(t);requestAnimationFrame(r)})(0);
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{const t=$(a.getAttribute('href'));if(t){e.preventDefault();l.scrollTo(t)}})}
/* split text into masked words */
const split=(n,cls='')=>{[...n.childNodes].forEach(c=>{
if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;
if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='w';const i=document.createElement('i');i.textContent=w;i.className=cls;i.style.setProperty('--i',split.n++);s.append(i);f.append(s)});c.replaceWith(f)}
else if(c.nodeType===1&&c.tagName!=='BR')split(c,(cls+' '+c.className).trim())})};
$$('.sp').forEach(e=>{split.n=0;split(e)});$$('.sp span.grad').forEach(e=>e.classList.remove('grad'));
/* preloader */
const pre=$('.pre'),go=()=>{pre&&pre.classList.add('done');setTimeout(()=>$$('.sp[data-now]').forEach(e=>e.classList.add('in')),500)};
addEventListener('load',()=>setTimeout(go,rm?0:900));setTimeout(go,3500);
addEventListener('pageshow',e=>e.persisted&&$('.curtain').classList.remove('on'));
/* page transitions */
$$('a[href]').forEach(a=>{const h=a.getAttribute('href');if(!h||h[0]==='#'||/^(mailto|tel|http)/.test(h)||a.target)return;
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();$('.curtain').classList.add('on');setTimeout(()=>location.href=h,520)})});
/* header, progress, parallax, timeline */
const hd=$('.hdr'),pg=$('.prog'),ps=$$('[data-p]'),tl=$('.tl');let ly=0;
const onS=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;pg.style.transform=`scaleX(${h>0?y/h:0})`;
hd.classList.toggle('sc',y>40);if(!$('.mn.open'))hd.classList.toggle('hide',y>ly&&y>300);ly=y;
if(!rm)ps.forEach(p=>{const r=p.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)p.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-.08}px) scale(1.12)`});
if(tl){const r=tl.getBoundingClientRect();$('.fill',tl).style.height=Math.max(0,Math.min(r.height,innerHeight*.6-r.top))+'px'}};
addEventListener('scroll',onS,{passive:true});onS();
/* menu */
const bg=$('.bg'),mn=$('.mn'),set=o=>{mn.classList.toggle('open',o);bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);hd.classList.toggle('sc',o||scrollY>40)};
bg.onclick=()=>set(!mn.classList.contains('open'));$$('a',mn).forEach((a,i)=>{a.style.setProperty('--i',i);a.addEventListener('click',()=>set(false))});
addEventListener('resize',()=>innerWidth>991&&set(false));addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);lb.classList.remove('on')}});
/* reveal on scroll */
$$('.g3,.g4,.tp,.soc').forEach(g=>$$(':scope>.rv',g).forEach((c,i)=>c.style.setProperty('--d',i*.1+'s')));
const cnt=el=>{const t=+el.dataset.n;if(rm){el.textContent=t;return}const s=performance.now();(function f(n){const p=Math.min((n-s)/1800,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)})(s)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');t.dataset.n&&cnt(t);t.classList.contains('sk')&&t.classList.add('go');io.unobserve(t)}),{threshold:.15});
$$('.rv,.sp:not([data-now]),[data-n],.sk').forEach(e=>io.observe(e));
/* tabs */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.sk>div,.pg>.card').forEach(d=>d.hidden=b.dataset.c!=='all'&&d.dataset.c!==b.dataset.c)});
/* lightbox */
const lb=$('.lb');$$('.gx figure').forEach(f=>f.onclick=()=>{$('img',lb).src=$('img',f).src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on');
/* pointer effects */
if(fine&&!rm){const c=$('.cur'),c2=$('.cur2');let x=0,y=0,x2=0,y2=0;addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY},{passive:true});
(function l(){x2+=(x-x2)*.14;y2+=(y-y2)*.14;c.style.transform=`translate(${x-6}px,${y-6}px)`;c2.style.transform=`translate(${x2-22}px,${y2-22}px)`;requestAnimationFrame(l)})();
$$('a,button,summary,.card,figure').forEach(e=>{e.addEventListener('mouseenter',()=>c2.classList.add('h'));e.addEventListener('mouseleave',()=>c2.classList.remove('h'))});
$$('.card,.pic').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(1000px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-8px)`};c.onmouseleave=()=>c.style.transform=''});
$$('.btn').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`};b.onmouseleave=()=>b.style.transform=''})}
/* Contact form - Formspree AJAX (GitHub Pages compatible) */
const cf=$('#cf');
if(cf){
  const wa=$('#wa'),ok=$('.ok'),btn=cf.querySelector('[type="submit"]');
  const field=n=>cf.elements.namedItem(n);
  const val=()=>({
    n:field('name').value.trim(),
    e:field('email').value.trim(),
    m:field('msg').value.trim(),
    t:field('type').value,
    tm:field('time').value
  });
  const msg=o=>`Hi Manoj, I'm ${o.n||'…'}. I need help with: ${o.t}. Timeline: ${o.tm}.\n\n${o.m}${o.e?'\n\nReply to: '+o.e:''}`;
  cf.addEventListener('input',()=>{
    const o=val();
    if(wa)wa.href='https://wa.me/917056402946?text='+encodeURIComponent(msg(o));
    $$('.fld',cf).forEach(f=>f.classList.remove('bad'));
  });
  cf.addEventListener('submit',async e=>{
    e.preventDefault();
    const o=val();
    const checks=[
      [field('name'),!!o.n],
      [field('email'),/^\S+@\S+\.\S+$/.test(o.e)],
      [field('msg'),!!o.m]
    ];
    let invalid=false;
    checks.forEach(([input,valid])=>{
      const wrapper=input.closest('.fld');
      if(wrapper)wrapper.classList.toggle('bad',!valid);
      if(!valid)invalid=true;
    });
    if(invalid){
      const first=checks.find(([,valid])=>!valid);
      if(first)first[0].focus();
      return;
    }
    btn.disabled=true;
    btn.textContent='Sending…';
    try{
      const response=await fetch(cf.action,{
        method:'POST',
        body:new FormData(cf),
        headers:{'Accept':'application/json'}
      });
      const result=await response.json().catch(()=>({}));
      if(!response.ok||result.success===false)throw new Error(result.message||'Submission failed');
      cf.hidden=true;
      ok.hidden=false;
    }catch(error){
      let note=$('#form-error');
      if(!note){
        note=document.createElement('p');
        note.id='form-error';
        note.setAttribute('role','alert');
        note.style.cssText='color:#ff9b9b;margin-top:1rem';
        cf.append(note);
      }
      note.textContent='Your message could not be sent. Please try again or use the WhatsApp button.';
      btn.disabled=false;
      btn.innerHTML='Send Message <i>→</i>';
    }
  });
  const again=$('#again');
  if(again)again.onclick=()=>{
    cf.reset();
    cf.hidden=false;
    ok.hidden=true;
    btn.disabled=false;
    btn.innerHTML='Send Message <i>→</i>';
    const note=$('#form-error');
    if(note)note.remove();
  };
}
})();
