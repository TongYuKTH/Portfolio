const $ = selector => document.querySelector(selector);
const pad = n => String(n).padStart(2,'0');
const grid = $('#grid'), page = $('#case'), home = $('#home');
const homepageTitle = document.title;

function processMap(){
  return '<ol class="map"><li>Policy rule</li><li>User scenario</li><li>Axure prototype</li><li>Acceptance test</li></ol>';
}
function cover(p){
  if(p.id==='commuticate') return '<div class="phones" aria-hidden="true"><i></i><i></i><i></i></div>';
  if(!p.image) return processMap();
  return '<img src="assets/'+p.image+'" alt="'+p.alt+'" loading="lazy">';
}
function showGrid(category){
  const selection=projects.filter(p=>category==='All'||p.categories.includes(category));
  $('#count').textContent=pad(selection.length);
  grid.innerHTML=selection.map(p=>`
    <a class="project" href="#${p.id}" aria-label="View case study: ${p.title}">
      <div class="cover ${p.id}">${cover(p)}</div>
      <div class="row"><h3>${p.title}</h3><span aria-hidden="true">↗</span></div>
      <div class="meta">${p.type} <span>·</span> ${p.year}</div>
    </a>`).join('');
}
showGrid('All');
$('.filters').addEventListener('click',e=>{
  if(!e.target.matches('button')) return;
  for(const button of document.querySelectorAll('.filters button')) button.setAttribute('aria-pressed',String(button===e.target));
  showGrid(e.target.textContent==='Civic'?'Civic design':e.target.textContent);
  $('#status').textContent=grid.children.length+' projects shown';
});

function bindService(){
  const record=$('#reference'), review=$('#review'), hint=$('#hint');
  function explain(title,reason){
    $('#state').textContent=title;
    $('#reason').textContent=reason;
  }
  record.onchange=()=>{
    hint.textContent='';
    record.removeAttribute('aria-invalid');
    explain('Check before committing','The next step lets the applicant verify the selected record before anything changes.');
  };
  review.onclick=()=>{
    if(record.disabled){
      record.disabled=false;
      review.textContent='Continue to review →';
      explain('Make the decision reversible','Returning to edit keeps both the reason and the last selection intact.');
      record.focus();
    }else if(!record.value){
      hint.textContent='Choose the invoice you want to correct.';
      record.setAttribute('aria-invalid','true');
      explain('Recover in place','Move focus to the missing field and explain how to continue. Keep the rest of the draft.');
      record.focus();
    }else{
      record.disabled=true;
      review.textContent='← Edit selection';
      explain('Ready for review','Invoice '+record.value+' is linked to draft 04. Check the original record and correction reason together. Nothing has been submitted.');
    }
  };
}

function figure(file,alt,caption){
  return `<figure class="evidence">${file?`<a href="assets/${file}" target="_blank" rel="noopener" title="Open image at full size"><img src="assets/${file}" alt="${alt}"></a>`:processMap()}
    <figcaption>${caption}</figcaption></figure>`;
}
function soundPanel(){
  return `<section class="sound"><div class="eyebrow">Listening sketch · SDG 7</div>
    <h3>Access to electricity</h3>
    <p>Choose a country and play eight years of data. Each ten percentage points moves the melody up one scale step. This simplified version uses a single synthesised tone.</p>
    <div class="controls"><select aria-label="Country"><option>Rwanda</option><option>Kenya</option><option>Sweden</option></select>
    <button class="pill" type="button" aria-label="Play or stop sequence">Play sequence ▶</button></div>
    <label class="check"><input id="rest" type="checkbox">Simulate a missing value in 2019 and listen for the rest</label>
    <ol class="notes" aria-label="Share of population with access to electricity, 2016 to 2023"></ol>
    <small>2016–2023 · Project dataset · Select a bar to hear one year.</small><span role="status"></span>
  </section>`;
}
let stopSound=()=>{}, audio;
function bindSound(){
  const data={Rwanda:[29.4,34.1,38,46.6,45.2,48.7,50.6,63.9],Kenya:[53.1,55.8,61.2,69.7,71.5,76.5,76,76.156],Sweden:Array(8).fill(100)};
  const tones=[261.63,293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25];
  const select=$('.sound select'), play=$('.sound .pill'), notes=$('.notes');
  let timer, voice;
  stopSound=()=>{
    clearTimeout(timer);
    voice?.disconnect();
    notes.querySelector('.playing')?.classList.remove('playing');
    play.textContent='Play sequence ▶';
    play.setAttribute('aria-pressed','false');
  };
  function render(){
    stopSound();
    notes.innerHTML=data[select.value].map((v,i)=>`<li><button style="--v:${v}%" type="button" aria-label="${2016+i}, ${v}%"><span>${+v.toFixed(1)}%</span><i></i>${2016+i}</button></li>`).join('');
    if($('#rest').checked) notes.children[3].innerHTML='<button type="button" aria-label="2019 simulated rest" style="--v:1%"><span>Rest</span><i></i>2019</button>';
  }
  function note(i,sequence){
    stopSound();
    try {
      audio??=new AudioContext();
      if(audio.state==='suspended') audio.resume();
      const osc=audio.createOscillator(), gain=audio.createGain(), now=audio.currentTime;
      voice=gain;
      osc.frequency.value=tones[Math.max(0,Math.ceil(data[select.value][i]/10)-1)];
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(.12,now+.025);
      gain.gain.exponentialRampToValueAtTime(.0001,now+.45);
      osc.connect(gain);
      if(i!==3 || !$('#rest').checked) gain.connect(audio.destination);
      osc.start(); osc.stop(now+.46);
    } catch { $('.sound [role=status]').textContent=' Audio unavailable in this browser.'; }
    notes.children[i].classList.add('playing');
    if(sequence) {play.textContent='Stop ■';play.setAttribute('aria-pressed','true');}
    timer=setTimeout(()=>sequence && i<7 ? note(i+1,true) : stopSound(),490);
  }
  render();
  select.onchange=render;
  $('#rest').onchange=render;
  play.onclick=()=>play.getAttribute('aria-pressed')==='true'?stopSound():note(0,true);
  notes.onclick=e=>{
    const item=e.target.closest('li');
    if(item) note([...notes.children].indexOf(item),false);
  };
}

function openCase(p){
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  const isSound=p.id==='compose-with-the-sdgs';
  page.innerHTML=`
    <a class="line" href="#work">← All work</a>
    <div class="eyebrow">${p.type} · ${p.year}</div>
    <h1 tabindex="-1">${p.title}</h1>
    <p class="lead">${p.lead}</p>
    <div class="facts">${[['My role',p.role],['Context',p.context],['Tools & methods',p.tools]].map(([k,v])=>`<div><div class="eyebrow">${k}</div>${v}</div>`).join('')}</div>
    ${figure(p.image,p.alt,p.caption)}
    ${p.stages.map(([title,text],i)=>`
      <section class="stage"><h2><sup>${pad(i+1)}</sup>${title}</h2><p>${text}</p></section>
      ${i===1 && p.extra?figure(...p.extra):''}
      ${i===1 && isSound?soundPanel():''}
      ${i===1 && !p.image?$('#service-demo').innerHTML:''}
      ${i===3 && p.id==='accessible-descriptions'?$('#ratings').innerHTML:''}`).join('')}
    <div class="links">${p.links.map(([label,url])=>`<a class="line" href="${url}" ${url.startsWith('http')?'target="_blank" rel="noopener"':''}>${label} ↗</a>`).join('')}</div>
    <a class="next" href="#${next.id}"><small>Next project</small>${next.title} →</a>`;
  if(isSound) bindSound();
  if(!p.image) bindService();
  document.title=p.title+' — Tong Yu';
  window.scrollTo(0,0);
  page.querySelector('h1').focus({preventScroll:true});
}
function route(){
  const id=location.hash.slice(1);
  const p=projects.find(item=>item.id===id);
  stopSound();
  const wasHome=!home.hidden;
  home.hidden=!!p; page.hidden=!p;
  if(p) return openCase(p);
  document.title=homepageTitle;
  page.replaceChildren();
  const target=document.getElementById(id) || document.body;
  if(!wasHome){
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  }
  if(id || !wasHome) target.scrollIntoView();
}
window.addEventListener('hashchange',route);
route();
