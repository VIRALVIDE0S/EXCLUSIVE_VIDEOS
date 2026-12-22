const UPI_ID='santoshkumarkgg321@okhdfcbank';
const selected=new Set();
// Edit each folder's name and size independently below.
const folders=[
 {name:'GTA 01',size:'1.5GB'},
 {name:'GTA 02',size:'1.5GB'},
 {name:'GTA 03',size:'1.5GB'},
 {name:'GTA 04',size:'1.5GB'},
 {name:'GTA 05',size:'1.5GB'},
 {name:'GTA 06',size:'1.5GB'},
 {name:'GTA 07',size:'1.5GB'},
 {name:'GTA 08',size:'1.5GB'},
 {name:'GTA 09',size:'1.5GB'},
 {name:'GTA 10',size:'1.5GB'},
 {name:'GTA 11',size:'1.5GB'},
 {name:'GTA 12',size:'1.5GB'},
 {name:'GTA 13',size:'1.5GB'},
 {name:'GTA 14',size:'1.5GB'},
 {name:'GTA 15',size:'1.5GB'},
 {name:'GTA 16',size:'1.5GB'},
 {name:'GTA 17',size:'1.5GB'},
 {name:'GTA 18',size:'1.5GB'},
 {name:'GTA 19',size:'1.5GB'},
 {name:'GTA 20',size:'1.5GB'},
 {name:'GTA 21',size:'1.5GB'},
 {name:'GTA 22',size:'1.5GB'},
 {name:'GTA 23',size:'1.5GB'},
 {name:'GTA 24',size:'1.5GB'},
 {name:'GTA 25',size:'1.5GB'},
 {name:'GTA 26',size:'1.5GB'},
 {name:'GTA 27',size:'1.5GB'},
 {name:'GTA 28',size:'1.5GB'},
 {name:'GTA 29',size:'1.5GB'},
 {name:'GTA 30',size:'1.5GB'},
 {name:'GTA 31',size:'1.5GB'},
 {name:'GTA 32',size:'1.5GB'},
 {name:'GTA 33',size:'1.5GB'},
 {name:'GTA 34',size:'1.5GB'},
 {name:'GTA 35',size:'1.5GB'},
 {name:'GTA 36',size:'1.5GB'},
 {name:'GTA 37',size:'1.5GB'},
 {name:'GTA 38',size:'1.5GB'},
 {name:'GTA 39',size:'1.5GB'},
 {name:'GTA 40',size:'1.5GB'},
 {name:'GTA 41',size:'1.5GB'},
 {name:'GTA 42',size:'1.5GB'},
 {name:'GTA 43',size:'1.5GB'},
 {name:'GTA 44',size:'1.5GB'},
 {name:'GTA 45',size:'1.5GB'},
 {name:'GTA 46',size:'1.5GB'},
 {name:'GTA 47',size:'1.5GB'},
 {name:'GTA 48',size:'1.5GB'},
 {name:'GTA 49',size:'1.5GB'},
 {name:'GTA 50',size:'1.5GB'},
 {name:'GTA 51',size:'1.5GB'},
 {name:'GTA 52',size:'1.5GB'},
 {name:'GTA 53',size:'1.5GB'},
 {name:'GTA 54',size:'1.5GB'},
 {name:'GTA 55',size:'1.5GB'},
 {name:'GTA 56',size:'1.5GB'},
 {name:'GTA 57',size:'1.5GB'},
 {name:'GTA 58',size:'1.5GB'},
 {name:'GTA 59',size:'1.5GB'},
 {name:'GTA 60',size:'1.5GB'},
 {name:'GTA 61',size:'1.5GB'},
 {name:'GTA 62',size:'1.5GB'},
 {name:'GTA 63',size:'1.5GB'},
 {name:'GTA 64',size:'1.5GB'},
 {name:'GTA 65',size:'1.5GB'},
 {name:'GTA 66',size:'1.5GB'},
 {name:'GTA 67',size:'1.5GB'},
 {name:'GTA 68',size:'1.5GB'},
 {name:'GTA 69',size:'1.5GB'},
 {name:'GTA 70',size:'1.5GB'},
 {name:'GTA 71',size:'1.5GB'},
 {name:'GTA 72',size:'1.5GB'},
 {name:'GTA 73',size:'1.5GB'},
 {name:'GTA 74',size:'1.5GB'},
 {name:'GTA 75',size:'1.5GB'},
 {name:'GTA 76',size:'1.5GB'},
 {name:'GTA 77',size:'1.5GB'},
 {name:'GTA 78',size:'1.5GB'},
 {name:'GTA 79',size:'1.5GB'},
 {name:'GTA 80',size:'1.5GB'},
 {name:'GTA 81',size:'1.5GB'}
];

const $=id=>document.getElementById(id);
const grid=$('folderGrid');

// Discourage casual saving from the built-in video player (not DRM / full download protection).
document.querySelectorAll('video').forEach(video=>video.addEventListener('contextmenu',event=>event.preventDefault()));

// Require an explicit 18+ confirmation before exposing any page content.
const ageGate=$('ageGate');
function lockForAge(){
 const accepted=sessionStorage.getItem('studyMaterialAdultConfirmed')==='yes';
 if(accepted){ageGate.hidden=true;document.body.classList.remove('age-locked')}
 else{ageGate.hidden=false;document.body.classList.add('age-locked')}
}
$('confirmAdult').addEventListener('click',()=>{sessionStorage.setItem('studyMaterialAdultConfirmed','yes');ageGate.hidden=true;document.body.classList.remove('age-locked')});
$('leaveSite').addEventListener('click',()=>{ageGate.innerHTML='<div class="age-gate-card"><div class="age-gate-mark">18<span>+</span></div><h1>Access <i>restricted.</i></h1><p>This website is strictly for adults aged 18 and above. You cannot continue.</p></div>';document.body.classList.add('age-locked')});
lockForAge();

function amount(n){if(n<1)return null;if(n===1)return 100;if(n<=5)return 300;if(n<=10)return 500;if(n<=20)return 700;return 1000;}
function sorted(){return [...selected].sort((a,b)=>a-b)}
function render(){
 const q=($('search')?.value||'').trim().toLowerCase();
 grid.innerHTML='';
 folders.forEach((folder,index)=>{
  const i=index+1,title=folder.name;
  if(q&&!title.toLowerCase().includes(q)&&!String(i).includes(q)&&!folder.size.toLowerCase().includes(q))return;
  const b=document.createElement('button');b.type='button';b.className='folder'+(selected.has(i)?' selected':'');
  const name=document.createElement('span');name.textContent=title;name.style.display='block';
  const size=document.createElement('small');size.textContent=folder.size;size.style.display='block';size.style.marginTop='4px';size.style.opacity='.8';
  b.append(name,size);
  b.setAttribute('aria-pressed',String(selected.has(i)));
  b.addEventListener('click',()=>{selected.has(i)?selected.delete(i):selected.add(i);render()});
  grid.appendChild(b);
 });
 const n=selected.size,p=amount(n),left=Math.max(0,1-n);
 $('cartCount').textContent=n;$('selectedNum').textContent=n;
 $('selectionHint').textContent=n?`${n} folder${n===1?'':'s'} selected`:'No folders selected yet.';
 $('remainingText').textContent=left?'Choose at least 1 folder to continue':n===folders.length?'All folders selected':'Selection updated';
 $('progressPercent').textContent=`${Math.min(100,Math.round(n/folders.length*100))}%`;
 $('progressBar').style.width=`${Math.min(100,n/folders.length*100)}%`;
 $('estimatedTotal').textContent=p===null?'—':`₹${p}`;
 $('pricingNote').textContent=n===0?'Choose folders to see your total.':n===1?'1 folder · ₹100':n<=5?'2–5 folders · ₹300':n<=10?'6–10 folders · ₹500':n<=20?'11–20 folders · ₹700':'21–81 folders · ₹1,000';
 $('reviewOrder').disabled=!(n>=1&&p!==null);
}
function openModal(id){$(id).classList.add('open');$(id).setAttribute('aria-hidden','false');document.body.style.overflow='hidden';if(id==='supportModal'){const video=$('supportHelpVideo');if(video){video.currentTime=0;const playAttempt=video.play();if(playAttempt&&playAttempt.catch)playAttempt.catch(()=>{});}}}
function closeModal(id){$(id).classList.remove('open');$(id).setAttribute('aria-hidden','true');if(id==='supportModal'){const video=$('supportHelpVideo');if(video){video.pause();video.currentTime=0;}}if(!document.querySelector('.modal.open'))document.body.style.overflow=''}
function updateOrder(){
 const n=selected.size,p=amount(n);
 $('modalFolderList').innerHTML='';
  sorted().forEach(i=>{
   const item=document.createElement('span');item.textContent=`${folders[i-1].name} · ${folders[i-1].size}`;$('modalFolderList').appendChild(item);
  });
 $('reviewCount').textContent=`${n} folders selected`;$('reviewTotal').textContent=`₹${p}`;
 $('payAmount').textContent=p;$('payUpi').textContent=UPI_ID;$('upiPayAmount').textContent=p;$('upiPay').href=`upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent('Gyan Kumar Gupta')}&am=${p}&cu=INR&tn=${encodeURIComponent('Study Material order')}`;
}
$('search').addEventListener('input',render);
$('clearSelection').addEventListener('click',()=>{selected.clear();render()});
$('selectAll').addEventListener('click',()=>{for(let i=1;i<=folders.length;i++)selected.add(i);render()});
$('reviewOrder').addEventListener('click',()=>{updateOrder();openModal('reviewModal')});
$('toDetails').type='button';
$('toDetails').addEventListener('click',event=>{event.preventDefault();updateOrder();closeModal('reviewModal');openModal('paymentModal');});
$('copyUpi').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(UPI_ID);$('copyUpi').textContent='COPIED ✓'}catch(e){alert('UPI ID: '+UPI_ID)}
});
$('submitProof').addEventListener('click',()=>{
 const n=selected.size,p=amount(n);
 const screenshot=$('paymentScreenshot').files[0],utr=$('paymentUtr').value.trim();
 if(!p){alert('Please select at least one folder.');return}
 if(!screenshot&&!utr){alert('Please upload a payment screenshot or enter the UTR.');return}
 const proofLine=utr?`UTR / Transaction ID: ${utr}`:'Payment screenshot selected (please attach the image in the live chat if requested).';
 const orderContext={
  orderId:`SM-${Date.now().toString(36).toUpperCase()}`,
  folders:sorted().map(i=>`${folders[i-1].name} (${folders[i-1].size})`).join(', '),
  folderCount:String(n),
  amount:`₹${p}`,
  paymentReference:utr||'Screenshot selected — customer may attach it in chat',
  payee:'Gyan Kumar Gupta',
  upiId:UPI_ID
 };
 sessionStorage.setItem('pendingTawkOrder',JSON.stringify(orderContext));
 closeModal('paymentModal');openModal('finalModal');
});

// Attach EVERY purchase, including repeat purchases, to the current tawk.to visitor.
// tawk.to limits each custom attribute value to 255 characters, so folder names
// are split into safe chunks instead of sending one oversized attribute.
let tawkWidgetReady=false;
let tawkOpenWhenReady=false;
function splitTawkValue(value, maxLength=220){
 const text=String(value||'');
 const chunks=[];
 for(let i=0;i<text.length;i+=maxLength)chunks.push(text.slice(i,i+maxLength));
 return chunks.length?chunks:['Not specified'];
}
function attachTawkOrderAndOpen(){
 const raw=sessionStorage.getItem('pendingTawkOrder');
 let order={};
 try{order=raw?JSON.parse(raw):{};}catch(error){console.warn('Could not read pending order:',error);}
 const api=window.Tawk_API;
 if(!api)return;

 if(order.orderId){
  const folderChunks=splitTawkValue(order.folders);
  const attrs={
   'order-id':String(order.orderId).slice(0,255),
   'folder-count':String(order.folderCount||'Not specified').slice(0,255),
   'order-amount':String(order.amount||'Not specified').slice(0,255),
   'payment-reference':String(order.paymentReference||'Not provided').slice(0,255),
   'order-updated-at':new Date().toISOString()
  };
  folderChunks.slice(0,40).forEach((chunk,index)=>{
   attrs[`folder-list-${String(index+1).padStart(2,'0')}`]=chunk;
  });
  if(typeof api.setAttributes==='function'){
   api.setAttributes(attrs,function(error){
    if(error)console.warn('tawk.to order attributes failed:',error);
    else console.info('tawk.to order attributes updated:',order.orderId);
   });
  }

  // Add a separate timeline event for each purchase so a returning visitor's
  // new order does not overwrite the previous order's event.
  if(typeof api.addEvent==='function'){
   const eventData={
    'order-id':String(order.orderId).slice(0,255),
    'folder-count':String(order.folderCount||'Not specified').slice(0,255),
    'order-amount':String(order.amount||'Not specified').slice(0,255),
    'payment-reference':String(order.paymentReference||'Not provided').slice(0,255)
   };
   folderChunks.slice(0,40).forEach((chunk,index)=>{
    eventData[`folder-list-${String(index+1).padStart(2,'0')}`]=chunk;
   });
   api.addEvent('order-purchased',eventData,function(error){
    if(error)console.warn('tawk.to purchase event failed:',error);
    else console.info('tawk.to purchase event recorded:',order.orderId);
   });
  }

  // Prefill a fresh order summary on every click, including repeat purchases.
  if(typeof api.setChatInputMessage==='function'){
   const chatMessage=[
    'Hi! I have submitted my order and payment details. Please verify my order.',
    '',
    `Order ID: ${order.orderId}`,
    `Selected folders: ${order.folders||'Not specified'}`,
    `Total folders: ${order.folderCount||'Not specified'}`,
    `Total amount: ${order.amount||'Not specified'}`,
    `Payment reference: ${order.paymentReference||'Not provided'}`,
    '',
    'I can attach my payment screenshot here if required.'
   ].join('\n');
   api.setChatInputMessage(chatMessage,function(error){
    if(error)console.warn('tawk.to chat input could not be pre-filled:',error);
   });
  }
 }
 if(typeof api.maximize==='function')api.maximize();
}
window.Tawk_API=window.Tawk_API||{};
window.Tawk_API.onLoad=function(){
 tawkWidgetReady=true;
 if(tawkOpenWhenReady){tawkOpenWhenReady=false;attachTawkOrderAndOpen();}
};
document.querySelectorAll('.tawk-open-button').forEach(button=>button.addEventListener('click',()=>{
 const parentModal=button.closest('.modal.open');if(parentModal)closeModal(parentModal.id);
 if(tawkWidgetReady)attachTawkOrderAndOpen();
 else {tawkOpenWhenReady=true;button.textContent='CONNECTING TO LIVE CHAT…';}
}));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
const supportNavLink=$('supportNavLink');
if(supportNavLink)supportNavLink.addEventListener('click',e=>{e.preventDefault();openModal('supportModal')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.modal.open').forEach(m=>closeModal(m.id))}});
// Navigation is always visible at the top and scrolls away naturally with the page.

try { render(); } catch (error) { console.error('Folder list render failed:', error); }

// In-page image viewer: arrows, keyboard and touch-swipe navigation.
const gallerySets={
 previews:Array.from({length:9},(_,i)=>({src:`screenshot${i+1}.png`,label:`PREVIEW ${String(i+1).padStart(2,'0')}`})),
 sales:['sale.png','sale2.png','sale3.png','sale4.png','sale5.png'].map((src,i)=>({src,label:`SALE / ${String(i+1).padStart(2,'0')}`}))
};
let activeGallery='previews',activeImage=0,touchStartX=0;
const lightbox=$('lightbox');
function showGalleryImage(){const item=gallerySets[activeGallery][activeImage];$('lightboxImage').src=item.src;$('lightboxImage').alt=item.label;$('lightboxCaption').textContent=`${item.label}  ·  ${activeImage+1} / ${gallerySets[activeGallery].length}`;}
function openGallery(name,index){activeGallery=name;activeImage=index;showGalleryImage();lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeGallery(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function moveGallery(step){const count=gallerySets[activeGallery].length;activeImage=(activeImage+step+count)%count;showGalleryImage();}
document.querySelectorAll('.gallery-open').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openGallery(el.dataset.gallery,Number(el.dataset.index));}));
$('lightboxClose').addEventListener('click',closeGallery);$('lightboxPrev').addEventListener('click',()=>moveGallery(-1));$('lightboxNext').addEventListener('click',()=>moveGallery(1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeGallery()});
document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closeGallery();if(e.key==='ArrowLeft')moveGallery(-1);if(e.key==='ArrowRight')moveGallery(1)});
lightbox.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
lightbox.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchStartX;if(Math.abs(dx)>45)moveGallery(dx<0?1:-1)},{passive:true});



// Category-based demo gallery and video preview player.
(() => {
 const categoryModal=document.getElementById('demoCategoryModal');
 const categoryTitle=document.getElementById('demoCategoryTitle');
 const categoryGrid=document.getElementById('demoVideoGrid');
 const categoryClose=document.getElementById('demoCategoryClose');
 const modal=document.getElementById('videoModal');
 const player=document.getElementById('previewVideo');
 const close=document.getElementById('videoModalClose');
 const caption=document.getElementById('videoModalCaption');
 if(!categoryModal||!categoryGrid||!modal||!player||!close||!categoryClose)return;
 const categories=[
  {name:'EXCLUSIVE CHEATS LEAKS DEMO',start:1},
  {name:'HACKS DEMO',start:6},
  {name:'SHORTCUTS DEMO',start:11},
  {name:'OVERWATCH DEMO',start:16},
  {name:'VALORANT DEMO',start:21},
  {name:'OMEN DEMO',start:26,count:5}
 ];
 function openCategory(index){
  const category=categories[index]; if(!category)return;
  categoryTitle.innerHTML=category.name.replace(' DEMO',' <i>DEMO</i>');
  categoryGrid.innerHTML='';
  for(let i=0;i<(category.count||5);i++){
   const n=category.start+i;
   const tile=document.createElement('button');
   tile.type='button'; tile.className='video-tile'; tile.dataset.videoIndex=String(n);
   tile.setAttribute('aria-label',`Play demo video ${n}`);
   tile.innerHTML=`<video class="video-thumb" src="video${n}.mp4" muted playsinline preload="metadata" aria-label="Demo video ${i+1} thumbnail"></video><span class="video-play">▶</span><span class="video-tile-label">VIDEO PREVIEW ${String(i+1).padStart(2,'0')}</span>`;
   const thumb=tile.querySelector('video');
   thumb.addEventListener('loadedmetadata',()=>{try{thumb.currentTime=0.15;}catch(e){}},{once:true});
   thumb.addEventListener('seeked',()=>thumb.pause(),{once:true});
   tile.addEventListener('click',()=>openPlayer(n,category.name));
   categoryGrid.appendChild(tile);
  }
  categoryModal.classList.add('open'); categoryModal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
 }
 function closeCategory(){categoryModal.classList.remove('open');categoryModal.setAttribute('aria-hidden','true');if(!modal.classList.contains('open'))document.body.style.overflow='';}
 async function openPlayer(n,category){
  player.pause(); player.src=`video${n}.mp4`; player.load();
  caption.textContent=`${category} · VIDEO ${String(n).padStart(2,'0')}`;
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  try{await player.play();}catch(e){}
 }
 function closePlayer(){player.pause();player.removeAttribute('src');player.load();modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=categoryModal.classList.contains('open')?'hidden':'';}
 document.querySelectorAll('[data-demo-category]').forEach(button=>button.addEventListener('click',()=>openCategory(Number(button.dataset.demoCategory))));
 categoryClose.addEventListener('click',closeCategory);
 categoryModal.addEventListener('click',e=>{if(e.target===categoryModal)closeCategory();});
 close.addEventListener('click',closePlayer);
 modal.addEventListener('click',e=>{if(e.target===modal)closePlayer();});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(modal.classList.contains('open'))closePlayer();else if(categoryModal.classList.contains('open'))closeCategory();});
})();
