(()=>{
 'use strict';
 const ids=['uTc8KD4hxPvcRH3h','FrFjrVh5cRP0bEkk','RNTi4TfBYLcPGUs2','y2QxItK4edIhQ0bg','28IAwtSzj1Lu3jMj','NwkDqWpK1Pon4k92','CYu2olvTVheiQWv4','XLUbbhhQkdrqAD0C','BaDLdjNJGtPeNBxL','XjqDRL2m7NIjns73','AIT1pDqfwAACAtKb','GyxsPN2HuEAwPpLU','oJB7JXqbbWhJAFs3','6SqAqghGlC3wXL2B','LIZNwpNdqOi2G17J','jRHGokN0YBaanR07','NCxYMs4MCpQDYev9','q9V3khE4hrtEzH7L','WcrTABAfye5CNbX3','ZPuHLuKTRMo5qVCT','M82jlYRTnRf9mDJU','q3Y9rQZmfBaWZ2D7'];
 const style=document.createElement('style');
 style.textContent='.hub-coming-soon{display:inline-block;padding:8px 10px;font-size:14px;font-weight:600;color:inherit;cursor:default}.hub-coming-soon em{font-style:normal;font-size:.85em;border:1px solid currentColor;border-radius:20px;padding:2px 8px;margin-left:5px}nav .hub-coming-soon{color:white}.bulletin-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.bulletin-list a{display:block;border:1px solid var(--line,#ddd);border-radius:10px;padding:16px;background:#fff;text-decoration:none}.bulletin-list a:hover{box-shadow:0 3px 12px #0002}.bulletin-list strong,.bulletin-list small{display:block}.bulletin-list small{color:#52616a;margin-top:5px}';
 document.head.append(style);
 window.openDigitalPedagogyHub=()=>{};
 function pauseLinks(){
  document.querySelectorAll('[data-open-digital-hub],[onclick*="openDigitalPedagogyHub"],a[href*="/digital-pedagogy/"]').forEach(el=>{
   const label=document.createElement('span');label.className='hub-coming-soon';label.setAttribute('aria-disabled','true');label.innerHTML='Digital Pedagogy Hub <em>Coming soon</em>';el.replaceWith(label);
  });
 }
 pauseLinks();
 const archive=document.querySelector('[data-page="archive"]');
 if(archive&&!document.getElementById('previous-bulletins')){
  const block=document.createElement('section');block.className='panel';block.id='previous-bulletins';
  block.innerHTML='<span class="eyebrow">Previous editions</span><h2>CLPL bulletin archive</h2><p>Revisit earlier professional learning, ideas and resources in the original Microsoft Sway bulletins.</p><p class="small">22 editions, listed in the order supplied. Open a bulletin to see its original title and date. Links open in a new tab; any Microsoft access restrictions still apply.</p><div class="bulletin-list">'+ids.map((id,i)=>'<a href="https://sway.cloud.microsoft/'+id+'?ref=Link&amp;loc=mysways" target="_blank" rel="noopener noreferrer"><strong>CLPL bulletin '+String(i+1).padStart(2,'0')+'</strong><small>Open original Microsoft Sway · new tab</small></a>').join('')+'</div>';
  const intro=archive.querySelector('.note');if(intro)intro.after(block);else archive.append(block);
 }
 new MutationObserver(pauseLinks).observe(document.body,{childList:true,subtree:true});
})();

(()=>{
 const root='https://ghs-learning.github.io/clpl/';
 const survey='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=oyzTzM4Wj0KVQTctawUZKVLnjtvOIV5FoiT5ZNCp0HNUMVpZOU5TRE9INUhVT0tWVU1EVUEzTEdTOC4u&origin=QRCode';
 const topics=['Differentiation and inclusive practice','Pace and challenge','Questioning and pupil thinking','Feedback and assessment','Literacy across learning','Digital pedagogy','Staff wellbeing','Other topic or question'];
 const feedback=document.querySelector('[data-page="feedback"]');
 if(feedback){
  feedback.querySelector('.twocol')?.remove();
  const panel=document.createElement('section');panel.className='panel';panel.id='annual-clpl-survey';
  panel.innerHTML='<span class="eyebrow">Your views shape our offer</span><h2>Annual CLPL Professional Learning Survey</h2><p>Share your views to help shape our CLPL offer for the session ahead.</p><p><strong>Career-Long Professional Learning (CLPL) Survey · Session 2026–27</strong></p><div style="display:flex;gap:28px;flex-wrap:wrap;align-items:center"><a href="'+survey+'" target="_blank" rel="noopener noreferrer"><img src="'+root+'annual-clpl-survey-qr.png" alt="QR code for the annual CLPL Professional Learning Survey, session 2026–27" style="width:min(280px,100%);height:auto;background:#fff"></a><div><p>Scan the QR code with another device, or open the survey directly on this device.</p><a class="button" href="'+survey+'" target="_blank" rel="noopener noreferrer">Open annual CLPL survey</a></div></div><p class="small">Survey responses go to the existing Microsoft survey. They are separate from public discussion comments.</p>';
  feedback.append(panel);
  const invite=document.createElement('section');invite.className='panel';invite.innerHTML='<h3>Suggest a topic or ask a question</h3><p>Choose a learning theme, share a question or suggest an area for future professional dialogue.</p><a class="button" href="#conversations">Open Staff Conversations</a>';feedback.append(invite);
 }
 const page=document.querySelector('[data-page="conversations"]');
 if(page){
  const formUrl='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=oyzTzM4Wj0KVQTctawUZKVLnjtvOIV5FoiT5ZNCp0HNURExYVDI0UEVDREhHVFAwUExENjZaSkE3Ti4u';
  const box=document.createElement('section');box.className='panel';box.id='suggest-discussion';
  box.innerHTML='<span class="eyebrow">Choose · Question · Explore</span><h2>What should we discuss?</h2><p>Choose a professional learning topic, ask a question or share an idea. Use the secure Microsoft form below; you do not need access to the school List.</p><p><a class="button" href="'+formUrl+'" target="_blank" rel="noopener noreferrer">Suggest a topic or contribute</a></p><details><summary style="cursor:pointer;font-weight:700;padding:12px 0">Open the submission form on this page</summary><iframe title="Submit a CLPL discussion topic, question or contribution" src="'+formUrl+'&amp;embed=true" loading="lazy" style="width:100%;height:980px;border:1px solid #ccc;border-radius:12px;background:white"></iframe></details><div class="note"><strong>Reviewed before publication.</strong> Your contribution goes to Mr McCarron’s moderation queue. He receives an approval request and a school email alert. Your chosen display name and text may be published after approval. Do not include pupil names or confidential information. Display names are self-selected, not verified identities.</div><p class="small">Publication is manual. Approval records Mr McCarron’s decision; a separate website update is needed before an approved contribution appears here. This form is separate from the annual CLPL survey.</p>';
  page.querySelector('h2')?.after(box);
  const feed=document.createElement('section');feed.className='panel';feed.id='approved-conversations';
  feed.innerHTML='<span class="eyebrow">Read · Reflect · Respond</span><h2>Staff discussion board</h2><p>Approved contributions will appear here for everyone to read. Use the Respond button below a discussion to open its separate reply form. The discussion reference is already filled in; add your response and, if you wish, your name. Replies are reviewed before publication.</p><button type="button" class="button" id="refresh-discussions">Refresh discussions</button><p id="discussion-feed-status" role="status" aria-live="polite">Loading published contributions…</p><div id="discussion-feed"></div>';
  box.after(feed);
  const container=feed.querySelector('#discussion-feed');const status=feed.querySelector('#discussion-feed-status');const refresh=feed.querySelector('#refresh-discussions');
  const publishedSnapshot=[{"number": 2, "title": "Other topic or question", "created_at": "2026-11-25T12:00:00Z", "body": "Public display name: Staff contributor\n\nWhat are the ethical implications from using AI in teaching? (environmental impact, sensitive information, misinformation etc.)"}, {"number": 1, "title": "Pace and challenge", "created_at": "2026-11-24T21:15:00Z", "body": "Public display name: Staff contributor\n\nWhat do you think is the best top tip for teachers to ensure an appropriate pace is established early on in a lesson?"}];
  function renderDiscussions(approved){
    const fragment=document.createDocumentFragment();
    for(const item of approved){
     const article=document.createElement('article');article.style.cssText='border:1px solid var(--line,#ddd);border-radius:14px;padding:20px;margin:18px 0;background:var(--card,#fff)';
     const title=document.createElement('h3');title.textContent='Discussion '+item.number+' · '+item.title;
     const date=document.createElement('p');date.className='small';const parsed=new Date(item.created_at);date.textContent='Published '+(Number.isNaN(parsed.getTime())?'':parsed.toLocaleDateString('en-GB'));
     const body=document.createElement('p');body.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';body.textContent=item.body||'';
     const reply=document.createElement('a');reply.href='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=oyzTzM4Wj0KVQTctawUZKVLnjtvOIV5FoiT5ZNCp0HNUQ1g1UTZFUlg5MkxTSFBRU1g3UjNFQVJQSi4u&r1fdd9ef7421d44a99083fcd818d67284='+encodeURIComponent('Discussion '+item.number+' · '+item.title);reply.target='_blank';reply.rel='noopener noreferrer';reply.className='button';reply.textContent='Respond to discussion '+item.number;
     article.append(title,date,body,reply);fragment.append(article);
    }
    container.replaceChildren(fragment);status.textContent=approved.length?approved.length+' published contribution'+(approved.length===1?'':'s')+'. Responses are reviewed before publication.':'No contributions have been published yet. Approved contributions are added during a separate website update. Pending and rejected submissions are not displayed.';
  }
  renderDiscussions(publishedSnapshot);
  async function loadDiscussions(){
   refresh.disabled=true;status.textContent='Showing published contributions. Checking for updates…';
   try{
    const all=[];let next='https://api.github.com/repos/ghs-learning/clpl/issues?labels=clpl-approved&state=open&per_page=100&sort=created&direction=desc';
    for(let i=0;next&&i<10;i++){
     const response=await fetch(next,{headers:{Accept:'application/vnd.github+json'},cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});
     if(!response.ok)throw Error('Feed unavailable');
     const data=await response.json();if(!Array.isArray(data))throw Error('Invalid feed');all.push(...data);
     const link=response.headers.get('Link')||'';const match=link.match(/<([^>]+)>; rel="next"/);next=match&&match[1].startsWith('https://api.github.com/repos/ghs-learning/clpl/issues?')?match[1]:null;
    }
    const approved=all.filter(item=>!item.pull_request&&item.user?.login==='michaelmcc19671888-dev'&&item.labels?.some(label=>label.name==='clpl-approved'));
    renderDiscussions(approved);
   }catch(error){status.textContent='Showing the '+container.querySelectorAll('article').length+' saved published contributions. Live updates are unavailable; you can still read and respond below.';}
   finally{refresh.disabled=false;}
  }
  refresh.addEventListener('click',loadDiscussions);loadDiscussions();
 }
})();

(()=>{
 const section=document.querySelector('[data-page="nibbles"] .term-block.current');
 if(!section)return;
 const sessions=[
  {match:'Probationers and NQTs only',title:'Interview Preparation for Probationers',presenter:'Gordon Reid',blurb:'Thinking about your first teaching interview? Pick up a few practical pointers on preparing examples, sharing your strengths and approaching the conversation with confidence.'},
  {match:'Promoted Post',title:'Interview Preparation for Promoted Posts',presenter:'Scott McHendry',blurb:'Considering your next career step? Explore some useful starting points for presenting your experience, talking about your impact and preparing for a promoted-post interview.'},
  {match:'Creating a Subject Hub for Learners',title:'Creating and Editing a Subject Hub',presenter:'Michael McCarron',blurb:'Curious about creating a hub for your subject? See how a few simple steps can bring learning resources together, and discover how easy it can be to make changes as your hub grows.'},
  {match:'Using AI to Save Time and Improve Teaching Resources',title:'Using AI to Save Time and Improve Teaching Resources',presenter:'Andrew McCondichie',blurb:'Explore a few practical ways AI could ease everyday preparation and help develop teaching resources. Leave with ideas to try, with your professional judgement guiding the final result.'},
  {match:'Checking for Understanding: Simple Strategies That Work',title:'Checking for Understanding: Simple Strategies That Work',presenter:'TBC',blurb:'How do we know what pupils have understood? Explore a few quick, practical ways to check learning, spot uncertainty and decide what to do next.'},
  {match:'Organising an International Trip or Overnight Excursion',title:'Organising an International Trip or Overnight Excursion',presenter:'Charlotte Berry and Michael Shaw',blurb:'Thinking about taking learning beyond the classroom? Hear a few useful pointers on getting started with an international trip or overnight excursion, and the planning that helps turn an idea into a memorable experience.'}
 ];
 for(const card of section.querySelectorAll('.nibble-card')){
  const session=sessions.find(item=>card.textContent.includes(item.match));
  if(session){
   card.querySelector('h3').textContent=session.title;
   card.querySelector('.card-body > p:not(.presenter-line):not(.session-meta)').textContent=session.blurb;
   card.querySelector('.presenter-line b').textContent='Delivered by: '+session.presenter;
  }
  const meta=card.querySelector('.session-meta');if(meta)meta.textContent='Date: TBC • 12.45–1.00 pm • 15 minutes • Venue: TBC';
 }
 const note=section.querySelector('.term-sequence');if(note)note.innerHTML='<b>Make time for a Nibble:</b> all sessions run from 12.45 to 1.00 pm. Dates and venues will be confirmed. Each 15-minute session offers a short introduction and a few practical ideas to take away.';
 const intro=section.querySelector('.term-intro > p');if(intro)intro.textContent='Career development, digital practice and practical ideas from colleagues — short sessions to spark your thinking. All sessions run from 12.45 to 1.00 pm; dates to be confirmed.';
})();

(()=>{
 const calendar=document.getElementById('professionalCalendar');if(!calendar)return;
 const additions=[
  ['2026-09-07','PDT 1 • School focus','Rights Respecting School','School-focused professional development: Rights Respecting School.'],
  ['2026-11-23','PDT 3 • School focus','School-focused PDT','Whole-school professional development.'],
  ['2027-02-08','PDT 6 • School focus','School-focused PDT','Whole-school professional development.'],
  ['2027-05-17','PDT 9 • School focus','School-focused PDT','Whole-school professional development.']
 ];
 for(const [date,tag,title,description] of additions){
  const event=document.createElement('div');event.className='event pl-event school-pdt-event';event.dataset.date=date;
  const time=document.createElement('time');time.dateTime=date;
  const body=document.createElement('div');const badge=document.createElement('span');badge.className='tag';badge.textContent=tag;
  const heading=document.createElement('h3');heading.textContent=title;const detail=document.createElement('p');detail.textContent=description;
  body.append(badge,heading,detail);event.append(time,body);calendar.append(event);
 }
 const numbers={'2026-10-26':2,'2026-12-07':4,'2027-01-11':5,'2027-03-01':7,'2027-04-26':8};
 for(const event of calendar.querySelectorAll('.pl-event')){
  const badge=event.querySelector('.tag');const n=numbers[event.dataset.date];
  if(n&&badge&&!event.classList.contains('inset-event'))badge.textContent='PDT '+n+' • OLJ focus';
  const time=event.querySelector('time');if(time){const date=new Date(event.dataset.date+'T00:00:00');time.textContent=date.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});time.style.minWidth='120px';}
 }
 const events=[...calendar.querySelectorAll('.pl-event')].sort((a,b)=>a.dataset.date.localeCompare(b.dataset.date));events.forEach(event=>calendar.append(event));
 const page=document.querySelector('[data-page="calendar"]');
 const note=document.createElement('p');note.className='small';note.textContent='All nine PDTs and five INSET days checked against the GHS year planner for 2026–27. PDTs are labelled by school or OLJ focus. The existing OLJ celebration remains listed separately on 6 May.';
 calendar.before(note);
 const now=new Date();now.setHours(0,0,0,0);
 for(const event of events){event.classList.remove('past','next-event');if(new Date(event.dataset.date+'T00:00:00')<now)event.classList.add('past');}
 const next=events.find(event=>new Date(event.dataset.date+'T00:00:00')>=now);
 if(next){
  next.classList.add('next-event');const date=new Date(next.dataset.date+'T00:00:00');const days=Math.round((date-now)/86400000);
  const title=next.querySelector('h3').textContent;const tag=next.querySelector('.tag').textContent;const human=date.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  const message=days===0?'Today: '+title+' • '+tag:days===1?'Tomorrow: '+title+' • '+tag:title+' is in '+days+' days • '+human;
  for(const id of ['plAlert','homePLAlert']){const alert=document.getElementById(id);if(!alert)continue;alert.replaceChildren();const lead=document.createElement('span');lead.className='alert-title';lead.textContent=days<=7?'Professional learning reminder':'Next professional learning';alert.append(lead,document.createTextNode(message));alert.classList.remove('imminent','upcoming');alert.classList.add(days<=7?'imminent':'upcoming');}
 }
})();

/* School-session editions: retain four terms together; update currentTerm as each edition launches. */
(()=>{
'use strict';
const sessions=[{id:'2026-27',label:'2026–27',status:'current',currentTerm:2}];
window.GHS_CLPL_SESSIONS=sessions;
const session=sessions[0], home=document.querySelector('[data-page="home"]'), archive=document.querySelector('[data-page="archive"]'), current=document.querySelector('[data-page="current"]');
if(!home||!archive)return;
const style=document.createElement('style');style.textContent=`
header .status{border-color:#187246;background:#e8f5ed;color:#14532d}.edition-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:20px 0}.edition-card{background:#fff;border:1px solid #c8cfd0;border-top:5px solid #7b858b;padding:22px;border-radius:13px;display:flex;flex-direction:column;gap:10px}.edition-card h3{margin:0;font-size:25px}.edition-card p{margin:0}.edition-card .button{margin-top:auto;align-self:flex-start}.edition-live{background:#edf8f0;border-color:#187246;border-top-color:#187246}.edition-live .pill,.edition-live .button,.term-live-label{background:#187246!important;color:white!important}.term-live-label{display:inline-block;padding:7px 12px;border-radius:22px;font-weight:800;font-size:14px}.edition-note{border-left:5px solid #187246;background:#edf8f0;padding:18px 22px;border-radius:9px;margin:20px 0}.term-block.current{border-top-color:#187246}.edition-archive details{border:1px solid #c8cfd0;border-radius:10px;margin:14px 0;padding:18px}.edition-archive summary{cursor:pointer;font-weight:800;font-size:21px}.edition-archive details[data-edition-status="live"]{border:2px solid #187246;background:#edf8f0}.edition-archive details[data-edition-status="live"] summary{color:#14532d}.archive-chapters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0}.archive-chapters a{display:block;border:1px solid #d5dbd7;border-radius:8px;padding:15px;background:white;color:#16232e;text-decoration:underline}.edition-archive [tabindex="-1"]:focus{outline:3px solid #187246;outline-offset:4px}@media(max-width:900px){.edition-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.edition-grid,.archive-chapters{grid-template-columns:1fr}}`;
document.head.append(style);
const header=document.querySelector('header .status');if(header)header.innerHTML='<b>CLPL HUB • '+session.label+'</b><br>Term 2 - live with ongoing updates';
const liveNote='<span class="term-live-label">Term 2 · LIVE</span><h2>Term 2 - live with ongoing updates</h2><p>Explore this term’s professional learning now. New contributions, resources and confirmed session dates will be added throughout the term. Term 1 remains available to revisit.</p>';
const hero=home.querySelector('.hero');if(hero){const note=document.createElement('section');note.className='edition-note';note.innerHTML=liveNote;hero.after(note)}
const oldEditions=[...home.querySelectorAll('.twocol')].find(el=>el.textContent.includes('Term 1 • archived and still useful'));
const overview=document.createElement('section');overview.id='session-editions';overview.innerHTML='<span class="eyebrow">Session '+session.label+'</span><h2>Four terms. One continuing learning journey.</h2><p>All four terms stay visible throughout the session. Green identifies the live edition; completed terms remain available in the archive.</p><div class="edition-grid">'+[1,2,3,4].map(term=>{
const live=term===session.currentTerm, past=term<session.currentTerm, label=live?'Live · ongoing updates':past?'Archived · available now':'Coming later this session';
return '<article class="edition-card '+(live?'edition-live':'')+'"><span class="pill">'+label+'</span><h3>Term '+term+'</h3><p>'+session.label+'</p><p>'+(live?'Open the current professional learning and return for updates.':past?'Revisit previous learning, resources and staff-led sessions.':'This edition will be populated as the session progresses.')+'</p><a class="button '+(live?'':'secondary')+'" href="'+(live?'#current':'#archive')+'" '+(live?'':'data-session-term="'+term+'"')+'>'+(live?'Explore live Term 2':past?'Open Term 1 archive':'View Term '+term+' status')+'</a></article>'}).join('')+'</div><p class="small">At the end of '+session.label+', all four terms will be retained together under that session in the archive. Each new session will have its own four-term collection.</p>';
if(oldEditions)oldEditions.replaceWith(overview);else home.append(overview);
home.querySelectorAll('.eyebrow').forEach(el=>{if(el.textContent.trim()==='Term 2 • Fresh content')el.textContent='Term 2 • LIVE • Ongoing updates'});
if(current){const intro=current.querySelector('.hero');if(intro){const p=intro.querySelector('p');if(p)p.textContent='Term 2 is live, with ongoing updates. Explore the learning areas below; Term 1 remains available in the session archive.';const badge=intro.querySelector('.eyebrow');if(badge)badge.textContent='LIVE · Term 2 · Ongoing updates'}}
// Link directly to retained Term 1 material, preserving its original resource and image controls.
const chapters=[];
document.querySelectorAll('.page').forEach(page=>{
if(['home','archive','current'].includes(page.dataset.page))return;
const children=[...page.children];let target=children.find(el=>/Term 1\s*(?:archive|•\s*Archive|•\s*2026)/i.test(el.textContent)&&!el.classList.contains('hero'));
if(!target&&page.dataset.page==='journey')target=page.querySelector('.term1-divider');
if(!target)return;
target.id=target.id||'term1-'+page.dataset.page;target.setAttribute('tabindex','-1');
const chapterNames={headteacher:'Headteacher Insight',digital:'Digital Pedagogy',nibbles:'Knowledgeable Nibbles',teacher:'Teacher’s Corner',inclusive:'Inclusive Practice',journey:'Our Learning Journey',wellbeing:'Staff Wellbeing',lgbt:'LGBT+ Inclusion',reading:'Professional Reading'};const label=chapterNames[page.dataset.page]||page.querySelector('h2')?.textContent.trim()||page.dataset.page;
chapters.push({page:page.dataset.page,target:target.id,label});
});
const existingNotice=[...archive.querySelectorAll('.notice')].find(el=>el.textContent.includes('Archive model:'));if(existingNotice)existingNotice.remove();
const oldHow=[...archive.querySelectorAll('h2,h3')].find(el=>el.textContent==='How the archive will work');if(oldHow){const parent=oldHow.parentElement;if(parent!==archive)parent.remove();else{let next=oldHow.nextElementSibling;if(next?.tagName==='UL')next.remove();oldHow.remove()}}
const records=document.createElement('section');records.className='panel edition-archive';records.id='session-archive';records.innerHTML='<span class="eyebrow">Browse by school session</span><h2>Session '+session.label+' · Terms 1–4</h2><p>Term 1 is archived and available now. Term 2 is live; Terms 3 and 4 are reserved for later in the session. When the session ends, all four term editions will stay together here.</p>'+[1,2,3,4].map(term=>'<details id="archive-'+session.id+'-term-'+term+'" data-edition-status="'+(term===2?'live':term===1?'archived':'planned')+'" '+(term===1?'open':'')+'><summary>Term '+term+' · '+(term===1?'Archived':term===2?'LIVE · ongoing updates':'Coming later')+'</summary>'+(term===1?'<p>Original Term 1 learning is retained in its subject sections. Choose a chapter to jump to its archived material.</p><div class="archive-chapters">'+chapters.map(c=>'<a href="#'+c.page+'" data-archive-target="'+c.target+'">'+c.label+' · Term 1 archive →</a>').join('')+'</div>':term===2?'<p>The current edition is available now and continues to grow throughout Term 2.</p><a class="button" href="#current">Open live Term 2</a>':'<p>Term '+term+' has not launched yet. Its resources will appear here when that edition is added.</p>')+'</details>').join('');
const firstGrid=archive.querySelector('.grid');if(firstGrid)firstGrid.before(records);else archive.prepend(records);
function scrollToTarget(id){requestAnimationFrame(()=>requestAnimationFrame(()=>{const el=document.getElementById(id);if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({block:'start'});el.focus({preventScroll:true})}}))}
document.addEventListener('click',event=>{const link=event.target.closest('a[data-session-term],a[data-archive-target]');if(!link)return;if(link.dataset.sessionTerm){const detail=document.getElementById('archive-'+session.id+'-term-'+link.dataset.sessionTerm);if(detail){detail.open=true;detail.tabIndex=-1;scrollToTarget(detail.id)}}else scrollToTarget(link.dataset.archiveTarget)});
})();

(()=>{
 const bulletins=document.getElementById('previous-bulletins');if(!bulletins)return;
 const dropdown=document.createElement('details');dropdown.className='panel pre-session-archive';dropdown.id='pre-session-2026-27';
 const heading=document.createElement('summary');heading.textContent='Pre Session 2026-27';heading.style.cssText='cursor:pointer;font-size:24px;font-weight:800;padding:6px 0';
 bulletins.before(dropdown);dropdown.append(heading,bulletins);
 bulletins.classList.remove('panel');bulletins.style.marginTop='18px';
 const label=bulletins.querySelector('.eyebrow');if(label)label.textContent='Earlier sessions';
})();

(()=>{
 const picture=document.querySelector('img[alt="Staff Conversations about Learning graphic"]');
 if(!picture)return;
 const svg=atob(picture.src.split(',')[1]).replace('<text x="100" y="390" font-size="66" font-weight="800">Staff Conversations about Learning</text>','<text x="100" y="370" font-size="62" font-weight="800">Staff Conversations</text><text x="100" y="442" font-size="62" font-weight="800">about Learning</text>').replace('y="455" font-size="31"','y="505" font-size="31"').replace('y="510" width="250"','y="560" width="250"');
 picture.src='data:image/svg+xml;base64,'+btoa(svg);
 picture.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain;border-radius:16px';
})();


(()=>{
 const page=document.querySelector('[data-page="teacher"]');if(!page||document.getElementById('term2-questioning'))return;
 const panel=document.createElement('section');panel.id='term2-questioning';panel.className='panel';
 const icon=(type)=>{const shapes={plan:'<rect x="22" y="15" width="48" height="65" rx="7"/><path d="M34 32h24M34 46h17M34 60h24"/>',pause:'<path d="M28 18h40M28 78h40M32 18c0 23 32 37 32 60M64 18c0 23-32 37-32 60"/>',invite:'<circle cx="48" cy="28" r="12"/><path d="M25 78V64a23 23 0 0146 0v14M20 36l-9-15M76 36l9-15"/>',support:'<path d="M15 22h49v32H39L25 66V54H15zM51 65h15l12 12V65h6V39H73"/>',bounce:'<circle cx="20" cy="25" r="9"/><circle cx="76" cy="25" r="9"/><circle cx="48" cy="75" r="9"/><path d="M32 25h30m-5-6 6 6-6 6M72 39L55 63m0-10v10h10M36 62L22 39m-2 9 2-10 10 3"/>'};return '<svg viewBox="0 0 96 96" width="64" height="64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+shapes[type]+'</svg>'};
 const techniques=[
 ['plan','Plan the thinking','Choose a question that reveals understanding, challenges an assumption or exposes a likely misconception. Decide what you will listen for and how you might respond.','Instead of “Is this correct?”, try “Which part is convincing, and what would you change?”'],
 ['pause','Give thinking time','Pose the question to everyone before naming a respondent. Allow quiet thinking, jotting or paired rehearsal, then pause again after the answer. Adapt the time to the question.','“Everyone think first. Note one reason and one piece of evidence.”'],
 ['invite','Invite everyone in','Use a predictable no-hands-up routine when appropriate, alongside whole-class responses. Give pupils thinking time and the support they need before inviting them to speak.','“We have all had time to think. What did you notice, and why?”'],
 ['support','Support, then return','When a pupil is unsure, offer a cue, a sentence stem or time to hear a peer’s explanation. Return to the pupil so they can explain the idea in their own words. Keep it encouraging.','“Let’s hear another starting point. I’ll come back to you to explain which part helped.”'],
 ['bounce','Pose · Pause · Pounce · Bounce','Pose to the class, pause for thinking, invite a pupil to answer (pounce), then ask another to develop, challenge or connect the response (bounce). Focus on the reasoning.','“Who can build on that? Which evidence supports it? Does anyone see it differently?”']
 ];
 panel.innerHTML='<style>#term2-questioning{scroll-margin-top:24px}#term2-questioning .q-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:18px}#term2-questioning .q-card{padding:22px;border:1px solid var(--line,#cbd5db);border-radius:16px;background:var(--card,#fff)}#term2-questioning .q-card svg{color:var(--accent,#177f83)}#term2-questioning h3{line-height:1.3}#term2-questioning .q-prompt{border-left:4px solid #177f83;padding:12px 16px;background:rgba(23,127,131,.08)}#term2-questioning summary{cursor:pointer;font-weight:700;padding:16px 0}#term2-questioning .q-banner{padding:26px;border-radius:18px;background:#152d49;color:#fff;margin-bottom:22px;display:flex;gap:20px;align-items:center;flex-wrap:wrap}#term2-questioning .q-banner h2{color:#fff;margin:0}#term2-questioning .q-banner p{margin-bottom:0}#term2-questioning .q-mark{font-size:88px;line-height:1;color:#a8d5d0;font-weight:800}#term2-questioning li{margin:10px 0}</style><div class="q-banner"><span class="q-mark" aria-hidden="true">?</span><div><span class="eyebrow" style="color:#a8d5d0">Term 2 · Teacher’s Corner</span><h2>Questioning that moves learning forward</h2><p>Ask. Give time. Listen closely. Use the response.</p></div></div><p>Inspired by the questioning visual shared with us: a practical collection of routines and prompts to help pupils explain their thinking and help us decide what to do next.</p><img src="https://ghs-learning.github.io/clpl/questioning-classroom.png" alt="Illustrated classroom: a teacher poses a question while pupils think, explain and discuss; an hourglass represents thinking time." loading="lazy" style="display:block;width:100%;height:auto;border-radius:16px;margin:22px 0"><div class="q-grid">'+techniques.map(([type,title,body,example])=>'<article class="q-card">'+icon(type)+'<h3>'+title+'</h3><p>'+body+'</p><p class="q-prompt">'+example+'</p></article>').join('')+'</div><h3>Keep a few deeper prompts ready</h3><p>Pick the prompt that fits the learning. A deeper question needs subject knowledge to think with; build that knowledge and provide scaffolding where needed.</p><div class="q-grid">'+[
 ['Clarify thinking','What do you mean by…?','Could you explain that further?'],['Challenge assumptions','Is that always true?','What makes you say that?'],['Explore perspectives','Are there other ways of looking at this?','Could someone see it differently?'],['Consider consequences','What might happen if…?','How would this change affect…?'],['Question the question','Why might this question matter?','How could we improve the question?']
 ].map(([t,a,b])=>'<article class="q-card"><h4>'+t+'</h4><p>“'+a+'”</p><p>“'+b+'”</p></article>').join('')+'</div><details><summary>See it in different subjects</summary><ul><li><strong>Maths:</strong> “Two methods give the same answer. Why do both work, and when would one be more useful?”</li><li><strong>English:</strong> “Which word most shapes your impression of the character? What supports a different interpretation?”</li><li><strong>Science:</strong> “What pattern do these results suggest? Which further result would make you question that explanation?”</li><li><strong>Social subjects:</strong> “What evidence supports this view? Whose perspective is missing?”</li><li><strong>Expressive arts and practical subjects:</strong> “Which choice had the greatest effect on the outcome? What would you change, and why?”</li></ul></details><details><summary>Try one small change tomorrow</summary><ol><li><strong>Before:</strong> plan one question, a likely misconception and a useful follow-up prompt.</li><li><strong>During:</strong> give everyone thinking time. Listen for the reasoning, then invite a pupil to build on another answer.</li><li><strong>Check more widely:</strong> use mini-whiteboards, a quick written answer or another accessible whole-class response. One confident answer does not show what everyone understands.</li><li><strong>Respond:</strong> clarify or model again if needed; offer a scaffold or move to a more demanding question when ready.</li><li><strong>Reflect:</strong> whose thinking did I hear? What did the answers reveal? What will I adjust next lesson?</li></ol><p class="note"><strong>Make participation accessible.</strong> Offer visual prompts, vocabulary, sentence stems, additional processing time or an alternative way to respond. “No opt out” should mean support to take part, never public pressure or embarrassment.</p></details><details><summary>View the original shared visual</summary><p>The original image is included as a reference. Its key ideas have been recreated above as readable text and illustrations.</p><a href="https://ghs-learning.github.io/clpl/questioning-reference.jpeg" target="_blank" rel="noopener noreferrer"><img src="https://ghs-learning.github.io/clpl/questioning-reference.jpeg" alt="Shared reference visual: higher-order question stems, planned questions, wait time, no hands up, no opt out and Pose, Pause, Pounce, Bounce." loading="lazy" style="width:100%;height:auto;border-radius:12px"></a></details>';
 const lead=page.querySelector('.teacher-current-lead');if(lead)lead.before(panel);else page.append(panel);
})();


/* Term availability, chapter illustrations and moderated positive recommendations. */
(()=>{
'use strict';
const css=document.createElement('style');css.textContent=`
.ghs-term-unavailable{display:inline-flex;align-items:center;gap:8px;border:1px solid #b8c1c7;border-radius:8px;padding:11px 15px;background:#edf0f2;color:#56636c;font:inherit;font-weight:700;cursor:not-allowed;margin-top:auto;width:fit-content}.ghs-term-unavailable:disabled{opacity:1}.section-card.ghs-icon-card{position:relative;padding-right:86px;border-top:4px solid var(--chapter-colour,#177f83)}.ghs-chapter-icon{position:absolute;right:16px;top:17px;width:54px;height:54px;display:grid;place-items:center;border-radius:15px;background:var(--chapter-tint,#e8f3f2);color:var(--chapter-colour,#177f83);pointer-events:none}.ghs-chapter-icon svg{width:35px;height:35px}.term2-tile{position:relative}.term2-tile .term2-tile-body,.term2-tile .body{position:relative;padding-top:22px}.term2-tile .ghs-chapter-icon{position:static;float:right;margin:0 0 12px 12px;width:46px;height:46px}.ghs-heart-area{border-top:1px solid #d9dfe2;padding-top:14px;margin-top:18px;display:flex;flex-wrap:wrap;gap:9px;align-items:center}.ghs-heart-link{display:inline-flex;gap:8px;align-items:center;padding:10px 13px;border:1px solid #bf3f59;border-radius:30px;background:#fff3f5;color:#92253f!important;text-decoration:none;font-weight:750;min-height:44px}.ghs-heart-link:hover{background:#ffe2e9}.ghs-heart-link:focus-visible{outline:3px solid #162d49;outline-offset:3px}.ghs-heart-total{font-size:13px;color:var(--muted,#52616c)}.ghs-heart-intro{border-left:4px solid #bf3f59;padding:18px 20px;background:#fff3f5;border-radius:10px;margin:20px 0}.ghs-heart-intro h3{margin-top:0}.ghs-heart-link svg{width:22px;height:22px;flex-shrink:0}@media(max-width:420px){.section-card.ghs-icon-card{padding-right:76px}.ghs-chapter-icon{right:12px;width:45px;height:45px}}`;
document.head.append(css);
// Replace links entirely: no retained href or click handler can route to Term 2.
for(const a of document.querySelectorAll('a[data-session-term="3"],a[data-session-term="4"]')){
 const n=a.dataset.sessionTerm;const b=document.createElement('button');b.type='button';b.disabled=true;b.className='ghs-term-unavailable';b.textContent='Term '+n+' · Coming soon';b.setAttribute('aria-label','Term '+n+' is not available yet');a.replaceWith(b);
}
// Planned editions remain visible in the archive, with no expandable content.
for(const d of document.querySelectorAll('.edition-archive details[data-edition-status="planned"]')){
 const n=d.id.match(/term-(\d)$/)?.[1];if(!n)continue;const item=document.createElement('div');item.className='q-planned-edition';item.style.cssText='border:1px solid #c8cfd0;border-radius:10px;margin:14px 0;padding:18px';const h=document.createElement('h3');h.textContent='Term '+n+' · Coming soon';const p=document.createElement('p');p.textContent='This edition is not active yet. It will be opened when its content is ready.';item.append(h,p);d.replaceWith(item);
}
const paths={
headteacher:'<path d="M12 26h40v27H12zM22 53v6m20-6v6M22 36h20m-20 8h13"/><path d="M26 19l6-10 6 10"/>',
professional:'<rect x="10" y="22" width="44" height="32" rx="5"/><path d="M23 22v-8h18v8M10 35h44M28 35v8h8v-8"/>',
digital:'<rect x="17" y="8" width="30" height="48" rx="5"/><path d="M26 16h12M29 49h6M25 27l-4 5 4 5m14-10 4 5-4 5"/>',
nibbles:'<path d="M12 25h32v15a16 16 0 01-32 0zM44 27h5a8 8 0 010 16h-6M11 58h37M21 17v-7m14 7v-7"/>',
teacher:'<path d="M9 12h46v32H31L20 54V44H9zM24 24c0-9 16-9 16 0 0 5-8 5-8 11m0 4v1"/>',
literacy:'<path d="M32 18C22 11 11 12 7 16v36c9-5 16-4 25 2 9-6 16-7 25-2V16c-4-4-15-5-25 2zM32 18v36M14 25h10m-10 9h10m16-9h10m-10 9h10"/>',
inclusive:'<circle cx="32" cy="12" r="6"/><path d="M10 26h44M32 21v19m0 0L17 57m15-17 15 17M20 26l4 14m20-14-4 14"/>',
journey:'<path d="M15 54c35 2-7-19 22-22 28-3 4-16 15-20M46 10h9v10"/><circle cx="13" cy="53" r="5"/><circle cx="37" cy="32" r="4"/>',
wellbeing:'<path d="M32 54S7 38 7 23c0-16 20-18 25-4 5-14 25-12 25 4 0 15-25 31-25 31zM15 32h10l5-9 6 18 5-9h8"/>',
lgbt:'<path d="M8 50V32a24 24 0 0148 0v18M16 50V32a16 16 0 0132 0v18M24 50V32a8 8 0 0116 0v18"/>',
reading:'<path d="M10 11h32a8 8 0 018 8v36H18a8 8 0 01-8-8V11zM18 43h32M20 23h19m-19 9h15M10 47a7 7 0 017-4"/>',
feedback:'<path d="M8 12h48v33H30L16 57V45H8zM20 24h24m-24 10h16"/>',
conversations:'<path d="M7 10h35v25H25L14 45V35H7zM29 43h12l10 10V43h6V24H49"/>',
sqa:'<path d="M32 7l23 10v16c0 13-23 25-23 25S9 46 9 33V17zM20 31l8 8 17-18"/>',
cic:'<path d="M14 22a22 22 0 0139 1m0-13v13H40M50 43a22 22 0 01-39-1m0 13V42h13"/><path d="M25 31l5 5 10-10"/>'};
const colours={headteacher:['#162d49','#edf1f7'],professional:['#217957','#e9f5ed'],digital:['#286da3','#e9f3fb'],nibbles:['#95591e','#fbefdd'],teacher:['#923d60','#f9edf3'],literacy:['#7752a0','#f3edfa'],inclusive:['#167b7e','#e7f5f3'],journey:['#297849','#eaf4ec'],wellbeing:['#b44259','#fff0f3'],lgbt:['#8456a7','#f6edfa'],reading:['#a46627','#faf0e3'],feedback:['#3c6f8b','#eaf2f7'],conversations:['#277b7e','#eaf5f5'],sqa:['#276b98','#edf4fb'],cic:['#177b72','#eaf5ee']};
function decorate(card,key){
 if(!paths[key]||card.querySelector('.ghs-chapter-icon'))return;
 const icon=document.createElement('span');icon.className='ghs-chapter-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+paths[key]+'</svg>';
 const [colour,tint]=colours[key];card.style.setProperty('--chapter-colour',colour);card.style.setProperty('--chapter-tint',tint);card.classList.add('ghs-icon-card');card.prepend(icon);
}
for(const card of document.querySelectorAll('[data-page="current"] .section-card'))decorate(card,card.getAttribute('href')?.slice(1));
for(const tile of document.querySelectorAll('.term2-tile')){
 const body=tile.querySelector('.term2-tile-body,.body');const key=tile.querySelector('a[href^="#"]')?.getAttribute('href').slice(1)||'headteacher';if(body)decorate(body,key);
}
const page=document.querySelector('[data-page="professional"]');if(!page)return;
const courses=[...page.querySelectorAll('.course')];if(!courses.length)return;
const intro=document.createElement('section');intro.className='ghs-heart-intro';intro.innerHTML='<h3>A useful course? Pass it on.</h3><p>If you have attended an event and would recommend it to colleagues, select its heart and add your name. Mr McCarron reviews every recommendation before it can be included.</p><p class="small">Hearts are positive recommendations only — no scores, negative ratings or public names. Totals show approved recommendations published to the Hub. Approval and publication are currently separate steps, so totals do not update immediately. Please recommend each event only once.</p>';
const gallery=courses[0].parentElement;gallery.before(intro);
const publicCounts=Object.create(null); // No recommendations have been approved and published yet.
const form='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=oyzTzM4Wj0KVQTctawUZKVLnjtvOIV5FoiT5ZNCp0HNUNE1GSEo0OVlUQzRFWjFCVldDUE9TVjVHMy4u';
const totalEls=new Map();
for(const card of courses){
 const title=card.querySelector('h3')?.textContent.trim();const number=card.querySelector('.tag')?.textContent.match(/course (\d+) of/i)?.[1];if(!title||!number)continue;
 const id='CPD-'+number.padStart(2,'0');card.dataset.recommendationId=id;
 const area=document.createElement('div');area.className='ghs-heart-area';
 const a=document.createElement('a');a.className='ghs-heart-link';a.href=form+'&r1fdd9ef7421d44a99083fcd818d67284='+encodeURIComponent(id+' | '+title)+'&r75ef5ad488b54baeb98e441de95e0873='+encodeURIComponent('I have attended this event and recommend it to colleagues.');a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Recommend '+title+' — name and approval required');a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21S2 14.5 2 8.5C2 2 10 1 12 6c2-5 10-4 10 2.5C22 14.5 12 21 12 21z"/></svg><span>Recommend</span>';
 const total=document.createElement('span');total.className='ghs-heart-total';total.setAttribute('aria-live','polite');total.textContent='0 approved recommendations';totalEls.set(id,total);area.append(a,total);card.append(area);
}
function showTotals(counts){for(const [id,el] of totalEls){const n=counts[id];if(Number.isSafeInteger(n)&&n>=0)el.textContent=n+' approved recommendation'+(n===1?'':'s');}}
showTotals(publicCounts);
fetch('https://ghs-learning.github.io/clpl/recommendation-totals.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{if(data.session==='2026-27'&&data.counts&&typeof data.counts==='object')showTotals(data.counts)}).catch(()=>{});
})();

// Term 2 Teacher’s Corner: EAL support and responsive engagement checks.
(()=>{const s=document.createElement("script");s.src="https://ghs-learning.github.io/clpl/teachers-corner-2026-12.js?v=20261202-stephen";document.body.append(s)})();

// Centre for Teaching Excellence: partnership resources and OLJ support.
(()=>{const s=document.createElement("script");s.src="https://ghs-learning.github.io/clpl/cfte.js?v=20261203";document.body.append(s)})();

// Qualifications Scotland: latest weekly bulletin and retained archive.
(()=>{const s=document.createElement("script");s.src="https://ghs-learning.github.io/clpl/qualifications-scotland.js?v=20261204";document.body.append(s)})();
