import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handleRequest} from './server.mjs';
const DOMException=class extends Error {constructor(message,name){super(message);this.name=name;}};

export async function runLiveTests(){
 const checks=[];const check=async(name,fn)=>{await fn();checks.push(name);};
 const scripts=Object.fromEntries(await Promise.all(['domain.js','data.js','config.js','live.js','app.js','live-ui.js','map.js'].map(async f=>[f,await readFile(new URL(f,import.meta.url),'utf8')])));
 const ctx=vm.createContext({URL,URLSearchParams,AbortController,DOMException,setTimeout,clearTimeout});
 for(const f of ['domain.js','data.js','config.js','live.js'])vm.runInContext(scripts[f],ctx);
 const c=ctx.SPECore,l=ctx.SPELive,origin={lat:53.55,lon:10,kind:'address',label:'Testort'};
 const element={type:'node',id:123,lat:53.551,lon:10.001,tags:{name:'Testrestaurant <img src=x>',amenity:'fast_food',cuisine:'burger','contact:phone':'+49 40 123456','contact:website':'https://example.com',indoor_seating:'yes'}};
 const item=l.normalizeRestaurants({elements:[element]}).items[0];
 const base={sources:['internet'],unit:'km',limit:5,cuisine:'all',budget:0,rating:0};
 await check('OSM records preserve provenance and never manufacture prices, ratings, dishes or seats',()=>{
  assert.equal(item.isDemo,false);assert.equal(item.price,null);assert.equal(item.rating,null);assert.equal(item.dishes.length,0);assert.equal(item.sourceUrl,'https://www.openstreetmap.org/node/123');assert.equal(item.reservation.mode,'unknown');assert.deepEqual(Array.from(item.service),['quick','sitdown']);
  const unknown=l.normalizeRestaurants({elements:[{...element,tags:{name:'Test',amenity:'restaurant'}}]}).items[0];assert.equal(unknown.service.length,0);assert.equal(unknown.reservation.mode,'unknown');
 });
 await check('Malformed, duplicate and nameless OSM records are rejected',()=>{assert.equal(l.normalizeRestaurants({elements:[element,element,{...element,id:124,lat:100},{...element,id:125,tags:{amenity:'restaurant'}}]}).items.length,1);assert.throws(()=>l.normalizeRestaurants({}));});
 await check('Overpass truncation is disclosed',()=>assert.equal(l.normalizeRestaurants({elements:Array(301).fill(element)}).partial,true));
 await check('Cuisine tags do not establish an exact dish or a hearty classification',()=>{const enriched=c.enrich([item],origin,{});for(const f of [{food:'burger'},{hearty:'yes'},{budget:15},{rating:4},{table:'phone'}])assert.equal(c.filterRestaurants(enriched,{...base,...f}).length,0);assert.equal(c.filterRestaurants(enriched,{...base,cuisine:'burger',service:'quick'}).length,1);});
 await check('Diet filters combine with cuisine and require positive evidence for each selection',()=>{
  const withTags=(id,tags)=>({...element,id,tags:{...element.tags,...tags}});
  const inputs=[
   withTags(201,{'diet:gluten_free':'yes','diet:lactose_free':'only','diet:vegan':'yes'}),
   withTags(202,{'diet:gluten_free':'yes','diet:lactose_free':'limited',cuisine:'vegan'}),
   withTags(203,{'diet:gluten_free':'no','diet:vegetarian':'no','diet:vegan':'only',cuisine:'vegan'}),
   withTags(204,{'diet:vegan':'no',cuisine:'vegetarian; vegan'}),
   withTags(205,{}),
  ];
  const meals=c.enrich(l.normalizeRestaurants({elements:inputs}).items,origin,{});
  const filter=(diets,cuisine='all')=>Array.from(c.filterRestaurants(meals,{...base,diets,cuisine}),meal=>meal.id);
  assert.deepEqual(filter(['gluten_free']),['osm-node-201','osm-node-202']);
  assert.deepEqual(filter(['gluten_free','lactose_free'],'burger'),['osm-node-201']);
  assert.deepEqual(filter(['gluten_free','lactose_free'],'italian'),[]);
  assert.deepEqual(filter(['vegan']),['osm-node-201','osm-node-202']);
  assert.deepEqual(filter(['vegetarian']),['osm-node-201','osm-node-202','osm-node-204']);
 });
 await check('A personal real-restaurant note never becomes a verified SPE source',()=>{const enriched=c.enrich([item],origin,{[item.id]:{text:'Mein Tipp',author:'Ich'}});assert.equal(enriched[0].sources.includes('spe'),false);assert.equal(c.filterRestaurants(enriched,{...base,mine:true}).length,1);});
 await check('Unknown and malformed prices/ratings cannot pass hard filters or sort first',()=>{
  for(const price of [{from:10},{from:10,to:NaN},{from:30,to:10},{from:-1,to:10}])assert.equal(c.filterRestaurants([{...item,distance:1,price}],{...base,budget:25}).length,0);
  for(const rating of [{value:NaN,count:5},{value:4.7},{value:9,count:5}])assert.equal(c.filterRestaurants([{...item,distance:1,rating}],{...base,rating:4}).length,0);
  assert.equal(c.filterRestaurants([{...item,distance:1}],{...base,food:'!!!'}).length,0);
 });
 await check('Photon returns a choice of valid addresses without inventing a match',()=>{
  const places=l.normalizePlaces({features:[{properties:{name:'A',city:'B',country:'C'},geometry:{coordinates:[10,53]}},{properties:{name:'Bad'},geometry:{coordinates:[190,53]}}]});assert.equal(places.length,1);assert.equal(places[0].label,'A · B · C');assert.equal(l.normalizePlaces({features:[]}).length,0);assert.throws(()=>l.normalizePlaces({}));
 });
 const routeResponse={code:'Ok',routes:[{duration:900.1,distance:2400}],waypoints:[{distance:2},{distance:4}]};
 const route=l.normalizeRoute(routeResponse,origin,item,'walking');
 await check('OSRM durations and distances retain units and reject invalid routes or distant snapping',()=>{
  assert.equal(route.minutes,900.1/60);assert.equal(route.distanceKm,2.4);assert.equal(l.normalizeRoute({code:'NoRoute'},origin,item,'walking'),null);assert.equal(l.normalizeRoute({...routeResponse,waypoints:[{distance:151},{distance:0}]},origin,item,'walking'),null);assert.equal(l.normalizeRoute({...routeResponse,routes:[{duration:null,distance:1}]},origin,item,'walking'),null);
 });
 await check('Route belongs to its exact origin and transport; unrounded duration enforces limit',()=>{
  const routed={...item,route};const walking=c.enrich([routed],origin,{},'walking');assert.equal(walking[0].timeKind,'route');assert.equal(c.filterRestaurants(walking,{...base,unit:'minutes',limit:15}).length,0);assert.equal(c.enrich([routed],origin,{},'driving')[0].minutes,null);assert.equal(c.enrich([routed],{...origin,lat:53.6},{},'walking')[0].minutes,null);
 });
 await check('Real phone alone permits calling, not an unverified reservation',()=>{const links=c.actionsFor(item,origin,'walking');assert.equal(links.phone,'tel:+4940123456');assert.equal(links.reserve,null);assert.equal(new URL(links.route).searchParams.get('travelmode'),'walking');});
 // Provider requests use mocked network responses, never real restaurant claims.
 let requests=[],response={features:[]},status=200;const waits=[];
 ctx.fetch=async(url,options)=>{requests.push({url,options});return {ok:status===200,status,json:async()=>response};};
 ctx.setTimeout=(fn,ms)=>{if(ms<2000){waits.push(ms);queueMicrotask(fn);}return 1;};ctx.clearTimeout=()=>{};
 await check('Geocoding is encoded, cached and has no autocomplete side effects',async()=>{await l.geocode('A & B');await l.geocode('A & B');assert.equal(requests.length,1);assert.equal(new URL(requests[0].url).searchParams.get('q'),'A & B');assert.equal(requests[0].options.credentials,'omit');});
 await check('Restaurant request is bounded, numeric and cannot contain injected query text',async()=>{response={elements:[]};await l.restaurants(origin,5);assert.ok(requests.at(-1).options.body.includes('around%3A5000'));await assert.rejects(()=>l.restaurants({...origin,lat:'53;out;'},5));assert.ok(waits.length>0);});
 await check('Routing sends the selected profile and never requests speed-based fallback',async()=>{response=routeResponse;await l.route(origin,item,'walking');assert.ok(requests.at(-1).url.includes('/routed-foot/'));assert.ok(!requests.at(-1).url.includes('fallback'));});
 await check('Provider failure and aborted requests do not create replacement data',async()=>{status=429;await assert.rejects(()=>l.geocode('unique query'),/begrenzt gerade Anfragen/);const ac=new AbortController();ac.abort();await assert.rejects(()=>l.geocode('aborted query',ac.signal),{name:'AbortError'});status=200;response={elements:[],remark:'runtime error'};await assert.rejects(()=>l.restaurants(origin,4),/nicht vollständig/);});

 // Exercise all real app and live UI handlers together with a small DOM adapter.
 const elements=new Map();function el(id){if(!elements.has(id))elements.set(id,{id,value:'',checked:false,hidden:false,disabled:false,dataset:{},attrs:{},events:{},children:[],classList:{toggle(){}},addEventListener(k,fn){(this.events[k]??=[]).push(fn);},setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];},querySelector(){return el(id+'-option');},append(...nodes){this.children.push(...nodes);},replaceChildren(...nodes){this.children=nodes;},showModal(){this.open=true;},close(){this.open=false;}});return elements.get(id);}
 const units=['km','minutes'].map(unit=>Object.assign(el('unit-'+unit),{dataset:{unit}})),modes=['live','demo'].map(mode=>Object.assign(el('mode-'+mode),{dataset:{mode}})),cuisines=['all','italian','burger','asian','regional'].map(cuisine=>Object.assign(el('cuisine-'+cuisine),{dataset:{cuisine}}));
 const diets=['gluten_free','vegetarian','vegan','lactose_free'].map(diet=>Object.assign(el('diet-'+diet),{dataset:{diet}}));
 const storage=new Map([['spe-lunchfinder:notes:v1',JSON.stringify({piazza:{text:'Vorhanden',author:'Alt'}})]]);let snapshot,gps,seq=0,liveCalls=0,placesResponse=[{...origin,id:'address-0'}],restaurantProvider=async()=>({items:[structuredClone(item)],partial:false,provider:'fixture.invalid'});
 const ctx2=vm.createContext({URL,AbortController,DOMException,setTimeout(){return 1;},clearTimeout(){},navigator:{geolocation:{getCurrentPosition(fn){gps=fn;}}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{getElementById:el,body:{classList:{toggle(){}}},createElement:tag=>el(tag+'-'+seq++),querySelectorAll:s=>s==='[data-unit]'?units:s==='[data-mode]'?modes:s==='[data-cuisine]'?cuisines:s==='[data-diet]'?diets:[]},SPEMap:{update(items,point,mode){snapshot={items:Array.from(items),point,mode};}},SPELive:{geocode:async()=>placesResponse,restaurants:async(...args)=>{liveCalls++;return restaurantProvider(...args);},route:async()=>route}});
 for(const f of ['domain.js','data.js','app.js','live-ui.js'])vm.runInContext(scripts[f],ctx2);
 async function fire(id,event,value,extra={}){if(value!==undefined)el(id).value=value;for(const fn of el(id).events[event]||[])await fn({preventDefault(){},...extra});}
 await check('Live mode starts without external requests or mixed example restaurants',()=>{assert.equal(ctx2.SPEApp.getState().mode,'live');assert.equal(liveCalls,0);assert.equal(snapshot.items.length,0);assert.equal(el('demo-banner').hidden,true);});
 await check('Loaded real records render safely with sources, unknowns, active contacts and identical map IDs',async()=>{await fire('location-form','submit');assert.equal(snapshot.items.length,1);assert.ok(el('restaurant-list').innerHTML.includes('&lt;img src=x&gt;'));assert.ok(!el('restaurant-list').innerHTML.includes('<img src=x>'));assert.ok(el('restaurant-list').innerHTML.includes('Quelle: OpenStreetMap'));assert.ok(el('restaurant-list').innerHTML.includes('Preis unbekannt'));assert.ok(!el('restaurant-list').innerHTML.includes('Beispieldaten · Kontakt'));});
 await check('Budget and source filters are never relaxed during real searches',async()=>{await fire('budget','change','15');await fire('location-form','submit');assert.equal(snapshot.items.length,0);assert.equal(el('budget').value,'15');await fire('budget','change','0');el('source-internet').checked=false;await fire('source-internet','change');assert.equal(snapshot.items.length,0);el('source-internet').checked=true;await fire('source-internet','change');});
 await check('Nutrition choices persist during search and keep map, list and route candidates aligned',async()=>{
  const withDiets=l.normalizeRestaurants({elements:[{...element,id:456,tags:{...element.tags,'diet:gluten_free':'yes','diet:vegan':'only'}}]}).items[0];
  restaurantProvider=async()=>({items:[structuredClone(item),structuredClone(withDiets)],partial:false});
  el('diet-gluten_free').checked=true;
  await fire('diet-gluten_free','change');
  await fire('location-form','submit');
  assert.deepEqual(snapshot.items.map(restaurant=>restaurant.id),[withDiets.id]);
  assert.deepEqual(Array.from(ctx2.SPEApp.routeCandidates(),restaurant=>restaurant.id),[withDiets.id]);
  assert.ok(el('restaurant-list').innerHTML.includes('Zöliakie'));
  assert.ok(!el('restaurant-list').innerHTML.includes('name-'+item.id+'"'));
  el('diet-lactose_free').checked=true;
  await fire('diet-lactose_free','change');
  assert.equal(snapshot.items.length,0);
  assert.equal(ctx2.SPEApp.routeCandidates().length,0);
  assert.ok(el('restaurant-list').innerHTML.includes('Im geladenen Bestand fehlen möglicherweise Angaben'));
  assert.equal(el('active-diets').textContent,'Glutenfrei · Laktosefrei');
  await fire('reset-filters','click');
  assert.equal(el('diet-gluten_free').checked,false);
  assert.equal(el('diet-lactose_free').checked,false);
  assert.equal(el('active-diets').hidden,true);
  assert.equal(snapshot.items.length,2);
  restaurantProvider=async()=>({items:[structuredClone(item)],partial:false,provider:'fixture.invalid'});
  await fire('location-form','submit');
 });
 await check('Real notes preserve existing demo notes, escape text and stay local',async()=>{await fire('add-tip','click');el('note-author').value='Test';el('note-text').value='<script>bad</script>';await fire('note-form','submit');assert.equal(JSON.parse(storage.get('spe-lunchfinder:notes:v1')).piazza.text,'Vorhanden');assert.ok(storage.get('spe-lunchfinder:live-notes:v1').includes('bad'));assert.ok(el('restaurant-list').innerHTML.includes('&lt;script&gt;bad&lt;/script&gt;'));assert.equal(snapshot.items[0].sources.includes('spe'),false);});
 await check('A unique address immediately loads restaurant results',async()=>{el('location-input').value='Testort';await fire('location-form','submit');assert.equal(ctx2.SPEApp.getState().origin.kind,'address',el('live-status').textContent);assert.equal(snapshot.items.length,1);assert.equal(el('address-choices').children.length,0);});
 await check('Ambiguous addresses wait for selection before loading at the selected origin',async()=>{const previous=ctx2.SPEApp.getState().origin,calls=liveCalls;placesResponse=[{...origin,id:'address-1',label:'Erster Ort'},{...origin,id:'address-2',label:'Zweiter Ort'}];el('location-input').value='Mehrdeutiger Ort';await fire('location-form','submit');assert.equal(ctx2.SPEApp.getState().origin,previous);assert.equal(liveCalls,calls);const button=el('address-choices').children[1];await fire(button.id,'click');assert.equal(ctx2.SPEApp.getState().origin.label,'Zweiter Ort');assert.equal(liveCalls,calls+1);assert.equal(snapshot.items.length,1);});
 await check('Route results bind to origin and transport, keep strict time filtering and show computed labels',async()=>{await fire('location-form','submit');await fire('transport','change','walking');await fire('load-routes','click');await fire('unit-minutes','click');assert.equal(snapshot.items.length,0);await fire('radius','input','16');assert.equal(snapshot.items.length,1);assert.ok(el('restaurant-list').innerHTML.includes('Berechnete Gehzeit'));assert.ok(el('restaurant-list').innerHTML.includes('2,4 km Wegstrecke'));await fire('transport','change','driving');assert.equal(snapshot.items.length,0);assert.equal(el('radius-value').textContent,'16 Min.');});
 await check('Stale network results cannot overwrite a newer location',async()=>{let finish;restaurantProvider=()=>new Promise(r=>finish=r);const pending=fire('location-form','submit');await Promise.resolve();ctx2.SPEApp.changeOrigin({...origin,lat:54});finish({items:[item],partial:false,provider:'fixture.invalid'});await pending;assert.equal(snapshot.items.length,0);restaurantProvider=async()=>({items:[item],partial:false,provider:'fixture.invalid'});});
 await check('Switching to examples preserves original data and notes independently',async()=>{await fire('mode-demo','click');await fire('restore-location','click');await fire('reset-filters','click');assert.equal(snapshot.items.length,6);assert.ok(el('restaurant-list').innerHTML.includes('Vorhanden'));assert.equal(el('demo-banner').hidden,false);assert.equal(ctx2.SPEApp.getState().mode,'demo');});
 await check('Every runtime file is served, and private or unsupported requests are rejected',async()=>{
  for(const url of ['/','/config.js','/live.js','/live-ui.js','/map.js']){let code,body,headers;await handleRequest({method:'GET',url},{writeHead(c,h){code=c;headers=h;},end(b){body=b;}});assert.equal(code,200,url);assert.ok(body.length>0);assert.equal(headers['X-Content-Type-Options'],'nosniff');}
  for(const [method,url,expected] of [['GET','/AGENTS.md',404],['POST','/',405],['GET','/../package.json',404]]){let code;await handleRequest({method,url},{writeHead(c){code=c;},end(){}});assert.equal(code,expected);}
 });
 return checks;
}
