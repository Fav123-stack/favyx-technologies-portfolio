"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const menuButton=document.querySelector(".menu-toggle"),navigation=document.querySelector(".nav-links");
  const year=document.querySelector("#year"),form=document.querySelector("#inquiry"),feedback=document.querySelector("#form-feedback");
  const SUPABASE_URL="https://pjcdcukvvqmlmtnhtjvp.supabase.co",SUPABASE_KEY="sb_publishable_NDN8oiKpEnoYfEUhbC-dEg_-IXeyFgu";
  const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
  const escapeHtml=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  if(year)year.textContent=String(new Date().getFullYear());
  const closeMenu=()=>{if(!menuButton||!navigation)return;navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation");};
  if(menuButton&&navigation){menuButton.setAttribute("aria-label","Open navigation");menuButton.addEventListener("click",()=>{const open=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");});navigation.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});document.addEventListener("click",e=>{if(navigation.classList.contains("open")&&!navigation.contains(e.target)&&!menuButton.contains(e.target))closeMenu();});}
  async function loadPortfolioContent(){
    const [settings,projects,services]=await Promise.all([
      db.from("site_settings").select("*").eq("id",1).maybeSingle(),
      db.from("projects").select("*").eq("published",true).order("sort_order"),
      db.from("services").select("*").eq("published",true).order("sort_order")
    ]);
    if(settings.data?.contact_email){const email=settings.data.contact_email;document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href="mailto:"+email;if(a.classList.contains("contact-email"))a.innerHTML=escapeHtml(email)+' <span>↗</span>';});}
    if(projects.data?.length){const grid=document.querySelector(".work-grid");if(grid){grid.innerHTML=projects.data.map((p,i)=>'<article class="project-card"><a class="project-image" href="'+(p.project_url?escapeHtml(p.project_url):'#inquiry')+'" '+(p.project_url?'target="_blank" rel="noopener noreferrer':'')+' aria-label="'+escapeHtml(p.title)+'">'+(p.image_url?'<img src="'+escapeHtml(p.image_url)+'" alt="'+escapeHtml(p.title)+'" loading="lazy">':'')+'<span class="image-index">'+String(i+1).padStart(2,"0")+' / PROJECT</span><span class="image-arrow">↗</span></a><div class="project-meta"><div><p class="project-type">'+escapeHtml(p.category)+'</p><h3>'+escapeHtml(p.title)+'</h3></div></div><p class="project-desc">'+escapeHtml(p.description)+'</p></article>').join("");}}
    if(services.data?.length){const list=document.querySelector(".service-list");if(list){list.innerHTML=services.data.map((s,i)=>'<article class="service-row"><span class="service-number">'+String(i+1).padStart(2,"0")+'</span><div><h3>'+escapeHtml(s.title)+'</h3><p>'+escapeHtml(s.description)+'</p></div><span class="service-symbol">↗</span></article>').join("");}}
  }
  loadPortfolioContent().catch(()=>{});
  if(form)form.addEventListener("submit",async e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const d=new FormData(form),payload={name:String(d.get("name")||"").trim(),email:String(d.get("email")||"").trim(),service:String(d.get("service")||"General inquiry").trim(),message:String(d.get("message")||"").trim()};
    const button=form.querySelector('button[type="submit"]');if(button){button.disabled=true;button.textContent="Sending…";}
    if(feedback)feedback.textContent="Submitting your inquiry securely…";
    const {error}=await db.from("inquiries").insert(payload);
    if(button){button.disabled=false;button.innerHTML='Prepare inquiry <span>↗</span>';}
    if(error){if(feedback)feedback.textContent="Your inquiry could not be saved right now. Please email uxuanafavour@gmail.com directly.";return;}
    form.reset();if(feedback)feedback.textContent="Thank you. Your inquiry has been received and saved. FAVYX TECHNOLOGIES will review it.";
  });
});