/* Karte lädt erst beim Öffnen. Marker erhalten ausschließlich die gefilterte Treffermenge. */
(() => {
 'use strict';
 const panel=document.getElementById('map-panel'),container=document.getElementById('restaurant-map'),status=document.getElementById('map-status');
 let map=null,layer=null,loading=false,latest={items:[],origin:null,mode:'demo'},timer=null,tilesFailed=false,markerCount=0;
 function updateStatus(){
  status.textContent=markerCount+' passende '+(latest.mode==='demo'?'Beispielrestaurants':'Restaurants')+' auf der Karte.'+(tilesFailed?' Straßenkarte derzeit nicht erreichbar. Restaurantpositionen und Trefferliste bleiben verfügbar.':location.protocol==='file:'?' Direkte Dateiansicht: Positionskarte ohne Straßen. Für Straßenkarten die Website mit dem lokalen Server öffnen.':'');
 }
 function loadLeaflet(){
  if(globalThis.L&&document.getElementById('leaflet-style')?.dataset.loaded==='true')return Promise.resolve();
  return new Promise((resolve,reject)=>{
   document.getElementById('leaflet-style')?.remove();
   const css=document.createElement('link');css.id='leaflet-style';css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';css.crossOrigin='anonymous';css.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
   const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.crossOrigin='anonymous';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
   let cssReady=false,scriptReady=!!globalThis.L,settled=false;
   const fail=()=>{if(settled)return;settled=true;clearTimeout(timeout);css.remove();script.remove();reject(Error('network'));};
   const ready=()=>{if(settled||!cssReady||!scriptReady)return;settled=true;clearTimeout(timeout);resolve();};
   const timeout=setTimeout(fail,12000);
   css.onload=()=>{cssReady=true;css.dataset.loaded='true';ready();};css.onerror=fail;
   script.onload=()=>{scriptReady=!!globalThis.L;scriptReady?ready():fail();};script.onerror=fail;
   document.head.append(css);if(!scriptReady)document.head.append(script);
  });
 }
 function draw(){
  if(!map)return;
  layer.clearLayers();const points=[];markerCount=0;
  if(globalThis.SPECore.validPoint(latest.origin)){
   const p=[latest.origin.lat,latest.origin.lon];points.push(p);
   L.circleMarker(p,{radius:7,color:'#fff',weight:2,fillColor:'#3468b1',fillOpacity:1}).addTo(layer).bindTooltip('Dein Ausgangspunkt');
  }
  latest.items.forEach((item,index)=>{
   if(!globalThis.SPECore.validPoint(item))return;
   markerCount++;
   const p=[item.lat,item.lon];points.push(p);
   const popup=document.createElement('div'),name=document.createElement('strong'),note=document.createElement('p'),button=document.createElement('button');
   name.textContent=item.name;note.textContent=(item.isDemo?'Fiktives Beispiel · ':'')+(item.price?item.price.from+'–'+item.price.to+' €':'Preis unbekannt');button.type='button';button.className='button small';button.textContent='Restaurant ansehen';
   button.addEventListener('click',()=>{const title=document.getElementById('name-'+item.id);if(!title)return;title.setAttribute('tabindex','-1');title.focus({preventScroll:true});title.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});});
   popup.append(name,note,button);
   L.marker(p,{title:item.name+(item.isDemo?' (Beispiel)':''),alt:item.name,icon:L.divIcon({className:'restaurant-pin',html:'<span>'+(index+1)+'</span>',iconSize:[32,38],iconAnchor:[16,38]})}).addTo(layer).bindPopup(popup);
  });
  map.invalidateSize();if(points.length>1)map.fitBounds(points,{padding:[35,35],maxZoom:15});else if(points.length===1)map.setView(points[0],14);
  updateStatus();
 }
 async function open(){
  if(!panel.open)return;
  if(map){draw();return;}if(loading)return;loading=true;status.textContent='Karte wird geladen …';
  try{
   await loadLeaflet();map=L.map(container,{scrollWheelZoom:false}).setView([53.5503,10.0007],13);layer=L.layerGroup().addTo(map);
   // OSM requires a valid HTTP Referer; file: pages intentionally show only positions.
   if(location.protocol==='http:'||location.protocol==='https:')L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',referrerPolicy:'strict-origin-when-cross-origin'}).on('loading',()=>{tilesFailed=false;}).on('tileerror',()=>{tilesFailed=true;updateStatus();}).on('load',updateStatus).addTo(map);
   draw();
  }catch{if(map){map.remove();map=null;layer=null;}status.textContent='Karte konnte nicht geladen werden. Internetverbindung prüfen und die Karte zum erneuten Versuch schließen und öffnen. Die Trefferliste bleibt nutzbar.';}finally{loading=false;}
 }
 panel.addEventListener('toggle',open);
 globalThis.SPEMap=Object.freeze({update(items,origin,mode='demo'){latest={items:[...items],origin,mode};if(panel.open&&map){clearTimeout(timer);timer=setTimeout(draw,120);}}});
})();
