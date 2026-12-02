(() => {
  'use strict';
  const data=globalThis.SPEDemoData,core=globalThis.SPECore;
  const $=id=>document.getElementById(id);
  let liveRecords=[];
  const records=()=>state.mode==='live'?liveRecords:data.restaurants;
  const allIds=()=>records().map(item=>item.id);
  const STORE='spe-lunchfinder:notes:v1';
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#i-'+id+'"/></svg>';
  const dietLabels={gluten_free:'Glutenfrei',vegetarian:'Vegetarisch',vegan:'Vegan',lactose_free:'Laktosefrei'};
  const dietInputs=Array.from(document.querySelectorAll('[data-diet]'));
  const number=value=>value.toLocaleString('de-DE',{maximumFractionDigits:1,minimumFractionDigits:1});
  let notes=Object.create(null),toastTimer,announceTimer,requestId=0;
  try{notes=core.normalizeNotes(JSON.parse(localStorage.getItem(STORE)||'{}'),data.restaurants.map(item=>item.id));}catch{}
  const demoNotes=notes;let liveNotes=Object.create(null);
  try{const raw=JSON.parse(localStorage.getItem('spe-lunchfinder:live-notes:v1')||'{}');liveNotes=core.normalizeNotes(raw,Object.keys(raw||{}).filter(id=>/^osm-(node|way|relation)-[0-9]+$/.test(id)));}catch{}
  const state={mode:'demo',origin:{...data.locations[0],kind:'demo'},unit:'km',limit:5,kmLimit:5,minuteLimit:15,sources:['spe','internet','local'],food:'',hearty:'all',service:'all',table:'all',transport:'driving',cuisine:'all',diets:[],budget:0,rating:0,sort:'distance',mine:false,compare:new Set()};
  const comparisons={demo:state.compare,live:new Set()};
  const origins={demo:state.origin,live:state.origin};
  function showToast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,3600);}
  function message(text){$('location-message').textContent=text;$('location-message').hidden=!text;}
  function enriched(){return core.enrich(records(),state.origin,notes,state.transport);}
  function timeAvailable(){return enriched().some(item=>item.minutes!==null);}
  function sourceBadges(item){return item.sources.map(source=>'<span class="badge '+source+'">'+icon(source==='spe'?'users':source==='local'?'pin':'globe')+(source==='spe'?'SPE':source==='local'?'Lokaler Tipp':'Internet')+'</span>').join('')+(item.localNote?'<span class="badge local">Mein Tipp · lokal</span>':'');}
  function priceText(item){return item.price?item.price.from+'–'+item.price.to+' €':'Preis unbekannt';}
  function ratingText(item){return item.rating?number(item.rating.value)+' ★ · '+item.rating.count+' Bewertungen':'Noch keine Bewertung';}
  function travelMarkup(item){const useTime=state.unit==='minutes'||state.sort==='minutes';if(useTime&&item.minutes!==null)return '<strong>'+icon(state.transport==='walking'?'pin':'car')+Math.ceil(item.minutes)+' Min.</strong><small>'+ (item.timeKind==='route'?(state.transport==='walking'?'Berechnete Gehzeit':'Berechnete Fahrzeit'):(state.transport==='walking'?'Beispiel-Gehzeit':'Beispiel-Fahrzeit'))+'</small><small>'+number(item.distance)+' km Luftlinie</small>'+(item.routeDistance!==null?'<small>'+number(item.routeDistance)+' km Wegstrecke</small>':'');return '<strong>'+icon('pin')+(item.distance!==null?number(item.distance)+' km':'Unbekannt')+'</strong><small>Luftlinie · keine Fahrstrecke</small>';}
  function art(item){const palettes={pizza:['#fff0e2','#e1a15e'],burger:['#fcece6','#bf794e'],bowl:['#e8f2f4','#4e8490'],salad:['#edf4e5','#85a85c'],plate:['#edf0fb','#7b8ebd'],wrap:['#fff2dc','#cda15b']};const [bg,ink]=palettes[item.art]||palettes.plate;let shape='';if(item.art==='pizza')shape='<circle cx="60" cy="62" r="32" fill="#d5a26c"/><circle cx="60" cy="62" r="27" fill="#f2d098"/><path d="M60 62 45 37M60 62l29-4M60 62l-8 26" stroke="#e9b879" stroke-width="2"/><g fill="#ce7761"><circle cx="46" cy="52" r="6"/><circle cx="73" cy="50" r="6"/><circle cx="68" cy="75" r="6"/></g><g fill="#799b62"><ellipse cx="47" cy="73" rx="4" ry="7" transform="rotate(-35 47 73)"/><ellipse cx="72" cy="62" rx="4" ry="7" transform="rotate(40 72 62)"/></g>';else if(item.art==='burger')shape='<path d="M28 52a32 26 0 0 1 64 0Z" fill="#d8a56a"/><path d="m28 58 11-5 11 5 11-5 11 5 11-5 9 5" fill="none" stroke="#839c56" stroke-width="7"/><rect x="27" y="64" width="66" height="12" rx="5" fill="#795b4b"/><path d="M29 77h62v6c0 12-62 12-62 0Z" fill="#d8a56a"/><path d="m38 67 15 13 16-13" fill="#f1c768"/><g stroke="#f7dfb4" stroke-width="3"><path d="m45 39 3-2m15 3 3-2m12 6 3-2"/></g>';else if(item.art==='bowl')shape='<path d="M24 59h72c-2 23-16 32-36 32S26 82 24 59Z" fill="#67949c"/><ellipse cx="60" cy="59" rx="36" ry="10" fill="#f4dfb6"/><path d="M32 58c10-15 17 10 27-1s16 8 25-2M36 55c8 10 15-12 22-4s14-7 20 3" fill="none" stroke="#cead77" stroke-width="3"/><path d="M78 26 47 63m39-34L58 65" stroke="#8d6a53" stroke-width="3"/><circle cx="41" cy="54" r="6" fill="#e0a591"/><ellipse cx="68" cy="59" rx="8" ry="5" fill="#84a66e"/>';else if(item.art==='salad')shape='<path d="M24 64h72c-3 20-17 30-36 30S27 84 24 64Z" fill="#a5b993"/><g fill="#7b9f61"><ellipse cx="41" cy="54" rx="15" ry="12" transform="rotate(-25 41 54)"/><ellipse cx="65" cy="45" rx="14" ry="16"/><ellipse cx="80" cy="59" rx="15" ry="12"/></g><g fill="#a8bf79"><ellipse cx="54" cy="62" rx="14" ry="10"/><ellipse cx="77" cy="47" rx="10" ry="9"/></g><g fill="#da8b72"><circle cx="37" cy="65" r="6"/><circle cx="71" cy="63" r="6"/></g>';else if(item.art==='wrap')shape='<path d="m36 49 49-9-18 54-19 2Z" fill="#dfc190"/><path d="m36 49 17 34 14 11-19 2Z" fill="#f3e5c7"/><ellipse cx="60" cy="46" rx="25" ry="11" fill="#859b5e"/><g fill="#a7794d"><circle cx="48" cy="43" r="7"/><circle cx="64" cy="47" r="7"/><circle cx="75" cy="41" r="6"/></g><path d="m40 48 10 6m14-18 8 6" stroke="#e8b7a3" stroke-width="4"/>';else shape='<circle cx="60" cy="60" r="35" fill="#fff"/><circle cx="60" cy="60" r="26" fill="#e2e8f2"/><ellipse cx="52" cy="59" rx="18" ry="11" transform="rotate(-22 52 59)" fill="#af8064"/><g fill="#d7bf8c"><circle cx="76" cy="57" r="8"/><circle cx="70" cy="73" r="7"/></g><path d="m36 79 9-6m-2 12 9-6" stroke="#7c9a70" stroke-width="6"/>';
    return '<div class="food-art" style="--tile:'+bg+'" aria-hidden="true"><svg viewBox="0 0 120 120"><ellipse cx="60" cy="99" rx="32" ry="4" fill="'+ink+'" opacity=".1"/>'+shape+'</svg></div>';
  }
  function noteMarkup(item){const entries=[...(item.localNote?[{...item.localNote,local:true}]:[]),...item.notes];if(!entries.length)return '';const first=entries[0];const more=entries.slice(1).map(note=>'<p class="extra-note">„'+esc(note.text)+'“ <small>'+esc(note.author)+(note.local?' · lokal':' · SPE-Beispieltipp')+'</small></p>').join('');return '<div class="colleague-note"><span class="note-avatar" aria-hidden="true">'+esc(first.author.slice(0,2).toUpperCase())+'</span><div class="note-copy"><p>„'+esc(first.text)+'“</p><small>'+esc(first.author)+(first.local?' · dein lokaler Tipp':' · SPE-Beispieltipp')+'</small>'+(more?'<details class="more-notes"><summary>'+entries.slice(1).length+' weitere '+(entries.length===2?'Empfehlung':'Empfehlungen')+'</summary>'+more+'</details>':'')+'</div></div>';}
  function actionMarkup(item,actions){const links=core.actionsFor(item,state.origin,state.transport);return actions.map(([key,ico,label])=>links[key]?'<a class="button '+(key==='route'?'route':'')+'" href="'+esc(links[key])+'"'+(links[key].startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'>'+icon(ico)+label+'</a>':'<button class="button '+(key==='route'?'route':'')+'" type="button" disabled title="'+(item.isDemo?'Bei fiktiven Demorestaurants nicht aktiv':'Keine passenden Kontaktdaten verfügbar')+'">'+icon(ico)+label+'</button>').join('');}
  function featureMarkup(item){
    const dishes=item.dishes||[];
    if(!item.isDemo)return '<div class="food-facts"><p><strong>Speisekarte und Gerichtspreise:</strong> nicht hinterlegt.</p><p>'+((item.service||[]).map(s=>s==='quick'?'Imbiss / Schnellessen':'Sitzplätze laut OSM').join(' · ')||'Essensart / Sitzplätze unbekannt')+'</p>'+(item.website?'<a href="'+esc(item.website)+'" target="_blank" rel="noopener noreferrer">Restaurant-Website öffnen</a>':'')+'</div>'; 
    return '<div class="food-facts"><p><strong>Beispielgerichte:</strong> '+dishes.map(d=>esc(d.name)+' <small>('+(d.hearty===true?'deftig':d.hearty===false?'leicht':'Einordnung unbekannt')+')</small>').join(' · ')+'</p><p>'+((item.service||[]).includes('quick')?'Imbiss / Schnellessen':'')+((item.service||[]).length===2?' · ':'')+((item.service||[]).includes('sitdown')?'Sitzplätze':'')+' <small>· keine Wartezeitgarantie</small></p>'+(item.localTip?'<aside class="local-tip"><strong>'+esc(item.localTip.title)+'</strong><p>'+esc(item.localTip.text)+'</p></aside>':'')+(item.tableExperience?'<p class="table-experience"><strong>Erfahrung zur Tischsuche:</strong> '+esc(item.tableExperience.text)+' <small>'+esc(item.tableExperience.source)+' · keine Live-Aussage</small></p>':'')+'</div>';
  }
  function dietMarkup(item){
    const diets=core.dietaryOptions(item);
    if(!diets.length)return '';
    const source=item.isDemo?'Beispiel':'laut OSM';
    return `<div class="card-diets">
      <ul aria-label="Ernährungsoptionen (${source})">${diets.map(diet=>`<li>${dietLabels[diet]}</li>`).join('')}</ul>
      <span>${source}</span>
      ${!item.isDemo&&diets.includes('gluten_free')?'<p>Bei Zöliakie bitte die Zubereitung direkt beim Restaurant abklären.</p>':''}
    </div>`;
  }
  function card(item){
    const rating=item.rating
      ? `<div class="rating" aria-label="${esc(ratingText(item))}">${icon('star')}<strong>${number(item.rating.value)}</strong><span>(${item.rating.count} Bewertungen)</span></div>`
      : '<div class="rating"><span>Noch keine Bewertung</span></div>';
    const source=item.isDemo
      ? 'Beispieldaten · Kontaktaktionen in der Vorschau deaktiviert'
      : `<a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">Quelle: OpenStreetMap</a> · Abgerufen ${esc(new Date(item.fetchedAt).toLocaleString('de-DE'))} · Angaben können veraltet sein`;
    return `<article class="restaurant-card" aria-labelledby="name-${item.id}">
      ${art(item)}
      <div class="card-main">
        <div class="card-head">
          <div class="card-identity">
            <h3 id="name-${item.id}">${esc(item.name)}</h3>
            <p class="card-subtitle">${esc(item.cuisine)} · ${esc(item.address)}</p>
          </div>
          <div class="travel">${travelMarkup(item)}</div>
        </div>
        ${dietMarkup(item)}
        ${item.localNote?'<div class="badges"><span class="badge local">Mein Tipp · lokal</span></div>':''}
      </div>
      <div class="card-bottom">
        <div class="card-actions">${actionMarkup(item,[['route','route','Route starten']])}</div>
        <div class="card-tools">
          <label class="compare-choice"><input type="checkbox" data-compare="${item.id}" ${state.compare.has(item.id)?'checked':''}>Vergleichen</label>
          <button class="text-button" type="button" data-tip="${item.id}">${item.localNote?'Tipp bearbeiten':'+ Tipp ergänzen'}</button>
        </div>
      </div>
      <details class="card-extras">
        <summary>Details<span class="sr-only"> zu ${esc(item.name)}</span></summary>
        <div class="card-extras-body">
          <div class="badges">${sourceBadges(item)}</div>
          <div class="rating-price">${rating}<div class="price">${priceText(item)} ${item.price?'<span>ca. pro Person</span>':''}</div></div>
          ${featureMarkup(item)}
          ${noteMarkup(item)}
          <div class="card-detail">
            <div class="detail-item">${icon('parking')}<div><strong>${esc(item.parking.label)}</strong><small>${esc(item.parking.detail||'Noch kein Parktipp hinterlegt.')}</small></div></div>
            <div class="detail-item">${icon('calendar')}<div><strong>${esc(item.reservation.label)}</strong><small>Live-Auslastung und Wartezeit unbekannt. Keine freien Tische bestätigt.</small></div></div>
          </div>
          <div class="card-actions">${actionMarkup(item,[['phone','phone','Anrufen'],['reserve','calendar','Reservieren']])}</div>
          <div class="card-meta"><span>${source}</span></div>
        </div>
      </details>
    </article>`;
  }

  function emptyMarkup(){if(state.mode==='live'&&!liveRecords.length)return '<div class="empty-state">'+icon('search')+'<h3>Keine echten Restaurants in der Liste.</h3><p>Hier erscheinen die Restaurants für deinen gewählten Ort und Umkreis. Den Suchstatus findest du oberhalb.</p></div>';let title='Hier passt gerade kein Restaurant.',copy=state.diets.length?'Im geladenen Bestand fehlen möglicherweise Angaben zu den gewählten Ernährungsoptionen.':'Passe bei Bedarf Umkreis oder Filter an.';let action='<button class="button primary" type="button" data-reset>Filter zurücksetzen</button>';if(state.unit==='minutes'&&!timeAvailable()){title='Für diesen Standort fehlen Wegzeiten.';copy=state.mode==='live'?'Deine Zeitgrenze bleibt bestehen. Lade Wegzeiten für die gefundenen Restaurants. Nicht berechnete Routen erfüllen keinen Zeitfilter.':'Deine Zeitgrenze bleibt bestehen. Wähle bewusst Kilometer für eine Suche nach Luftlinie oder einen Beispielstandort.';action='';}else if(!state.sources.length){title='Welche Quelle möchtest du sehen?';copy='Aktiviere SPE-Empfehlungen, Internet-Empfehlungen oder lokale Tipps.';}else if(state.mine&&!Object.keys(notes).length){title='Dein erster Tipp fehlt noch.';copy='Ergänze eine kurze persönliche Empfehlung. Sie wird hier auf diesem Gerät gespeichert.';action='<button class="button primary" type="button" data-add-tip>Tipp hinzufügen</button>';}else if(state.mode==='demo'&&state.origin.kind==='gps'&&!enriched().some(item=>item.distance!==null&&item.distance<=state.limit)){copy='Die Vorschau enthält nur fiktive Restaurants in Hamburg. Dein Standort wird korrekt verwendet; in diesem Umkreis gibt es keine passenden Beispieldaten.';action='<button class="button primary" type="button" data-demo-location>Hamburg-Beispiel ansehen</button>';}return '<div class="empty-state">'+icon('search')+'<h3>'+title+'</h3><p>'+copy+'</p>'+action+'</div>';}
  function renderTray(){const chosen=records().filter(item=>state.compare.has(item.id));$('compare-tray').hidden=!chosen.length;document.body.classList.toggle('has-comparison',chosen.length>0);$('compare-count').textContent=chosen.length+' von 3 Restaurants ausgewählt';$('compare-names').textContent=chosen.map(item=>item.name).join(' · ');$('open-compare').disabled=chosen.length<2;}
  function render(){
    const items=enriched(),time=timeAvailable();
    document.querySelectorAll('[data-unit]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.unit===state.unit));button.disabled=false;button.title=button.dataset.unit==='minutes'&&!time?'Keine Wegzeiten verfügbar; der Zeitfilter liefert keine Treffer.':'';});
    $('sort').querySelector('option[value="minutes"]').disabled=false;
    $('radius').max=state.unit==='minutes'?'45':'30';$('radius').value=String(state.limit);$('radius').setAttribute('aria-label',state.unit==='minutes'?'Maximale Wegzeit in Minuten':'Maximale Luftlinie in Kilometern');$('radius-value').textContent=state.limit+(state.unit==='minutes'?' Min.':' km');
    $('distance-hint').textContent=state.unit==='minutes'?(time?(state.mode==='live'?'Berechnete '+(state.transport==='walking'?'Gehzeiten':'Fahrzeiten')+' ohne Live-Verkehr. Nur geladene Routen werden geprüft.':(state.transport==='walking'?'Gehzeiten':'Fahrzeiten')+' sind feste Beispielwerte, keine Live-Routen.'):'Keine Wegzeiten verfügbar. Dein Zeitfilter bleibt aktiv; keine passenden Treffer.'):('Luftlinie, keine Wegstrecke.'+(!time?' Wegzeit ist nicht bekannt.':''));
    $('origin-label').textContent=state.origin.kind==='demo'?(state.mode==='demo'?'Beispielstandort: ':'Ausgangspunkt: ')+state.origin.label:state.origin.kind==='address'?'Ausgangspunkt: '+state.origin.label:'Aktueller Standort'+(Number.isFinite(state.origin.accuracy)?' · Genauigkeit ca. '+Math.round(state.origin.accuracy)+' m':'');$('restore-location').hidden=state.origin.kind==='demo';
    dietInputs.forEach(input=>{input.checked=state.diets.includes(input.dataset.diet);});
    $('active-diets').hidden=!state.diets.length;
    $('active-diets').textContent=state.diets.map(diet=>dietLabels[diet]).join(' · ');
    document.querySelectorAll('[data-cuisine]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.cuisine===state.cuisine)));
    $('source-local').checked=state.sources.includes('local');$('local-count').textContent=String(items.filter(item=>item.sources.includes('local')).length);$('food-query').value=state.food;['hearty','service','table','transport'].forEach(id=>$(id).value=state[id]);$('source-spe').checked=state.sources.includes('spe');$('source-internet').checked=state.sources.includes('internet');$('budget').value=String(state.budget);$('rating').value=String(state.rating);$('sort').value=state.sort;
    $('spe-count').textContent=String(items.filter(item=>item.sources.includes('spe')).length);$('internet-count').textContent=String(items.filter(item=>item.sources.includes('internet')).length);$('mine-count').textContent=String(Object.keys(notes).length);$('mine-toggle').setAttribute('aria-pressed',String(state.mine));$('mine-banner').hidden=!state.mine;
    const results=core.sortRestaurants(core.filterRestaurants(items,state),state.sort);
    $('results-title').innerHTML='<span id="result-count">'+results.length+'</span> '+(results.length===1?'passendes Restaurant':'passende Restaurants');
    $('results-caption').textContent='Bis '+state.limit+(state.unit==='minutes'?' Min. '+(state.mode==='demo'?'Beispiel-':'')+(state.transport==='walking'?'Gehzeit':'Fahrzeit'):' km Luftlinie')+' · '+(state.origin.kind!=='gps'?state.origin.label:'dein aktueller Standort');
    $('restaurant-list').innerHTML=results.length?results.map(card).join(''):emptyMarkup();
    globalThis.SPEMap?.update(results,state.origin,state.mode);
    const locationQuery=state.origin.kind!=='gps'?state.origin.label:state.origin.lat.toFixed(3)+','+state.origin.lon.toFixed(3);
    $('local-web-search').href='https://duckduckgo.com/?q='+encodeURIComponent(locationQuery+' '+state.food+' Restaurant Geheimtipp Stadtmagazin Blog');
    clearTimeout(announceTimer);announceTimer=setTimeout(()=>$('count-announcement').textContent=results.length+' passende Restaurants.',250);renderTray();
  }
  function resetFilters(){Object.assign(state,{unit:'km',limit:5,kmLimit:5,minuteLimit:15,sources:['spe','internet','local'],food:'',hearty:'all',service:'all',table:'all',transport:'driving',cuisine:'all',diets:[],budget:0,rating:0,sort:'distance',mine:false});render();}
  function changeOrigin(origin){requestId++;globalThis.SPELiveUI?.invalidate();if(state.mode==='live'){liveRecords=[];$('live-coverage').textContent='';}state.origin=origin;if(state.mode==='live')globalThis.SPELiveUI?.originChanged();$('locate-button').disabled=false;$('locate-button').removeAttribute('aria-busy');message('');render();}
  function restoreDemo(){if(state.mode==='live')globalThis.SPELiveUI?.switchMode('demo');changeOrigin({...data.locations[0],kind:'demo'});$('location-input').value='20095 Hamburg';}
  const normalize=value=>value.trim().toLocaleLowerCase('de-DE').replace(/\s+/g,' ');
  $('location-form').addEventListener('submit',event=>{event.preventDefault();if(state.mode==='live'){return globalThis.SPELiveUI?.search($('location-input').value);}const query=normalize($('location-input').value);const match=data.locations.find(location=>[location.label,...location.query].some(value=>normalize(value)===query));if(match){changeOrigin({...match,kind:'demo'});}else{message('Diese Adresse ist in der Vorschau nicht hinterlegt. Nutze 20095 Hamburg, 20457 Hamburg, Hamburg Hauptbahnhof, 22765 Hamburg oder deinen aktuellen Standort.');}});
  $('locate-button').addEventListener('click',()=>{
    if(!navigator.geolocation){message('Standortzugriff wird von diesem Browser nicht unterstützt. Nutze einen Beispielstandort.');return;}
    const token=++requestId;$('locate-button').disabled=true;$('locate-button').setAttribute('aria-busy','true');message('Dein Standort wird ermittelt …');
    navigator.geolocation.getCurrentPosition(position=>{if(token!==requestId)return;const origin={kind:'gps',id:'gps',label:'Aktueller Standort',lat:position.coords.latitude,lon:position.coords.longitude,accuracy:position.coords.accuracy};if(!core.validPoint(origin)){message('Der Browser hat keinen gültigen Standort geliefert.');$('locate-button').disabled=false;$('locate-button').removeAttribute('aria-busy');return;}changeOrigin(origin);$('location-input').value=state.mode==='live'?origin.label:'';if(state.mode==='live')globalThis.SPELiveUI?.search(origin.label);else showToast('Standort übernommen. Entfernungen werden als Luftlinie berechnet.');},error=>{if(token!==requestId)return;$('locate-button').disabled=false;$('locate-button').removeAttribute('aria-busy');message(error.code===1?'Standortfreigabe abgelehnt. Du kannst einen Beispielstandort eingeben.':error.code===3?'Die Standortabfrage hat zu lange gedauert. Versuche es erneut oder nutze einen Beispielstandort.':'Standort nicht verfügbar. Nutze einen Beispielstandort.');},{enableHighAccuracy:false,timeout:10000,maximumAge:60000});
  });
  $('restore-location').addEventListener('click',restoreDemo);
  document.querySelectorAll('[data-unit]').forEach(button=>button.addEventListener('click',()=>{if(button.disabled)return;state.unit=button.dataset.unit;state.limit=state.unit==='minutes'?state.minuteLimit:state.kmLimit;if(state.unit==='minutes'&&state.sort==='distance')state.sort='minutes';else if(state.unit==='km'&&state.sort==='minutes')state.sort='distance';render();}));
  $('radius').addEventListener('input',()=>{state.limit=Number($('radius').value);if(state.unit==='minutes')state.minuteLimit=state.limit;else state.kmLimit=state.limit;render();});
  ['source-spe','source-internet','source-local'].forEach(id=>$(id).addEventListener('change',()=>{state.sources=[$('source-spe').checked?'spe':null,$('source-internet').checked?'internet':null,$('source-local').checked?'local':null].filter(Boolean);render();}));
  document.querySelectorAll('[data-cuisine]').forEach(button=>button.addEventListener('click',()=>{state.cuisine=button.dataset.cuisine;render();}));
  dietInputs.forEach(input=>input.addEventListener('change',()=>{
    state.diets=dietInputs.filter(option=>option.checked).map(option=>option.dataset.diet);
    render();
  }));
  ['budget','rating'].forEach(id=>$(id).addEventListener('change',()=>{state[id]=Number($(id).value);render();}));
  $('food-query').addEventListener('input',()=>{state.food=$('food-query').value;render();});
  ['hearty','service','table','transport'].forEach(id=>$(id).addEventListener('change',()=>{state[id]=$(id).value;if(id==='transport')globalThis.SPELiveUI?.invalidate();render();}));
  $('sort').addEventListener('change',()=>{state.sort=$('sort').value;render();});$('reset-filters').addEventListener('click',resetFilters);$('mine-toggle').addEventListener('click',()=>{state.mine=!state.mine;render();});
  $('restaurant-list').addEventListener('change',event=>{const input=event.target.closest('[data-compare]');if(!input)return;const id=input.dataset.compare;if(input.checked){if(state.compare.size>=3){input.checked=false;showToast('Du kannst bis zu drei Restaurants gleichzeitig vergleichen.');return;}state.compare.add(id);}else state.compare.delete(id);renderTray();});
  $('restaurant-list').addEventListener('click',event=>{const tip=event.target.closest('[data-tip]');if(tip)openNote(tip.dataset.tip);else if(event.target.closest('[data-reset]'))resetFilters();else if(event.target.closest('[data-add-tip]'))openNote();else if(event.target.closest('[data-demo-location]'))restoreDemo();});
  $('clear-compare').addEventListener('click',()=>{state.compare.clear();render();});
  $('open-compare').addEventListener('click',()=>{const chosen=enriched().filter(item=>state.compare.has(item.id));if(chosen.length<2)return;const rows=[['Quelle',item=>sourceBadges(item)],['Küche',item=>esc(item.cuisine)],['Luftlinie',item=>item.distance!==null?number(item.distance)+' km':'Unbekannt'],[state.transport==='walking'?'Gehzeit':'Fahrzeit',item=>item.minutes!==null?Math.ceil(item.minutes)+' Min. '+(item.timeKind==='demo'?'(Beispiel)':'(berechnet, ohne Live-Verkehr)'):'Nicht verfügbar'],['Preis pro Person',item=>esc(priceText(item))+(item.price?' (ca.)':'')],['Bewertung',item=>esc(ratingText(item))],['Parken',item=>esc(item.parking.label)],['Reservierung',item=>esc(item.reservation.label)+'<br><small>Keine Verfügbarkeit bestätigt</small>'],['Persönlicher Tipp',item=>{const note=item.localNote||item.notes[0];return note?'„'+esc(note.text)+'“<br><small>'+esc(note.author)+(item.localNote?' · lokal':' · Beispiel')+'</small>':'Noch kein Tipp';}]];$('comparison-content').innerHTML='<table class="comparison-table"><caption class="sr-only">Vergleich der ausgewählten Restaurants</caption><thead><tr><th scope="col">Restaurant</th>'+chosen.map(item=>'<th scope="col">'+esc(item.name)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([label,fn])=>'<tr><th scope="row">'+label+'</th>'+chosen.map(item=>'<td>'+fn(item)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';$('compare-dialog').showModal();});
  function noteOptions(){ $('note-restaurant').innerHTML=records().map(item=>'<option value="'+item.id+'">'+esc(item.name)+'</option>').join(''); }
  noteOptions();
  function fillNote(){const note=notes[$('note-restaurant').value];$('note-author').value=note?.author||'';$('note-text').value=note?.text||'';$('note-length').textContent=$('note-text').value.length+' / 240';$('note-error').hidden=true;}
  function openNote(id){if(!records().length){showToast('Bitte zuerst Restaurants laden.');return;}noteOptions();$('note-restaurant').value=id||records()[0].id;fillNote();$('note-dialog').showModal();}
  $('add-tip').addEventListener('click',()=>openNote());$('note-restaurant').addEventListener('change',fillNote);$('note-text').addEventListener('input',()=>{$('note-length').textContent=$('note-text').value.length+' / 240';$('note-error').hidden=true;});
  $('note-form').addEventListener('submit',event=>{event.preventDefault();const id=$('note-restaurant').value,text=$('note-text').value.trim(),author=$('note-author').value.trim()||'Ich';if(!allIds().includes(id)||!text||text.length>240||author.length>40){$('note-error').textContent='Bitte einen Tipp mit 1 bis 240 Zeichen und einen Namen mit höchstens 40 Zeichen eingeben.';$('note-error').hidden=false;return;}notes[id]={text,author};let persisted=true;try{localStorage.setItem(state.mode==='live'?'spe-lunchfinder:live-notes:v1':STORE,JSON.stringify(notes));}catch{persisted=false;}$('note-dialog').close();render();showToast(persisted?'Dein Tipp wurde auf diesem Gerät gespeichert.':'Tipp für diese Sitzung gespeichert. Dauerhafter Gerätespeicher ist nicht verfügbar.');});
  document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>$(button.dataset.close).close()));$('about-demo').addEventListener('click',()=>$('about-dialog').showModal());
  globalThis.SPEApp=Object.freeze({getState:()=>({...state}),getRecords:()=>records(),enriched,render,changeOrigin,
    setMode(mode){requestId++;origins[state.mode]=state.origin;state.origin=origins[mode];state.mode=mode;$('location-input').value=state.origin.kind==='gps'&&mode==='demo'?'':state.origin.label;state.compare=comparisons[mode];notes=mode==='live'?liveNotes:demoNotes;$('locate-button').disabled=false;message('');render();},
    setRecords(items){liveRecords=items;for(const id of comparisons.live)if(!items.some(r=>r.id===id))comparisons.live.delete(id);render();},
    addRoute(id,route){const item=liveRecords.find(r=>r.id===id);if(item)item.route=route;render();},
    routeCandidates(){return core.sortRestaurants(core.filterRestaurants(enriched(),{...state,unit:'km',limit:state.kmLimit}),'distance').slice(0,12);}
  });
  render();
})();
