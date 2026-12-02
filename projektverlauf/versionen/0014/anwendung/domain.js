/* Reine Datenlogik; im Browser und in Node ohne Abhängigkeiten verwendbar. */
(() => {
  'use strict';
  const radians = n => n * Math.PI / 180;
  const validPrice = price => !!price && Number.isFinite(price.from) && Number.isFinite(price.to) && price.from>=0 && price.to>=price.from;
  const validRating = rating => !!rating && Number.isFinite(rating.value) && rating.value>=0 && rating.value<=5 && Number.isInteger(rating.count) && rating.count>0;
  function validPoint(point) { return !!point && Number.isFinite(point.lat) && Number.isFinite(point.lon) && Math.abs(point.lat)<=90 && Math.abs(point.lon)<=180; }
  function distanceKm(a,b) {
    if(!validPoint(a)||!validPoint(b))return null;
    const dLat=radians(b.lat-a.lat),dLon=radians(b.lon-a.lon);
    const h=Math.sin(dLat/2)**2+Math.cos(radians(a.lat))*Math.cos(radians(b.lat))*Math.sin(dLon/2)**2;
    return 6371*2*Math.atan2(Math.sqrt(Math.min(1,h)),Math.sqrt(Math.max(0,1-h)));
  }
  function enrich(items,origin,notes,transport='driving') {
    return items.map(item=>{
      const local=notes[item.id];
      const sources=[...new Set([...item.sources,...(local&&item.isDemo?['spe']:[])])];
      const durations=transport==='walking'?item.demoWalkingMinutes:item.demoMinutes;
      const duration=item.isDemo&&origin?.kind==='demo'&&Number.isFinite(durations?.[origin.id])&&durations[origin.id]>=0?durations[origin.id]:null;
      const route=!item.isDemo&&item.route?.originLat===origin?.lat&&item.route?.originLon===origin?.lon&&item.route?.transport===transport&&Number.isFinite(item.route?.minutes)&&item.route.minutes>=0?item.route:null;
      return {...item,price:validPrice(item.price)?item.price:null,rating:validRating(item.rating)?item.rating:null,sources,distance:distanceKm(origin,item),minutes:route?route.minutes:duration,routeDistance:route&&Number.isFinite(route.distanceKm)?route.distanceKm:null,timeKind:route?'route':duration!==null?'demo':null,localNote:local||null};
    });
  }
  function normalizeFood(value){return String(value).toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();}
  function dietaryOptions(item) {
    if (!item.isDemo) return item.diets || [];
    return ['vegetarian','vegan'].filter(diet=>item.tags?.includes(diet) || (diet==='vegetarian' && item.tags?.includes('vegan')));
  }
  function filterRestaurants(items,filters) {
    const food=String(filters.food||'').trim();
    const terms=normalizeFood(food).split(' ').filter(Boolean);
    return items.filter(item=>{
      if(!item.sources.some(s=>filters.sources.includes(s)))return false;
      const value=filters.unit==='minutes'?item.minutes:item.distance;
      if(value===null||!Number.isFinite(value)||value<0||value>filters.limit)return false;
      if(filters.cuisine!=='all'&&!item.tags.includes(filters.cuisine))return false;
      if(filters.diets?.length && !filters.diets.every(diet=>dietaryOptions(item).includes(diet)))return false;
      if(filters.budget>0&&(!validPrice(item.price)||item.price.to>filters.budget))return false;
      if(filters.rating>0&&(!validRating(item.rating)||item.rating.value<filters.rating))return false;
      if(filters.mine&&!item.localNote)return false;
      if(filters.service&&filters.service!=='all'&&!item.service?.includes(filters.service))return false;
      if(filters.table&&filters.table!=='all'&&item.reservation?.mode!==filters.table)return false;
      if(food&&!terms.length)return false;
      if(terms.length||(filters.hearty&&filters.hearty!=='all')){
        const dishes=item.dishes||[];
        if(!dishes.some(dish=>terms.every(term=>normalizeFood(dish.name).includes(term))&&(filters.hearty==='yes'?dish.hearty===true:filters.hearty==='no'?dish.hearty===false:true)))return false;
      }
      return true;
    });
  }
  function sortRestaurants(items,key) {
    const value=item=>key==='rating'?(validRating(item.rating)?-item.rating.value:Infinity):key==='price'?(validPrice(item.price)?item.price.to:Infinity):key==='minutes'?(Number.isFinite(item.minutes)&&item.minutes>=0?item.minutes:Infinity):(Number.isFinite(item.distance)&&item.distance>=0?item.distance:Infinity);
    return [...items].sort((a,b)=>{const x=value(a),y=value(b);if(x!==y)return x<y?-1:1;if(key==='rating'&&(a.rating?.count||0)!==(b.rating?.count||0))return (b.rating?.count||0)-(a.rating?.count||0);return a.name.localeCompare(b.name,'de');});
  }
  function safeLink(value){try{const url=new URL(value);return url.protocol==='https:'?url.href:null;}catch{return null;}}
  function actionsFor(item,origin,transport='driving'){
    if(item.isDemo)return {route:null,phone:null,reserve:null};
    let route=null;
    if(validPoint(item)){const url=new URL('https://www.google.com/maps/dir/');url.searchParams.set('api','1');url.searchParams.set('destination',item.lat+','+item.lon);url.searchParams.set('travelmode',transport==='walking'?'walking':'driving');if(validPoint(origin))url.searchParams.set('origin',origin.lat+','+origin.lon);route=url.href;}
    const raw=item.reservation?.phone;const clean=typeof raw==='string'?raw.replace(/[\s()-]/g,''):'';
    const phone=/^\+?[0-9]{5,16}$/.test(clean)?'tel:'+clean:null;
    const reserve=safeLink(item.reservation?.url)||(item.reservation?.mode==='phone'?phone:null);
    return {route,phone,reserve};
  }
  function normalizeNotes(raw,validIds){
    const result=Object.create(null);if(!raw||typeof raw!=='object'||Array.isArray(raw))return result;
    for(const id of validIds){const note=raw[id];if(!note||typeof note.text!=='string'||!note.text.trim())continue;result[id]={text:note.text.trim().slice(0,240),author:typeof note.author==='string'?note.author.trim().slice(0,40)||'Ich':'Ich'};}
    return result;
  }
  globalThis.SPECore=Object.freeze({distanceKm,enrich,dietaryOptions,filterRestaurants,sortRestaurants,actionsFor,safeLink,normalizeNotes,validPoint});
})();
