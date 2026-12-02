import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
export async function runThemeTests(){
 const source=await readFile(new URL('theme.js',import.meta.url),'utf8');
 const key='spe-lunchfinder:theme:v1',checks=[];
 const check=(name,fn)=>{fn();checks.push(name);};
 function launch({saved=null,dark=false,blocked=false,loading=false,media=true}={}){
  const storage=new Map([['spe-lunchfinder:notes:v1','existing note']]);if(saved!==null)storage.set(key,saved);
  const root={dataset:{},style:{}},meta={},events={},docEvents={};
  const buttons=['light','dark'].map(mode=>({dataset:{themeChoice:mode},attrs:{},events:{},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,v){this.events[k]=v;}}));
  const mql={matches:dark,addEventListener(k,fn){this.listener=fn;}};
  const doc={documentElement:root,readyState:loading?'loading':'complete',querySelector:()=>({setAttribute:(k,v)=>meta[k]=v}),querySelectorAll:()=>doc.readyState==='loading'?[]:buttons,addEventListener:(k,fn)=>docEvents[k]=fn};
  const win={addEventListener:(k,fn)=>events[k]=fn};if(media)win.matchMedia=()=>mql;
  vm.runInNewContext(source,{document:doc,window:win,localStorage:{getItem:k=>{if(blocked)throw Error('blocked');return storage.get(k)??null;},setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v);}}});
  return {root,meta,buttons,storage,changeSystem(value){mql.matches=value;mql.listener?.();},ready(){doc.readyState='complete';docEvents.DOMContentLoaded?.();},click(mode){buttons.find(b=>b.dataset.themeChoice===mode).events.click();},storageEvent(event){events.storage(event);}};
 }
 check('Theme applies system dark before DOM readiness',()=>{const t=launch({dark:true,loading:true});assert.equal(t.root.dataset.theme,'dark');assert.equal(t.root.style.colorScheme,'dark');assert.equal(t.meta.content,'#131d29');t.ready();assert.equal(t.buttons[1].attrs['aria-pressed'],'true');});
 check('Stored light overrides dark system',()=>{const t=launch({saved:'light',dark:true});assert.equal(t.root.dataset.theme,'light');assert.equal(t.meta.content,'#f7f4ed');assert.equal(t.buttons[0].attrs['aria-pressed'],'true');});
 check('Invalid preference follows system',()=>assert.equal(launch({saved:'invalid',dark:true}).root.dataset.theme,'dark'));
 check('Both theme controls persist and expose selected state',()=>{const t=launch();t.click('dark');assert.equal(t.storage.get(key),'dark');assert.equal(t.buttons[0].attrs['aria-pressed'],'false');assert.equal(t.buttons[1].attrs['aria-pressed'],'true');t.click('light');assert.equal(t.storage.get(key),'light');assert.equal(t.buttons[0].attrs['aria-pressed'],'true');assert.equal(t.buttons[1].attrs['aria-pressed'],'false');assert.equal(t.storage.get('spe-lunchfinder:notes:v1'),'existing note');});
 check('Saved choice survives a fresh page initialization',()=>{const t=launch();t.click('dark');assert.equal(launch({saved:t.storage.get(key)}).root.dataset.theme,'dark');});
 check('Manual theme ignores later system changes',()=>{const t=launch();t.click('light');t.changeSystem(true);assert.equal(t.root.dataset.theme,'light');});
 check('Without override theme follows system changes',()=>{const t=launch();t.changeSystem(true);assert.equal(t.root.dataset.theme,'dark');t.changeSystem(false);assert.equal(t.root.dataset.theme,'light');});
 check('Blocked storage preserves functional session selection',()=>{const t=launch({blocked:true});t.click('dark');assert.equal(t.root.dataset.theme,'dark');assert.equal(t.buttons[1].attrs['aria-pressed'],'true');t.changeSystem(false);assert.equal(t.root.dataset.theme,'dark');});
 check('Theme syncs storage updates and clear across tabs',()=>{const t=launch({saved:'light',dark:true});t.storageEvent({key:'unrelated',newValue:'dark'});assert.equal(t.root.dataset.theme,'light');t.storageEvent({key,newValue:'dark'});assert.equal(t.root.dataset.theme,'dark');t.storageEvent({key,newValue:'light'});assert.equal(t.root.dataset.theme,'light');t.storageEvent({key:null,newValue:null});assert.equal(t.root.dataset.theme,'dark');t.changeSystem(false);assert.equal(t.root.dataset.theme,'light');});
 check('Without matchMedia default is light and buttons work',()=>{const t=launch({media:false});assert.equal(t.root.dataset.theme,'light');t.click('dark');assert.equal(t.root.dataset.theme,'dark');});
 return checks;
}
