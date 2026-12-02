import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
export async function runFailoverTests(){
 const scripts=await Promise.all(['domain.js','config.js','live.js'].map(f=>readFile(new URL(f,import.meta.url),'utf8')));
 const checks=[],check=async(name,fn)=>{await fn();checks.push(name);};
 const origin={lat:53.5503,lon:10.0007};
 const elements=[{type:'node',id:1,lat:53.55,lon:10,tags:{name:'Fixture',amenity:'restaurant'}},{type:'way',id:2,center:{lat:53.551,lon:10.001},tags:{name:'Fixture 2',amenity:'cafe'}}];
 function setup(replies){
  const calls=[],progress=[];
  const ctx=vm.createContext({URL,URLSearchParams,AbortController,DOMException:class extends Error{constructor(m,n){super(m);this.name=n;}},setTimeout(fn,ms){if(ms<2000)queueMicrotask(fn);return 1;},clearTimeout(){}});
  scripts.forEach(s=>vm.runInContext(s,ctx));
  ctx.fetch=async(url,options)=>{calls.push({url,options});const r=replies.shift();if(r==='network')throw vm.runInContext('new TypeError("network")',ctx);if(r==='timeout'){const e=Error('timeout');e.name='AbortError';throw e;}if(typeof r==='function')return r();if(r===undefined)throw Error('Unexpected extra request');return {ok:r===200||typeof r==='object',status:typeof r==='number'?r:200,json:async()=>typeof r==='object'?r:{elements}};};
  return {ctx,calls,progress,search:(point=origin,signal)=>ctx.SPELive.restaurants(point,5,signal,m=>progress.push(m))};
 }
 await check('Restaurant query includes node coordinates and way centers, with original bounds and no fallback on success',async()=>{const t=setup([200]);const r=await t.search();assert.equal(r.items.length,2);assert.equal(r.provider,'ovp.dresel.systems');assert.equal(t.calls.length,1);const q=new URLSearchParams(t.calls[0].options.body).get('data');assert.match(q,/out body center 301;/);assert.match(q,/around:5000,53.5503,10.0007/);assert.equal(t.calls[0].options.method,'POST');});
 await check('HTTP 502, 503 and 504 each trigger exactly one fallback with the identical query',async()=>{for(const status of [502,503,504]){const t=setup([status,200]);const r=await t.search();assert.equal(r.items.length,2);assert.equal(r.provider,'overpass.private.coffee');assert.equal(t.calls.length,2);assert.equal(t.calls[0].options.body,t.calls[1].options.body);assert.equal(t.progress.length,1);}});
 await check('Both unavailable providers stop after two requests and report both failures',async()=>{const t=setup([502,503]);await assert.rejects(t.search(),/ovp.dresel.systems.*HTTP 502.*overpass.private.coffee.*HTTP 503/);assert.equal(t.calls.length,2);});
 await check('Rate, access and query rejections never trigger fallback',async()=>{for(const status of [429,403,400,406]){const t=setup([status,200]);await assert.rejects(t.search());assert.equal(t.calls.length,1);assert.equal(t.progress.length,0);}});
 await check('Empty or invalid successful answers never trigger fallback or invented records',async()=>{const t=setup([{elements:[]}]);assert.equal((await t.search()).items.length,0);assert.equal(t.calls.length,1);for(const body of [{},{elements:[],remark:'runtime error'}]){const x=setup([body,200]);await assert.rejects(x.search());assert.equal(x.calls.length,1);}});
 await check('Network failure and timeout permit only the bounded fallback',async()=>{for(const failure of ['network','timeout']){const t=setup([failure,200]);assert.equal((await t.search()).items.length,2);assert.equal(t.calls.length,2);}});
 await check('User cancellation prevents fallback even if the first request reports an HTTP failure',async()=>{const ac=new AbortController();const t=setup([()=>{ac.abort();return {ok:false,status:502};},200]);await assert.rejects(t.search(origin,ac.signal),{name:'AbortError'});assert.equal(t.calls.length,1);});
 await check('Origins outside the configured region use worldwide services and never a Europe-only endpoint',async()=>{for(const p of [{lat:40.7,lon:-74},{lat:35.7,lon:139.7},{lat:46.9,lon:10},{lat:53,lon:16.1}]){const t=setup([502,200]);const r=await t.search(p);assert.equal(t.calls[0].url,'https://overpass.private.coffee/api/interpreter');assert.equal(r.provider,'overpass-api.de');}});
 await check('Repeated successful fallback searches reuse responses without another secondary network request',async()=>{const t=setup([502,200,502]);await t.search();await t.search();assert.equal(t.calls.filter(x=>x.url.includes('private.coffee')).length,1);});
 return checks;
}
