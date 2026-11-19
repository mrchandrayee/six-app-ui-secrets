// Instagram: the visible heart is small; the whole photo is a forgiving double-tap target.
const photo=document.getElementById('instaPhoto'),likeBtn=document.getElementById('likeBtn');
let lastTap=0,liked=false;
function setLiked(v){liked=v;likeBtn.textContent=liked?'♥':'♡';likeBtn.classList.toggle('liked',liked);if(liked){photo.classList.remove('liked');void photo.offsetWidth;photo.classList.add('liked')}}
photo.addEventListener('click',()=>{const now=Date.now();if(now-lastTap<350)setLiked(true);lastTap=now});
likeBtn.addEventListener('click',()=>setLiked(!liked));

// Google: suggestions are selectable; clicking one fills the search field in a single action.
const searchInput=document.getElementById('searchInput');
document.querySelectorAll('.suggestions button').forEach(btn=>btn.addEventListener('click',()=>{searchInput.value=btn.dataset.query;document.querySelectorAll('.suggestions button').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');document.getElementById('pickedQuery').textContent=`Selected: “${btn.dataset.query}” — ready to search.`}));
document.getElementById('clearSearch').addEventListener('click',()=>{searchInput.value='';document.getElementById('pickedQuery').textContent='Type a query or choose a suggestion.';searchInput.focus()});

// Netflix: contextual action appears in the player; demo buttons respond locally.
document.getElementById('resumeBtn').addEventListener('click',()=>document.getElementById('resumeNote').textContent='▶ Resuming Episode 3 from 0:11.');
document.getElementById('myListBtn').addEventListener('click',e=>{e.currentTarget.textContent=e.currentTarget.textContent.includes('✓')?'＋ My List':'✓ Added to My List'});

// Amazon: a single buy action confirms a local sample order; it does not process payment.
function order(action){const box=document.getElementById('orderConfirm');box.textContent=action==='buy'?'✓  Order placed!':'✓  Added to cart';box.classList.add('show');document.getElementById('stepCount').textContent=action==='buy'?'1 tap':'2 taps';setTimeout(()=>box.classList.remove('show'),2200)}
document.getElementById('buyNow').addEventListener('click',()=>order('buy'));
document.getElementById('addCart').addEventListener('click',()=>order('cart'));

// WhatsApp: sent (one grey tick), delivered (two grey ticks), read (two blue ticks).
const states={sent:{ticks:'✓',text:'✓ Sent — message left your device.'},delivered:{ticks:'✓✓',text:'✓✓ Delivered — reached the recipient’s device.'},read:{ticks:'✓✓',text:'✓✓ Read — the recipient opened the message.'}};
document.querySelectorAll('[data-state]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-state]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const s=states[btn.dataset.state];const tick=document.getElementById('tickMark');tick.textContent=s.ticks;tick.classList.toggle('read',btn.dataset.state==='read');document.getElementById('stateExplain').textContent=s.text}));

// Duolingo-style reminder: preserve the displayed streak by scheduling a local reminder state.
document.getElementById('remindBtn').addEventListener('click',e=>{e.currentTarget.textContent='Reminder set ✓';document.getElementById('reminderFeedback').textContent='Reminder set — come back tomorrow to keep your streak.'});
