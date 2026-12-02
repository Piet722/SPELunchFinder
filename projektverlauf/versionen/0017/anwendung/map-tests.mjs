import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
export async function runMapTests(){
 const checks=[],check=async(name,fn)=>{await fn();checks.push(name);};
 const script=await readFile(new URL('map.js',import.meta.url),'utf8');
 function setup(protocol='https:'){
  const elements=new Map(),assets=[],timers=new Map();let sequence=0,markers=[],tiles={},mapCreated=0;
  function element(tag){return {tag,dataset:{},children:[],events:{},append(...nodes){this.children.push(...nodes);},addEventListener(k,fn){this.events[k]=fn;},remove(){this.removed=true;},setAttribute(){},focus(){},scrollIntoView(){}};}
  for(const id of ['map-panel','restaurant-map','map-status'])elements.set(id,element('div'));
  const document={getElementById:id=>elements.get(id)||assets.find(a=>a.id===id&&!a.removed),createElement:element,head:{append(asset){assets.push(asset);}}};
  const chain=()=>({addTo(){return this;},bindTooltip(){return this;},bindPopup(p){this.popup=p;return this;}});
  const leaflet={map(){mapCreated++;return {setView(){return this;},invalidateSize(){},fitBounds(){},remove(){}};},layerGroup(){return {...chain(),clearLayers(){markers=[];}};},circleMarker:chain,divIcon:x=>x,marker(p,options){const marker={...chain(),point:p,options};markers.push(marker);return marker;},tileLayer(){return {...chain(),on(k,fn){tiles[k]=fn;return this;}};}};
  const context=vm.createContext({document,location:{protocol},setTimeout(fn,ms){timers.set(++sequence,{fn,ms});return sequence;},clearTimeout:id=>timers.delete(id),SPECore:{validPoint:p=>!!p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180},matchMedia:()=>({matches:false})});vm.runInContext(script,context);
  return {context,elements,assets,timers,leaflet,get markers(){return markers;},get tiles(){return tiles;},get created(){return mapCreated;},flush(){for(const [id,t] of timers)if(t.ms===120){timers.delete(id);t.fn();}},async open(){elements.get('map-panel').open=true;return elements.get('map-panel').events.toggle();},async load(){const promise=this.open();context.L=leaflet;assets.find(a=>a.tag==='link'&&!a.removed).onload();assets.find(a=>a.tag==='script'&&!a.removed).onload();await promise;}};
 }
 const origin={lat:53.55,lon:10},items=[{id:'one',name:'Test <b>name</b>',lat:53.551,lon:10.001,isDemo:false,price:null}];const s=setup();
 await check('Map makes no network requests before explicit opening',()=>{s.context.SPEMap.update(items,origin,'live');assert.equal(s.assets.length,0);assert.equal(s.created,0);});
 await check('Map waits for both style and script, then renders only supplied valid IDs',async()=>{await s.load();assert.equal(s.created,1);assert.equal(s.markers.length,1);assert.equal(s.markers[0].popup.children[0].textContent,'Test <b>name</b>');assert.ok(s.elements.get('map-status').textContent.includes('1 passende Restaurants'));});
 await check('Empty filtered results remove all restaurant markers and keep origin separate',()=>{s.context.SPEMap.update([],origin,'live');s.flush();assert.equal(s.markers.length,0);assert.ok(s.elements.get('map-status').textContent.startsWith('0 passende'));});
 await check('Tile failure remains visible after a filter redraw',()=>{s.tiles.tileerror();s.context.SPEMap.update(items,origin,'live');s.flush();assert.ok(s.elements.get('map-status').textContent.includes('Straßenkarte derzeit nicht erreichbar'));});
 await check('Failed stylesheet load is recoverable without a broken map or orphan styles',async()=>{const failed=setup();const pending=failed.open();failed.assets.find(a=>a.tag==='link').onerror();await pending;assert.equal(failed.created,0);assert.ok(failed.assets.every(a=>a.removed));assert.ok(failed.elements.get('map-status').textContent.includes('erneuten Versuch'));await failed.load();assert.equal(failed.created,1);assert.equal(failed.assets.filter(a=>a.tag==='link'&&!a.removed).length,1);});
 await check('Direct file map avoids OSM street tile requests and labels this limitation',async()=>{const direct=setup('file:');direct.context.SPEMap.update(items,origin,'live');await direct.load();assert.equal(Object.keys(direct.tiles).length,0);assert.ok(direct.elements.get('map-status').textContent.includes('Positionskarte ohne Straßen'));});
 return checks;
}
