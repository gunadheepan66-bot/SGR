(()=>{const form=document.querySelector('#joinForm'),pages=[...document.querySelectorAll('.page')],steps=[...document.querySelectorAll('.step')],canvas=document.querySelector('#card'),ctx=canvas.getContext('2d');let page=1,ready=false;const v=id=>document.getElementById(id).value.trim();function show(n){page=n;pages.forEach((p,i)=>p.classList.toggle('active',i===n-1));steps.forEach((s,i)=>s.classList.toggle('active',i<n));const track=document.querySelector('#stepProgress');if(track)track.style.width=((n-1)/2*100)+'%';}document.querySelectorAll('.next').forEach(b=>b.onclick=()=>{const p=pages[page-1];if(![...p.querySelectorAll('[required]')].every(x=>x.reportValidity()))return;show(page+1)});document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show(page-1));function rounded(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}function text(t,x,y,size,color,font='Manrope'){ctx.fillStyle=color;ctx.font='700 '+size+'px '+font;ctx.fillText(t,x,y)}function draw(img,id){const en=document.documentElement.lang==='en';ctx.fillStyle='#FFFCF5';ctx.fillRect(0,0,1050,660);ctx.fillStyle='#F5C542';ctx.fillRect(0,0,1050,150);ctx.fillStyle='#F5C542';ctx.fillRect(0,150,1050,9);rounded(55,195,270,350,8,'#FFF3C7');ctx.save();ctx.beginPath();ctx.roundRect(65,205,250,330,5);ctx.clip();let s=Math.max(250/img.width,330/img.height),sw=250/s,sh=330/s;ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,65,205,250,330);ctx.restore();text(en?'MAKKAL IYAKKAM':'மக்கள் இயக்கம்',55,85,34,'#C62828',en?'Manrope':'"Noto Sans Tamil"');text('PARTY MEMBERSHIP CARD',58,120,19,'#C62828');text(en?'MEMBER NAME':'உறுப்பினர் பெயர்',375,240,16,'#C62828');text(v('name'),375,292,34,'#C62828','"Noto Sans Tamil"');text(en?'DISTRICT':'மாவட்டம்',375,355,15,'#C62828');text(v('district'),375,390,25,'#C62828','"Noto Sans Tamil"');text(en?'ASSEMBLY CONSTITUENCY':'சட்டமன்றத் தொகுதி',375,445,15,'#C62828');text(v('constituency'),375,480,24,'#C62828','"Noto Sans Tamil"');ctx.fillStyle='#C62828';ctx.fillRect(0,575,1050,85);text(en?'MAKKAL IYAKKAM · MEMBERSHIP CARD':'மக்கள் இயக்கம் · உறுப்பினர் அட்டை',55,625,21,'#C62828',en?'Manrope':'"Noto Sans Tamil"');text(id,750,625,20,'#C62828');}form.addEventListener('submit',e=>{e.preventDefault();if(!document.querySelector('#consent').checked){document.querySelector('#consent').reportValidity();return}const file=document.querySelector('#photo').files[0];if(!file||file.size>5*1024*1024){alert('5 MB-kku keezhaana photo select pannunga.');return}const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const id='PM-'+new Date().getFullYear()+'-'+Array.from(crypto.getRandomValues(new Uint8Array(3))).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();draw(img,id);URL.revokeObjectURL(url);canvas.style.display='block';document.querySelector('#empty').style.display='none';document.querySelector('#download').disabled=false;ready=true};img.onerror=()=>{URL.revokeObjectURL(url);alert('Photo load aagala. Vera image try pannunga.');};img.src=url});document.querySelector('#download').onclick=()=>{if(!ready)return;const a=document.createElement('a');a.download='People-Movement-Membership-Card.png';a.href=canvas.toDataURL('image/png');a.click()};window.addEventListener('pagehide',()=>ctx.clearRect(0,0,canvas.width,canvas.height));

/* District and constituency selectors: bilingual labels, no remote data dependency. */
const districtChoices = [
 ['Ariyalur','அரியலூர்',['Ariyalur','அரியலூர்','Jayankondam','ஜெயங்கொண்டம்']],
 ['Chengalpattu','செங்கல்பட்டு',['Chengalpattu','செங்கல்பட்டு','Cheyyur','செய்யூர்','Madurantakam','மதுராந்தகம்','Pallavaram','பல்லாவரம்','Sholinganallur','சோழிங்கநல்லூர்','Tambaram','தாம்பரம்','Thiruporur','திருப்போரூர்','Tirukalukundram','திருக்கழுக்குன்றம்']],
 ['Chennai','சென்னை',['Anna Nagar','அண்ணா நகர்','Chepauk-Thiruvallikeni','சேப்பாக்கம்-திருவல்லிக்கேணி','Dr. Radhakrishnan Nagar','டாக்டர் ராதாகிருஷ்ணன் நகர்','Egmore','எழும்பூர்','Harbour','துறைமுகம்','Kolathur','கொளத்தூர்','Mylapore','மயிலாப்பூர்','Perambur','பெரம்பூர்','Royapuram','ராயபுரம்','Saidapet','சைதாப்பேட்டை','Thiru-Vi-Ka-Nagar','திரு.வி.க. நகர்','Thiyagarayanagar','தியாகராய நகர்','Thousand Lights','ஆயிரம் விளக்கு','Velachery','வேளச்சேரி','Virugampakkam','விருகம்பாக்கம்']],
 ['Coimbatore','கோயம்புத்தூர்',['Coimbatore North','கோயம்புத்தூர் வடக்கு','Coimbatore South','கோயம்புத்தூர் தெற்கு','Kavundampalayam','கவுண்டம்பாளையம்','Kinathukadavu','கிணத்துக்கடவு','Mettupalayam','மேட்டுப்பாளையம்','Pollachi','பொள்ளாச்சி','Singanallur','சிங்காநல்லூர்','Sulur','சூலூர்','Thondamuthur','தொண்டாமுத்தூர்','Valparai','வால்பாறை']],
 ['Cuddalore','கடலூர்',['Bhuvanagiri','புவனகிரி','Chidambaram','சிதம்பரம்','Cuddalore','கடலூர்','Kurinjipadi','குறிஞ்சிப்பாடி','Neyveli','நெய்வேலி','Panruti','பண்ருட்டி','Tittakudi','திட்டக்குடி','Vriddhachalam','விருத்தாசலம்']],
 ['Dharmapuri','தருமபுரி',['Dharmapuri','தருமபுரி','Harur','அரூர்','Palacode','பாலக்கோடு','Pappireddippatti','பாப்பிரெட்டிப்பட்டி','Pennagaram','பென்னாகரம்']],
 ['Dindigul','திண்டுக்கல்',['Athoor','ஆத்தூர்','Dindigul','திண்டுக்கல்','Natham','நத்தம்','Nilakkottai','நிலக்கோட்டை','Oddanchatram','ஒட்டன்சத்திரம்','Palani','பழனி','Vedasandur','வேடசந்தூர்']],
 ['Erode','ஈரோடு',['Anthiyur','அந்தியூர்','Bhavani','பவானி','Erode East','ஈரோடு கிழக்கு','Erode West','ஈரோடு மேற்கு','Gobichettipalayam','கோபிச்செட்டிப்பாளையம்','Modakurichi','மொடக்குறிச்சி','Perundurai','பெருந்துறை']],
 ['Kallakurichi','கள்ளக்குறிச்சி',['Kallakurichi','கள்ளக்குறிச்சி','Rishivandiyam','ரிஷிவந்தியம்','Sankarapuram','சங்கராபுரம்','Tirukoilur','திருக்கோவிலூர்','Ulundurpettai','உளுந்தூர்பேட்டை']],
 ['Kancheepuram','காஞ்சிபுரம்',['Kancheepuram','காஞ்சிபுரம்','Uthiramerur','உத்திரமேரூர்','Sriperumbudur','ஸ்ரீபெரும்புதூர்']],
 ['Kanniyakumari','கன்னியாகுமரி',['Colachel','குளச்சல்','Killiyoor','கிள்ளியூர்','Kanniyakumari','கன்னியாகுமரி','Nagercoil','நாகர்கோவில்','Padmanabhapuram','பத்மநாபபுரம்','Vilavancode','விளவங்கோடு']],
 ['Karur','கரூர்',['Aravakurichi','அரவக்குறிச்சி','Karur','கரூர்','Krishnarayapuram','கிருஷ்ணராயபுரம்','Kulithalai','குளித்தலை']],
 ['Krishnagiri','கிருஷ்ணகிரி',['Bargur','பர்கூர்','Hosur','ஓசூர்','Krishnagiri','கிருஷ்ணகிரி','Thalli','தளி','Uthangarai','ஊத்தங்கரை','Veppanahalli','வேப்பனப்பள்ளி']],
 ['Madurai','மதுரை',['Madurai Central','மதுரை மத்தி','Madurai East','மதுரை கிழக்கு','Madurai North','மதுரை வடக்கு','Madurai South','மதுரை தெற்கு','Melur','மேலூர்','Sholavandan','சோழவந்தான்','Thirumangalam','திருமங்கலம்','Thiruparankundram','திருப்பரங்குன்றம்','Usilampatti','உசிலம்பட்டி']],
 ['Mayiladuthurai','மயிலாடுதுறை',['Mayiladuthurai','மயிலாடுதுறை','Poompuhar','பூம்புகார்','Sirkazhi','சீர்காழி']],
 ['Nagapattinam','நாகப்பட்டினம்',['Kilvelur','கீழ்வேளூர்','Nagapattinam','நாகப்பட்டினம்','Vedaranyam','வேதாரண்யம்']],
 ['Namakkal','நாமக்கல்',['Kumarapalayam','குமாரபாளையம்','Namakkal','நாமக்கல்','Paramathi Velur','பரமத்தி வேலூர்','Rasipuram','ராசிபுரம்','Senthamangalam','சேந்தமங்கலம்','Tiruchengode','திருச்செங்கோடு']],
 ['Perambalur','பெரம்பலூர்',['Kunnam','குன்னம்','Perambalur','பெரம்பலூர்']],
 ['Pudukkottai','புதுக்கோட்டை',['Alangudi','ஆலங்குடி','Aranthangi','அறந்தாங்கி','Gandarvakottai','கந்தர்வகோட்டை','Pudukkottai','புதுக்கோட்டை','Thirumayam','திருமயம்','Viralimalai','விராலிமலை']],
 ['Ramanathapuram','இராமநாதபுரம்',['Mudhukulathur','முதுகுளத்தூர்','Paramakudi','பரமக்குடி','Ramanathapuram','இராமநாதபுரம்','Tiruvadanai','திருவாடானை']],
 ['Ranipet','ராணிப்பேட்டை',['Arakkonam','அரக்கோணம்','Arcot','ஆற்காடு','Sholinghur','சோளிங்கர்','Ranipet','ராணிப்பேட்டை']],
 ['Salem','சேலம்',['Attur','ஆத்தூர்','Edappadi','எடப்பாடி','Gangavalli','கெங்கவல்லி','Mettur','மேட்டூர்','Omalur','ஓமலூர்','Salem North','சேலம் வடக்கு','Salem South','சேலம் தெற்கு','Salem West','சேலம் மேற்கு','Sankagiri','சங்ககிரி','Veerapandi','வீரபாண்டி','Yercaud','ஏற்காடு']],
 ['Sivaganga','சிவகங்கை',['Karaikudi','காரைக்குடி','Manamadurai','மானாமதுரை','Sivaganga','சிவகங்கை','Tiruppattur','திருப்பத்தூர்']],
 ['Tenkasi','தென்காசி',['Alangulam','ஆலங்குளம்','Kadayanallur','கடையநல்லூர்','Sankarankovil','சங்கரன்கோவில்','Tenkasi','தென்காசி','Vasudevanallur','வாசுதேவநல்லூர்']],
 ['Thanjavur','தஞ்சாவூர்',['Kumbakonam','கும்பகோணம்','Orathanadu','ஒரத்தநாடு','Papanasam','பாபநாசம்','Pattukkottai','பட்டுக்கோட்டை','Peravurani','பேராவூரணி','Thanjavur','தஞ்சாவூர்','Thiruvaiyaru','திருவையாறு','Thiruvidaimarudur','திருவிடைமருதூர்']],
 ['The Nilgiris','நீலகிரி',['Coonoor','குன்னூர்','Gudalur','கூடலூர்','Udhagamandalam','உதகமண்டலம்']],
 ['Theni','தேனி',['Andipatti','ஆண்டிப்பட்டி','Bodinayakanur','போடிநாயக்கனூர்','Cumbum','கம்பம்','Periyakulam','பெரியகுளம்']],
 ['Thoothukudi','தூத்துக்குடி',['Kovilpatti','கோவில்பட்டி','Ottapidaram','ஓட்டப்பிடாரம்','Srivaikuntam','ஸ்ரீவைகுண்டம்','Thoothukudi','தூத்துக்குடி','Tiruchendur','திருச்செந்தூர்','Vilathikulam','விளாத்திகுளம்']],
 ['Tiruchirappalli','திருச்சிராப்பள்ளி',['Lalgudi','லால்குடி','Manachanallur','மணச்சநல்லூர்','Manapparai','மணப்பாறை','Musiri','முசிறி','Srirangam','ஸ்ரீரங்கம்','Thiruverumbur','திருவெறும்பூர்','Tiruchirappalli East','திருச்சி கிழக்கு','Tiruchirappalli West','திருச்சி மேற்கு','Thuraiyur','துறையூர்']],
 ['Tirunelveli','திருநெல்வேலி',['Ambasamudram','அம்பாசமுத்திரம்','Nanguneri','நாங்குநேரி','Palayamkottai','பாளையங்கோட்டை','Radhapuram','ராதாபுரம்','Tirunelveli','திருநெல்வேலி']],
 ['Tirupathur','திருப்பத்தூர்',['Ambur','ஆம்பூர்','Jolarpet','ஜோலார்பேட்டை','Tirupattur','திருப்பத்தூர்','Vaniyambadi','வாணியம்பாடி']],
 ['Tiruppur','திருப்பூர்',['Avanashi','அவிநாசி','Dharapuram','தாராபுரம்','Kangayam','காங்கேயம்','Madathukulam','மடத்துக்குளம்','Palladam','பல்லடம்','Tiruppur North','திருப்பூர் வடக்கு','Tiruppur South','திருப்பூர் தெற்கு','Udumalaipettai','உடுமலைப்பேட்டை']],
 ['Tiruvallur','திருவள்ளூர்',['Ambattur','அம்பத்தூர்','Avadi','ஆவடி','Gummidipoondi','கும்மிடிப்பூண்டி','Madavaram','மாதவரம்','Madhavaram','மாதவரம்','Ponneri','பொன்னேரி','Poonamallee','பூந்தமல்லி','Thiruvallur','திருவள்ளூர்','Tiruttani','திருத்தணி']],
 ['Tiruvannamalai','திருவண்ணாமலை',['Arani','ஆரணி','Chengam','செங்கம்','Kalasapakkam','கலசப்பாக்கம்','Kilpennathur','கீழ்பெண்ணாத்தூர்','Polur','போளூர்','Tiruvannamalai','திருவண்ணாமலை']],
 ['Tiruvarur','திருவாரூர்',['Mannargudi','மன்னார்குடி','Nannilam','நன்னிலம்','Thiruthuraipoondi','திருத்துறைப்பூண்டி','Thiruvarur','திருவாரூர்']],
 ['Vellore','வேலூர்',['Anaikattu','அணைக்கட்டு','Gudiyattam','குடியாத்தம்','Katpadi','காட்பாடி','Vellore','வேலூர்']],
 ['Villupuram','விழுப்புரம்',['Gingee','செஞ்சி','Mailam','மயிலம்','Tindivanam','திண்டிவனம்','Vanur','வானூர்','Vikravandi','விக்கிரவாண்டி','Villupuram','விழுப்புரம்']],
 ['Virudhunagar','விருதுநகர்',['Aruppukottai','அருப்புக்கோட்டை','Rajapalayam','இராஜபாளையம்','Sattur','சாத்தூர்','Sivakasi','சிவகாசி','Srivilliputhur','ஸ்ரீவில்லிபுத்தூர்','Tiruchuli','திருச்சுழி','Virudhunagar','விருதுநகர்']]
];
const districtSelect=document.querySelector('#district');
const constituencySelect=document.querySelector('#constituency');
const fillSelect=(select,values,placeholder)=>{
  select.replaceChildren(new Option(placeholder,''));
  values.forEach(([en,ta])=>select.add(new Option(document.documentElement.lang==='en'?en:ta,en)));
};
fillSelect(districtSelect,districtChoices.map(([en,ta])=>[en,ta]),'');
districtSelect.options[0].textContent=document.documentElement.lang==='en'?'Select district':'மாவட்டத்தைத் தேர்வு செய்யவும்';
districtSelect.addEventListener('change',()=>{
  const selected=districtChoices.find(item=>item[0]===districtSelect.value);
  constituencySelect.disabled=!selected;
  fillSelect(constituencySelect,selected?selected[2].reduce((acc,v,i,a)=>{if(i%2===0)acc.push([v,a[i+1]]);return acc;},[]):[],selected?(document.documentElement.lang==='en'?'Select constituency':'தொகுதியைத் தேர்வு செய்யவும்'):(document.documentElement.lang==='en'?'Select district first':'முதலில் மாவட்டத்தைத் தேர்வு செய்யவும்'));
});
const updateLocationLanguage=lang=>{
  const selectedDistrict=districtSelect.value;
  const selectedConstituency=constituencySelect.value;
  fillSelect(districtSelect,districtChoices.map(([en,ta])=>[en,ta]),lang==='en'?'Select district':'மாவட்டத்தைத் தேர்வு செய்யவும்');
  districtSelect.value=selectedDistrict;
  districtSelect.dispatchEvent(new Event('change'));
  constituencySelect.value=selectedConstituency;
};


/* Demo counter only. Replace this constant with a trusted live API later. */
const SGR_MEMBER_COUNT_MODE='demo';
const SGR_DEMO_MEMBER_COUNT=1000;
const countElement=document.querySelector('#memberCount');
if(countElement){window.setTimeout(()=>{countElement.textContent=SGR_DEMO_MEMBER_COUNT.toLocaleString('en-IN');countElement.classList.remove('count-skeleton');countElement.removeAttribute('aria-label');},650);}
const counterLabel=document.querySelector('.count-label');
const counterNote=document.querySelector('.member-count small');
const setCounterLanguage=lang=>{
 if(counterLabel)counterLabel.textContent=lang==='en'?'Membership community':'உறுப்பினர் சேர்க்கை';
 if(counterNote)counterNote.textContent=lang==='en'?'DEMO COUNT · LIVE COUNT TO BE CONNECTED':'டெமோ எண்ணிக்கை · நேரடி எண்ணிக்கை பின்னர் இணைக்கப்படும்';
};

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
  updateLocationLanguage(lang);
  setCounterLanguage(lang);
  document.querySelectorAll('[data-language]').forEach(b=>{const active=b.dataset.language===lang;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
  document.title=lang==='ta'?'உறுப்பினர் சேர்க்கை | மக்கள் இயக்கம்':'Membership | Makkal Iyakkam';
  try{localStorage.setItem('sgr-language',lang)}catch(_){}
};
document.querySelectorAll('.language-option').forEach(b=>b.addEventListener('click',()=>langCopy(b.dataset.language)));
let preferred='ta';try{preferred=localStorage.getItem('sgr-language')||'ta'}catch(_){}
langCopy(preferred);
})();