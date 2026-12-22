const UPI_ID='santoshkumarkgg321@okhdfcbank';
const selected=new Set();
// Edit each folder's name and size independently below.
const folders=[
 {name:'BEST MOM_SON',size:'1.6GB'},
 {name:'mum son 8 ind 166 videos',size:'1GB'},
 {name:'Indian pedomom',size:'1.5GB'},
 {name:'mum son 8 ind 166 videos',size:'1.3GB'},
 {name:'PED0MOM 1 68v',size:'1.4GB'},
 {name:'Sleepingg m0mm 112 vid.zip',size:'1.3GB'},
 {name:'M0m sleeping rec.zip',size:'704MB'},
 {name:'mom & son.zip',size:'1.4GB'},
 {name:'young MuM with son',size:'1.2GB'},
 {name:'desi BHABHI collection by omen',size:'1GB'},
 {name:'desi new',size:'1.6GB'},
 {name:'DESUU LEAKS HOT COLLECTION',size:'715MB'},
 {name:'SPY ON M00m',size:'939MB'},
 {name:'BEST INDi CiPi',size:'1.7GB'},
 {name:'Cipi-8',size:'1.2GB'},
 {name:'Desi c',size:'1.1GB'},
 {name:'C13',size:'410MB'},
 {name:'C12',size:'525MB'},
 {name:'CP📂26 107 videos',size:'1.7GB'},
 {name:'C1',size:'1.1GB'},
 {name:'C5',size:'1.9GB'},
 {name:'C9',size:'869MB'},
 {name:'Cipe by rxgnar',size:'1.7GB'},
 {name:'Cp 6 by- D1pak.zip',size:'1.4GB'},
 {name:'New c.p. premium collection (2)',size:'1.9GB'},
 {name:'New CPP hot collection.zip',size:'1.3GB'},
 {name:'cpp4',size:'1.4GB'},
 {name:'100 VIDEO CP (1)',size:'869MB'},
 {name:'cipii1',size:'832MB'},
 {name:'indian cppp',size:'1.1GB'},
 {name:'INDIAN ciipii DATABASE',size:'1.7GB'},
 {name:'CP 10 ind 26 videos',size:'1GB'},
 {name:'best CP collection',size:'866MB'},
 {name:'NEW CP 19 (160 Vids)',size:'1.1GB'},
 {name:'NEW CP 21 (110 Vids)',size:'1.2GB'},
 {name:'Indian Cp1',size:'929MB'},
 {name:'5 must primium ©️ 𝙋 collection ❤️',size:'1.5GB'},
 {name:'4 must primium ©️ 𝙋 collection ❤️',size:'1.6GB'},
 {name:'2 must primium ©️ 𝙋 collection ❤️',size:'1.2GB'},
 {name:'1 must primium ©️ 𝙋 collection ❤️',size:'1GB'},
 {name:'Foreign Cp2',size:'1.6GB'},
 {name:'Foreign Cp',size:'1.5GB'},
 {name:'Foreignn Cipi BEST',size:'1.9GB'},
 {name:'R@ppe Best Collection',size:'1.8GB'},
 {name:'tied up collection',size:'1.5 GB'},
 {name:'premium Rp @roman69',size:'1GB'},
 {name:'jungle RP special',size:'1.6GB'},
 {name:'rp 1',size:'888MB'},
 {name:'Rp 5',size:'1.4GB'},
 {name:'rp3',size:'877MB'},
 {name:'rp2',size:'526MB'},
 {name:'F#RECD',size:'1.4GB'},
 {name:'Forced new',size:'1GB'},
 {name:'indian cp',size:'1.5 GB'},
 {name:'F#RECD',size:'1.5 GB'},
 {name:'grapexrapz1',size:'1.2GB'},
 {name:'new RP folder',size:'723MB'},
 {name:'real RP2',size:'1.4GB'},
 {name:'best RP by rxgnar',size:'1.2GB'},
 {name:'Sleeping S!s rec (indian)',size:'1.2GB'},
 {name:'hot sℹ️s',size:'1GB'},
 {name:'sis 6',size:'985MB'},
 {name:'sis 5',size:'873MB'},
 {name:'sis 7',size:'890MB'},
 {name:'real sℹ️s 3',size:'1.4GB'},
 {name:'real sℹ️s 2',size:'1GB'},
 {name:'Sleeping S!s rec (indian)',size:'1.9GB'},
 {name:'Pakistani bro sis',size:'348MB'},
 {name:'best br0 s!s by raxgnar',size:'1.2GB'},
 {name:'1 must primium ©️ 𝙋 collection 💖 (2)',size:'1.5 GB'},
 {name:'Candidd collection by rxgnar',size:'934MB'},
 {name:'INDIAN CANDID',size:'1.4GB'},
 {name:'best RP by rxgnar',size:'1.1GB'},
 {name:'teen Rp1',size:'1.2GB'},
 {name:'grapexrapz1',size:'848MB'},
 {name:'hot mms desi',size:'1.3GB'},
 {name:'candiddd Foreign by itsscoutt98',size:'264MB'},
 {name:'hola sisyy',size:'1.1GB'},
 {name:'SISTERR7',size:'456MB'},
 {name:'Forced new',size:'1.5 GB'},
 {name:'sipi-7',size:'1.5 GB'}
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
  {name:'EXCLUSIVE DESI LEAKS DEMO',start:1},
  {name:'M0M_S0N DEMO',start:6},
  {name:'BR0_SIS DEMO',start:11},
  {name:'SLEEPING SPY DEMO',start:16},
  {name:'QCUCK-FANTASY DEMO',start:21},
  {name:'RXPEEE DEMO',start:26,count:5}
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
