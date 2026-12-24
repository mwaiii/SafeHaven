const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
dialog.querySelector('.close').onclick=()=>dialog.close()
const icons=[
'M12 22V10M12 14C12 7 8 4 2 4Q2 14 12 14M12 11Q12 2 22 2Q22 11 12 11M7 18H17L16 22H8Z',
'M15 8a3 3 0 1 1-6 0a3 3 0 1 1 6 0M6 21v-2a6 6 0 0 1 12 0v2ZM6 7a3 3 0 0 0 0 6M18 7a3 3 0 0 1 0 6M5 15Q1 15 1 20H3M19 15Q23 15 23 20H21',
'M6 3H18V9a6 6 0 0 1-12 0ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V21M7 21H17',
'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M2 12H22M12 2C5 6 5 18 12 22C19 18 19 6 12 2M4 6Q12 10 20 6M4 18Q12 14 20 18',
'M2 15H6L9 13H15Q18 13 16 16H11M16 16L21 13Q24 13 22 16L14 21H7L2 22ZM13 11Q12 2 21 3Q21 10 13 9Q12 4 6 5Q6 10 13 10',
'M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0C19 11 14 6 12 2ZM8 15Q8 18 11 19',
'M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0M16 16L22 22','M2 5H22M2 12H22M2 19H22','M5 3H19V22L12 17L5 22Z']
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>'
// Entries generated from the editorial collections. Only rendered text reaches card markup.
const editorial=window.publication||{home:{},entries:[]}
const cleanText=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const additions=[],extraGuides=[],newPoints=[]
const entryHTML=document.body.hasAttribute('data-entry')?main.innerHTML:''
for(const e of editorial.entries.slice().sort((a,b)=>String(b.issued).localeCompare(String(a.issued)))){
 const id=e.slug
 if(!/^(story|profile|learn|activity)-[a-z0-9_-]+$/i.test(id)||Object.hasOwn(meta,id))continue
 const profile=e.kind==='leaders',report=e.kind==='reports'
 const photo=e.photo?.file, file=/^\/uploads\/[\w ./()-]+\.(webp|jpe?g|png|avif)$/i.test(photo)&&!photo.includes('..')?'.'+photo:''
 const title=cleanText(e.title),category=cleanText(e.category||e.audience||'Lesson')
 const row=[id,title,cleanText(e.summary),cleanText(e.region),category,file,[topics.indexOf(e.topic)],[]]
 meta[id]={subtitle:profile?title:'',theme:cleanText(e.theme),lens:category,related:[],entry:e}
 if(file){
  const url=v=>/^https:\/\//.test(v)?cleanText(v):'#'
  const a=e.photo
  images[id]={file,author:cleanText(a.credit),caption:cleanText(a.caption),source:url(a.source),terms:url(a.terms),title:'Original photograph',license:cleanText(a.license),alt:cleanText(a.alt)}
 }
 if(profile||report)additions.push(row)
 else extraGuides.push(row)
 const place=e.location
 if(report&&place?.label&&Number.isFinite(place.lat)&&Math.abs(place.lat)<=90&&Number.isFinite(place.lng)&&Math.abs(place.lng)<=180)
  newPoints.push({name:cleanText(place.label),lat:place.lat,lng:place.lng,region:row[3],slug:id})
}
stories.unshift(...additions.filter(s=>meta[s[0]].entry.kind==='reports'))
profiles.unshift(...additions.filter(s=>meta[s[0]].entry.kind==='leaders'))
const library=[...stories,...profiles,...extraGuides],findItem=id=>library.find(s=>s[0]===id)
const responsive=(f,size)=>!renditions[f]?'':' srcset="'+renditions[f]+'" sizes="'+size+'"'
const offline=location.protocol==='file:'
const routePath=id=>(id==='home'?'./':id+'/')+(offline?'index.html':'')
const validRoutes=new Set(["about", "women", "stories", "explore", "contact", "explained", "research", "resources", "standards", "action", "credits", "saved", "solutions", "action/0", "action/1", "action/2", "action/3", "action/4", "action/5", "action/6", "action/7", "action/8", "lesson/0", "lesson/1", "lesson/2", "lesson/3", "lesson/4", "lesson/5", "topic/0", "topic/1", "topic/2", "topic/3", "topic/4", "explore/0", "explore/1", "explore/2", "explore/3", "explore/4", "explore/5", "explore/6", "explore/7", "explore/8", "explore/9", "explore/10", "credits/turkana", "credits/forests", "credits/land", "credits/drought", "credits/data", "credits/seaweed", "credits/mangroves", "credits/terraces", "credits/coffee", "credits/solar", "credits/burao", "credits/ice"])
if(!offline&&location.pathname.endsWith('/index.html')){
 const clean=new URL(location.href)
 clean.pathname=clean.pathname.slice(0,-10)
 history.replaceState(history.state,'',clean)
}
const imgFile=p=>p.startsWith('./uploads/')?p:p+'.webp'
const img=p=>p?'<img loading="lazy" alt=""'+responsive(imgFile(p),'(max-width:740px) 92vw, 32vw')+' src="'+imgFile(p)+'">':'', link=(id,t,c='')=>'<a class="'+c+'" href="'+routePath(id)+'">'+t+'</a>'
const logo=link('home','<img src="logo.png" alt=""><span>SAFE HAVEN<small>Climate. People. Perspectives.</small></span>','brand')
const menus={Discover:[['explore','Explore Africa','photos/mangroves'],['stories','Stories','photos/turkana']],Learn:[['explained','Learn the basics','photos/drought'],['action','What you can do','photos/coffee'],['research','Research & Data','photos/seaweed'],['resources','Resources','photos/terraces']],'Take Action':[['action','What you can do','photos/coffee'],['solutions','Local solutions','photos/seaweed']],About:[['about','Our story','photos/mangroves'],['standards','Editorial standards','photos/solar'],['contact','Contact & corrections','photos/ice']]}
$('header').innerHTML=logo+'<nav id="navigation" aria-label="Main"><button id="dismiss" aria-label="Close menu">Close ×</button>'+link('home','Home')+link('women','Women Leading','womenNav')+Object.entries(menus).map(([k,v])=>'<div><button aria-expanded="false">'+k+' <i></i></button><aside>'+v.map(([u,t,p])=>link(u,img(p)+t)).join('')+'</aside></div>').join('')+'</nav><div class="tools"><button aria-label="Search" id="find">'+icon(6)+'</button>'+link('saved',icon(8)+'<span>Saved</span>','saved')+'<button id="hamb" aria-controls="navigation" aria-label="Menu" aria-expanded="false">'+icon(7)+'</button></div>'
$('footer').innerHTML=logo+'<div>'+link('stories','Stories')+link('women','Women Leading')+link('explained','Learn')+link('action','What you can do')+link('resources','Resources')+link('standards','Editorial standards') +link('about','About')+link('contact','Contact & corrections')+'</div><small>Independent climate storytelling from East Africa · '+link('credits','Image credits and licences')+'</small>'
const narrow=matchMedia('(max-width:1050px)')
function panel(on,restore=false){
 const nav=$('nav')
 nav.classList.toggle('open',on)
 $('#hamb').ariaExpanded=String(on)
 document.body.classList.toggle('menuUp',on)
 for(const el of document.querySelectorAll('main,footer,.skip,header>.brand,.tools'))el.inert=on
 if(on)$('#dismiss').focus()
 else if(restore)$('#hamb').focus()
}
function closeMenus(all=true){
 document.querySelectorAll('nav div button').forEach(b=>b.ariaExpanded='false')
 if(all&&$('nav').classList.contains('open'))panel(false)
}
narrow.addEventListener('change',()=>closeMenus())
document.onclick=e=>{
 const b=e.target.closest('nav div button')
 if(b){const open=b.ariaExpanded==='true';closeMenus(false);b.ariaExpanded=String(!open)}
 else if(e.target.closest('#hamb'))panel(true)
 else if(e.target.closest('#dismiss')){closeMenus(false);panel(false,true)}
 else closeMenus()
 const anchor=e.target.closest('a')
 if(anchor&&dialog.open)dialog.close()
 if(anchor&&anchor.hash&&anchor.href===location.href&&anchor.hash!=='#main'&&!e.ctrlKey&&!e.metaKey)render()
}
document.onkeydown=e=>{
 if(dialog.open)return
 const open=$('nav').classList.contains('open')
 if(e.key==='Escape'){
  if(open){closeMenus(false);panel(false,true)}
  else{const b=$('nav button[aria-expanded=true]');closeMenus();b?.focus()}
 }
 if(open&&e.key==='Tab'){
  const all=[...document.querySelectorAll('nav a,nav button')].filter(el=>el.getClientRects().length)
  if(e.shiftKey&&document.activeElement===all[0]){e.preventDefault();all.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement===all.at(-1)){e.preventDefault();all[0].focus()}
 }
}
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenus()})
let saved=[];try{saved=JSON.parse(localStorage.shSaved||'[]')}catch{}
if(!Array.isArray(saved))saved=[]
if(saved.includes('pump'))saved=[...new Set(saved.map(id=>id==='pump'?'turkana':id))]
const mini=s=>link(s[0],img(s[5])+'<div><label>'+s[4]+'</label><strong>'+s[1]+'</strong></div>','mini')
function search(){
 const q=$('dialog input').value.trim().toLowerCase()
 const guides=[...learn.lessons.map((l,i)=>['lesson/'+i,l[1],l.join(' '),'','Learn','']),...learn.actions.map((l,i)=>['action/'+i,l[1],l.join(' '),'','What you can do',''])]
 $('#results').innerHTML=[...library,...guides].filter(s=>[...s,...(s[6]||[]).map(i=>topics[i]),...(s[7]||[]).map(i=>sources[i])].join(' ').toLowerCase().includes(q)).map(mini).join('')||'<p>No matches. Try another place or topic.</p>'
}
$('#find').onclick=()=>{dialog.showModal();$('dialog input').focus();search()};$('dialog input').oninput=search
const cards=ss=>'<div class="cards">'+ss.map(s=>link(s[0],(s[5]?img(s[5]):'<div class="typecover">'+meta[s[0]].lens+'</div>')+'<label>'+s[4]+' · '+s[3]+'</label><h2>'+s[1]+'</h2><p>'+s[2]+'</p>')).join('')+'</div>'
const section=t=>'<div class="rule">'+t+'</div>'
const featured=['turkana','seaweed','solar'].map(findItem)
const features=[
  {image:'photos/turkana', place:'Turkana, Kenya', title:'When the rains<br> don’t come, who<br> walks for water?', deck:'Drought dried up rivers in Turkana. In Kalopiria, UNICEF built a solar-powered water system that brought water within a 20-minute walk of Mary Lokwalop’s home.', fact:'69%', detail:'of people in Kenya without drinking water on their premises relied on a woman or girl aged 15 or older to collect it.', source:'Kenya · DHS 2022', to:'data'},
  {image:'photos/seaweed',place:'Zanzibar, Tanzania',title:'When the shallows<br> get too warm<br> for seaweed',deck:'Cooler water lies offshore. Getting there presents new risks for women who farm the coast.',fact:'25 women', detail:'Growers from two villages volunteered to try farming in deeper water.',source:'Sea PoWer · 2019',to:'seaweed'},
  {image:'photos/solar',place:'Tanzania',title:'What kerosene<br> savings bought<br> Elizabeth',deck:'Switching to solar lighting helped Elizabeth Mukwimba pay for a new roof.',fact:'2015', detail:'An archive account of one household’s experience with off-grid power.',source:'Source · DFID',to:'solar'}
]
const firstStory=stories.find(s=>s[0]===editorial.home.lead&&s[5])||stories.find(s=>meta[s[0]].entry?.featured&&s[5])
if(firstStory){
 const idx=featured.indexOf(firstStory)
 if(idx>=0){
  features.unshift(...features.splice(idx,1))
  featured.unshift(...featured.splice(idx,1))
 }else{
  featured.pop();features.pop()
  featured.unshift(firstStory)
  features.unshift({image:firstStory[5],place:firstStory[3],title:firstStory[1],deck:firstStory[2]})
 }
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let disposeHero=()=>{}, pausedByReader=false, lastSlide=0
function home(){
  const featureHTML=features.map((f,i)=>`
    <div class="scene" aria-hidden="true">
      <img alt="${images[featured[i][0]].alt}" ${responsive(imgFile(f.image),'100vw')} fetchpriority="${i===lastSlide?'high':'auto'}" src="${imgFile(f.image)}">
    </div>`).join('')
  const copy=features.map((f,i)=>`
    <div class="story-copy" role="group" aria-roledescription="slide" aria-label="${i+1} of 3" inert>
      <div class="eyebrow">${featured[i][4]} <span></span> ${f.place}</div>
      <h2>${f.title}</h2>
      <p>${f.deck}</p>
      ${link(featured[i][0],'Read the full story','pill')}
      ${!f.to?'':link(f.to,'<strong>'+f.fact+'</strong>'+f.detail+'<small>'+f.source+'</small>','context')}
    </div>`).join('')
  main.innerHTML=`
    <h1 class="sr">Safe Haven · Climate stories of East Africa</h1><section class="cover" aria-label="Featured stories" aria-roledescription="carousel">
      ${featureHTML}
      <div class="stack">${copy}</div>
      <button class="motionText" id="hold">Pause stories</button>
      <a class="credit" href="${routePath('credits')}"></a>
      <span class="sr" role="status"></span>
    </section>
    <section class="leadership">
      <div class="portrait"><a href="${routePath('wangari-maathai')}"><img loading="lazy" ${responsive('photos/maathai-1176.webp','256px')} src="photos/maathai-1176.webp" width="1176" height="1268" alt="Wangari Maathai"></a><a href="${routePath('credits/forests')}">Martin Rowe / Oregon State University · CC BY-SA 2.0</a></div>
      <div><a href="${routePath('women')}" class="eyebrow">Women Leading</a><h2><a href="${routePath('wangari-maathai')}">Wangari Maathai</a></h2><p>A tree could grow in a neighbour’s garden. Its survival could determine whether the woman who grew it got paid. Wangari Maathai explained why in 2004.</p><a class="underline" href="${routePath('wangari-maathai')}">Read her profile</a></div>
      <div class="also"><label>More voices</label>${['flower-ezekiel-msuya','michelle-koyaro-matengo'].map(id=>{const s=findItem(id);return link(id,'<strong>'+s[1]+'</strong><span>'+s[2]+'</span>')}).join('')}${link('women','Meet all '+profiles.length+' women','underline')}</div>
    </section>
    <div role="navigation" class="index" aria-label="Browse by topic">
      <b>Topics</b>
      ${['Everyday life','Gender & inequality','Women leading','Climate science','Taking action'].map((t,i)=>link(i===2?'women':i===4?'action':'topic/'+i,t)).join('')}
    </div>
    <section class="news">
      ${link('drought','<label>Horn of Africa</label><h2>The rains returned. The herds took longer.</h2><span>Read the story</span>','feature')}
      <div>${section('More stories')+[...(editorial.home.recent?stories.filter(s=>meta[s[0]].entry&&!featured.includes(s)).map(s=>s[0]):[]),'terraces','coffee','mangroves'].slice(0,3).map(id=>mini(findItem(id))).join('')+link('stories','Browse all stories','underline')}</div>
    </section>
    <a href="${routePath('explore')}" class="atlasInvite"><img loading="lazy" src="east.svg" alt=""><div><label>Story atlas</label><h2>Explore East Africa</h2><p>From the high slopes of the Rwenzori to Zanzibar’s seaweed farms.</p><span class="underline">Find stories by place</span></div></a>`
  main.insertAdjacentHTML('beforeend','<section class="gateway">' +link('explained','<label>Learn</label><h2>How do you read a forecast?</h2><p>Try six short lessons using examples from East Africa.</p>')+link('action','<label>What you can do</label><h2>Choose a first step</h2><p>Start at home, on campus or in your community.</p>')+'</section>')
  initCover()
}

function initCover(){
  const cover=$('.cover'), play=$('#hold'), slides=[...cover.querySelectorAll('.story-copy')]
  const scenes=[...cover.querySelectorAll('.scene')]
  const lifetime=new AbortController(), signal=lifetime.signal
  const duration=6000
  let active=-1, clock, visible=true, paused=pausedByReader||motion.matches
  function sync(){
    const held=paused||document.hidden||!visible||dialog.open||$('header [aria-expanded=true]')||
      cover.querySelector('.story-copy a:focus-visible')||cover.querySelector('.story-copy a:hover')&&matchMedia('(hover:hover)').matches
    clearTimeout(clock)
    if(!held&&!signal.aborted)clock=setTimeout(()=>show(active+1),duration)
    play.textContent=paused?'Resume stories':'Pause stories'
  }
  function show(index,manual=false,direction=1){
    let i=(index+features.length)%features.length
    if(i===active)return
    const old=active
    lastSlide=active=i
    const current=images[featured[i][0]]
    $('.credit').textContent=({turkana:'Kataboi, 2011',seaweed:'Uroa, 2010',solar:'Tanzania, 2015'}[featured[i][0]]||featured[i][3])+' · '+current.author
    $('.credit').href=routePath(meta[featured[i][0]].entry?featured[i][0]:'credits/'+featured[i][0])
    clearTimeout(clock)
    slides.forEach((item,j)=>{
      item.inert=j!==i; item.setAttribute("aria-hidden",String(j!==i))
      item.classList.toggle('active',j===i)
      scenes[j].classList.toggle('active',j===i);scenes[j].setAttribute('aria-hidden',String(j!==i))

      for(let el of [scenes[j],item]) el.getAnimations().forEach(a=>a.cancel())
    })

    if(manual)cover.querySelector('[role=status]').textContent=featured[i][1]
    if(old!==-1&&!motion.matches){
      const ease='cubic-bezier(.25,.65,.2,1)'
      scenes[old].animate([{opacity:1,transform:'translateX(0)'},{opacity:1,transform:'translateX('+(-direction*9)+'%)'}],{duration:900,easing:ease})
      scenes[i].animate([{transform:'translateX('+(direction*100)+'%)'},{transform:'translateX(0)'}],{duration:900,easing:ease})
      slides[old].animate([{opacity:1},{opacity:0}],{duration:160})
      slides[i].animate([{opacity:0},{opacity:1}],{duration:440,delay:170,fill:'backwards',easing:ease})
    }
    sync()
  }

  play.onclick=()=>{pausedByReader=paused=!paused;sync()}
  cover.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const d=e.key==='ArrowLeft'?-1:1

    if(e.target.closest('a'))play.focus({preventScroll:true})
    show(active+d,true,d)
  }
  let start
  cover.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
  cover.addEventListener('touchend',e=>{
    if(!start)return
    const t=e.changedTouches[0], dx=start.clientX-t.clientX,dy=start.clientY-t.clientY
    if(Math.abs(dx)>52&&Math.abs(dy)<Math.abs(dx)*.6)show(active+Math.sign(dx),true,Math.sign(dx))
    start=null
  },{passive:true})
  motion.addEventListener('change',()=>{paused=motion.matches||pausedByReader;sync()},{signal})
  document.addEventListener('visibilitychange',sync,{signal})
  for(const name of ['focusin','focusout','pointerover','pointerout'])cover.addEventListener(name,e=>{if(e.target.closest('.story-copy a'))queueMicrotask(sync)},{signal})
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(cover)
  const menus=new MutationObserver(sync)
  menus.observe(dialog,{attributes:true,attributeFilter:['open']})
  menus.observe($('header'),{subtree:true,attributes:true,attributeFilter:['aria-expanded']})
  disposeHero=()=>{clearTimeout(clock);observer.disconnect();menus.disconnect();lifetime.abort()}
  show(lastSlide)
}
const intro=(t,d)=>'<h1>'+t+'</h1><p class="lead">'+d+'</p>'
const src=ids=>ids.map(i=>'<a class="source" href="'+urls[i]+'" target="_blank" rel="noopener">'+sources[i]+'</a>').join('')
function photoFigure(id){
  const p=images[id]
  return `<figure class="documentary ${id}"><img loading="lazy" src="${p.file}" ${responsive(p.file,'(max-width:740px) 92vw, 880px')} alt="${p.alt}"><figcaption>${p.caption} <span>${p.author} · <a href="${p.source}" target="_blank" rel="noopener">${p.title}</a> · <a href="${p.terms}" target="_blank" rel="noopener">${p.license}</a></span></figcaption></figure>`
}
function imageCredits(slug){
  const ids=Object.keys(images)
  if(ids.includes(slug))ids.unshift(...ids.splice(ids.indexOf(slug),1))
  main.innerHTML=intro('Image credits','Photography and maps from the Safe Haven archive.')+'<p class="rights">The links below give the original files and reuse terms. Images are resized and converted for the web. Covers, thumbnails and social previews may be cropped. Adapted images retain their original licence, including the ShareAlike terms where applicable. The credits apply wherever each image appears.</p><div class="credits-list">'+ids.map(id=>'<div>'+photoFigure(id)+link(id,findItem(id)[1],'underline')+'</div>').join('')+'</div>'
}
function article(s){

const m=meta[s[0]], person=!!m.subtitle
if(m.entry){
 const other=library.filter(r=>r!==s&&(m.entry.related?.includes(r[0])||meta[r[0]].entry?.related?.includes(s[0])))
 main.innerHTML=entryHTML+(other.length?section('Related reading')+other.map(mini).join(''):'')
 if(!$('#save'))return
 $('#save').hidden=$('#share').hidden=false
}else main.innerHTML=articleHTML(s)+section('Keep reading')+(person?(m.related.length?mini(findItem(m.related[0])):link('women','Explore Women Leading','underline')):cards(stories.filter(x=>x!==s&&x[6].some(t=>s[6].includes(t))).slice(0,3)))
let b=$('#save');b.innerHTML=icon(8)+'<span></span>';function state(){const on=saved.includes(s[0]);b.ariaPressed=String(on);b.setAttribute("aria-label",on?"Remove from saved":"Save story");b.querySelector('span').textContent=on?'Saved':'Save story'}state();b.onclick=()=>{saved=saved.includes(s[0])?saved.filter(x=>x!==s[0]):saved.concat(s[0]);try{localStorage.shSaved=JSON.stringify(saved)}catch{b.title='Changes are only available for this visit'}state();if(!motion.matches)b.querySelector('svg').animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:320,easing:'ease-out'})}
$('#share').onclick=async e=>{try{const btn=e.currentTarget;await navigator.clipboard.writeText(new URL(routePath(s[0]),document.baseURI).href);btn.textContent='Link copied';setTimeout(()=>btn.textContent='Copy link',2000)}catch{prompt('Copy this link',location.href)}}}
const places=['Kenya','Uganda','Horn of Africa','Rwanda','Tanzania','Ethiopia','Global']
for(const s of stories)if(s[3]&&!places.includes(s[3]))places.push(s[3])
const inRegion=(s,p)=>s[3]===p||s[0]==='drought'&&['Kenya','Ethiopia'].includes(p)||p==='Horn of Africa'&&s[3]==='Ethiopia'
function paginate(parent,limit=6){
 let items=[...parent.children]
 if(items.length<=limit)return
 let shown=limit
 items.slice(limit).forEach(item=>item.hidden=true)
 const b=document.createElement('button')
 b.className='more underline'
 parent.after(b)
 function update(){b.textContent='Load more ('+(items.length-shown)+' left)'}
 b.onclick=()=>{
 const next=items[shown]
 items.slice(shown,shown+limit).forEach(item=>item.hidden=false)
 shown=Math.min(items.length,shown+limit)
 next.focus({preventScroll:true})
 next.scrollIntoView({block:'nearest'})
 if(shown===items.length)b.remove();else update()
 }
 update()
}
function archive(id,v){
let [title,desc,list]={stories:['Stories','Women, land and climate across East Africa. Browse all '+stories.length+' stories or narrow the collection below.',stories],topic:[topics[v],'A collection from our editorial pillars.',stories.filter(s=>s[6].includes(+v))],saved:['Saved stories','Your reading list on this device.',library.filter(s=>saved.includes(s[0]))],solutions:['Local solutions','What communities are trying, and what to ask about the results.',stories.filter(s=>s[6].includes(4))]}[id]
main.innerHTML=intro(title,desc)+(id==='stories'?'<div class="filters">'+[places,[...new Set(stories.map(s=>s[4]))],topics].map((a,i)=>'<select aria-label="'+['Place','Format','Topic'][i]+'"><option value="">All '+['places','formats','topics'][i]+'</option>'+a.map(t=>'<option>'+t+'</option>').join('')+'</select>').join('')+'<button id="clearStories">Reset</button></div>':'')+'<section id="listing" aria-live="polite"></section>'
function filter(){let [p,f,t]=Array.from(main.querySelectorAll('select'),a=>a.value);let matches=list.filter(s=>(!p||inRegion(s,p))&&(!f||s[4]===f)&&(!t||s[6].includes(topics.indexOf(t))));$('#listing').innerHTML=matches.length?(id==='saved'?matches.map(mini).join(''):cards(matches)):'<p>'+(id==='saved'?'Open a story and choose Save story to keep it here.':'No stories match these filters.')+'</p>'+link('stories','Browse all stories','underline');let grid=$('#listing .cards');if(grid)paginate(grid)}
if($('#clearStories'))$('#clearStories').onclick=()=>archive('stories')
main.querySelectorAll('select').forEach(el=>el.onchange=filter);filter()}
let disposeAtlas=()=>{}, globeLoad
const sites=[
 ['Turkana',3.5,36,'turkana','County overview · Kenya'],
 ['Burao',9.52,45.54,'burao','Town overview · Somaliland'],
 ['Mathare',-1.26,36.86,'mathare','Nairobi · Kenya'],
 ['Zanzibar',-6.15,39.35,'seaweed','Unguja · Tanzania'],
 ['Rwenzori',.4,29.9,'ice','Mountain range · Uganda and DR Congo']
].map(([name,lat,lng,slug,region])=>({name,lat,lng,slug,region}))
for(const point of newPoints){
 const shared=sites.find(p=>p.name===point.name&&Math.abs(p.lat-point.lat)<.1&&Math.abs(p.lng-point.lng)<.1)
 if(shared)(shared.more??=[]).push(point.slug)
 else sites.push(point)
}
function explore(v){
 const labels=[...places.slice(0,6),...sites.map(p=>p.name)]
 const picks=(start,end)=>labels.slice(start,end).map((name,j)=>'<button data-place="'+(start+j)+'" aria-pressed="false">'+name+'</button>').join('')
 main.innerHTML='<section class="world"><div class="earth"><img src="earth-still.webp" alt="Satellite-derived terrain globe centred on East Africa"><div id="webgl" aria-hidden="true"></div></div><div class="locator"><label>Story atlas</label><h1>Explore East Africa</h1><p>Choose a labelled point or a place below. Points mark the general area of a story.</p><div class="selectors">'+picks(6)+'</div><label>Countries & regions</label><div class="selectors">'+picks(0,6)+'</div><div id="selection" aria-live="polite"></div><button id="overview">Reset view</button></div></section><div id="shelf"></div><p class="attribution">Terrain imagery · <a href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/">NASA Earth Observatory, Blue Marble</a> · <a href="globe-license.txt">Globe.gl licence</a></p>'
 const root=$('#webgl'), home={lat:2,lng:37,altitude:1.65}
 const centres=[[.4,37.9],[1.4,32.3],[7,43],[-1.95,29.9],[-6.2,35],[9,39.6]]
 let chosen=-1,world,frame,resize,dead=false,stamp=0,drag=null,manual=false
 const ground=$('.earth')
 function project(lat,lng){
  const r=Math.PI/180,p=lat*r,q=(lng-37)*r,o=2*r
  return [400+365*Math.cos(p)*Math.sin(q),400-365*(Math.sin(p)*Math.cos(o)-Math.cos(p)*Math.cos(q)*Math.sin(o))]
 }
 const pins=sites.map(p=>project(p.lat,p.lng))
 const offsets=[[-1,-1],[1,-1],[1,0],[1,1],[-1,1]]
 while(offsets.length<sites.length)offsets.push([offsets.length%2?1:-1,1])
 const dots=sites.map(()=>{const el=document.createElement('span');el.className='stillPin';el.setAttribute('aria-hidden','true');ground.append(el);return el})
 const leaders=sites.map(()=>{
   const line=document.createElement('span')
   line.className='leader';line.setAttribute('aria-hidden','true');ground.append(line);return line
 })
 const tags=sites.map((p,j)=>{
   const b=document.createElement('button')
   b.type='button';b.className='mapTag';b.tabIndex=-1
   b.textContent=p.name
   b.style.setProperty('--side',offsets[j][0])
   b.style.setProperty('--rise',offsets[j][1])
   b.onclick=()=>select(j+6);ground.append(b);return b
 })
 const halo=document.createElement('div')
 halo.className='halo';halo.setAttribute('aria-hidden','true');ground.append(halo)
 function align(){
   const live=world&&root.classList.contains('ready')
   const w=ground.clientWidth
   const xy=(p,j)=>live?world.getScreenCoords(p.lat,p.lng,.004):{x:pins[j][0]*w/800,y:pins[j][1]*w/800}
   const pos=(el,x,y)=>{el.style.left=x+'px';el.style.top=y+'px'}
   tags.forEach((el,j)=>{
     const {x,y}=xy(sites[j],j)
     el.hidden=x<0||x>w||y<0||y>w
     pos(el,x,y)
     const line=leaders[j],dx=offsets[j][0]*(innerWidth<=450?18:26),dy=offsets[j][1]*38
     line.hidden=el.hidden
     pos(line,x,y)
     line.style.width=Math.hypot(dx,dy)+'px'
     line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)'
     pos(dots[j],x,y);dots[j].hidden=!!live||el.hidden
     el.classList.toggle('chosen',chosen===j+6)
   })
   halo.hidden=chosen<0
   if(chosen>=0){
     let x,y
     if(chosen>=6)({x,y}=xy(sites[chosen-6],chosen-6))
     else{
       const [lat,lng]=centres[chosen],rad=Math.PI/180
       if(live)({x,y}=world.getScreenCoords(lat,lng,.004))
       else{const p=project(lat,lng);x=p[0]*w/800;y=p[1]*w/800}
     }
     pos(halo,x,y);halo.classList.toggle('region',chosen<6)
   }
 }
 const labelsObserver=new ResizeObserver(align);labelsObserver.observe(ground)
 root.onpointerdown=e=>{
   if(!world||e.target.closest('button')||!e.isPrimary)return
   drag={x:e.clientX,y:e.clientY,view:world.pointOfView(),id:e.pointerId}
 }
 root.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId||!world)return
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(!drag.started&&Math.abs(dx)<6)return
   if(!drag.started&&Math.abs(dy)>Math.abs(dx)){drag=null;return}
   root.setPointerCapture(e.pointerId);drag.started=manual=true;$('#overview').hidden=false
   const clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
   world.pointOfView({...drag.view,lng:clamp(drag.view.lng-dx*.045,25,49),lat:clamp(drag.view.lat+dy*.028,-10,14)},0)
 }
 root.onpointerup=root.onpointercancel=root.onlostpointercapture=()=>drag=null
 function select(i){
  chosen=i;manual=false;align()
  const point=sites[i-6],country=labels[i],all=i===-1
  const matches=point?[point.slug,...point.more||[]].map(findItem):stories.filter(s=>all?s[3]!=='Global':inRegion(s,country))
  const people=profiles.filter(s=>point?s[0]==='flower-ezekiel-msuya'&&i===9||s[0]==='michelle-koyaro-matengo'&&i===8:!all&&(s[3].includes(country)||i===2&&/Ethiopia|Somalia/.test(s[3])))
  still.alt=all?'Globe centred on East Africa':'East Africa · Selected area, '+country
  main.querySelectorAll('[data-place]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.place===i)))
  $('#selection').innerHTML=all?'':'<label>'+country+' · '+(point?point.region:matches.length+(matches.length===1?' story':' stories'))+'</label>'+mini(matches[0])
  $('#overview').hidden=all
  $('#shelf').innerHTML=(matches.length>1?section(all?'Around East Africa':'More from '+country)+cards(all?matches:matches.slice(1)):'')+(people.length?section('Women in focus')+people.map(mini).join(''):'')+link('stories','All stories','underline')
  if($('#shelf .cards'))paginate($('#shelf .cards'))
  if(world){
   world.pointOfView(all?home:point?{lat:point.lat,lng:point.lng,altitude:.41}:{lat:centres[i][0],lng:centres[i][1],altitude:.68},850)
   stamp=performance.now()+1900
   root.querySelectorAll('.beacon').forEach(b=>b.classList.toggle('picked',+b.dataset.index===i))
  }
 }
 const still=$('.earth>img')
 still.onclick=e=>{
  const bounds=still.getBoundingClientRect()
  const x=(e.clientX-bounds.left)/bounds.width*800,y=(e.clientY-bounds.top)/bounds.height*800
  const distances=pins.map(([a,b])=>Math.hypot(x-a,y-b))
  const d=Math.min(...distances)
  if(d<Math.max(14,16000/bounds.width))select(6+distances.indexOf(d))
 }
 main.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>select(+b.dataset.place))
 $('#overview').onclick=()=>select(-1)
 select(/^\d+$/.test(v)&&+v<labels.length?+v:-1)
 function stop(){
  cancelAnimationFrame(frame);resize?.disconnect()
  root.classList.remove('ready')
  if(world){world.pauseAnimation();world._destructor?.();world=null}
  root.replaceChildren();align()
 }
 async function start(){
  if(motion.matches||navigator.connection?.saveData)return
  try{
   const loadScript=file=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=file;s.onload=resolve;s.onerror=reject;document.head.append(s)})
   globeLoad??=Promise.all([loadScript('globe.gl.min.js'),location.protocol==='file:'?loadScript('offline-earth.js'):null])
   await globeLoad
   if(dead||motion.matches||world)return
   world=new Globe(root,{animateIn:false,rendererConfig:{alpha:true,antialias:true}})
   world.width(root.clientWidth).height(root.clientHeight).backgroundColor('rgba(0,0,0,0)').globeImageUrl(window.localGlobeTexture||'earth-terrain.jpg').atmosphereColor('#8be9db').atmosphereAltitude(.13)
    .onGlobeReady(()=>{if(!dead&&world)root.classList.add('ready')})
    .htmlElementsData(sites).htmlAltitude(.004).htmlElement(p=>{
      const b=document.createElement('button')
      b.className='beacon';b.setAttribute("aria-label",p.name);b.title=p.name;b.tabIndex=-1;b.dataset.index=sites.indexOf(p)+6
      b.onclick=()=>select(+b.dataset.index);return b
    })
   world.controls().enabled=false;root.style.touchAction='pan-y pinch-zoom';world.controls().enableDamping=false
   world.renderer().setPixelRatio(Math.min(devicePixelRatio,1.6))
   world.renderer().domElement.addEventListener('webglcontextlost',stop,{once:true})
   resize=new ResizeObserver(()=>world?.width(root.clientWidth).height(root.clientHeight));resize.observe(root)
   world.pointOfView(home,0);select(chosen)
   let elapsed=0,last=0
   function drift(t){
    if(!world||dead)return
    if(stamp>=t)elapsed=0
    if(!manual&&!drag&&!ground.matches(':hover')&&chosen===-1&&t>stamp){
     elapsed+=Math.min(50,t-last)
     world.pointOfView({...home,lng:37+3*Math.sin(elapsed/9200)},0)
    }
    last=t
    align();frame=requestAnimationFrame(drift)
   }
   frame=requestAnimationFrame(drift)
  }catch{stop()}
 }
 const change=()=>motion.matches?stop():start()
 motion.addEventListener('change',change)
 if(/^(slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType||'')&&!motion.matches&&!navigator.connection?.saveData){
  const enable=document.createElement('button')
  enable.className='underline';enable.textContent='Load interactive 3D globe'
  enable.onclick=()=>{enable.remove();start()}
  $('.locator').append(enable)
 }else start()
 disposeAtlas=()=>{dead=true;labelsObserver.disconnect();motion.removeEventListener('change',change);stop();disposeAtlas=()=>{}}
}
const formspreeId='moewpppj'
function initContact(){
 const f=$('#contactForm'),btn=f.querySelector('button'),status=f.querySelector('[role=status]')
 f.onsubmit=async e=>{
  e.preventDefault()
  if(!formspreeId||btn.disabled)return
  btn.disabled=true
  status.textContent='Sending…'
  try{
   const response=await fetch('https://formspree.io/f/'+formspreeId,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
   if(!response.ok)throw Error()
   f.reset()
   status.textContent='Thank you. Your message was sent.'
  }catch{status.textContent='We could not confirm delivery. Your message is still here. Please try again.'}
  finally{btn.disabled=false}
 }
 if(formspreeId){btn.disabled=false;status.textContent=''}
}
function info(id){
const pages={
about:intro('Our story','Safe Haven is an independent climate publication rooted in East Africa.')+'<p>We started with a question. When the weather changes, whose working day changes with it?</p><p>We follow that question from water points in Turkana to farms in Uganda. Women’s experiences and expertise guide what we cover, from the science of drought to the decisions that shape a harvest.</p>'+photoFigure('mangroves')+'<p>Our first collection draws on published reporting and research. We want to grow into a home for interviews, films and original reporting from across Africa.</p><h2>Meet the founder</h2><figure class="documentary"><img src="photos/laveria-mwai.webp" alt="Laveria Wanja Mwai seated on a swing" loading="lazy"><figcaption>Laveria Wanja Mwai · Founder, Safe Haven</figcaption></figure><p>Laveria Wanja Mwai founded and manages Safe Haven. In 2025, Spore Initiative listed her as a co-facilitator of a workshop on reproductive health justice and accessibility for adolescent girls and young women. <a href="https://spore-initiative.org/en/processes/facilitation/women-health-justice" target="_blank" rel="noopener">Read the workshop listing</a>.</p><h2>Our mission</h2><p>To make the connections between climate change and women’s lives across East Africa clear through accessible, evidence-based stories and practical learning.</p><h2>Our vision</h2><p>An East Africa where women’s experiences, knowledge and leadership are central to public understanding of climate change and the decisions that shape responses to it.</p><h2>Why Safe Haven began</h2><p>Safe Haven grew from an interest in how women’s access to resources, health and decision-making shapes their lives. The publication brings that concern to climate change, exploring how women experience its effects and lead responses in their communities.</p><h2>Funding</h2><p>Safe Haven is currently funded by its founder, Laveria Wanja Mwai. We will disclose future grants, sponsorships and partnerships that could influence our work.</p><h2>How we report</h2><p>These stories and profiles draw on published sources. Safe Haven conducted no original interviews for this collection.</p>'+link('contact','Contact & corrections','underline')+link('standards','Read our editorial standards','underline'),
contact:intro('Contact & corrections','Ask a question, suggest a story or tell us about an error.')+`
<form id="contactForm" method="post">
<label hidden class="trap">Leave blank<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
<label>Your name (optional)<input name="name" autocomplete="name" maxlength="100"></label>
<label>Your email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
<label>What is this about?<select name="topic"><option>General enquiry</option><option>Correction</option><option>Story suggestion</option><option>Partnership</option></select></label>
<label>Message<textarea name="message" rows="7" minlength="5" maxlength="4000" required></textarea></label>
<p>For corrections, include the page title or link, the passage and any supporting evidence. Please leave out sensitive personal information.</p>
<button class="pill" disabled>Send message</button><p role="status" aria-live="polite"></p></form>
<p>Material corrections will carry a dated note explaining what changed.</p>`+link('standards','Editorial standards','underline'),
standards:intro('Editorial standards','How we earn and keep readers’ trust.')+[['Trace the evidence','Link to original sources, identify the place and period behind statistics and distinguish an individual account from a regional trend.'],['Respect people','Seek informed consent, credit contributors and never invent quotations. Include women’s decisions and expertise alongside the challenges they face.'],['Label the work','Identify published research separately from first-hand reporting. Caption archive photographs with their date and location. Explain when the people or places shown differ from those in the reporting. Link to the original file and its reuse terms.'],['Protect independence','Disclose funding and conflicts. Partners cannot approve conclusions. Correct material errors promptly with a dated note explaining the change.']].map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join(''),
}
main.innerHTML='<div class="body">'+pages[id]+'</div>';if(id==='contact')initContact()}
function render(){
disposeHero();disposeAtlas();

const page=document.body.dataset.route||'home'
let raw=location.hash.slice(1)
if(raw==='pump')raw='turkana'
if(raw&&raw!=='main'){
 if(raw==='home'||findItem(raw)||validRoutes.has(raw)){
  const target=new URL(routePath(raw),document.baseURI)
  target.search=location.search
  location.replace(target.href);return
 }
 raw='missing'
}else raw=page
if(document.body.dataset.story&&!document.body.dataset.route){
 const target=new URL(routePath(document.body.dataset.story),document.baseURI)
 target.search=location.search
 location.replace(target.href);return
}
let [id,v,...extra]=raw.split('/')
if(extra.length||v!==undefined&&!['credits','explore','topic','lesson','action'].includes(id)||v!==undefined&&!({credits:()=>!!images[v],explore:()=>/^(?:[0-9]|10)$/.test(v),topic:()=>/^[0-4]$/.test(v),lesson:()=>/^[0-5]$/.test(v),action:()=>/^[0-8]$/.test(v)}[id]?.()===true)||id==='lesson'&&!v)id='missing'
const s=findItem(id)
closeMenus();document.querySelector('nav>a').toggleAttribute('data-current',!id||id==='home');$('.womenNav').toggleAttribute('data-current',id==='women'||!!meta[id]?.subtitle);main.className='inner'
if(id==='credits')imageCredits(v);else if(s)article(s);else if(id==='women')women();else if(['explained','lesson','action','research','resources'].includes(id))academy(id,v);else if(['stories','saved','solutions'].includes(id)||id==='topic'&&/^[0-4]$/.test(v))archive(id,v)
else if(id==='explore')explore(v)
else if(['about','standards','contact'].includes(id))info(id)
else if(id==='home'){main.className='';home()}
else main.innerHTML=intro('Page not found','This address does not match a page in Safe Haven.')+link('stories','Browse stories','underline')
document.title=(main.className?$('h1').textContent:'Climate stories of East Africa')+' | Safe Haven';main.focus({preventScroll:true});scrollTo(0,0)}
document.querySelector(".skip").onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()};document.querySelector(".saved").setAttribute("aria-label","Saved");window.onhashchange=render;

function evidence(keys){
 return keys.split(' ').map(k=>k.startsWith('R')?src([Number(k.slice(1))-1]):'<a class="source" href="'+learn.references[k][1]+'" target="_blank" rel="noopener">'+learn.references[k][0]+'</a>').join('')
}
function relatedActivities(id){
 const links=[...additions,...extraGuides].filter(row=>meta[row[0]].entry.related?.includes(id)).map(mini).join('')+learn.guides.map((g,i)=>g[4].includes(id)?link('action/'+i,learn.actions[i][1],'source'):'').join('')
 return links?section('Related activities')+links:''
}
function guideInfo(i){
 const [summary,time,needs]=learn.guides[i]
 return '<p>'+summary+'</p><p><strong>Time</strong> '+time+'<br><strong>Cost</strong> No purchase needed. Data or call charges may apply.<br><strong>You need</strong> '+needs+'</p>'
}
function articleHTML(s){
 const [id,title,summary,place,format,,tags,refs,...body]=s,m=meta[id],person=!!m.subtitle
 const photo=images[id]?id:id==='wangari-maathai'?'forests':null
 const headers=m.headers || (id==='seaweed'?{2:m.heading,5:'A new way to farm',8:'Who could keep going?'}:{[id==='burao'||id==='mathare'?3:2]:m.heading})
 const content=body.map((p,i)=>(headers[i]?'<h2>'+headers[i]+'</h2>':'')+'<p>'+p+' '+m.citations[i].map(n=>'<a class="cite" href="'+urls[refs[n-1]]+'" target="_blank" rel="noopener" aria-label="Source '+n+' · '+sources[refs[n-1]]+'">['+n+']</a>').join(' ')+'</p>'+(id==='data'&&i===2?breakdown():'')+(id==='seaweed'&&i===3?compare():'')).join('')
 const friends=m.related.map(findItem)
 return '<article><label>'+link(person?'women':'stories',person?'Women Leading':'Stories')+' / '+place+' / '+format+'</label>'+intro(title,summary)+'<div class="by">Safe Haven · Published sources only</div><div class="dates">Published <time datetime="2026-12-23">23 December 2026</time><br>Evidence · '+(m.period||[...new Set(refs.map(k=>sources[k].split(' · ').pop()))].join(' / '))+'</div><div class="by">'+Math.max(1,Math.ceil(body.join(' ').split(/\s+/).length/190))+' min read <button id="save"></button><button id="share">Copy link</button></div>'+(photo?photoFigure(photo).replace('loading="lazy"','loading="eager"'):'')+'<div class="body">'+(person?'<h2>'+m.subtitle+'</h2>':'')+content+(m.action?'<div class="try"><label>Try this</label><p>'+m.action+'</p>'+link('action','More ways to take action','underline')+'</div>':'')+relatedActivities(id)+(refs.length?section('Sources'):'')+refs.map((k,i)=>'<a class="source" href="'+urls[k]+'" target="_blank" rel="noopener">['+(i+1)+'] '+sources[k]+'</a>').join('')+(!person&&friends.length?section('Women in focus')+friends.map(mini).join(''):'')+'</div></article>'
}
function bars(title,values,max,caption){
 return '<figure class="bars"><h2>'+title+'</h2>'+values.map(([t,n,u])=>'<div>'+t+' <b>'+n+u+'</b></div><div class="bar" aria-hidden="true"><span style="width:'+100*n/max+'%"></span></div>').join('')+'<figcaption>'+caption+'</figcaption></figure>'
}
function breakdown(){return bars('Who usually collects drinking water?',[['Women and girls aged 15+',63,'%'],['Girls under 15',7,'%'],['Men and boys aged 15+',26,'%'],['Boys under 15',4,'%']],100,'Global share of households that fetch water off premises. WHO and UNICEF, 2023, Figure 20.')}
function compare(){return bars('One dry kilogram, two prices',[['Cottonii',40,' US cents'],['Spinosum',20,' US cents']],40,'Approximate prices in the Sea PoWer report, 2019. Prices vary over time.')}
function women(){
 main.innerHTML=intro('Women Leading','Meet organisers, researchers and growers across East Africa. Their profiles sit alongside personal accounts of living with a changing climate.')+'<div class="filters"><select id="country" aria-label="Country"><option value="">All countries</option>'+[...new Set(['Ethiopia','Kenya','Rwanda','Somalia','Sudan','Tanzania','Uganda',...profiles.filter(s=>meta[s[0]].entry).map(s=>s[3])])].sort().map(p=>'<option>'+p+'</option>').join('')+'</select><select id="theme" aria-label="Theme"><option value="">All themes</option>'+[...new Set(profiles.map(s=>meta[s[0]].theme))].sort().map(t=>'<option>'+t+'</option>').join('')+'</select><input type="search" id="person"  placeholder="Search by name or subject" aria-label="Search profiles"><button id="reset">Reset</button></div><div id="directory" aria-live="polite"></div>'
 function filter(){
  const q=$('#person').value.trim().toLowerCase(), country=$('#country').value
  const rows=profiles.filter(s=>s[3].includes(country)&&(!$('#theme').value||meta[s[0]].theme===$('#theme').value)&&[s[1],s[2],s[3],meta[s[0]].lens,...s.slice(8)].join(' ').toLowerCase().includes(q))
  $('#directory').innerHTML='<label>'+rows.length+' of '+profiles.length+' entries</label>'+rows.map(s=>link(s[0],'<div><label>'+s[3]+' · '+s[4]+'</label><h2>'+s[1]+'</h2></div><p>'+s[2]+'</p>','person')).join('')+(rows.length?'':'<p>Try a wider search or reset the filters.</p>')
  let wrap=document.createElement('div')
  $('#directory').append(wrap)
  wrap.append(...document.querySelectorAll('#directory .person'))
  paginate(wrap,8)
 }
 $('#theme').onchange=$('#person').oninput=$('#country').onchange=filter
 $('#reset').onclick=()=>{$('#theme').value=$('#country').value=$('#person').value='';filter()}
 filter()
}
function academy(id,v){
 const nav='<div class="paths">'+[['explained','Lessons'],['action','What you can do'],['research','Research & Data'],['resources','Resources']].map(([k,t])=>link(k,t,k===(id==='lesson'?'explained':id)?'here':'')).join('')+'</div>'
 const guides=extraGuides.filter(s=>meta[s[0]].entry.kind===(id==='action'?'activities':'lessons'))
 const list=(rows,type)=>guides.map(s=>{
  const e=meta[s[0]].entry
  return link(s[0],'<label>'+s[4]+'</label><h2>'+s[1]+'</h2><p>'+s[2]+'</p>'+(e.duration?'<p>'+[e.duration,e.cost,e.materials].map(cleanText).join(' · ')+'</p>':''),'entry')
 }).join('')+rows.map(([tag,title],i)=>link(type+'/'+i,'<label>'+tag+'</label><h2>'+title+'</h2>'+(type==='action'?guideInfo(i):'<p>'+learn.descriptions[i]+'</p>'),'entry')).join('')
 const actions=id==='action',n=Number(v),row=(actions?learn.actions:learn.lessons)[n]
 let page
 if(row&&(actions||id==='lesson')){
  const [tag,title,desc,task,answer,refs,read]=actions?[...row.slice(0,4),'',...row.slice(4)]:row
  page='<label>'+tag+'</label>'+intro(title,desc)+(actions?guideInfo(n)+'<p>'+learn.guides[n][3]+'</p>':'')+(read==='data'?breakdown():'')+'<div class="try"><label>'+(actions?'Follow through':'Try it yourself')+'</label><p>'+task+'</p>'+(actions?'<h2>Use this as a starting point</h2><p>'+learn.worksheets[n]+'</p><button id="copyTask" class="underline">Copy activity</button>':'<details><summary>Check your thinking</summary><p>'+answer+'</p></details>')+'</div>'+section('Read the evidence')+evidence(refs)+(actions?section('From the collection')+learn.guides[n][4].map(k=>mini(findItem(k))).join(''):read?section('From the collection')+mini(findItem(read)):'')+'<div class="paths">'+link(actions?'action':'explained',actions?'All activities':'All lessons')+link(actions?'action/'+((n+1)%learn.actions.length):n===5?'action':'lesson/'+(n+1),actions?'Next activity':n===5?'Choose an action':'Next lesson')+'</div>'
 }else if(actions){
  page=intro('What you can do','Choose a task that fits your day. Each one comes with a way to tell what changed. These are Safe Haven suggestions informed by the sources alongside them.')+'<div class="paths" id="group">'+['All','Home','Student','Community','Civic action'].map(t=>'<button aria-pressed="'+(t==='All')+'">'+t+'</button>').join('')+'</div><div id="acts">'+list(learn.actions,'action')+'</div>'
 }else if(id==='resources'){
  page=intro('Build your reading list','Choose a question and go straight to the people collecting the evidence.')+[['What weather is expected?','Check the county, dates and time period before using a map.','0 1'],['Why do risks differ?','Start with the African training module. Compare it with accounts from women in Nairobi.','5 R40 R59'],['How can I teach this?','Use UNESCO’s curriculum guidance to plan a discussion. Pair it with a first-person account by a Ugandan student.','4 R53'],['How can I follow a project?','Read the funding rules, then compare them with a community organisation’s account of a district plan. These are from different countries.','3 R46'],['How can I contribute?','Check what a group asks for and what support it already receives.','6 R17']].map(([t,p,r])=>'<h2>'+t+'</h2><p>'+p+'</p>'+evidence(r)).join('')
 }else if(id==='research'){
  page=intro('Research & Data','Three ways to read a climate claim. Start with the groups being compared, then look at what a number leaves out.')+breakdown()+link('lesson/4','Work through the water example','underline')+evidence('R03')+compare()+'<p>These figures compare prices. Income also depends on the weight sold and the cost of a boat, equipment and labour.</p>'+evidence('R14')+mini(findItem('seaweed'))+'<h2>What recovered after drought?</h2><p>Between 2019 and 2024, researchers tracked food, water and livelihoods among Daasanach pastoralists in northern Kenya. Reported food and water insecurity improved before herd sizes recovered. Each measure answers a different question about recovery.</p>'+evidence('R11')+mini(findItem('drought'))
 }else{
  page=intro('Learn about climate change','Start with any question. Each lesson has an example, a small exercise and somewhere to go deeper.')+list(learn.lessons,'lesson')+section('Keep exploring')+link('action','Choose a practical activity','underline')+stories.filter(s=>s[4]==='Explainer').map(mini).join('')
 }
 main.innerHTML='<div class="body guide">'+nav+page+'</div>'
 if($('#group'))$('#group').onclick=e=>{let b=e.target.closest('button');if(!b)return;for(let t of $('#group').children)t.setAttribute('aria-pressed',String(b===t));[...$('#acts').children].forEach((a,i)=>a.hidden=b.textContent!=='All'&&a.querySelector('label').textContent!==b.textContent)}
 if($('#copyTask'))$('#copyTask').onclick=async e=>{const btn=e.currentTarget,t=[...row.slice(1,4),learn.worksheets[n]].join('\n\n')+'\n'+location.href;try{await navigator.clipboard.writeText(t);btn.textContent='Activity copied';setTimeout(()=>btn.textContent='Copy activity',2200)}catch{prompt('Copy this activity',t)}}
}
render()
