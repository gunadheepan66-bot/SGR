(() => {
  const form=document.getElementById('memberForm'), canvas=document.getElementById('card'), ctx=canvas.getContext('2d');
  const fileInput=document.getElementById('photo'), download=document.getElementById('download'), empty=document.getElementById('empty'), error=document.getElementById('error');
  let ready=false;
  document.getElementById('year').textContent=new Date().getFullYear();
  const fit=(text,width,font)=>{ctx.font=font;let s=text;while(ctx.measureText(s).width>width&&s.length>2)s=s.slice(0,-2)+'…';return s;};
  function draw(data,img,code){
    const W=canvas.width,H=canvas.height;ctx.clearRect(0,0,W,H);ctx.fillStyle='#fff8e9';ctx.fillRect(0,0,W,H);ctx.fillStyle='#451315';ctx.fillRect(0,0,W,148);ctx.fillStyle='#f5c542';ctx.fillRect(0,148,W,9);
    ctx.fillStyle='#f5c542';ctx.beginPath();ctx.arc(82,74,43,0,Math.PI*2);ctx.fill();ctx.fillStyle='#451315';ctx.font='800 27px "Noto Sans Tamil"';ctx.textAlign='center';ctx.fillText('ஸ்ரீ',82,84);ctx.textAlign='left';
    ctx.fillStyle='#fff8e9';ctx.font='800 31px "Noto Sans Tamil"';ctx.fillText('ஸ்ரீ காந்தி இராமதாஸ்',150,66);ctx.fillStyle='#f5c542';ctx.font='700 17px Manrope';ctx.fillText('PARTY MEMBERSHIP CARD',152,105);
    ctx.fillStyle='#ead9b8';ctx.beginPath();ctx.roundRect(65,202,270,340,9);ctx.fill();ctx.save();ctx.beginPath();ctx.roundRect(75,212,250,320,5);ctx.clip();const scale=Math.max(250/img.width,320/img.height),sw=250/scale,sh=320/scale;ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,75,212,250,320);ctx.restore();
    ctx.fillStyle='#9b7c59';ctx.font='700 14px Manrope';ctx.fillText('MEMBER NAME',385,240);ctx.fillStyle='#321b18';ctx.font='800 31px "Noto Sans Tamil"';ctx.fillText(fit(data.name,590,'800 31px "Noto Sans Tamil"'),385,290);
    ctx.fillStyle='#9b7c59';ctx.font='700 14px Manrope';ctx.fillText('DISTRICT',385,350);ctx.fillStyle='#451315';ctx.font='700 23px "Noto Sans Tamil"';ctx.fillText(fit(data.district,570,'700 23px "Noto Sans Tamil"'),385,383);
    ctx.fillStyle='#9b7c59';ctx.font='700 14px Manrope';ctx.fillText('ASSEMBLY CONSTITUENCY',385,435);ctx.fillStyle='#451315';ctx.font='700 21px "Noto Sans Tamil"';ctx.fillText(fit(data.constituency,570,'700 21px "Noto Sans Tamil"'),385,468);
    if(data.dob){ctx.fillStyle='#9b7c59';ctx.font='700 13px Manrope';ctx.fillText('DATE OF BIRTH',385,514);ctx.fillStyle='#321b18';ctx.font='600 18px Manrope';ctx.fillText(data.dob,385,540);}
    ctx.fillStyle='#f5c542';ctx.fillRect(0,575,W,85);ctx.fillStyle='#451315';ctx.font='800 15px Manrope';ctx.fillText('MEMBERSHIP REFERENCE',65,610);ctx.font='800 24px Manrope';ctx.fillText(code,65,640);ctx.textAlign='right';ctx.font='700 13px Manrope';ctx.fillText('GENERATED ON THIS DEVICE',W-55,618);ctx.font='600 12px Manrope';ctx.fillText('NOT SERVER-VERIFIED',W-55,640);ctx.textAlign='left';
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();error.textContent='';const file=fileInput.files[0];
    if(!file){error.textContent='புகைப்படத்தைத் தேர்வு செய்யவும்.';return;}
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){error.textContent='JPG, PNG அல்லது WEBP மட்டும் தேர்வு செய்யவும்.';return;}
    if(file.size>5*1024*1024){error.textContent='புகைப்படம் 5 MB-க்கு குறைவாக இருக்க வேண்டும்.';return;}
    const name=document.getElementById('fullName').value.trim(),district=document.getElementById('district').value.trim(),constituency=document.getElementById('constituency').value.trim();
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{const bytes=crypto.getRandomValues(new Uint8Array(3)),code='SGR-'+new Date().getFullYear()+'-'+Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();draw({name,district,constituency,dob:document.getElementById('dob').value},img,code);URL.revokeObjectURL(url);canvas.style.display='block';empty.style.display='none';download.disabled=false;ready=true;};
    img.onerror=()=>{URL.revokeObjectURL(url);error.textContent='படத்தைத் திறக்க முடியவில்லை. வேறு புகைப்படத்தைத் தேர்வு செய்யவும்.';};img.src=url;
  });
  download.addEventListener('click',()=>{if(!ready)return;const a=document.createElement('a');a.download='SGR-membership-card.png';a.href=canvas.toDataURL('image/png');a.click();});
  window.addEventListener('pagehide',()=>ctx.clearRect(0,0,canvas.width,canvas.height));
})();
