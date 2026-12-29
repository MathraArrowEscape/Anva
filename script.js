/* ===== මෙතන රහස් වචනය වෙනස් කරන්න ===== */
const PASSWORD='YOUR_SECRET_PASSWORD';
const $=s=>document.querySelector(s), pick=a=>a[Math.random()*a.length|0];

/* ===== කතා පොත ===== */
const chapters=[
['✨','අනපේක්ෂිත ආරම්භය','සමහර ලස්සන දේවල් කලින් දැනුම් දීලා එන්නේ නැහැ. සාමාන්‍ය දවසක්, අතේ තිබුණු phone එකක්, නිකම්ම බලන්න හිතුණු මොහොතක්. ඒ පුංචි මොහොත ඇතුළේ අලුත් කතාවක මුල් පිටුව හැංගිලා තිබුණා.'],
['📱','TikTok Live හමුවීම','Live එකක comments එකින් එක උඩට ගලාගෙන ගියා. ඒ නම් ගොඩ අතරේ එක නමක් විතරක් හිතේ නතර වුණා. තිරයක් මැද්දේ පටන් ගත්තු හමුවීමක් හිතට මෙච්චර ළං වෙයි කියලා කවුද හිතුවේ?'],
['💬','පළමු කතාබහ','මුල් වචන හරිම සරලයි. ටිකක් ලැජ්ජාවක්, ටිකක් කුතුහලයක්. ඒත් එක පිළිතුරකින් තව ප්‍රශ්නයක් ඉපදුණා. කතාව ඉවර කරන්න හිත අකමැති වුණා.'],
['🌷','එකිනෙකා හඳුනාගැනීම','ටිකෙන් ටික නමට එහා ඉන්න කෙනාව පේන්න ගත්තා. කැමති දේවල්, හිනා යන දේවල්, හිත රිදෙන දේවල්. හඳුනාගැනීම කියන්නේ ඉවසීමෙන් අහගෙන ඉන්න එකයි.'],
['🦋','ලස්සන පුංචි මතක','ලොකු දේවල් නෙවෙයි, පුංචි දේවල් තමයි හිතේ රැඳෙන්නේ. හේතුවක් නැති හිනාවක්, "කෑවද?" කියන ප්‍රශ්නයක්, නිදිමත ඇවිත්ත් තව ටිකක් කතා කරපු වෙලාවක්.'],
['❤️','අද දවසේ අරුත','2026 දෙසැම්බර් 30. අපේ මාසික සංවත්සරය. මේ දවස කියන්නේ පහුවුණු කාලයට ස්තුතියි කියන්න, එන කාලය දිහා බලාපොරොත්තුවෙන් හිනාවෙන්න ලැබුණු ඉඩක්.']];

/* ===== කෙටි කතාව (මනඃකල්පිත දෙබස් සහිතයි) ===== */
const tale=[
'එදා රෑ නිකම්ම Live එකකට ගොඩවුණු වෙලාවේ, ජීවිතේ අලුත් දොරක් ඇරෙයි කියලා දෙන්නාම හිතුවේ නැහැ.',
'"ඔයත් තාම නිදි නැද්ද?" එක්කෙනෙක් ඇහුවා. "නිදාගන්න තමයි හිටියේ... දැන් නම් නිදිමත ගියා," අනිත් කෙනා හිනාවුණා.',
'"ඔයා කැමතිම මොනවාටද?" "හොඳට අහගෙන ඉන්න කෙනෙක්ට." "එහෙනම් කියන්න, මම අහගෙන ඉන්නම්."',
'දවස් ගෙවෙද්දී සුබ උදෑසනක්, හවසට කෙටි විස්තරයක්, රෑට දිග කතාවක් පුරුද්දක් වුණා. දුර තිබුණත් තනිකම අඩුවුණා.',
'මාසික සංවත්සරේ දවසේ එක්කෙනෙක් ලිව්වා: "තෑග්ගක් ලොකු නැහැ, මතක ටිකක් විතරයි." අනිත් කෙනා කිව්වා: "මට ඕන වුණේත් ඒක තමයි."',
'Live එක එදාම ඉවර වුණා. ඒත් එතැනින් පටන් ගත්තු කතාව තවම ලියැවෙනවා.'];

/* ===== කවි ===== */
const poems=[
['තිරයෙන් එහා','Live එකක එළිය අතරේ\nනමක් දැක්කා මම පාරේ\nනිකමට ලියූ වදනක්\nහිතට ගෙනාවා වසන්තයක්'],
['පළමු වචන','"හායි" කියූ පුංචි හඬින්\nදොරක් ඇරුණා හිමිහිටින්\nලැජ්ජා හිනා අතරින්\nකතා ගලා ගියා හිතින්'],
['ඔයාගේ සිනහව','ඔයා හිනාවෙන විටදී\nඅඳුර පවා එළිය වෙදී\nමහන්සිය අමතකවී\nහිතම යනවා මලක් වෙවී'],
['හදවතේ පිටු','පින්තූරයක නැති වුණත්\nකාලය ගෙවී ගියත්\nඔයා දුන්නු මතක ටික\nහිතේ තියෙයි සුවඳ පිට'],
['දුර සහ මතකය','දුරක් තිබුණත් අප අතරේ\nඔයා ඉන්නවා හිත ඇතුළේ\nසඳ දිහා බලන රෑක\nළඟයි වගේ දැනේවි මට'],
['ආදරය','නමක් තබන්න අපහසු\nහැඟීමක් මේ මිහිරිසු\nනොකියා තේරෙන බවක්\nළඟ නැතත් ළඟ බවක්'],
['පුංචි මොහොත','එක හිනාවක්, එක කතාවක්\nනිමා නොවන පුංචි රණ්ඩුවක්\nසුළු දේ යැයි පෙනුණත් ඒවා\nජීවිතයට පාට ගෙනාවා'],
['ඔයාට ලියන පද','කවියක් ලියන්න හිතුවාම\nමුලින් මතක් වෙන්නේ ඔයාම\nපද ටික අඩු වුණත් මගේ\nඇත්ත හැඟීම ඇත එහිම'],
['අපේ දවස','තිහ වෙනිදා දෙසැම්බරේ\nමල් පිපුණා හිත් අම්බරේ\nඅවුරුද්ද නිමවන මොහොතේ\nසතුටක් රැඳුණා දෑතේ'],
['තව මතක හදමු','එන්න තවත් දුරක් යමු\nඅලුත් මතක එකතු කරමු\nහෙට දවසේ පිටු පුරා\nහිනා අකුරු ලියා තබමු']];

/* ===== ලිපිය ===== */
const letter=['ඔයා වෙනුවෙන් ලියවුණු පුංචි ලිපියක්...','ආදරණීය ඔයාට,',
'TikTok Live එකකදී ඔයාව හම්බවුණු එක ගැන හිතද්දී මට තාමත් පුදුමයි වගේම සතුටුයි. ඒ තරම් මිනිස්සු අතරින් අපේ වචන එකිනෙකාට හමුවුණා.',
'ඔයාව හඳුනාගන්න ලැබුණු එක මම අගය කරනවා. ඔයා කතා කරපු වෙලාවල්, අහගෙන හිටපු වෙලාවල්, හිනාවුණු වෙලාවල් මට වටිනවා. ඒ හැම මතකයක්ම හිතේ පරිස්සමට තියාගෙන ඉන්නවා.',
'2026 දෙසැම්බර් 30 විශේෂ වෙන්නේ දිනදර්ශනේ අංකයක් නිසා නෙවෙයි. අපි ආපු ගමන මතක් කරලා නවතින්න ලැබෙන දවසක් නිසා.',
'මගේ ජීවිතේට පුංචි සතුටක් එකතු කරාට ස්තුතියි. ඉදිරියටත් තව ලස්සන මොහොතවල්, අව්‍යාජ කතාබහ, එකට හිනාවෙන්න හේතු අපිට ලැබේවා.',
'හැමදාම ආදරෙන්,\nඔයා ගැන හිතන කෙනා ❤️'];

/* ===== අන්තර්ගතය පිටුවට ===== */
$('#tale').innerHTML=tale.map(t=>`<p>${t}</p>`).join('');
$('#note').innerHTML=`<h3>${letter[0]}</h3>`+letter.slice(1).map(t=>`<p style="white-space:pre-line">${t}</p>`).join('');
$('.cards').innerHTML=poems.map(p=>`<article class="card"><h3>${p[0]}</h3>${p[1]}</article>`).join('');
const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')));
document.querySelectorAll('.card').forEach(c=>seen.observe(c));

/* ===== පොත (0 = කවරය) ===== */
let pg=0;const book=$('#book');
function page(n){pg=Math.max(0,Math.min(6,n));const c=chapters[pg-1];
book.innerHTML=c?`<div class="art">${c[0]}</div><h3>Chapter 0${pg}: ${c[1]}</h3><p>${c[2]}</p>`:'<div class="art">💞</div><h1 style="text-align:center;color:#8f0f35">Our Love Story</h1>';
book.classList.remove('turn');void book.offsetWidth;book.classList.add('turn');$('#chap').value=pg}
$('#chap').innerHTML=['කවරය',...chapters.map(c=>c[1])].map((t,i)=>`<option value="${i}">${t}</option>`).join('');
$('#prev').onclick=()=>page(pg-1);$('#next').onclick=()=>page(pg+1);$('#chap').onchange=e=>page(+e.target.value);page(0);

/* ===== Animations ===== */
function fx(ch,x,y,dx,dy,t=3){const s=document.createElement('span');s.className='fx';s.textContent=ch;
s.style.cssText=`left:${x}px;top:${y}px;--x:${dx}px;--y:${dy}px;--t:${t}s;font-size:${12+Math.random()*20}px`;document.body.append(s);setTimeout(()=>s.remove(),t*1000)}
function burst(x=innerWidth/2,y=innerHeight/2,n=24){for(let i=0;i<n;i++)fx(pick(['❤️','💖','💕']),x,y,(Math.random()-.5)*340,(Math.random()-.5)*340,1.8)}
setInterval(()=>{if(document.hidden)return;const c=pick(['🌹','🌸','💗','✨','🦋']),up=c=='💗'||c=='🦋';
fx(c,Math.random()*(innerWidth-30),up?innerHeight:-20,(Math.random()-.5)*160,(up?-1:1)*innerHeight,8)},700);
addEventListener('load',()=>$('#loader').remove());setTimeout(()=>$('#loader')?.remove(),4000);

/* ===== Password ===== */
function unlock(){if($('#pw').value!==PASSWORD){$('#err').textContent='රහස් වචනය වැරදියි. නැවත උත්සාහ කරන්න 💗';return}
burst(undefined,undefined,50);$('#err').textContent='ආදරයෙන් පිළිගන්නවා ❤️';
setTimeout(()=>{$('#lock').hidden=true;$('main').hidden=false;$('#player').hidden=false;scrollTo(0,0)},1800)}
$('#unlock').onclick=unlock;$('#pw').onkeydown=e=>e.key=='Enter'&&unlock();
$('#pw').oninput=()=>fx('💗',Math.random()*innerWidth,innerHeight*.8,0,-250,2);
$('#eye').onclick=()=>$('#pw').type=$('#pw').type=='password'?'text':'password';

/* ===== Gallery ===== */
const list=[];let cur=0;
const loveNotes=['ඔයාගේ හිනාව මගේ ආසම මතකයක් ❤️','මේ මොහොත හිතේ හැමදාම 💕','ඔයා නිසා දවස ලස්සනයි 🌹','තව මතක ගොඩක් එකට හදමු 🦋'];
document.querySelectorAll('.gal').forEach(g=>g.dataset.g.split(',').forEach(n=>{const i=list.push(`${n}.jpg`)-1,b=document.createElement('button');
b.innerHTML=`<img src="${list[i]}" loading="lazy" alt="මතක ඡායාරූපය ${i+1}">`;b.onclick=()=>show(i);g.append(b)}));
function show(i){cur=(i+list.length)%list.length;$('#view').hidden=false;$('#vimg').src=list[cur];$('#cap').textContent=pick(loveNotes);
const f=$('#view figure');f.style.animation='none';void f.offsetWidth;f.style.animation='';
burst();const h=document.createElement('div');h.className='fx big';h.textContent='❤';h.style.cssText='left:40%;top:35%;--x:0px;--y:-120px;--t:1.6s';document.body.append(h);setTimeout(()=>h.remove(),1600);
for(let k=0;k<6;k++)fx('🦋',-20,Math.random()*innerHeight,innerWidth+60,(Math.random()-.5)*300,3)}
$('#vp').onclick=()=>show(cur-1);$('#vn').onclick=()=>show(cur+1);$('#close').onclick=()=>$('#view').hidden=true;
addEventListener('keydown',e=>{if($('#view').hidden)return;if(e.key=='Escape')$('#view').hidden=true;if(e.key=='ArrowLeft')show(cur-1);if(e.key=='ArrowRight')show(cur+1)});

/* ===== ලිපිය සහ උයන ===== */
$('#env').onclick=()=>{$('#note').hidden=!$('#note').hidden;burst()};
$('#love').onclick=e=>{burst(e.clientX,e.clientY,45);$('#msg').textContent=pick(['ඔයාට පුංචි ආදරයක් එව්වා 💌','හිනාවෙලා ඉන්න, ඒක ඔයාට ලස්සනයි 🌸','අද වගේම හෙටත් ඔයා මතකයි ❤️'])};

/* ===== සංගීතය: browser එකෙන්ම හැදෙන original තනුවක් (audio file එකක් ඕන නැහැ) ===== */
let ac,gain,timer,step=0,muted=false;
const tune=[262,330,392,494,440,349,294,392,330,392,523,494,440,392,349,294];
const level=()=>gain&&(gain.gain.value=muted?0:+$('#vol').value);
function note(){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=tune[step++%tune.length];
g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.3,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(g).connect(gain);o.start(t);o.stop(t+1.5)}
$('#play').onclick=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.connect(ac.destination);level()}
if(timer){clearInterval(timer);timer=0}else{ac.resume();note();timer=setInterval(note,600)}$('#play').classList.toggle('playing',!!timer)};
$('#vol').oninput=level;$('#mute').onclick=()=>{muted=!muted;$('#mute').textContent=muted?'🔇':'🔊';level()};

/* ===== කතා පොතේ දිග කොටස් ===== */
[
'ජීවිතේ හැම දවසක්ම එක වගේ යනවා කියලා හිතෙන වෙලාවක තමයි අලුත් කෙනෙක් ඇවිත් ඒ දවසට වෙනස් පාටක් දෙන්නේ. ඒ මොහොතේ කිසිම ලකුණක් තිබුණේ නැහැ. අහසින් මල් වැටුණෙත් නැහැ. ඒත් ආපහු හැරිලා බලද්දී, හැමදේම පටන් ගත්තේ එතැනින් කියලා හිතට තේරෙනවා.',
'තිරය දිහා බලාගෙන හිටපු දෑස්, ටිකෙන් ටික එකම නමක් හොයන්න පුරුදු වුණා. ඒ නම පේන කොට නොදැනීම මූණට හිනාවක් ආවා. දහසක් වචන අතරින් තමන්ට ලියූ එක වචනයක් වෙන් කරලා අඳුනගන්න පුළුවන් වීම පුදුම හැඟීමක්.',
'මොනවද කියන්නේ කියලා හිත හිත type කරපු වචන, ආයෙත් මකලා, ආයෙත් ලිව්වා. යැවුවට පස්සේ පිළිතුර එනකම් බලාගෙන හිටපු තත්පර කිහිපය පැය ගාණක් වගේ දැනුණා. පිළිතුර ආවම හිත සැහැල්ලු වුණා.',
'හැමදේම එකවර කියවෙන්නේ නැහැ. විශ්වාසය හැදෙන්නේ හිමින්. එක කතාවකින් බාගයක් දැනගත්තා, ඉතුරු බාගය දැනගන්න තව කතාවක් ඕන වුණා. ඒ විදිහට අමුත්තෙක් තමන්ගේ කෙනෙක් වෙන්න ගත්තා.',
'ඡායාරූපයකට අල්ලන්න බැරි දේවල් තියෙනවා. කටහඬේ වෙනස, නිශ්ශබ්දතාවයක තිබුණු සැනසීම, "පරිස්සමින් ඉන්න" කියන වචනේ බර. ඒවා තමයි කතාවක පිටු අතර හංගලා තියන වියළි මල් වගේ.',
'අද කේක් එකක් තිබුණත් නැතත්, ළඟින් හිටියත් දුරින් හිටියත්, මේ දවස අපේ. මේ කතාවේ ඊළඟ පිටුව තවම හිස්. ඒක පුරවන්න තියෙන්නේ අපි දෙන්නටයි.'
].forEach((t,i)=>chapters[i][2]+='\n\n'+t);
page(pg);

/* ===== දිග කෙටි කතාව ===== */
$('#tale').insertAdjacentHTML('afterbegin','<p>දවස පුරා මහන්සි වෙලා හිටපු හිතකට ඕන වුණේ පොඩි විවේකයක් විතරයි. එක Live එකකින් තව එකකට යන අතරේ, ඇඟිල්ල එක තැනක නතර වුණා.</p><p>"අලුතෙන් ආපු කෙනාට ආයුබෝවන්!" කවුදෝ ලිව්වා. "මම මඟ වැරදිලා ආවේ." "එහෙනම් ටිකක් ඉඳලා යන්න. මඟ හොයාගන්න හදිස්සියක් නැහැනේ."</p>');
$('#tale p:last-child').insertAdjacentHTML('beforebegin','<p>එක රෑක කිසිම දෙයක් කතා කරන්න තිබුණේ නැහැ. "නිද්දද?" "නෑ, ඔයා ඉන්නවා කියලා දැනෙන එක හොඳයි." ඒ නිශ්ශබ්දතාවය පවා අමුතුවෙන් උණුසුම් වුණා.</p><p>"අපි මුලින්ම කතා කළේ නැත්නම්?" එක්කෙනෙක් ඇහුවා. අනිත් කෙනා ටිකක් කල්පනා කළා. "එහෙනම් මම තාමත් මොකක් හරි හොය හොයා ඉඳීවි, ඒ මොකක්ද කියලවත් නොදැන."</p>');

/* ===== ලිපියේ අමතර කොටස ===== */
$('#note p:last-child').insertAdjacentHTML('beforebegin',[
'සමහර වෙලාවට හිතේ තියෙන දේ හරියට කියාගන්න මට බැරි වෙනවා. ඒ නිසා අද හිමිහිට ලියන්න හිතුවා. මේ වචන කියවද්දී ඔයාගේ මූණට පොඩි හිනාවක් ආවොත්, මට ඒ ඇති.',
'අපි එකිනෙකා ගැන තාම දැනගන්න දේවල් ගොඩක් ඇති. මම ඒවා හිමින් හිමින් දැනගන්න කැමතියි. හොඳ දවස්වල සතුට බෙදාගන්න වගේම, අමාරු දවස්වල අහගෙන ඉන්නත් කැමතියි.',
'ඔයා ඔයා විදිහටම ඉන්න. ඒ හිනාව, ඒ කතා කරන විදිහ, ඒ පුංචි පුරුදු... ඒ හැමදේම එක්කයි ඔයා මට විශේෂ වෙන්නේ.'
].map(t=>`<p>${t}</p>`).join(''));

/* ===== Cartoon pandas ===== */
const panda='<svg viewBox="0 0 100 110" width="110" role="img" aria-label="panda"><g fill="#222"><circle cx="22" cy="22" r="14"/><circle cx="78" cy="22" r="14"/><ellipse cx="50" cy="90" rx="30" ry="19"/></g><circle cx="50" cy="48" r="36" fill="#fff"/><g fill="#222"><ellipse cx="35" cy="45" rx="10" ry="12" transform="rotate(30 35 45)"/><ellipse cx="65" cy="45" rx="10" ry="12" transform="rotate(-30 65 45)"/><ellipse cx="50" cy="61" rx="6" ry="4"/></g><g fill="#fff"><circle cx="37" cy="44" r="3"/><circle cx="63" cy="44" r="3"/></g><path d="M42 69q8 8 16 0" fill="none" stroke="#222" stroke-width="2"/><g fill="#ff8fb3"><circle cx="24" cy="62" r="5"/><circle cx="76" cy="62" r="5"/><path d="M50 98C28 84 42 72 50 82C58 72 72 84 50 98"/></g></svg>';
document.querySelectorAll('.garden .p').forEach(p=>p.innerHTML=panda);
const flowers=$('.garden div');flowers.innerHTML=[...'🌸🤍🌷🌸🤍🌺🌸'].map((f,i)=>`<span class="f" style="animation-delay:-${i*.4}s">${f}</span>`).join('');
for(let i=0;i<14;i++)$('.garden').insertAdjacentHTML('beforeend',`<i style="left:${Math.random()*95}%;top:${Math.random()*55}%;animation-delay:-${Math.random()*2}s">${i<11?'✨':'🦋'}</i>`);

/* ===== තාරකා සහ section transitions ===== */
for(let i=0;i<35;i++)$('#sky').insertAdjacentHTML('beforeend',`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*2}s">✦</i>`);
const reveal=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));
document.querySelectorAll('main section').forEach(s=>{s.classList.add('rv');reveal.observe(s)});
