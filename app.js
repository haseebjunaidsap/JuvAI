const icons={
home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
plan:'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18M7 15h2m4 0h3M7 18h2',
cards:'M6 18H3V3h13v3M8 8h13v13H8ZM12 12h5m-5 4h3',
book:'M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',
sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
head:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2ZM21 13h-4v8h2a2 2 0 0 0 2-2Z',
quiz:'M9 5H5v17h14V5h-4M9 3h6v4H9ZM8 14l3 3 5-6',
next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
play:'M6 4v16l13-8Z',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
spark:'M10 3q0 9 8 10-8 1-8 9-1-8-8-9 7-1 8-10ZM19 2v6m-3-3h6',
fire:'M13 2c1 7-5 6-4 12-2-1-3-3-3-5-9 16 19 18 13 3-1-3-3-7-6-10Z',
practice:'M4 6v12M1 9v6M7 4v16m0-8h10m0-8v16m3-14v12m3-9v6'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':k=='fire'?'#ffb238':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),btn=(name,act,cls='btn')=>'<button class="'+cls+'" onclick="'+act+'">'+name+'</button>',round=(i,act,label)=>'<button class=round aria-label="'+label+'" title="'+label+'" onclick="'+act+'">'+icon(i)+'</button>'
let state={day:1,steps:{},stars:[],dates:[],notes:{},score:{},slow:false},local=true
try{Object.assign(state,JSON.parse(localStorage.halloGerman90||'{}'))}catch{local=false}
function save(){try{localStorage.halloGerman90=JSON.stringify(state)}catch{local=false}}
const dateKey=(n=0)=>{let t=new Date();t.setDate(t.getDate()-n);return t.toDateString()},step=n=>state.steps[n]||[],complete=n=>step(n).length===4,total=()=>days.filter(d=>complete(d.n)).length
let page=0,phase=Math.floor((state.day-1)/30),filter=0,query='',scope='day',session,voiceError=false
const stages=['A1 · Beginner','A2 · Everyday German','B1 · Intermediate practice'],titles=['Today','90-day plan','Practice','Word bank'],acts=['Vocabulary','Grammar','Listening & speaking','Quick quiz'],descs=['Learn words and phrases','See how German works','Listen, repeat and try it yourself','Check what you remember'],mins=[8,7,10,5],keys=['cards','book','head','quiz']
const all=days.flatMap(d=>d.words.map(([de,en],i)=>({de,en,n:d.n,id:d.n*100+i})))
const day=()=>days[state.day-1],phaseOf=n=>Math.floor((n-1)/30),starred=w=>state.stars.includes(w.id)
function go(p){page=p;if(p==1)phase=phaseOf(state.day);draw();scrollTo(0,0)}
function draw(){
let i=state.dates.includes(dateKey())?0:1,start=i;while(state.dates.includes(dateKey(i)))i++
$('nav').innerHTML=titles.map((t,j)=>btn(icon(['home','plan','practice','book'][j])+t,'go('+j+')',page==j?'on':'')).join('')
$('#account').innerHTML=btn(icon('fire')+(i-start)+' <span>day streak</span>','profile()','streak')+btn('DE','profile()','avatar')
main.innerHTML=[today,plan,practice,bank][page]()+(!local?'<p>Storage is unavailable. Progress will last only until this page closes.</p>':'')
if(page==3){$('#q').value=query;words()}
}
function progress(){return '<div class=line><h3>Course progress</h3><b>'+Math.round(total()/90*100)+'%</b></div><div class=progress><i style="width:'+total()/90*100+'%"></i></div><p>'+total()+' of 90 days completed</p>'}
function today(){
let d=day(),s=step(d.n),next=[0,1,2,3].find(k=>!s.includes(k)),done=complete(d.n),phrase=d.n==1?['Guten Morgen!','Good morning!']:d.words[0]
return `<section class=hero><img src=berlin.png alt="Yellow tram passing the Berlin TV tower"><div class=row><span class=tag><i class=flag></i>Day ${d.n} of 90</span><span>· &nbsp;${stages[phaseOf(d.n)]}</span></div><h1>${d.title}</h1><p>${d.goal}</p><div class="row actions">${btn(icon(done?'check':'play')+(done?(total()==90?'View results':'Next lesson'):s.length?'Continue lesson':'Start lesson'),done?'advance()':'activity('+next+')')}<span class=meta>${icon('clock')} 30 min</span></div></section>
<div class=grid><section class="panel lesson"><div class=line><h2>Today’s lesson</h2><small>${s.length} of 4 done</small></div>
${acts.map((a,i)=>`<button class=activity onclick="activity(${i})"><span class="ico c${i}">${icon(keys[i])}</span><span><b>${a}</b><small>${i==0?d.words.length+' words & phrases':descs[i]}</small></span><span class="push meta">${mins[i]} min</span>${s.includes(i)?'<span class=done>'+icon('check')+'</span>':icon('next')}</button>`).join('')}</section>
<aside class=stack><section class=phrase><div class=line><span class=label>${icon('spark')} ${d.n==1||phrase[0].includes(' ')?'Phrase':'Word'} of the day</span>${round('sound','dailyAudio()','Hear phrase')}</div><h2 lang=de>${phrase[0]}</h2><p>${phrase[1]}</p></section><section class=panel>${progress()}${btn('View 90-day plan','go(1)','link')}</section></aside></div>`}
function dailyAudio(){speak(state.day==1?'Guten Morgen!':day().words[0][0])}
function advance(){if(total()==90)return profile();pick((days.find(d=>d.n>state.day&&!complete(d.n))||days.find(d=>!complete(d.n))).n)}
function pick(n){state.day=n;save();go(0)}
function tabs(labels,v,fn){return '<div class=tabs>'+labels.map((l,i)=>btn(l,fn+'('+i+')',v==i?'on':'')).join('')+'</div>'}
const units=['First conversations','Numbers, people & family','Home & daily routines','Food & shopping','Travel & first checkpoint','Objects & places','Housing & invitations','Talking about the past','Health & comparisons','Everyday conversations','Explaining details','Work & plans','Stories & opinions','Solutions & requests','Real-world challenges']
function changePhase(i){phase=i;draw()}
function plan(){let a=phase*30;return '<h1>Your 90-day plan</h1><p>Study for 30 minutes a day. Select any lesson to make it your current day.</p>'+tabs(stages,phase,'changePhase')+'<div class=panel>'+progress()+'<p class=hint>'+['Introduce yourself, understand basic questions and get around town.','Make plans, describe past events and explain your choices.','Practice intermediate tasks like giving opinions and writing messages. These are learning goals, not a level certificate.'][phase]+'</p></div>'+Array.from({length:5},(_,i)=>{let n=a+6*i,set=days.slice(n,n+6);return `<details ${set.includes(day())||phase!=phaseOf(state.day)&&!i?'open':''}><summary>${units[n/6]} <small>Days ${n+1}–${n+6} · ${set.filter(d=>complete(d.n)).length}/6 done</small></summary>${set.map(d=>`<button class=activity onclick="pick(${d.n})"><span class="ico ${complete(d.n)?'c2':''}">${complete(d.n)?icon('check'):d.n}</span><span><b>${d.title} ${d===day()?' · Current':''}</b><small>${d.goal}</small></span><span class=push>${icon('next')}</span></button>`).join('')}</details>`}).join('')}
function profile(){popup('Your learning','<h2>German in 90 days</h2>'+progress()+'<p>'+state.dates.length+' study days · '+state.stars.length+' starred entries</p><p>Finish any activity to count a study day. Complete all four activities to finish a lesson.</p><p>Progress and notes are saved in this browser on this device.</p><label><input type=checkbox onchange="state.slow=this.checked;save()" '+(state.slow?'checked':'')+'> Play German slowly</label><p class=hint>Audio uses your device’s German speech voice.</p>'+btn('Back to learning','closePop()'))}
function bank(){return '<h1>Word bank</h1><p>Search in English or German. Star an entry to practice it later.</p>'+tabs(['All entries','Starred ('+state.stars.length+')','Studied'],filter,'setFilter')+'<input class=search type=search placeholder="Search words and phrases" id=q oninput="query=this.value;words()"><div class=hint id=count></div><div class=panel id=list></div>'}
function setFilter(i){filter=i;draw()}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss')
function words(){let list=all.filter(w=>(!filter||(filter==1?starred(w):step(w.n).includes(0)))&&norm(w.de+' '+w.en).includes(norm(query.trim())));$('#count').textContent=list.length+' entries';$('#list').innerHTML=list.map(w=>`<div class=word>${round('sound','playWord('+w.id+')','Listen')}<div><b lang=de>${w.de}</b><p>${w.en}</p></div>${btn('Day '+w.n,'pick('+w.n+')','meta')}${star(w)}</div>`).join('')||'No entries here yet. Try another search or filter.'}
function star(w){return '<button class="star '+(starred(w)?'saved':'')+'" aria-label="Star entry" aria-pressed="'+starred(w)+'" onclick="toggleStar('+w.id+',this)">'+icon('star')+'</button>'}
function toggleStar(id,b){state.stars=state.stars.includes(id)?state.stars.filter(x=>x!=id):[...state.stars,id];save();b.outerHTML=star(all.find(w=>w.id==id));if(page==3||page==2)draw()}
function playWord(id){speak(all.find(w=>w.id==id).de)}
function popup(title,body){modal.innerHTML='<div class=line><b class=muted>'+title+'</b>'+round('close','closePop()','Close')+'</div>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0}
function closePop(){modal.close()}
modal.onclose=()=>window.speechSynthesis?.cancel()
function notify(msg){$('.toast')?.remove();let box=document.createElement('div');box.className='toast';box.setAttribute('role','status');box.textContent=msg;(modal.open?modal:document.body).append(box);setTimeout(()=>box.remove(),4300)}
function speak(text,slow=state.slow){if(!window.speechSynthesis)return audioFail();speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text),v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(v)u.voice=v;u.lang='de-DE';u.rate=slow?.64:.9;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))audioFail()};speechSynthesis.speak(u)}
function audioFail(){notify('German audio unavailable. Enable a German speech voice on your device or use the written text.')}
window.speechSynthesis?.getVoices()
const shuffle=a=>a.slice().sort(()=>Math.random()-.5)
function pool(){return all.filter(w=>scope=='all'||scope=='day'&&w.n==state.day||scope=='stars'&&starred(w)||scope=='review'&&step(w.n).includes(0)||scope==phaseOf(w.n)+'')}
function practice(){return '<h1>Practice</h1><p>Choose a set for a short review. Practice does not change lesson scores.</p><div class=tabs><select aria-label="Practice set" onchange="scope=this.value;draw()">'+Object.entries({day:'Current lesson · Day '+state.day,review:'Studied vocabulary',stars:'Starred entries',all:'Entire course',a:'Days 1–30',b:'Days 31–60',c:'Days 61–90'}).map(([k,v])=>{k=({a:'0',b:'1',c:'2'})[k]||k;return '<option value="'+k+'" '+(scope==k?'selected':'')+'>'+v+'</option>'}).join('')+'</select></div>'+(pool().length?'<p>'+pool().length+' entries · Up to 10 per round</p><div class=practice>'+['Flashcards','Listening quiz','Write in German','Mixed quiz'].map((t,i)=>'<section class=panel><span class="ico c'+i+'">'+icon(['cards','head','book','quiz'][i])+'</span><h2>'+t+'</h2><p>'+['Recall the meaning before you reveal it.','Hear German and choose the meaning.','Type the German words from memory.','Switch between English and German.'][i]+'</p>'+btn('Start practice','train('+i+')')+'</section>').join('')+'</div>':'<p>Complete a vocabulary activity or star some words first.</p>'+btn('Open word bank','go(3)','alt'))}
function train(i){session={i:0,k:-1,mode:i,items:shuffle(pool()).slice(0,10),miss:[]};i?question():card()}
function activity(k){let d=day(),items=all.filter(w=>w.n==d.n);session={i:0,k,items,mode:3,miss:[]}
if(k==0)card()
if(k==1)grammar()
if(k==2)listen()
if(k==3){session.items=shuffle(items);question()}
}
function caption(){return session.k<0?'Practice':'Day '+state.day+' · '+acts[session.k]}
function finish(k){if(k>=0){state.steps[state.day]=[...new Set([...step(state.day),k])]}if(!state.dates.includes(dateKey()))state.dates.push(dateKey());save();draw()}
function follow(){let next=[0,1,2,3].find(i=>!step(state.day).includes(i));return next==null?btn('Finish day','closePop();advance()'):btn('Continue to '+acts[next].toLowerCase(),'activity('+next+')')}
function end(){let s=session;finish(s.k);popup(caption(),'<h2>'+(s.k<0?'Practice complete':complete(state.day)?'Day '+state.day+' complete!':acts[s.k]+' complete!')+'</h2><p>'+day().goal+'</p><div class=foot>'+btn('Close','closePop()','alt')+(s.k<0?btn('Practice again','train(0)'):follow())+'</div>')}
function card(reveal=false){let s=session,w=s.items[s.i];if(!w)return end()
popup(caption()+' · '+(s.i+1)+' / '+s.items.length,`<div class="box flash"><div class=line>${round('sound','playWord('+w.id+')','Hear German')}${star(w)}</div><h2 lang=de>${w.de}</h2>${reveal?'<h3>'+w.en+'</h3>':btn('Reveal meaning','card(true)','alt')}</div><p>Say it aloud. Then look away and repeat it from memory.</p><div class=foot>${s.i?btn('Previous','session.i--;card()','alt'):''}${reveal?btn(s.i==s.items.length-1?'Finish cards':'Next card','session.i++;card()'):''}</div>`)}
function model(){return '<div class=box><div class=line><h3 lang=de>'+day().model[0]+'</h3>'+round('sound','speak(day().model[0])','Play model')+'</div><p>'+day().model[1]+'</p></div>'}
function grammar(){session.parts=day().model[0].split(' ');session.order=[];session.scramble=shuffle(session.parts.map((_,i)=>i));if(session.scramble.every((v,i)=>v==i))session.scramble.reverse();build()}
function build(){let {parts,order,scramble}=session,chosen=order.map(i=>parts[i]).join(' '),correct=chosen===day().model[0];popup(caption(),'<h2>'+day().title+'</h2><p>'+day().tip+'</p>'+model()+'<h3>Build the example</h3><p>Tap the words in order. Tap again to remove a word.</p><div class=box>'+(chosen?order.map(i=>btn(parts[i],'move('+i+')','link')).join(' '):'Your sentence')+'</div><div class=foot>'+scramble.filter(i=>!order.includes(i)).map(i=>btn(parts[i],'move('+i+')','alt')).join('')+'</div>'+(correct?'<p class=done>Correct! Read the sentence aloud.</p>'+btn('Complete grammar','end()'):order.length==parts.length?'<p>Check the order against the example.</p>'+btn('Try again','session.order=[];build()','alt'):''))}
function move(i){let a=session.order;if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);build()}
function listen(show=false){popup(caption(),'<h2>Listen and repeat</h2><p>Listen twice. Say what you heard, then check the written example.</p><div class=foot>'+btn(icon('sound')+'Play German','speak(day().model[0],false)')+btn('Play slowly','speak(day().model[0],true)','alt')+'</div>'+(show?model()+'<h3>Your turn</h3><p>'+day().task+'</p><textarea aria-label="Practice notes" placeholder="Optional notes or your German answer" oninput="state.notes[state.day]=this.value;save()"></textarea><p class=hint>Check your own work. Did you complete each part and use today’s words?</p>'+btn('I finished speaking','end()'):'<div class=foot>'+btn('Show text and speaking task','listen(true)','alt')+'</div>'));if(show)$('textarea').value=state.notes[state.day]||''}
function question(){let s=session,w=s.items[s.i];if(!w)return results()
let listening=s.mode==1,write=s.mode==2,reverse=write||s.mode==3&&s.i%2,field=reverse?'de':'en',prompt=reverse?'en':'de';s.answer=w[field];s.w=w;s.lock=false
let opts=[s.answer];for(let x of [...shuffle(all.filter(a=>a.n==w.n)),...shuffle(all)]){if(opts.length==4)break;if(!opts.includes(x[field])&&x[prompt]!=w[prompt])opts.push(x[field])}
s.opts=shuffle(opts)
popup(caption()+' · '+(s.i+1)+' / '+s.items.length,'<h2>'+(listening?'What did you hear?':write?'Write in German':reverse?'Choose the German':'Choose the meaning')+'</h2><div class=box>'+(listening?btn(icon('sound')+'Play audio','playWord(session.w.id)')+' '+btn('Show text','this.textContent=session.w.de','link'):'<h3>'+w[prompt]+'</h3>')+'</div>'+(write?'<form onsubmit="event.preventDefault();answer(this.elements[0].value)"><input class=search autocomplete=off required placeholder="Your answer" aria-label="Your answer"><p>Include the article for nouns. Use ae, oe, ue or ss if needed.</p><button class=btn>Check answer</button></form>':s.opts.map((t,i)=>btn(t,'answer(session.opts['+i+'])','choice')).join(''))+'<div id=feedback role=status></div>');if(listening)playWord(w.id)}
const clean=s=>s.toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss').replace(/[.,!?…’']/g,'').trim().replace(/\s+/g,' ')
function answer(a){let s=session;if(s.lock)return;s.lock=true;let right=s.mode==2?clean(a)==clean(s.answer):a==s.answer;if(!right)s.miss.push(s.w)
modal.querySelectorAll('.choice').forEach((b,i)=>{b.disabled=true;if(s.opts[i]==s.answer)b.classList.add('good');else if(s.opts[i]==a)b.classList.add('bad')})
if($('form'))$('form button').disabled=true
$('#feedback').innerHTML='<div class="box '+(right?'good':'bad')+'"><b>'+(right?'Correct!':'Review this pair')+'</b><div class=line>'+s.w.de+' · '+s.w.en+round('sound','playWord(session.w.id)','Listen')+'</div></div>'+btn(s.i==s.items.length-1?'See results':'Next question','session.i++;question()');$('#feedback .btn').focus()}
function results(){let s=session,score=s.items.length-s.miss.length;if(s.k==3)state.score[state.day]=[score,s.items.length];finish(s.k);popup(caption(),'<h2>'+score+' out of '+s.items.length+' correct</h2>'+(s.miss.length?'<p>Practice these pairs again.</p>'+s.miss.map(w=>'<div class=word>'+round('sound','playWord('+w.id+')','Hear German')+'<div><b>'+w.de+'</b><p>'+w.en+'</p></div>'+star(w)+'</div>').join(''):'<p class=done>All correct! Try using these words in a conversation.</p>')+'<div class=foot>'+(s.miss.length?btn('Retry missed','retry()','alt'):'')+(s.k<0?btn('Done','closePop()'):follow())+'</div>')}
function retry(){session.items=shuffle(session.miss);session.miss=[];session.i=0;session.k=-1;question()}
draw()