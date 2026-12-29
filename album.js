/* ===== අපේ Album: slideshow + photo wall ===== */
const captions=['හිනාවෙන්න, ජීවිතේ ලස්සනයි 🌸','ඔයා ළඟ තමයි සැනසීම 🤍','හිත් දෙකක්, එක උණුසුමක් ❤️','හිරු බැස ගියත් ආදරේ රැඳේවි 🌅'];
const album=$('#album');album.className='gal';
captions.forEach((c,n)=>{const i=list.push(`album-${n+1}.jpg`)-1,b=document.createElement('button');
b.innerHTML=`<img src="${list[i]}" loading="lazy" alt="${c}">`;b.onclick=()=>show(i);album.append(b)});
let at=3;
function slide(){at=(at+1)%4;const f=$('#slide');$('#slide img').src=`album-${at+1}.jpg`;$('#slide figcaption').textContent=captions[at];
f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
slide();setInterval(()=>{if(!document.hidden)slide()},4000);
