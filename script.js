const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Gentle floating hearts
const heartLayer = $('.floating-hearts');
function addHeart(){
  const h=document.createElement('span'); h.className='float-heart'; h.textContent=['♡','♥','✧'][Math.floor(Math.random()*3)];
  h.style.left=Math.random()*100+'%'; h.style.fontSize=(12+Math.random()*17)+'px'; h.style.animationDuration=(9+Math.random()*8)+'s';
  heartLayer.appendChild(h); setTimeout(()=>h.remove(),18000);
}
setInterval(addHeart,1800);

// Opening surprise
const modal=$('#surpriseModal');
$('#openSurprise').addEventListener('click',()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false')});
function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}
$('#closeSurprise').addEventListener('click',closeModal);
$('#modalContinue').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});

// Interactive letters: personalise the text in this array in script.js
const letters=[
    { title: 'On your birthday', body:'Happy birthday, sayanggg. Semoga tahun baru dlmm hidup dia diberii ketenangan, kesihatan, rezeki yang baik and kenangann yg buatt diaa happy. Thank you for being part of my story. I hope enjoy ur day, sayangggg. Thankk youu so muchhh sbb selalu temankann orgg bilaa orgg penatt, bilaa orgg tgh strugglee andd bilaa orgg prlu tempatt bercerita.Orgg doakann diaa diberii kesihatann dann dipanjangkann umurr soo bolehh enjoyy hidupp dgnn orgg smpaii harii tua kitaa nnti Have fun on ur birthdayy okayy🤍'},
  {title:'When days feel heavy',body:'Kalauu adaa harii diaa penatt, plss igtt yg orgg sntiasaa adaa utk dgrr. Babyyy tk blh sentiasa bgi jalan penyelesaiann butt orggg bolehh dgrr luahan sayanggg. I knoww princess orgg dahh laluii bykk bndaaa, tpiii jgnn lupaa utkk rehatt jgkk. Kalauu sayangg rasa gagal, orgg akann adaa utkk bgii sokongann kpd diaa. Take things one step at a time, sayang. Dlm hidup tk prlu figure out semuaa bndaa. Butt utk harii ni, orgg tknk diaa sedih ii okayyyy, enjoyy birthdayy diaa duluu, ketepikann semuaa masalahh, justt for todayyy'},
  {title:'A little reminder',body:'Just a little reminder tht u are more than just ur achievements sayanggg.No matter what, orgg hrpp diaa bolehhh keep growingg tnpaa lupaa utk enjoyy dirii diaa sndiri. Alwaysss be my princesss okayyy?. I LOVEE YOUU SOO MUCHHH ♡'}
];
$$('.letter-tab').forEach(btn=>btn.addEventListener('click',()=>{
  $$('.letter-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const l=letters[Number(btn.dataset.letter)];
  $('#letterTitle').textContent=l.title;$('#letterContent').textContent=l.body;
}));

// Hidden notes
$$('.envelope').forEach(btn=>btn.addEventListener('click',()=>{$('#reasonReveal').textContent=btn.dataset.reason;btn.classList.add('opened');btn.textContent='♡';const n=document.createElement('span');n.textContent=btn.dataset.reason;btn.title=btn.dataset.reason;}));

// Candle wish
$('#wishButton').addEventListener('click',()=>{
  $('#flames').classList.add('out');
  $('#wishButton').textContent='Wish made ♡';
  $('#wishMessage').textContent='May your wishes find their way to you, one by one. Happy birthday, sayanggg! 🤍';
  for(let i=0;i<18;i++){const s=document.createElement('span');s.textContent='✦';s.style.cssText=`position:absolute;left:${20+Math.random()*60}%;top:${10+Math.random()*45}%;color:#bd8b70;font-size:${12+Math.random()*15}px;animation:floatUp 3s forwards`;$('.cake-wrap').appendChild(s);setTimeout(()=>s.remove(),3000)}
});

// Music player uses a locally selected file; nothing is uploaded.
const panel=$('#musicPanel'), player=$('#audioPlayer');
function toggleMusic(){panel.classList.toggle('open');panel.setAttribute('aria-hidden',String(!panel.classList.contains('open')))}
$('#musicToggle').addEventListener('click',toggleMusic);$('#musicClose').addEventListener('click',toggleMusic);
$('#audioFile').addEventListener('change',e=>{
  const file=e.target.files[0];if(!file)return;
  if(player.src)URL.revokeObjectURL(player.src);
  player.src=URL.createObjectURL(file);$('#audioName').textContent=file.name;
  player.play().catch(()=>{});
});

// Escape closes overlays
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();panel.classList.remove('open')}});
