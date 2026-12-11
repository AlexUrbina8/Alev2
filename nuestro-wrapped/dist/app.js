const record=document.getElementById('record'),button=document.getElementById('toggle');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=reducedMotion,introFinished=false,experienceStarted=false;
let musicStartAttempted=false;
const area=document.querySelector('.record-area');
function render(){const playing=experienceStarted&&introFinished&&!paused&&!document.getElementById('story-cover').hidden;record.style.animationPlayState=playing?'running':'paused';area.classList.toggle('is-playing',playing);button.disabled=!introFinished;button.textContent=!introFinished?'Abriendo nuestro disco…':paused?'▷ Girar vinilo':'Ⅱ Pausar vinilo';button.setAttribute('aria-pressed',String(paused));if(playing&&!musicStartAttempted){musicStartAttempted=true;playMusic()}}
button.addEventListener('click',()=>{paused=!paused;render()});render();
// Local AAC audio; one persistent player across all stories.
const MUSIC_TRACK='assets/sanctuary.m4a';
const soundButton=document.getElementById('sound-toggle');
const soundtrack=document.getElementById('soundtrack');
soundtrack.volume=0.8;
if(MUSIC_TRACK){soundtrack.src=MUSIC_TRACK;soundtrack.load()}
async function playMusic(){if(!MUSIC_TRACK||!experienceStarted)return;soundtrack.muted=false;try{await soundtrack.play()}catch{soundButton.hidden=false;soundButton.textContent='Activar música'}}
function updateSound(){soundButton.hidden=false;soundButton.textContent=soundtrack.paused?'Activar música':'Pausar música';soundButton.setAttribute('aria-pressed',String(!soundtrack.paused))}
soundButton.addEventListener('click',()=>{if(soundtrack.paused)playMusic();else soundtrack.pause()});
soundtrack.addEventListener('play',updateSound);soundtrack.addEventListener('pause',updateSound);
soundtrack.addEventListener('error',()=>{soundButton.hidden=false;soundButton.textContent='No se pudo cargar la canción';soundButton.disabled=true});
function finishIntro(){if(!experienceStarted||introFinished)return;introFinished=true;soundtrack.currentTime=0;soundtrack.muted=false;render();if(reducedMotion&&!musicStartAttempted){musicStartAttempted=true;playMusic()}}
document.querySelector('.record-carrier').addEventListener('animationend',event=>{if(event.animationName==='unpack-record')finishIntro()});

const entry=document.getElementById('entry-screen'),wrapped=document.getElementById('wrapped');
let entryUnlocked=false;
document.getElementById('password-form').addEventListener('submit',event=>{
 event.preventDefault();const input=document.getElementById('password');
 if(input.value!=='linayalex'){document.getElementById('entry-error').textContent='Esa no es nuestra contraseña. Inténtalo otra vez.';input.setAttribute('aria-invalid','true');input.focus();return}
 entryUnlocked=true;input.value='';input.removeAttribute('aria-invalid');document.getElementById('entry-error').textContent='';document.getElementById('password-form').hidden=true;document.getElementById('start-panel').hidden=false;document.getElementById('start-wrapped').focus();
});
document.getElementById('start-wrapped').addEventListener('click',()=>{
 if(!entryUnlocked||experienceStarted)return;experienceStarted=true;
 // Start the media from the tap, silently during the sleeve animation.
 soundtrack.muted=true;const preparation=soundtrack.play();if(preparation)preparation.catch(()=>{});
 entry.hidden=true;wrapped.hidden=false;window.scrollTo(0,0);
 document.getElementById('story-cover').focus({preventScroll:true});
 if(reducedMotion)finishIntro();
});
// Add future memories here: each event creates its own tab and story.
const events=[
{id:'message',tab:'Mensaje',label:'Nuestro primer mensaje',title:'Todo comenzó<br>con un <span>mensaje.</span>',placeholder:'Aquí irá nuestra primera captura',caption:'Nuestro primer mensaje',kind:'message',image:'assets/primermensaje.png',alt:'Captura de nuestro primer mensaje',width:1179,height:2556,expand:true},
{id:'date',tab:'Salida',label:'Nuestra primera salida',title:'Nuestra<br>primera <span>salida.</span>',kind:'date-memory',date:'5 de septiembre',place:'Sanborns'},
{id:'photo',tab:'Foto',label:'Nuestra primera foto',title:'Nuestra<br>primera <span>foto.</span>',placeholder:'Aquí irá nuestra primera foto juntos',caption:'Nuestra primera foto',image:'assets/primerafoto.jpeg',alt:'Nuestra primera foto juntos, con flores y un osito'},
{id:'kiss',tab:'Beso',label:'Nuestro primer beso',title:'Nuestro<br>primer <span>beso.</span>',kind:'date-memory',date:'4 de noviembre'},
{id:'anniversary',tab:'Novios',label:'El día que nos hicimos novios',title:'El día que dijimos<br><span>sí a nosotros.</span>',kind:'date-memory',date:'27 de diciembre',note:'Nos hicimos novios.<br>Y comenzó este capítulo tan bonito contigo.'}
];
// Photos supplied for our shared album; preserve their original aspect ratios.
const collagePhotos=[
  {
    "src": "assets/collage/recuerdo-01.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 1",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-02.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 2",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-03.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 3",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-04.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 4",
    "width": 960,
    "height": 1280
  },
  {
    "src": "assets/collage/recuerdo-05.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 5",
    "width": 724,
    "height": 1086
  },
  {
    "src": "assets/collage/recuerdo-06.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 6",
    "width": 960,
    "height": 1280
  },
  {
    "src": "assets/collage/recuerdo-07.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 7",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-08.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 8",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-09.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 9",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-10.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 10",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-11.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 11",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-12.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 12",
    "width": 959,
    "height": 1280
  },
  {
    "src": "assets/collage/recuerdo-13.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 13",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-14.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 14",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-15.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 15",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-16.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 16",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-17.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 17",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-18.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 18",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-19.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 19",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-20.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 20",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-21.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 21",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-22.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 22",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-23.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 23",
    "width": 768,
    "height": 1024
  },
  {
    "src": "assets/collage/recuerdo-24.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 24",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-25.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 25",
    "width": 1024,
    "height": 768
  },
  {
    "src": "assets/collage/recuerdo-26.jpeg",
    "alt": "Recuerdo de nuestro álbum juntos, foto 26",
    "width": 1024,
    "height": 768
  }
];
const collageGrid=document.getElementById('collage-grid');
for(const photo of collagePhotos){
 const link=document.createElement('a');link.className='collage-photo';link.href=photo.src;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label','Ver foto completa: '+photo.alt);
 const image=document.createElement('img');image.src=photo.src;image.alt=photo.alt;image.loading='lazy';image.decoding='async';if(photo.width)image.width=photo.width;if(photo.height)image.height=photo.height;
 link.append(image);collageGrid.append(link);
}
document.getElementById('collage-empty').hidden=collagePhotos.length>0;
const stories=[{id:'cover',tab:'Nosotros',label:'Nuestro Wrapped'},{id:'time',tab:'Tiempo',label:'Nuestro tiempo juntos'},{id:'love',tab:'Te amo',label:'Nuestros te amo'},...events,{id:'collage',tab:'Collage',label:'Nuestros momentos juntos'},{id:'thanks',tab:'Gracias',label:'Gracias por amarme'},{id:'choose',tab:'Te elijo',label:'Te volvería a elegir'},{id:'letter',tab:'Carta',label:'Una carta para ti'}];
const tabs=document.querySelector('.story-tabs');
tabs.innerHTML=stories.map((story,i)=>`<button class="story-tab" id="tab-${story.id}" role="tab" aria-controls="story-${story.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${story.tab}</button>`).join('');
document.getElementById('events').innerHTML=events.map(event=>event.kind==='date-memory'?`<section class="story-panel kiss-story" id="story-${event.id}" role="tabpanel" aria-labelledby="tab-${event.id}" tabindex="0" hidden><p class="eyebrow">Un momento para recordar</p><h2 class="event-title">${event.title}</h2><div class="kiss-heart" aria-hidden="true">♡</div><p class="kiss-date">${event.date}</p>${event.place?`<p class="memory-place">En ${event.place}</p>`:''}<p class="kiss-note">${event.note||'No tenemos foto,<br>pero sí el recuerdo.'}</p></section>`:`<section class="story-panel" id="story-${event.id}" role="tabpanel" aria-labelledby="tab-${event.id}" tabindex="0" hidden><div class="event-layout"><div><p class="eyebrow">${event.label}</p><h2 class="event-title">${event.title}</h2></div><figure class="memory-frame ${event.kind||''}">${event.image?`<img class="memory-photo" src="${event.image}" alt="${event.alt}" width="${event.width||768}" height="${event.height||1024}" loading="lazy">`:`<div class="memory-placeholder" role="img" aria-label="${event.placeholder}"><b aria-hidden="true">♡</b><span>${event.placeholder}</span></div>`}<figcaption>${event.caption}${event.expand?`<a class="view-memory" href="${event.image}" target="_blank" rel="noopener">Ver captura completa</a>`:''}</figcaption></figure></div></section>`).join('');
let current=0;const previous=document.getElementById('previous'),next=document.getElementById('next');
function showStory(index,focus=false){const oldCurrent=current;current=Math.max(0,Math.min(index,stories.length-1));stories.forEach((story,i)=>{document.getElementById('story-'+story.id).hidden=i!==current;const tab=document.getElementById('tab-'+story.id);tab.setAttribute('aria-selected',String(i===current));tab.tabIndex=i===current?0:-1;tab.classList.toggle('visited',i<current)});previous.disabled=current===0;next.textContent=current===0?'Comenzar':current===stories.length-1?'Volver al inicio':'Siguiente';document.getElementById('story-count').textContent=`${current+1} / ${stories.length}`;render();const activeTab=document.getElementById('tab-'+stories[current].id);if(focus)activeTab.focus({preventScroll:true});if(oldCurrent!==current&&matchMedia('(max-width:700px)').matches){const left=activeTab.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-activeTab.offsetWidth)/2;tabs.scrollTo({left,behavior:'instant'});window.scrollTo({top:document.querySelector('header').offsetHeight,behavior:'instant'})}}
tabs.addEventListener('click',event=>{const tab=event.target.closest('[role="tab"]');if(tab)showStory(stories.findIndex(story=>'tab-'+story.id===tab.id))});
previous.addEventListener('click',()=>showStory(current-1));next.addEventListener('click',()=>showStory(current===stories.length-1?0:current+1));
document.addEventListener('keydown',event=>{if(!experienceStarted||event.target.matches('input,textarea'))return;if(event.altKey||event.ctrlKey||event.metaKey)return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();showStory(current+(event.key==='ArrowRight'?1:-1),true)}else if(tabs.contains(event.target)&&['Home','End'].includes(event.key)){event.preventDefault();showStory(event.key==='Home'?0:stories.length-1,true)}});
let touchStart=null;const main=document.querySelector('main');main.addEventListener('touchstart',event=>{touchStart=event.touches.length===1&&event.target.closest('.story-panel')&&!event.target.closest('button,a,input,audio')?{x:event.touches[0].clientX,y:event.touches[0].clientY}:null},{passive:true});main.addEventListener('touchmove',event=>{if(event.touches.length!==1)touchStart=null},{passive:true});main.addEventListener('touchend',event=>{if(!touchStart)return;const dx=event.changedTouches[0].clientX-touchStart.x,dy=event.changedTouches[0].clientY-touchStart.y;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)showStory(current+(dx<0?1:-1));touchStart=null},{passive:true});main.addEventListener('touchcancel',()=>touchStart=null,{passive:true});showStory(0);
