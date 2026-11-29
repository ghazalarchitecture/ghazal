/* GHAZAL site preferences: English / Gaeilge and Day / Night. No external dependencies. */
(()=>{
'use strict';
const DICTIONARY = {
  "Home": "Baile",
  "Projects": "Tionscadail",
  "About": "Fúinn",
  "Resume": "CV",
  "Live Experience": "Eispéireas Beo",
  "Contact": "Teagmháil",
  "Studio manager ↗": "Bainistíocht an Stiúideo ↗",
  "Architecture is the art of shaping experience.": "Is í an ailtireacht ealaín mhúnlú an eispéiris.",
  "Skip intro": "Scipeáil an réamhrá",
  "ARCHITECTURE / EXPERIENCE / EMOTION": "AILTIREACHT / EISPÉIREAS / MOTHÚ",
  "Architecture creates": "Cruthaíonn an ailtireacht",
  "meaningful": "bríoch",
  "experiences.": "eispéiris.",
  "Explore the studio": "Féach ar an stiúideo",
  "01 / THE BEGINNING": "01 / AN TÚS",
  "THE ART OF LIVING SPACES": "EALAÍN NA SPÁSANNA MAIREACHTÁLA",
  "Architect.": "Ailtire.",
  "Shaping spaces.": "Spásanna a mhúnlú.",
  "Inspiring lives.": "Saolta a spreagadh.",
  "Explore Projects": "Féach ar na Tionscadail",
  "INDEPENDENT ARCHITECTURE STUDIO": "STIÚIDEO AILTIREACHTA NEAMHSPLEÁCH",
  "SCROLL TO EXPLORE": "SCROLLÁIL CHUN FÉACHAINT",
  "01 / SELECTED WORKS": "01 / SAOTHAIR ROGHNAITHE",
  "Featured Projects": "Tionscadail Roghnaithe",
  "All Projects": "Gach Tionscadal",
  "02 / IMMERSIVE SPACES": "02 / SPÁSANNA TUMTHACHA",
  "Beyond the": "Thar an",
  "ordinary.": "ngnáth.",
  "Architecture isn't just what we see. It's how a space makes us feel. Explore an interactive interior preview and discover a new perspective.": "Ní hé an rud a fheicimid amháin atá san ailtireacht. Baineann sí leis an gcaoi a mothaímid i spás. Féach ar réamhamharc idirghníomhach ar an taobh istigh.",
  "Explore Experience ↗": "Féach ar an Eispéireas ↗",
  "03 / THE PHILOSOPHY": "03 / AN FHEALSÚNACHT",
  "Designed to be felt.": "Deartha le mothú.",
  "Every project begins with curiosity and develops through a thoughtful dialogue between people, place and material.": "Tosaíonn gach tionscadal le fiosracht agus forbraíonn sé trí chomhrá machnamhach idir daoine, áit agus ábhar.",
  "Meet the Architect ↗": "Buail leis an Ailtire ↗",
  "01 / PORTFOLIO": "01 / PUNANN",
  "Each project is a complete architecture package — drawings, interiors, facades and visualizations in one place.": "Is pacáiste iomlán ailtireachta gach tionscadal — líníochtaí, taobh istigh, aghaidheanna agus íomhánna in aon áit amháin.",
  "No projects found in this category.": "Níor aimsíodh aon tionscadal.",
  "Project not found": "Níor aimsíodh an tionscadal",
  "This project may have been removed.": "B’fhéidir gur baineadh an tionscadal seo.",
  "Back to projects ↗": "Ar ais chuig na tionscadail ↗",
  "← Back to Projects": "← Ar ais chuig na Tionscadail",
  "PROJECT CONTENT": "ÁBHAR AN TIONSCADAIL",
  "Exterior & Facade": "Taobh Amuigh & Aghaidh",
  "2D Floor Plans": "Pleananna Urláir 2T",
  "3D Floor Plans": "Pleananna Urláir 3T",
  "Interior Design": "Dearadh Intí",
  "More Images & Details": "Tuilleadh Íomhánna & Sonraí",
  "COMPLETE ARCHITECTURE PROJECT": "TIONSCADAL IOMLÁN AILTIREACHTA",
  "Location": "Suíomh",
  "Year": "Bliain",
  "Area": "Achar",
  "Discuss a Project ↗": "Pléigh Tionscadal ↗",
  "DESIGN NARRATIVE": "SCÉAL AN DEARAIDH",
  "Concept & approach": "Coincheap & cur chuige",
  "02 / STUDIO": "02 / STIÚIDEO",
  "About Me": "Fúm",
  "A thoughtful approach to places, people and the way we live.": "Cur chuige tuisceanach i leith áiteanna, daoine agus na slí ina mairimid.",
  "THE PERSON BEHIND THE SPACES": "AN DUINE TAOBH THIAR DE NA SPÁSANNA",
  "Design with intention.": "Dearadh le cuspóir.",
  "View Resume ↗": "Féach ar an CV ↗",
  "03 / JOURNEY": "03 / AN TURAS",
  "Professional background and qualifications.": "Cúlra gairmiúil agus cáilíochtaí.",
  "EXPERIENCE": "TAITHÍ",
  "EDUCATION": "OIDEACHAS",
  "SKILLS": "SCILEANNA",
  "AWARDS & CERTIFICATES": "GRADAIM & TEASTAIS",
  "Download Resume PDF ↓": "Íoslódáil an CV PDF ↓",
  "04 / IMMERSIVE PREVIEW": "04 / RÉAMHAMHARC TUMTHACH",
  "Explore the Space": "Fiosraigh an Spás",
  "High-resolution architectural viewpoints from different spaces.": "Radhairc ailtireachta ardtaifigh ó spásanna éagsúla.",
  "Panoramic Living": "Seomra Maireachtála Lánléargais",
  "Living Room": "Seomra Suí",
  "Mountain Terrace": "Ardán Sléibhe",
  "High-definition interactive image gallery. A real 360° panorama or navigable 3D walkthrough requires original panoramic images or a 3D model, and is not simulated here.": "Gailearaí íomhánna idirghníomhach ardtaifigh. Teastaíonn íomhánna lánléargais bunaidh nó samhail 3T le haghaidh turas fíor 360° nó 3T; níl sé á insamhladh anseo.",
  "05 / LET’S CONNECT": "05 / DÉANAIMIS TEAGMHÁIL",
  "Get in Touch": "Déan Teagmháil",
  "Have a project in mind? Let’s create something meaningful together.": "An bhfuil tionscadal ar intinn agat? Cruthaímis rud fiúntach le chéile.",
  "CONTACT DETAILS": "SONRAÍ TEAGMHÁLA",
  "I welcome project enquiries, collaborations and thoughtful conversations about architecture.": "Cuirim fáilte roimh fhiosrúcháin tionscadail, chomhoibrithe agus chomhráite faoin ailtireacht.",
  "EMAIL": "RÍOMHPHOST",
  "PHONE": "FÓN",
  "BASED IN": "LONNAITHE IN",
  "YOUR NAME": "D’AINM",
  "EMAIL ADDRESS": "SEOLADH RÍOMHPHOIST",
  "SUBJECT": "ÁBHAR",
  "YOUR MESSAGE": "DO THEACHTAIREACHT",
  "Open email app ↗": "Oscail aip ríomhphoist ↗",
  "Submitting opens your email application with the message prepared. No message is stored or sent by this website.": "Osclaítear d’aip ríomhphoist leis an teachtaireacht ullmhaithe. Ní sheolann ná ní stórálann an suíomh seo an teachtaireacht.",
  "STUDIO MANAGEMENT": "BAINISTÍOCHT AN STIÚIDEO",
  "Your Projects": "Do Thionscadail",
  "Create one complete project package with exterior, 2D/3D plans and interior images.": "Cruthaigh pacáiste iomlán tionscadail ina bhfuil íomhánna den taobh amuigh, pleananna 2T/3T agus dearadh intí.",
  "Local prototype:": "Fréamhshamhail áitiúil:",
  "+ Add Project": "+ Cuir Tionscadal Leis",
  "Export full backup ↓": "Easpórtáil cúltaca iomlán ↓",
  "Import backup ↑": "Iompórtáil cúltaca ↑",
  "Project": "Tionscadal",
  "Images": "Íomhánna",
  "Actions": "Gníomhartha",
  "Edit": "Cuir in Eagar",
  "Delete": "Scrios",
  "projects": "tionscadal",
  "About · Edit photo & text": "Fúm · Cuir grianghraf & téacs in eagar",
  "Choose a new portrait. It is stored locally in this browser, so export a full backup afterwards.": "Roghnaigh portráid nua. Stóráiltear í sa bhrabhsálaí seo, mar sin easpórtáil cúltaca iomlán ina dhiaidh.",
  "About photo": "Grianghraf About",
  "Use original site photo": "Úsáid an grianghraf bunaidh",
  "Page heading": "Ceannteideal an leathanaigh",
  "Subtitle": "Fotheidil",
  "Eyebrow text": "Réamhtheideal beag",
  "Large headline": "Príomhcheannteideal mór",
  "Main biography": "Beathaisnéis",
  "Secondary paragraph": "Dara mír",
  "Signature": "Síniú",
  "Save About": "Sábháil About",
  "View About ↗": "Féach ar About ↗",
  "Resume · Experience, education & PDF": "CV · Taithí, oideachas & PDF",
  "For experience, education and awards, enter one entry per line:": "Maidir le taithí, oideachas agus gradaim, cuir iontráil amháin ar gach líne:",
  "Year / Period | Title | Organisation / Description": "Bliain / Tréimhse | Teideal | Eagraíocht / Cur síos",
  "Introduction": "Réamhrá",
  "Work experience — one per line": "Taithí oibre — ceann amháin in aghaidh na líne",
  "Education — one per line": "Oideachas — ceann amháin in aghaidh na líne",
  "Skills — separate with comma or new line": "Scileanna — scar le camóg nó le líne nua",
  "Awards and certificates — one per line": "Gradaim agus teastais — ceann amháin in aghaidh na líne",
  "Upload CV (PDF, max 12MB)": "Uaslódáil CV (PDF, uasmhéid 12MB)",
  "PDF attached": "PDF ceangailte",
  "No PDF attached": "Níl PDF ceangailte",
  "Remove PDF": "Bain PDF",
  "Save Resume": "Sábháil an CV",
  "Contact · Details & social links": "Teagmháil · Sonraí & naisc shóisialta",
  "Intro paragraph": "Mír réamhrá",
  "Contact email": "Ríomhphost teagmhála",
  "Phone": "Fón",
  "Instagram URL": "URL Instagram",
  "LinkedIn URL": "URL LinkedIn",
  "Behance URL": "URL Behance",
  "Website URL": "URL suíomh gréasáin",
  "Save Contact": "Sábháil Teagmháil",
  "View Contact ↗": "Féach ar Teagmháil ↗",
  "Intro settings": "Socruithe an Réamhrá",
  "Intro video URL (MP4)": "URL físeáin réamhrá (MP4)",
  "Save Intro": "Sábháil an Réamhrá",
  "Edit Project": "Cuir Tionscadal in Eagar",
  "New Project": "Tionscadal Nua",
  "Project name *": "Ainm an tionscadail *",
  "Short project description": "Cur síos gairid ar an tionscadal",
  "Design concept and detailed description": "Coincheap dearaidh agus cur síos mionsonraithe",
  "Project gallery": "Gailearaí an tionscadail",
  "＋ Upload Images from Computer": "＋ Uaslódáil Íomhánna ón Ríomhaire",
  "Save Project": "Sábháil an Tionscadal",
  "Preview": "Réamhamharc",
  "Cancel": "Cealaigh",
  "Cover image": "Íomhá chlúdaigh",
  "Section": "Rannóg",
  "Image caption": "Cur síos ar an íomhá",
  "Remove": "Bain",
  "↕ Drag to reorder": "↕ Tarraing chun athordú",
  "No images yet — choose Upload Images.": "Níl íomhánna ann fós — roghnaigh Uaslódáil Íomhánna.",
  "Close preview": "Dún réamhamharc",
  "PREVIEW — NOT SAVED": "RÉAMHAMHARC — GAN SÁBHÁIL",
  "Project images": "Íomhánna an Tionscadail",
  "Untitled Project": "Tionscadal Gan Teideal",
  "Cover": "Clúdach",
  "Image": "Íomhá",
  "Open full image": "Oscail íomhá iomlán",
  "Day": "Lá",
  "Night": "Oíche",
  "Project data is saved in THIS browser only. Before replacing the website or changing computers, click Export JSON. Select photos directly from your computer. Uploads are stored in this browser (IndexedDB), not in the website folder or on a server. Export a FULL backup including images regularly. To publish online, a server and storage integration will be needed.": "Sábháiltear sonraí tionscadail sa bhrabhsálaí SEO amháin. Sula n-athraíonn tú an suíomh nó an ríomhaire, easpórtáil cúltaca iomlán. Stóráiltear na híomhánna sa bhrabhsálaí, ní i bhfillteán an tsuímh ná ar fhreastalaí. Chun foilsiú ar líne, beidh freastalaí agus stóráil de dhíth.",
  "Upload project images directly, choose a cover, drag to reorder and add individual captions. All images belong to ONE project. Local only: export a full backup including images after your changes.": "Uaslódáil íomhánna tionscadail, roghnaigh íomhá chlúdaigh, tarraing chun athordú agus cuir fotheidil leis. Baineann na híomhánna uile le tionscadal AMHÁIN. Coinnigh cúltaca iomlán tar éis athruithe.",
  "Choose files (JPG, PNG, WebP, AVIF) using Upload Images; drag an image card to change its order, or use ↑ ↓. Select Set cover to choose the thumbnail shown in Projects. Use Section to group images inside the project.": "Roghnaigh íomhánna (JPG, PNG, WebP, AVIF); tarraing cártaí nó úsáid ↑ ↓ lena n-athordú. Roghnaigh íomhá chlúdaigh don phunann, agus úsáid Rannóg chun íomhánna a ghrúpáil.",
  "No message is stored or sent by this website.": "Ní stóráiltear ná ní sheoltar teachtaireacht leis an suíomh seo."
};
const LANG_KEY='ghazal_site_language', THEME_KEY='ghazal_site_theme';
function stored(key, fallback){try{return localStorage.getItem(key)||fallback}catch{return fallback}}
let language=stored(LANG_KEY,'en')==='ga'?'ga':'en';
let theme=stored(THEME_KEY,'dark')==='light'?'light':'dark';
const originals=new WeakMap(); const originalAttrs=new WeakMap();
function translateText(raw){const trimmed=raw.trim();if(!trimmed)return raw;
 const translation=DICTIONARY[trimmed]; if(!translation)return raw;
 const start=raw.match(/^\s*/)?.[0]||'';const end=raw.match(/\s*$/)?.[0]||'';
 return start+translation+end;
}
function applyTranslations(root=document){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;while(n=walker.nextNode()){
   if(!n.parentElement || n.parentElement.closest('script,style,textarea,option,[contenteditable="true"],[data-site-copy]'))continue;
   if(!originals.has(n))originals.set(n,n.nodeValue);
   const source=originals.get(n);const next=language==='ga'?translateText(source):source;
   if(n.nodeValue!==next)n.nodeValue=next;
 }
 const els=[...(root.nodeType===1?[root]:[]),...(root.querySelectorAll?.('[placeholder],[title],[aria-label],option')||[])];
 for(const el of els){
   let original=originalAttrs.get(el);
   if(!original){original={};for(const attr of ['placeholder','title','aria-label'])if(el.hasAttribute(attr))original[attr]=el.getAttribute(attr);originalAttrs.set(el,original)}
   for(const [attr,src] of Object.entries(original)){
     const v=language==='ga'?translateText(src):src;
     if(el.getAttribute(attr)!==v)el.setAttribute(attr,v);
   }
 }
 document.documentElement.lang=language;
 const title=(language==='ga'?'GHAZAL — Ailtireacht & Dearadh':'GHAZAL — Architecture & Design');
 if(document.title!==title)document.title=title;
}
function updateControls(){
 for(const b of document.querySelectorAll('[data-lang]')){
    const active=b.dataset.lang===language;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));
 }
 document.body.dataset.theme=theme;
 const b=document.getElementById('themeSwitch');if(b){
   const light=theme==='light';const icon=b.querySelector('.theme-icon');const label=b.querySelector('.theme-label');
   const iconValue=light?'☾':'☀';const labelValue=light?(language==='ga'?'Oíche':'Night'):(language==='ga'?'Lá':'Day');
   if(icon&&icon.textContent!==iconValue)icon.textContent=iconValue;
   if(label&&label.textContent!==labelValue)label.textContent=labelValue;
   b.setAttribute('aria-label',light?(language==='ga'?'Athraigh go mód oíche':'Switch to night mode'):(language==='ga'?'Athraigh go mód lae':'Switch to day mode'));
   b.title=b.getAttribute('aria-label');
 }
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='light'?'#f8f8f5':'#0b0e0f');
}
let working=false;
function refresh(){if(working)return;working=true;try{applyTranslations();updateControls()}finally{working=false}}
for(const b of document.querySelectorAll('[data-lang]'))b.addEventListener('click',()=>{
 language=b.dataset.lang;try{localStorage.setItem(LANG_KEY,language)}catch{}
 refresh();
 window.dispatchEvent(new Event('ghazal-language-changed'));
});
document.getElementById('themeSwitch')?.addEventListener('click',()=>{
 theme=theme==='dark'?'light':'dark';try{localStorage.setItem(THEME_KEY,theme)}catch{}
 refresh();
});
// App's UI is rendered dynamically after navigation, uploads, or editing.
// Reapply translations to newly created DOM nodes; no network translations.
const observer=new MutationObserver(changes=>{
 if(working)return;
 // Only respond to genuine DOM additions. Text changes made by our own
 // translation controls must not trigger an infinite mutation loop.
 const added=changes.some(c=>c.type==='childList'&&[...c.addedNodes].some(n=>
   n.nodeType===1 && !n.closest?.('#themeSwitch,.site-languages')
 ));
 if(added)refresh();
});
observer.observe(document.body,{subtree:true,childList:true,characterData:true});
window.GHAZALRefreshSitePreferences=refresh;
refresh();
})();
