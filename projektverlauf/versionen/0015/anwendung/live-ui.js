(() => {
 'use strict';
 const $=id=>document.getElementById(id),app=globalThis.SPEApp,live=globalThis.SPELive;
 let controller=null,generation=0,coverage=null;
 const say=text=>{$('live-status').textContent=text;};
 function invalidate(){generation++;controller?.abort();controller=null;$('load-live').disabled=false;$('location-input').readOnly=false;$('load-routes').disabled=false;$('address-choices').replaceChildren();}
 function begin(){invalidate();controller=new AbortController();return {token:generation,signal:controller.signal};}
 function switchMode(mode){
  invalidate();app.setMode(mode);$('demo-banner').hidden=mode!=='demo';$('live-panel').hidden=mode!=='live';
  if(mode==='live'&&coverage){const current=app.getState().origin;if(current.lat!==coverage.origin.lat||current.lon!==coverage.origin.lon){coverage=null;app.setRecords([]);$('live-coverage').textContent='';}}
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  $('source-internet-description').textContent=mode==='live'?'Echte Einträge aus OpenStreetMap':'Vorschau einer angebundenen Suche';
  $('source-spe-description').textContent=mode==='live'?'Noch keine gemeinsame SPE-Anbindung':'Persönliche Tipps aus dem Team · Beispiele';
  $('source-local-description').textContent=mode==='live'?'Noch keine kuratierten lokalen Quellen':'Hinweise aus dem Viertel · Beispiele';
  $('dish-hint').textContent=mode==='live'?'OSM liefert hier keine Speisekarten. Gericht und Deftig liefern deshalb keine bestätigten Treffer.':'Sucht in hinterlegten Beispielgerichten, nicht nur nach der Küche.';
  $('map-disclaimer').textContent=mode==='live'?'Karte und Liste zeigen dieselben gefilterten Restaurants. Beim Öffnen laden wir externe Kartendaten.':'Die markierten Restaurants sind fiktive Beispiele. Beim Öffnen laden wir externe Kartendaten.';
  $('comparison-disclaimer').textContent=mode==='live'?'Angaben aus OpenStreetMap können unvollständig oder veraltet sein. Keine freien Tische bestätigt.':'Alle Restaurantangaben sind Beispieldaten. Freie Tische werden nicht behauptet.';
  $('sort').querySelector('option[value="minutes"]').textContent=mode==='live'?'Wegzeit (berechnet)':'Wegzeit (Beispiel)';
  $('mode-help').textContent=mode==='live'?'Echte Restaurants laden; Beispiele bleiben getrennt verfügbar.':'Fiktive Restaurants zum Ausprobieren der Suche.';
  $('load-live').textContent=mode==='live'?'Restaurants finden':'Standort wählen';
  say(app.getRecords().length?'Geladene OSM-Einträge. Standort oder größeren Suchbereich bitte neu laden.':'Bereit für deine Suche.');
 }

 async function search(value){
  const query=value.trim();
  if(!query){invalidate();say('Bitte gib einen Ort, eine PLZ oder eine Adresse ein.');return;}
  if(query.toLocaleLowerCase('de-DE')===app.getState().origin.label.toLocaleLowerCase('de-DE'))return loadRestaurants();
  const {token,signal}=begin();
  $('load-live').disabled=true;$('location-input').readOnly=true;
  say('Ort wird gesucht …');
  try{
   const results=await live.geocode(query,signal);
   if(token!==generation)return;
   function select(place){
    app.changeOrigin(place);
    $('location-input').value=place.label;
    return loadRestaurants();
   }
   if(results.length===1)return select(results[0]);
   say(results.length?'Mehrere Orte gefunden. Wähle den passenden Ort, um Restaurants zu laden.':'Kein passender Ort gefunden. Bitte gib den Ort genauer an.');
   results.forEach(place=>{
    const button=document.createElement('button');
    button.type='button';button.className='button address-choice';button.textContent=place.label;
    button.addEventListener('click',()=>select(place));
    $('address-choices').append(button);
   });
  }catch(error){if(token===generation)say(error.message);}
  finally{if(token===generation){$('load-live').disabled=false;$('location-input').readOnly=false;}}
 }
 async function loadRestaurants(){
  const state=app.getState();if(state.mode!=='live')return;
  const {token,signal}=begin();const radius=state.unit==='km'?state.limit:state.kmLimit;
  app.setRecords([]);coverage=null;$('live-coverage').textContent='';$('load-live').disabled=true;$('location-input').readOnly=true;say('Restaurants in '+radius+' km Luftlinie werden geladen …');
  try{
   const result=await live.restaurants(state.origin,radius,signal,text=>{if(token===generation)say(text);});if(token!==generation)return;
   coverage={origin:state.origin,radius};app.setRecords(result.items);
   $('live-coverage').textContent='Geladener Suchbereich: '+radius+' km Luftlinie · '+result.items.length+' OSM-Einträge'+(result.partial?' · Unvollständige Auswahl: auf 300 Einträge begrenzt.':' · Keine Garantie auf vollständige oder aktuelle OSM-Erfassung.')+' Im Minutenmodus werden nur geladene Routen innerhalb dieses Bereichs geprüft.';
   say(result.items.length+' OSM-Einträge in '+radius+' km Suchbereich geladen'+(result.provider?' über '+result.provider:'')+'. '+(result.partial?'Begrenzte Auswahl: Anbieterabfrage auf 300 Einträge begrenzt. Es können weitere Restaurants existieren. ':'')+'Aktive Filter gelten weiter.');
  }catch(error){if(token===generation)say(error.message+' Bitte versuche es erneut.');}
  finally{if(token===generation){$('load-live').disabled=false;$('location-input').readOnly=false;}}
 }
 async function loadRoutes(){
  const state=app.getState(),candidates=app.routeCandidates();if(state.mode!=='live')return;
  if(!candidates.length){say('Keine Kandidaten für Wegzeiten. Zuerst Restaurants laden; Küche, Quellen und weitere Filter werden auch hier eingehalten.');return;}
  const {token,signal}=begin();$('load-routes').disabled=true;let done=0,found=0;
  try{
   for(const item of candidates){
    say('Wegzeiten werden geladen: '+done+' / '+candidates.length+' · '+(state.transport==='walking'?'zu Fuß':'Auto'));
    const route=await live.route(state.origin,item,state.transport,signal);if(token!==generation)return;
    app.addRoute(item.id,route);done++;if(route)found++;
   }
   say(found+' von '+done+' Routen berechnet. '+(state.transport==='walking'?'Gehzeiten':'Fahrzeiten')+' ohne Live-Verkehr. Nur bis zu zwölf nächstgelegene Kandidaten im geladenen Suchbereich wurden geprüft; weitere Restaurants können passen.');
  }catch(error){if(token===generation)say(error.message+' '+found+' Routen bereits verfügbar; fehlende Zeiten bleiben unbekannt.');}
  finally{if(token===generation)$('load-routes').disabled=false;}
 }
 function checkCoverage(){
  if(app.getState().mode!=='live')return;
  const s=app.getState();invalidate();
  if(coverage&&s.kmLimit>coverage.radius){app.setRecords([]);coverage=null;$('live-coverage').textContent='';say('Suchbereich vergrößert. Bitte Restaurants für den neuen Bereich laden.');}
  else say('Filter geändert. Für neue Kandidaten oder ein anderes Verkehrsmittel bei Bedarf Wegzeiten neu laden.');
 }
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>switchMode(b.dataset.mode)));
 $('location-input').addEventListener('input',()=>{if(app.getState().mode==='live')$('address-choices').replaceChildren();});
 $('load-routes').addEventListener('click',loadRoutes);
 ['radius','transport','reset-filters'].forEach(id=>$(id).addEventListener(id==='radius'?'input':id==='reset-filters'?'click':'change',checkCoverage));
 globalThis.SPELiveUI=Object.freeze({invalidate,search,switchMode,originChanged(){coverage=null;$('live-coverage').textContent='';say('Ausgangspunkt geändert. Bitte Restaurants für diesen Standort laden.');}});
 switchMode('live');
})();
