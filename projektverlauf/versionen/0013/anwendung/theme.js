/* Darstellung früh anwenden, damit eine gespeicherte dunkle Ansicht nicht hell aufblitzt. */
(() => {
  'use strict';
  const KEY='spe-lunchfinder:theme:v1';
  const root=document.documentElement;
  const valid=value=>value==='light'||value==='dark';
  let preference=null;
  try { const saved=localStorage.getItem(KEY);if(valid(saved))preference=saved; } catch {}
  const system=typeof window.matchMedia==='function'?window.matchMedia('(prefers-color-scheme: dark)'):null;
  const effective=()=>preference||(system?.matches?'dark':'light');
  let bound=false;
  function apply(){
    const theme=effective();
    root.dataset.theme=theme;root.style.colorScheme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#14201d':'#f7f6f0');
    document.querySelectorAll('[data-theme-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeChoice===theme)));
  }
  function choose(theme){
    if(!valid(theme))return;
    preference=theme;apply();
    try{localStorage.setItem(KEY,theme);}catch{/* Auswahl bleibt für diese Sitzung aktiv. */}
  }
  function bind(){
    if(bound)return;bound=true;
    document.querySelectorAll('[data-theme-choice]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.themeChoice)));
    apply();
  }
  apply();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
  system?.addEventListener?.('change',()=>{if(preference===null)apply();});
  window.addEventListener('storage',event=>{if(event.key!==KEY&&event.key!==null)return;preference=valid(event.newValue)?event.newValue:null;apply();});
})();
