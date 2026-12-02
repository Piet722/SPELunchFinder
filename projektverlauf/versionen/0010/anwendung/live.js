/* Echte, nachprüfbare OSM-Angaben; unbekannte Eigenschaften bleiben unbekannt. */
(() => {
 'use strict';
 const core=globalThis.SPECore,config=globalThis.SPEConfig;
 const cache=new Map(),fetchedTimes=new WeakMap();let queue=Promise.resolve(),lastRequest=0;
 const text=v=>typeof v==='string'?v.trim().slice(0,500):'';
 const dietKeys=['gluten_free','vegetarian','vegan','lactose_free'];
 function normalizeDiets(tags,cuisines){
  const offer=diet=>tags['diet:'+diet];
  const listed=diet=>['yes','only'].includes(offer(diet));
  const vegan=listed('vegan')||(offer('vegan')==null&&cuisines.includes('vegan'));
  // An explicit vegetarian denial contradicts a vegan classification.
  const hasVegan=vegan&&offer('vegetarian')!=='no';
  const hasVegetarian=listed('vegetarian')||(offer('vegetarian')==null&&(hasVegan||cuisines.includes('vegetarian')));
  return dietKeys.filter(diet=>diet==='vegan'?hasVegan:diet==='vegetarian'?hasVegetarian:listed(diet));
 }
 const positive=v=>Number.isFinite(v)&&v>=0;
 async function request(url,options={},signal){
  if(signal?.aborted)throw new DOMException('Abgebrochen','AbortError');
  const key=url+'|'+(options.body||'');const hit=cache.get(key);
  if(hit&&Date.now()-hit.at<600000)return hit.value;
  // Sequential requests and a one-second gap, including a bounded restaurant failover.
  const job=queue.catch(()=>{}).then(async()=>{
   const delay=Math.max(0,1100-(Date.now()-lastRequest));if(delay)await new Promise(r=>setTimeout(r,delay));
   if(signal?.aborted)throw new DOMException('Abgebrochen','AbortError');
   lastRequest=Date.now();const controller=new AbortController();const abort=()=>controller.abort();signal?.addEventListener('abort',abort,{once:true});
   const timer=setTimeout(()=>controller.abort(),30000);
   try{
    const response=await fetch(url,{...options,signal:controller.signal,credentials:'omit',referrerPolicy:'strict-origin-when-cross-origin'});
    if(!response.ok){const error=Error(response.status===429?'Der Datendienst begrenzt gerade Anfragen. Bitte später erneut versuchen.':'Datendienst antwortet mit HTTP '+response.status+'.');error.status=response.status;throw error;}
    const value=await response.json();if(value.remark)throw Error('Die Restaurantsuche wurde vom Anbieter nicht vollständig ausgeführt. Bitte später erneut versuchen.');
    if(value&&typeof value==='object')fetchedTimes.set(value,Date.now());
    cache.set(key,{at:Date.now(),value});if(cache.size>80)cache.delete(cache.keys().next().value);return value;
   }catch(error){if(signal?.aborted)throw new DOMException('Abgebrochen','AbortError');if(error.name==='AbortError'){const timeout=Error('Der Datendienst hat nicht rechtzeitig geantwortet.');timeout.kind='timeout';throw timeout;}if(error instanceof TypeError){const network=Error('Datendienst nicht erreichbar. Internetverbindung prüfen und erneut versuchen.');network.kind='network';throw network;}throw error;}
   finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
  });queue=job;return job;
 }
 function normalizePlaces(json){
  if(!Array.isArray(json?.features))throw Error('Ungültige Antwort der Adresssuche.');
  return json.features.map((f,i)=>{const p=f.properties||{},coords=f.geometry?.coordinates||[];return {id:'address-'+i,kind:'address',lat:coords[1],lon:coords[0],label:[text(p.name),[text(p.street),text(p.housenumber)].filter(Boolean).join(' '),[text(p.postcode),text(p.city||p.town||p.village)].filter(Boolean).join(' '),text(p.state),text(p.country)].filter((v,i,a)=>v&&a.indexOf(v)===i).join(' · ')};}).filter(p=>core.validPoint(p)&&p.label).slice(0,5);
 }
 function normalizeRestaurants(json){
  if(!Array.isArray(json?.elements))throw Error('Ungültige Antwort der Restaurantsuche.');
  const seen=new Set(),now=new Date(fetchedTimes.get(json)||Date.now()).toISOString();
  const cuisineNames={italian:'Italienisch',pizza:'Pizza',burger:'Burger',asian:'Asiatisch',chinese:'Chinesisch',japanese:'Japanisch',thai:'Thailändisch',vietnamese:'Vietnamesisch',indian:'Indisch',regional:'Regional',german:'Deutsch',kebab:'Kebab',turkish:'Türkisch',greek:'Griechisch',sushi:'Sushi',vegetarian:'Vegetarisch',vegan:'Vegan'};
  const items=json.elements.map(e=>{
   const t=e.tags||{},p=e.center||e,name=text(t.name),id='osm-'+e.type+'-'+e.id;
   if(!['node','way','relation'].includes(e.type)||!Number.isSafeInteger(e.id)||e.id<1||!name||!core.validPoint(p)||!['restaurant','fast_food','cafe'].includes(t.amenity)||seen.has(id))return null;
   seen.add(id);const rawCuisine=text(t.cuisine).split(';').map(c=>c.trim()).filter(Boolean),tags=[];
   if(rawCuisine.includes('italian'))tags.push('italian');if(rawCuisine.includes('burger'))tags.push('burger');
   if(rawCuisine.some(c=>['asian','chinese','japanese','thai','vietnamese','indian','korean'].includes(c)))tags.push('asian');
   if(rawCuisine.includes('regional'))tags.push('regional');
   const diets=normalizeDiets(t,rawCuisine);
   if(diets.includes('vegetarian'))tags.push('vegetarian');
   const service=[];if(t.amenity==='fast_food')service.push('quick');if(t.indoor_seating==='yes'||t.outdoor_seating==='yes')service.push('sitdown');
   const phone=text(t['contact:phone']||t.phone)||null,booking=core.safeLink(t['reservation:website']||t['contact:reservation']);
   // A generic telephone number or homepage does not prove a reservation method.
   const mode=booking?'online':t.reservation==='no'?'walkin':t.reservation==='phone'?'phone':'unknown';
   const labels={online:'Buchungslink hinterlegt',walkin:'Laut OSM ohne Reservierung',phone:'Telefonische Reservierung laut OSM',unknown:'Reservierungsart unbekannt'};
   return {id,name,lat:p.lat,lon:p.lon,cuisine:rawCuisine.length?rawCuisine.map(c=>cuisineNames[c]||c).join(', '):'Küche unbekannt',tags,diets,art:'plate',address:[[text(t['addr:street']),text(t['addr:housenumber'])].filter(Boolean).join(' '),[text(t['addr:postcode']),text(t['addr:city'])].filter(Boolean).join(' ')].filter(Boolean).join(' · ')||'Adresse nicht hinterlegt',price:null,rating:null,sources:['internet'],parking:{label:'Parkmöglichkeiten unbekannt',detail:null},reservation:{mode,label:labels[mode],phone,url:booking},notes:[],dishes:[],service,isDemo:false,website:core.safeLink(t['contact:website']||t.website),sourceUrl:'https://www.openstreetmap.org/'+e.type+'/'+e.id,fetchedAt:now};
  }).filter(Boolean);
  return {items:items.slice(0,300),partial:json.elements.length>=301,fetchedAt:now};
 }
 function normalizeRoute(json,origin,item,transport){
  const r=json?.routes?.[0];if(json?.code!=='Ok'||!positive(r?.duration)||!positive(r?.distance))return null;
  // Reject large snaps: these would silently route to a different departure/destination.
  if(!Array.isArray(json.waypoints)||json.waypoints.length!==2||json.waypoints.some(p=>!positive(p.distance)||p.distance>150))return null;
  return {originLat:origin.lat,originLon:origin.lon,transport,minutes:r.duration/60,distanceKm:r.distance/1000,fetchedAt:new Date(fetchedTimes.get(json)||Date.now()).toISOString()};
 }
 async function geocode(query,signal){const q=text(query);if(q.length<2)throw Error('Bitte mindestens zwei Zeichen eingeben.');const url=new URL(config.geocoding);url.search=new URLSearchParams({q,limit:'5',lang:'de'});return normalizePlaces(await request(url.href,{},signal));}
 async function restaurants(origin,radius,signal,onProgress=()=>{}){
  if(!core.validPoint(origin)||!Number.isFinite(radius)||radius<1||radius>30)throw Error('Ungültiger Suchbereich.');
  // "tags" omits node coordinates. "body center" includes both node coordinates and way/relation centers.
  const query='[out:json][timeout:25][maxsize:16777216];nwr["amenity"~"^(restaurant|fast_food|cafe)$"]["name"](around:'+Math.round(radius*1000)+','+origin.lat+','+origin.lon+');out body center 301;';
  const region=config.regionalRestaurants;
  const regional=region&&origin.lat>=region.south&&origin.lat<=region.north&&origin.lon>=region.west&&origin.lon<=region.east;
  const endpoints=[...new Set((regional?[region.url,config.restaurants]:[config.restaurants,config.restaurantFallback]).filter(Boolean))].slice(0,2);
  const failures=[];
  for(let i=0;i<endpoints.length;i++){
   if(signal?.aborted)throw new DOMException('Abgebrochen','AbortError');
   const endpoint=endpoints[i],provider=new URL(endpoint).hostname;
   try{
    const json=await request(endpoint,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({data:query}).toString()},signal);
    if(signal?.aborted)throw new DOMException('Abgebrochen','AbortError');
    return {...normalizeRestaurants(json),provider};
   }catch(error){
    if(error.name==='AbortError'||signal?.aborted)throw error;
    failures.push(provider+': '+error.message);
    const temporary=[502,503,504].includes(error.status)||['network','timeout'].includes(error.kind);
    if(!temporary)throw error; // Never evade rate limiting or an access/query rejection.
    if(i===endpoints.length-1)throw Error('Restaurants konnten nicht geladen werden. '+failures.join(' ')+' Bitte später erneut versuchen.');
    onProgress(provider+' ist vorübergehend nicht erreichbar. Zweiter Versuch über '+new URL(endpoints[i+1]).hostname+' …');
   }
  }
 }
 async function route(origin,item,transport,signal){
  if(!core.validPoint(origin)||!core.validPoint(item)||!['driving','walking'].includes(transport))throw Error('Ungültige Route.');
  const url=config[transport]+origin.lon+','+origin.lat+';'+item.lon+','+item.lat+'?overview=false&steps=false&alternatives=false';
  return normalizeRoute(await request(url,{},signal),origin,item,transport);
 }
 globalThis.SPELive=Object.freeze({geocode,restaurants,route,normalizePlaces,normalizeRestaurants,normalizeRoute});
})();
