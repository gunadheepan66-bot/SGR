(()=>{const form=document.querySelector('#joinForm'),pages=[...document.querySelectorAll('.page')],steps=[...document.querySelectorAll('.step')],canvas=document.querySelector('#card'),ctx=canvas.getContext('2d');let page=1,ready=false;const v=id=>document.getElementById(id).value.trim();function show(n){page=n;pages.forEach((p,i)=>p.classList.toggle('active',i===n-1));steps.forEach((s,i)=>s.classList.toggle('active',i<n));}document.querySelectorAll('.next').forEach(b=>b.onclick=()=>{const p=pages[page-1];if(![...p.querySelectorAll('[required]')].every(x=>x.reportValidity()))return;show(page+1)});document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show(page-1));function rounded(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}function text(t,x,y,size,color,font='Manrope'){ctx.fillStyle=color;ctx.font='700 '+size+'px '+font;ctx.fillText(t,x,y)}function draw(img,id){const en=document.documentElement.lang==='en';ctx.fillStyle='#FFFCF5';ctx.fillRect(0,0,1050,660);ctx.fillStyle='#F5C542';ctx.fillRect(0,0,1050,150);ctx.fillStyle='#F5C542';ctx.fillRect(0,150,1050,9);rounded(55,195,270,350,8,'#FFF3C7');ctx.save();ctx.beginPath();ctx.roundRect(65,205,250,330,5);ctx.clip();let s=Math.max(250/img.width,330/img.height),sw=250/s,sh=330/s;ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,65,205,250,330);ctx.restore();text(en?'MAKKAL IYAKKAM':'மக்கள் இயக்கம்',55,85,34,'#C62828',en?'Manrope':'"Noto Sans Tamil"');text('PARTY MEMBERSHIP CARD',58,120,19,'#C62828');text(en?'MEMBER NAME':'உறுப்பினர் பெயர்',375,240,16,'#C62828');text(v('name'),375,292,34,'#C62828','"Noto Sans Tamil"');text(en?'DISTRICT':'மாவட்டம்',375,355,15,'#C62828');text(v('district'),375,390,25,'#C62828','"Noto Sans Tamil"');text(en?'ASSEMBLY CONSTITUENCY':'சட்டமன்றத் தொகுதி',375,445,15,'#C62828');text(v('constituency'),375,480,24,'#C62828','"Noto Sans Tamil"');ctx.fillStyle='#C62828';ctx.fillRect(0,575,1050,85);text(en?'MAKKAL IYAKKAM · MEMBERSHIP CARD':'மக்கள் இயக்கம் · உறுப்பினர் அட்டை',55,625,21,'#C62828',en?'Manrope':'"Noto Sans Tamil"');text(id,750,625,20,'#C62828');}form.addEventListener('submit',e=>{e.preventDefault();if(!document.querySelector('#consent').checked){document.querySelector('#consent').reportValidity();return}const file=document.querySelector('#photo').files[0];if(!file||file.size>5*1024*1024){alert('5 MB-kku keezhaana photo select pannunga.');return}const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const id='PM-'+new Date().getFullYear()+'-'+Array.from(crypto.getRandomValues(new Uint8Array(3))).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();draw(img,id);URL.revokeObjectURL(url);canvas.style.display='block';document.querySelector('#empty').style.display='none';document.querySelector('#download').disabled=false;ready=true};img.onerror=()=>{URL.revokeObjectURL(url);alert('Photo load aagala. Vera image try pannunga.');};img.src=url});document.querySelector('#download').onclick=()=>{if(!ready)return;const a=document.createElement('a');a.download='People-Movement-Membership-Card.png';a.href=canvas.toDataURL('image/png');a.click()};window.addEventListener('pagehide',()=>ctx.clearRect(0,0,canvas.width,canvas.height));
const langCopy = lang => {
  const set=(selector,ta,en)=>{const el=document.querySelector(selector);if(el)el.innerHTML=lang==='ta'?ta:en;};
  set('.brand span','மக்கள் இயக்கம்<small>அதிகாரப்பூர்வ இணையதளம்</small>','Makkal Iyakkam<small>Official Website</small>');
  set('header .header-actions>a','முதன்மைப் பக்கம் ↗','Home ↗');
  set('.intro small','மக்கள் இயக்கம் · உறுப்பினர் சேர்க்கை','MAKKAL IYAKKAM · MEMBERSHIP');
  set('h1','உறுப்பினராக <em>இணையுங்கள்</em>','BECOME A <em>MEMBER</em>');
  set('.intro p','உங்கள் விவரங்களை நிரப்பி, உங்கள் உறுப்பினர் அட்டையை உருவாக்குங்கள்.','Enter your details and create your membership card.');
  const stepTexts=[['முதன்மை தகவல்','இருப்பிடத் தகவல்','அட்டை உருவாக்கம்'],['Personal Details','Location Details','Card Creation']];
  document.querySelectorAll('.step span').forEach((el,i)=>el.textContent=stepTexts[lang==='ta'?0:1][i]);
  const headings=[['முதன்மை தகவல்','இருப்பிடத் தகவல்','உங்கள் Party Membership Card'],['Personal Details','Location Details','Your Party Membership Card']];
  document.querySelectorAll('.page h2').forEach((el,i)=>el.textContent=headings[lang==='ta'?0:1][i]);
  const labels=[
    ['முழுப் பெயர் *','தந்தை / தாய் பெயர்','பாலினம்','பிறந்த தேதி','கைபேசி எண்','மின்னஞ்சல்','புகைப்படம் *','நாடு','மாநிலம்','மாவட்டம்','சட்டமன்றத் தொகுதி','நகரம் / ஊர்','அஞ்சல் குறியீடு','முகவரி'],
    ['Full Name *','Father / Mother Name','Gender','Date of Birth','Mobile Number','Email','Photo *','Country','State','District','Assembly Constituency','City / Town','Postal Code','Address']
  ];
  document.querySelectorAll('label:not(.agree)').forEach((el,i)=>{if(labels[0][i])el.childNodes[0].textContent=labels[lang==='ta'?0:1][i];});
  set('label.wide small','JPG / PNG / WEBP · அதிகபட்சம் 5 MB','JPG / PNG / WEBP · Maximum 5 MB');
  const gender=document.querySelector('#gender');
  if(gender){const opts=lang==='ta'?['தேர்வு செய்யவும்','ஆண்','பெண்','மற்றவை']:['Select','Male','Female','Other'];[...gender.options].forEach((o,i)=>o.textContent=opts[i]||o.textContent);}
  const next=[...document.querySelectorAll('.next')];next.forEach(b=>b.textContent=lang==='ta'?'அடுத்தது →':'Next →');
  document.querySelectorAll('.back').forEach(b=>b.textContent=lang==='ta'?'← பின்னால்':'← Back');
  set('#generate','அட்டையை உருவாக்கு','Generate Card');
  set('#download','↓ PNG பதிவிறக்கம்','↓ Download PNG');
  set('.agree','<input id="consent" type="checkbox" required> எனது விவரங்கள் இந்த browser-ல் மட்டும் பயன்படுத்தப்படுவதை ஏற்கிறேன்.','<input id="consent" type="checkbox" required> I agree that my details are used only in this browser.');
  set('#empty','முன்னைய படிகளில் விவரங்களை நிரப்பி அட்டையை உருவாக்குங்கள்.','Complete the previous steps to create your card.');
  const hints=[...document.querySelectorAll('.hint')];
  if(hints[0])hints[0].textContent=lang==='ta'?'உங்கள் விவரங்கள் browser-ல் மட்டுமே பயன்படுத்தப்படும். எதுவும் server-க்கு அனுப்பப்படாது.':'Your details are used only in this browser. Nothing is sent to a server.';
  if(hints[1])hints[1].textContent=lang==='ta'?'இது browser-ல் உருவாக்கப்படும் digital card. Server-side membership registration அல்லது official verification கிடையாது.':'This digital card is generated in your browser. It is not a server-side membership registration or official verification.';
  const foot=document.querySelector('footer');if(foot)foot.textContent=lang==='ta'?'© SGR · உங்கள் தனியுரிமை முக்கியம்.':'© SGR · Your privacy matters.';
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-language]').forEach(b=>{const active=b.dataset.language===lang;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
  document.title=lang==='ta'?'உறுப்பினர் சேர்க்கை | மக்கள் இயக்கம்':'Membership | Makkal Iyakkam';
  try{localStorage.setItem('sgr-language',lang)}catch(_){}
};
document.querySelectorAll('.language-option').forEach(b=>b.addEventListener('click',()=>langCopy(b.dataset.language)));
let preferred='ta';try{preferred=localStorage.getItem('sgr-language')||'ta'}catch(_){}
langCopy(preferred);
})();