(()=>{const form=document.querySelector('#joinForm'),pages=[...document.querySelectorAll('.page')],steps=[...document.querySelectorAll('.step')],canvas=document.querySelector('#card'),ctx=canvas.getContext('2d');let page=1,ready=false;const v=id=>document.getElementById(id).value.trim();function show(n){page=n;pages.forEach((p,i)=>p.classList.toggle('active',i===n-1));steps.forEach((s,i)=>s.classList.toggle('active',i<n));const track=document.querySelector('#stepProgress');if(track)track.style.width=((n-1)/2*100)+'%';}document.querySelectorAll('.next').forEach(b=>b.onclick=()=>{const p=pages[page-1];if(![...p.querySelectorAll('[required]')].every(x=>x.reportValidity()))return;show(page+1)});document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show(page-1));function rounded(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}function text(t,x,y,size,color,font='Manrope'){ctx.fillStyle=color;ctx.font='700 '+size+'px '+font;ctx.fillText(t,x,y)}function draw(img,id){const en=document.documentElement.lang==='en';ctx.fillStyle='#FFFCF5';ctx.fillRect(0,0,1050,660);ctx.fillStyle='#F5C542';ctx.fillRect(0,0,1050,150);ctx.fillStyle='#F5C542';ctx.fillRect(0,150,1050,9);rounded(55,195,270,350,8,'#FFF3C7');ctx.save();ctx.beginPath();ctx.roundRect(65,205,250,330,5);ctx.clip();let s=Math.max(250/img.width,330/img.height),sw=250/s,sh=330/s;ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,65,205,250,330);ctx.restore();text(en?'MAKKAL IYAKKAM':'மக்கள் இயக்கம்',55,85,34,'#C62828',en?'Manrope':'"Noto Sans Tamil"');text('PARTY MEMBERSHIP CARD',58,120,19,'#C62828');text(en?'MEMBER NAME':'உறுப்பினர் பெயர்',375,240,16,'#C62828');text(v('name'),375,292,34,'#C62828','"Noto Sans Tamil"');text(en?'DISTRICT':'மாவட்டம்',375,355,15,'#C62828');text(v('district'),375,390,25,'#C62828','"Noto Sans Tamil"');text(en?'ASSEMBLY CONSTITUENCY':'சட்டமன்றத் தொகுதி',375,445,15,'#C62828');text(v('constituency'),375,480,24,'#C62828','"Noto Sans Tamil"');ctx.fillStyle='#C62828';ctx.fillRect(0,575,1050,85);text(en?'MAKKAL IYAKKAM · MEMBERSHIP CARD':'மக்கள் இயக்கம் · உறுப்பினர் அட்டை',55,625,21,'#C62828',en?'Manrope':'"Noto Sans Tamil"');text(id,750,625,20,'#C62828');}form.addEventListener('submit',e=>{e.preventDefault();if(!document.querySelector('#consent').checked){document.querySelector('#consent').reportValidity();return}const file=document.querySelector('#photo').files[0];if(!file||file.size>5*1024*1024){alert('5 MB-kku keezhaana photo select pannunga.');return}const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const id='PM-'+new Date().getFullYear()+'-'+Array.from(crypto.getRandomValues(new Uint8Array(3))).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();draw(img,id);URL.revokeObjectURL(url);canvas.style.display='block';document.querySelector('#empty').style.display='none';document.querySelector('#download').disabled=false;ready=true};img.onerror=()=>{URL.revokeObjectURL(url);alert('Photo load aagala. Vera image try pannunga.');};img.src=url});document.querySelector('#download').onclick=()=>{if(!ready)return;const a=document.createElement('a');a.download='People-Movement-Membership-Card.png';a.href=canvas.toDataURL('image/png');a.click()};window.addEventListener('pagehide',()=>ctx.clearRect(0,0,canvas.width,canvas.height));

/* Tamil Nadu district and assembly constituency dropdowns. */
const districts = {
"Ariyalur":["Ariyalur|அரியலூர்","Jayankondam|ஜெயங்கொண்டம்"],
"Chengalpattu":["Shozhinganallur|சோழிங்கநல்லூர்","Pallavaram|பல்லாவரம்","Tambaram|தாம்பரம்","Chengalpattu|செங்கல்பட்டு","Thiruporur|திருப்போரூர்","Cheyyur (SC)|செய்யூர் (SC)","Madurantakam (SC)|மதுராந்தகம் (SC)"],
"Chennai":["Tiruvottiyur|திருவொற்றியூர்","Dr. Radhakrishnan Nagar|டாக்டர் ராதாகிருஷ்ணன் நகர்","Perambur|பெரம்பூர்","Kolathur|கொளத்தூர்","Villivakkam|வில்லிவாக்கம்","Thiru-Vi-Ka-Nagar (SC)|திரு.வி.க. நகர் (SC)","Egmore (SC)|எழும்பூர் (SC)","Royapuram|ராயபுரம்","Harbour|துறைமுகம்","Chepauk-Thiruvallikeni|சேப்பாக்கம்-திருவல்லிக்கேணி","Thousand Lights|ஆயிரம் விளக்கு","Anna Nagar|அண்ணா நகர்","Virugampakkam|விருகம்பாக்கம்","Saidapet|சைதாப்பேட்டை","Thiyagarayanagar|தியாகராய நகர்","Mylapore|மயிலாப்பூர்","Velachery|வேளச்சேரி"],
"Coimbatore":["Mettuppalayam|மேட்டுப்பாளையம்","Sulur|சூலூர்","Kavundampalayam|கவுண்டம்பாளையம்","Coimbatore (North)|கோயம்புத்தூர் (வடக்கு)","Thondamuthur|தொண்டாமுத்தூர்","Coimbatore (South)|கோயம்புத்தூர் (தெற்கு)","Singanallur|சிங்காநல்லூர்","Kinathukadavu|கிணத்துக்கடவு","Pollachi|பொள்ளாச்சி","Valparai (SC)|வால்பாறை (SC)"],
"Cuddalore":["Tittakudi (SC)|திட்டக்குடி (SC)","Vriddhachalam|விருத்தாசலம்","Neyveli|நெய்வேலி","Panruti|பண்ருட்டி","Cuddalore|கடலூர்","Kurinjipadi|குறிஞ்சிப்பாடி","Bhuvanagiri|புவனகிரி","Chidambaram|சிதம்பரம்","Kattumannarkoil (SC)|காட்டுமன்னார்கோவில் (SC)"],
"Dharmapuri":["Palacodu|பாலக்கோடு","Pennagaram|பென்னாகரம்","Dharmapuri|தருமபுரி","Pappireddippatti|பாப்பிரெட்டிப்பட்டி","Harur (SC)|அரூர் (SC)"],
"Dindigul":["Palani|பழனி","Oddanchatram|ஒட்டன்சத்திரம்","Athoor|ஆத்தூர்","Nilakkottai (SC)|நிலக்கோட்டை (SC)","Natham|நத்தம்","Dindigul|திண்டுக்கல்","Vedasandur|வேடசந்தூர்"],
"Erode":["Erode (East)|ஈரோடு (கிழக்கு)","Erode (West)|ஈரோடு (மேற்கு)","Modakkurichi|மொடக்குறிச்சி","Perundurai|பெருந்துறை","Bhavani|பவானி","Anthiyur|அந்தியூர்","Gobichettipalayam|கோபிச்செட்டிப்பாளையம்","Bhavanisagar (SC)|பவானிசாகர் (SC)"],
"Krishnagiri":["Uthangarai (SC)|ஊத்தங்கரை (SC)","Bargur|பர்கூர்","Krishnagiri|கிருஷ்ணகிரி","Veppanahalli|வேப்பனப்பள்ளி","Hosur|ஓசூர்","Thalli|தளி"],
"Kallakurichi":["Kallakurichi|கள்ளக்குறிச்சி","Sankarapuram|சங்கராபுரம்","Rishivandiyam|ரிஷிவந்தியம்","Tirukoilur|திருக்கோவிலூர்"],
"Kancheepuram":["Uthiramerur|உத்திரமேரூர்","Kancheepuram|காஞ்சிபுரம்"],
"Kanniyakumari":["Kanniyakumari|கன்னியாகுமரி","Nagercoil|நாகர்கோவில்","Colachel|குளச்சல்","Padmanabhapuram|பத்மநாபபுரம்","Vilavancode|விளவங்கோடு","Killiyoor|கிள்ளியூர்"],
"Karur":["Aravakurichi|அரவக்குறிச்சி","Karur|கரூர்","Krishnarayapuram (SC)|கிருஷ்ணராயபுரம் (SC)","Kulithalai|குளித்தலை"],
"Madurai":["Melur|மேலூர்","Madurai East|மதுரை கிழக்கு","Sholavandan (SC)|சோழவந்தான் (SC)","Madurai North|மதுரை வடக்கு","Madurai South|மதுரை தெற்கு","Madurai Central|மதுரை மத்தி","Madurai West|மதுரை மேற்கு","Thiruparankundram|திருப்பரங்குன்றம்","Thirumangalam|திருமங்கலம்","Usilampatti|உசிலம்பட்டி"],
"Mayiladuthurai":["Sirkazhi (SC)|சீர்காழி (SC)","Mayiladuthurai|மயிலாடுதுறை","Poompuhar|பூம்புகார்"],
"Nagapattinam":["Kilvelur (SC)|கீழ்வேளூர் (SC)","Nagapattinam|நாகப்பட்டினம்","Vedaranyam|வேதாரண்யம்"],
"Namakkal":["Rasipuram (SC)|ராசிபுரம் (SC)","Senthamangalam (ST)|சேந்தமங்கலம் (ST)","Namakkal|நாமக்கல்","Paramathi Velur|பரமத்தி வேலூர்","Tiruchengode|திருச்செங்கோடு","Kumarapalayam|குமாரபாளையம்"],
"Perambalur":["Perambalur (SC)|பெரம்பலூர் (SC)","Kunnam|குன்னம்"],
"Pudukkottai":["Gandarvakottai (SC)|கந்தர்வக்கோட்டை (SC)","Viralimalai|விராலிமலை","Pudukkottai|புதுக்கோட்டை","Thirumayam|திருமயம்","Alangudi|ஆலங்குடி","Aranthangi|அறந்தாங்கி"],
"Ramanathapuram":["Paramakudi (SC)|பரமக்குடி (SC)","Tiruvadanai|திருவாடானை","Ramanathapuram|இராமநாதபுரம்","Mudhukulathur|முதுகுளத்தூர்"],
"Ranipet":["Arakkonam (SC)|அரக்கோணம் (SC)","Sholinghur|சோளிங்கர்","Ranipet|ராணிப்பேட்டை","Arcot|ஆற்காடு"],
"Salem":["Attur (SC)|ஆத்தூர் (SC)","Yercaud (ST)|ஏற்காடு (ST)","Omalur|ஓமலூர்","Mettur|மேட்டூர்","Edappadi|எடப்பாடி","Sankari|சங்கரி","Salem (West)|சேலம் (மேற்கு)","Salem (North)|சேலம் (வடக்கு)","Salem (South)|சேலம் (தெற்கு)","Veerapandi|வீரபாண்டி"],
"Sivaganga":["Karaikudi|காரைக்குடி","Tiruppattur|திருப்பத்தூர்","Sivaganga|சிவகங்கை","Manamadurai (SC)|மானாமதுரை (SC)"],
"Tenkasi":["Sankarankovil (SC)|சங்கரன்கோவில் (SC)","Vasudevanallur (SC)|வாசுதேவநல்லூர் (SC)","Kadayanallur|கடையநல்லூர்","Tenkasi|தென்காசி","Alangulam|ஆலங்குளம்"],
"Thanjavur":["Thiruvidaimarudur (SC)|திருவிடைமருதூர் (SC)","Kumbakonam|கும்பகோணம்","Papanasam|பாபநாசம்","Thiruvaiyaru|திருவையாறு","Thanjavur|தஞ்சாவூர்","Orathanadu|ஒரத்தநாடு","Pattukkottai|பட்டுக்கோட்டை","Peravurani|பேராவூரணி"],
"The Nilgiris":["Udhagamandalam|உதகமண்டலம்","Gudalur (SC)|கூடலூர் (SC)","Coonoor|குன்னூர்"],
"Theni":["Andipatti|ஆண்டிப்பட்டி","Periyakulam (SC)|பெரியகுளம் (SC)","Bodinayakanur|போடிநாயக்கனூர்","Cumbum|கம்பம்"],
"Thoothukudi":["Vilathikulam|விளாத்திகுளம்","Thoothukkudi|தூத்துக்குடி","Tiruchendur|திருச்செந்தூர்","Srivaikuntam|ஸ்ரீவைகுண்டம்","Ottapidaram (SC)|ஓட்டப்பிடாரம் (SC)","Kovilpatti|கோவில்பட்டி"],
"Tiruchirappalli":["Manapparai|மணப்பாறை","Srirangam|ஸ்ரீரங்கம்","Tiruchirappalli (West)|திருச்சிராப்பள்ளி (மேற்கு)","Tiruchirappalli (East)|திருச்சிராப்பள்ளி (கிழக்கு)","Thiruverumbur|திருவெறும்பூர்","Lalgudi|லால்குடி","Manachanallur|மணச்சநல்லூர்","Musiri|முசிறி","Thuraiyur (SC)|துறையூர் (SC)"],
"Tirunelveli":["Tirunelveli|திருநெல்வேலி","Ambasamudram|அம்பாசமுத்திரம்","Palayamkottai|பாளையங்கோட்டை","Nanguneri|நாங்குநேரி","Radhapuram|ராதாபுரம்"],
"Tirupathur":["Vaniyambadi|வாணியம்பாடி","Ambur|ஆம்பூர்","Jolarpet|ஜோலார்பேட்டை","Tirupattur|திருப்பத்தூர்"],
"Tiruppur":["Dharapuram (SC)|தாராபுரம் (SC)","Kangayam|காங்கேயம்","Avanashi (SC)|அவிநாசி (SC)","Tiruppur (North)|திருப்பூர் (வடக்கு)","Tiruppur (South)|திருப்பூர் (தெற்கு)","Palladam|பல்லடம்","Udumalaipettai|உடுமலைப்பேட்டை","Madathukulam|மடத்துக்குளம்"],
"Tiruvallur":["Gummidipoondi|கும்மிடிப்பூண்டி","Ponneri (SC)|பொன்னேரி (SC)","Tiruttani|திருத்தணி","Thiruvallur|திருவள்ளூர்","Poonamallee (SC)|பூந்தமல்லி (SC)","Avadi|ஆவடி","Maduravoyal|மதுரவாயல்","Ambattur|அம்பத்தூர்","Madavaram|மாதவரம்"],
"Tiruvannamalai":["Arani|ஆரணி","Polur|போளூர்","Kalasapakkam|கலசப்பாக்கம்","Chengam (SC)|செங்கம் (SC)","Tiruvannamalai|திருவண்ணாமலை","Kilpennathur|கீழ்பெண்ணாத்தூர்"],
"Tiruvarur":["Thiruvarur|திருவாரூர்","Nannilam (SC)|நன்னிலம் (SC)","Thiruthuraipoondi (SC)|திருத்துறைப்பூண்டி (SC)","Mannargudi|மன்னார்குடி"],
"Vellore":["Katpadi|காட்பாடி","Vellore|வேலூர்","Anaikattu|அணைக்கட்டு","Kilvaithinankuppam (SC)|கீழ்வைத்தியனான்குப்பம் (SC)","Gudiyattam (SC)|குடியாத்தம் (SC)"],
"Villupuram":["Gingee|செஞ்சி","Mailam|மயிலம்","Tindivanam (SC)|திண்டிவனம் (SC)","Vanur (SC)|வானூர் (SC)","Villupuram|விழுப்புரம்","Vikravandi|விக்கிரவாண்டி","Tirukoilur|திருக்கோவிலூர்"],
"Virudhunagar":["Rajapalayam|இராஜபாளையம்","Srivilliputhur (SC)|ஸ்ரீவில்லிபுத்தூர் (SC)","Sattur|சாத்தூர்","Sivakasi|சிவகாசி","Virudhunagar|விருதுநகர்","Aruppukottai|அருப்புக்கோட்டை","Tiruchuli|திருச்சுழி"]
};
const districtSelect=document.querySelector('#district'), constituencySelect=document.querySelector('#constituency');
const englishDistricts=Object.keys(districts);
const tamilDistricts=["அரியலூர்","செங்கல்பட்டு","சென்னை","கோயம்புத்தூர்","கடலூர்","தருமபுரி","திண்டுக்கல்","ஈரோடு","கிருஷ்ணகிரி","கள்ளக்குறிச்சி","காஞ்சிபுரம்","கன்னியாகுமரி","கரூர்","மதுரை","மயிலாடுதுறை","நாகப்பட்டினம்","நாமக்கல்","பெரம்பலூர்","புதுக்கோட்டை","இராமநாதபுரம்","ராணிப்பேட்டை","சேலம்","சிவகங்கை","தென்காசி","தஞ்சாவூர்","நீலகிரி","தேனி","தூத்துக்குடி","திருச்சிராப்பள்ளி","திருநெல்வேலி","திருப்பத்தூர்","திருப்பூர்","திருவள்ளூர்","திருவண்ணாமலை","திருவாரூர்","வேலூர்","விழுப்புரம்","விருதுநகர்"];
function refill(select,items,placeholder,lang){select.replaceChildren(new Option(placeholder,''));items.forEach(item=>select.add(new Option(lang==='en'?item.en:item.ta,item.en)));}
function setDistrictOptions(lang){refill(districtSelect,englishDistricts.map((en,i)=>({en,ta:tamilDistricts[i]})),lang==='en'?'Select district':'மாவட்டத்தைத் தேர்வு செய்யவும்',lang);}
function setConstituencyOptions(lang,keep=''){const names=districts[districtSelect.value]||[];refill(constituencySelect,names.map(x=>{const [en,ta]=x.split('|');return{en,ta};}),names.length?(lang==='en'?'Select constituency':'தொகுதியைத் தேர்வு செய்யவும்'):(lang==='en'?'Select district first':'முதலில் மாவட்டத்தைத் தேர்வு செய்யவும்'),lang);const valid=names.some(x=>x.split('|')[0]===keep);if(valid)constituencySelect.value=keep;const selected=!!names.length;const saved=constituencySelect.value;const item=constituencySelect.options[0];const disabled=!selected;constituencySelect.disabled=disabled;if(saved)constituencySelect.value=saved;}
setDistrictOptions('ta');districtSelect.addEventListener('change',()=>setConstituencyOptions(document.documentElement.lang||'ta'));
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
  const en=lang==='en';
  const setText=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value;};
  const setHTML=(selector,value)=>{const el=document.querySelector(selector);if(el)el.innerHTML=value;};
  setHTML('.brand span',en?'Makkal Iyakkam<small>Official Website</small>':'மக்கள் இயக்கம்<small>அதிகாரப்பூர்வ இணையதளம்</small>');
  setText('header .header-actions>a',en?'Home ↗':'முதன்மைப் பக்கம் ↗');
  setText('.intro small',en?'MAKKAL IYAKKAM · MEMBERSHIP':'மக்கள் இயக்கம் · உறுப்பினர் சேர்க்கை');
  setHTML('h1',en?'BECOME A <em>MEMBER</em>':'உறுப்பினராக <em>இணையுங்கள்</em>');
  setText('.intro p',en?'Enter your details and create your membership card.':'உங்கள் விவரங்களை நிரப்பி, உங்கள் உறுப்பினர் அட்டையை உருவாக்குங்கள்.');
  const stepTexts=en?['Personal Details','Location Details','Card Creation']:['முதன்மை தகவல்','இருப்பிடத் தகவல்','அட்டை உருவாக்கம்'];
  document.querySelectorAll('.step span').forEach((el,i)=>{if(stepTexts[i])el.textContent=stepTexts[i];});
  const headings=en?['Personal Details','Location Details','Your Party Membership Card']:['முதன்மை தகவல்','இருப்பிடத் தகவல்','உங்கள் Party Membership Card'];
  document.querySelectorAll('.page h2').forEach((el,i)=>{if(headings[i])el.textContent=headings[i];});
  const labelMap={
   name:en?'Full Name *':'முழுப் பெயர் *',parent:en?'Father / Mother Name':'தந்தை / தாய் பெயர்',gender:en?'Gender':'பாலினம்',dob:en?'Date of Birth':'பிறந்த தேதி',phone:en?'Mobile Number':'கைபேசி எண்',email:en?'Email':'மின்னஞ்சல்',photo:en?'Photo *':'புகைப்படம் *',country:en?'Country':'நாடு',state:en?'State':'மாநிலம்',district:en?'District':'மாவட்டம்',constituency:en?'Assembly Constituency':'சட்டமன்றத் தொகுதி',town:en?'City / Town':'நகரம் / ஊர்',postal:en?'Postal Code':'அஞ்சல் குறியீடு',address:en?'Address':'முகவரி'
  };
  Object.entries(labelMap).forEach(([id,label])=>{const input=document.getElementById(id);const parent=input&&input.closest('label');if(parent&&parent.firstChild&&parent.firstChild.nodeType===Node.TEXT_NODE)parent.firstChild.textContent=label;});
  setText('label.wide small',en?'JPG / PNG / WEBP · Maximum 5 MB':'JPG / PNG / WEBP · அதிகபட்சம் 5 MB');
  const gender=document.querySelector('#gender');
  if(gender){const opts=en?['Select','Male','Female','Other']:['தேர்வு செய்யவும்','ஆண்','பெண்','மற்றவை'];[...gender.options].forEach((o,i)=>{if(opts[i])o.textContent=opts[i];});}
  document.querySelectorAll('.next').forEach(b=>b.textContent=en?'Next →':'அடுத்தது →');
  document.querySelectorAll('.back').forEach(b=>b.textContent=en?'← Back':'← பின்னால்');
  setText('#generate',en?'Generate Card':'அட்டையை உருவாக்கு');
  setText('#download',en?'↓ Download PNG':'↓ PNG பதிவிறக்கம்');
  const agree=document.querySelector('.agree');
  if(agree){const checkbox=agree.querySelector('input');agree.textContent=en?' I agree that my details are used only in this browser.':' எனது விவரங்கள் இந்த browser-ல் மட்டும் பயன்படுத்தப்படுவதை ஏற்கிறேன்.';agree.prepend(checkbox);}
  setText('#empty',en?'Complete the previous steps to create your card.':'முன்னைய படிகளில் விவரங்களை நிரப்பி அட்டையை உருவாக்குங்கள்.');
  const hints=document.querySelectorAll('.hint');
  if(hints[0])hints[0].textContent=en?'Your details are used only in this browser. Nothing is sent to a server.':'உங்கள் விவரங்கள் browser-ல் மட்டுமே பயன்படுத்தப்படும். எதுவும் server-க்கு அனுப்பப்படாது.';
  if(hints[1])hints[1].textContent=en?'This digital card is generated in your browser. It is not a server-side membership registration or official verification.':'இது browser-ல் உருவாக்கப்படும் digital card. Server-side membership registration அல்லது official verification கிடையாது.';
  setText('footer',en?'© SGR · Your privacy matters.':'© SGR · உங்கள் தனியுரிமை முக்கியம்.');
  document.documentElement.lang=lang;
  const savedDistrict=districtSelect.value, savedAC=constituencySelect.value;\n  setDistrictOptions(lang); districtSelect.value=savedDistrict; setConstituencyOptions(lang,savedAC);
  setCounterLanguage(lang);
  document.querySelectorAll('.language-option').forEach(button=>{const active=button.dataset.language===lang;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
  document.title=en?'Membership | Makkal Iyakkam':'உறுப்பினர் சேர்க்கை | மக்கள் இயக்கம்';
  try{localStorage.setItem('sgr-language',lang);}catch(_){}
};
document.querySelectorAll('.language-option').forEach(b=>{b.onclick=()=>langCopy(b.dataset.language);});
let preferred='ta';try{preferred=localStorage.getItem('sgr-language')||'ta'}catch(_){}
langCopy(preferred);
})();