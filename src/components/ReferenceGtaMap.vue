<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue';
import { animate } from 'motion';
import { ArrowRight, Clock3, MapPin, Navigation, Phone, ShieldCheck, Truck } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';

interface MapArea { name:string; sourceName:string; region:string; postals:string; nearby:string; label:[number,number]; labelLines?:string[]; smallLabel?:boolean }
interface GeoFeature { geometry:{type:'Polygon'|'MultiPolygon';coordinates:number[][][]|number[][][][]}; properties:{MUNICIPAL_NAME_SHORTFORM:string} }

const emit = defineEmits<{ 'open-quote':[area?:string] }>();
const selectedName = ref('Toronto');
const loading = ref(true);
const featurePaths = ref<Record<string,string>>({});
const MAP = { width:1100,height:720,pad:32,minLon:-80.18,maxLon:-78.29,minLat:43.25,maxLat:44.54 };

const areas:MapArea[] = [
  {name:'Toronto',sourceName:'TORONTO',region:'City of Toronto',label:[-79.39,43.70],postals:'All M postal codes',nearby:'Downtown, Etobicoke, North York, Scarborough, York & East York'},
  {name:'Mississauga',sourceName:'MISSISSAUGA',region:'Peel Region',label:[-79.68,43.59],postals:'L4 and L5 postal areas',nearby:'Port Credit, Cooksville, Meadowvale & Malton',smallLabel:true},
  {name:'Brampton',sourceName:'BRAMPTON',region:'Peel Region',label:[-79.77,43.72],postals:'L6 postal areas',nearby:'Bramalea, Heart Lake, Springbrook & Claireville'},
  {name:'Caledon',sourceName:'CALEDON',region:'Peel Region',label:[-79.95,43.86],postals:'L7C and L7E postal areas',nearby:'Bolton, Caledon East, Inglewood & Mayfield West'},
  {name:'Vaughan',sourceName:'VAUGHAN',region:'York Region',label:[-79.58,43.82],postals:'L4H–L4L postal areas',nearby:'Woodbridge, Maple, Concord & Kleinburg'},
  {name:'Markham',sourceName:'MARKHAM',region:'York Region',label:[-79.28,43.87],postals:'L3P–L3T postal areas',nearby:'Unionville, Thornhill, Milliken & Cornell'},
  {name:'Richmond Hill',sourceName:'RICHMOND HILL',region:'York Region',label:[-79.43,43.89],labelLines:['Richmond','Hill'],smallLabel:true,postals:'L4B–L4S postal areas',nearby:'Oak Ridges, Langstaff, Bayview Hill & Headford'},
  {name:'King',sourceName:'KING',region:'York Region',label:[-79.62,44.00],postals:'L0G and L7B postal areas',nearby:'King City, Nobleton, Schomberg & Kettleby'},
  {name:'Aurora',sourceName:'AURORA',region:'York Region',label:[-79.45,44.00],postals:'L4G postal area',nearby:'Aurora Village, Bayview Wellington & Hills of St Andrew',smallLabel:true},
  {name:'Newmarket',sourceName:'NEWMARKET',region:'York Region',label:[-79.46,44.055],postals:'L3X and L3Y postal areas',nearby:'Stonehaven, Glenway, Bristol-London & Armitage',smallLabel:true},
  {name:'East Gwillimbury',sourceName:'EAST GWILLIMBURY',region:'York Region',label:[-79.38,44.14],labelLines:['East','Gwillimbury'],smallLabel:true,postals:'L0G and L9N postal areas',nearby:'Holland Landing, Queensville, Mount Albert & Sharon'},
  {name:'Georgina',sourceName:'GEORGINA',region:'York Region',label:[-79.31,44.28],postals:'L0E and L4P postal areas',nearby:'Keswick, Sutton, Jackson’s Point & Pefferlaw'},
  {name:'Whitchurch-Stouffville',sourceName:'WHITCHURCH-STOUFFVILLE',region:'York Region',label:[-79.32,44.035],labelLines:['Whitchurch-','Stouffville'],smallLabel:true,postals:'L4A postal area',nearby:'Stouffville, Ballantrae, Gormley & Vandorf'},
  {name:'Pickering',sourceName:'PICKERING',region:'Durham Region',label:[-79.12,43.91],postals:'L1V–L1Y postal areas',nearby:'Bay Ridges, Liverpool, Amberlea & Claremont',smallLabel:true},
  {name:'Ajax',sourceName:'AJAX',region:'Durham Region',label:[-79.015,43.86],postals:'L1S–L1Z postal areas',nearby:'Central Ajax, Pickering Village, Riverside & Audley',smallLabel:true},
  {name:'Whitby',sourceName:'WHITBY',region:'Durham Region',label:[-78.96,43.94],postals:'L1M–L1R postal areas',nearby:'Brooklin, Port Whitby, Pringle Creek & Blue Grass Meadows',smallLabel:true},
  {name:'Oshawa',sourceName:'OSHAWA',region:'Durham Region',label:[-78.84,43.96],postals:'L1G–L1L postal areas',nearby:'Downtown Oshawa, Taunton, Lakeview & Kedron',smallLabel:true},
  {name:'Clarington',sourceName:'CLARINGTON',region:'Durham Region',label:[-78.61,43.97],postals:'L1B–L1E postal areas',nearby:'Bowmanville, Courtice, Newcastle & Orono'},
  {name:'Uxbridge',sourceName:'UXBRIDGE',region:'Durham Region',label:[-79.10,44.14],postals:'L9P postal area',nearby:'Uxbridge, Goodwood, Zephyr & Sandford'},
  {name:'Scugog',sourceName:'SCUGOG',region:'Durham Region',label:[-78.89,44.13],postals:'L9L postal area',nearby:'Port Perry, Blackstock, Greenbank & Seagrave'},
  {name:'Brock',sourceName:'BROCK',region:'Durham Region',label:[-79.03,44.34],postals:'L0C and L0K postal areas',nearby:'Beaverton, Cannington, Sunderland & Gamebridge'},
  {name:'Oakville',sourceName:'OAKVILLE',region:'Halton Region',label:[-79.70,43.45],postals:'L6H–L6M postal areas',nearby:'Bronte, Glen Abbey, River Oaks & Clearview',smallLabel:true},
  {name:'Burlington',sourceName:'BURLINGTON',region:'Halton Region',label:[-79.85,43.38],postals:'L7L–L7R postal areas',nearby:'Aldershot, Brant Hills, Roseland & Tyandaga',smallLabel:true},
  {name:'Milton',sourceName:'MILTON',region:'Halton Region',label:[-79.98,43.52],postals:'L9E and L9T postal areas',nearby:'Old Milton, Dempsey, Beaty & Scott'},
  {name:'Halton Hills',sourceName:'HALTON HILLS',region:'Halton Region',label:[-79.96,43.63],labelLines:['Halton','Hills'],postals:'L7G postal area',nearby:'Georgetown, Acton, Glen Williams & Norval'},
];

const selected = computed(()=>areas.find(area=>area.name===selectedName.value)??areas[0]);
const project=([lon,lat]:[number,number])=>[MAP.pad+((lon-MAP.minLon)/(MAP.maxLon-MAP.minLon))*(MAP.width-MAP.pad*2),MAP.pad+((MAP.maxLat-lat)/(MAP.maxLat-MAP.minLat))*(MAP.height-MAP.pad*2)];
const labelPoint=(area:MapArea)=>project(area.label);

function geometryPath(feature:GeoFeature){
  const polygons=feature.geometry.type==='Polygon'?[feature.geometry.coordinates as number[][][]]:feature.geometry.coordinates as number[][][][];
  return polygons.map(polygon=>polygon.map(ring=>ring.map((point,index)=>{const [x,y]=project(point as [number,number]);return `${index?'L':'M'}${x.toFixed(1)},${y.toFixed(1)}`}).join(' ')+' Z').join(' ')).join(' ');
}
function featureDistance(feature:GeoFeature,target:[number,number]){
  const points:number[][]=[]; const walk=(value:unknown):void=>{if(!Array.isArray(value))return;if(typeof value[0]==='number')points.push(value as number[]);else value.forEach(walk)}; walk(feature.geometry.coordinates);
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const dx=Math.max(minX-target[0],0,target[0]-maxX),dy=Math.max(minY-target[1],0,target[1]-maxY);return dx*dx+dy*dy;
}
onMounted(async()=>{try{const response=await fetch('/data/gta-full-municipalities.geojson');const collection=await response.json() as {features:GeoFeature[]};const paths:Record<string,string>={};areas.forEach(area=>{const matches=collection.features.filter(feature=>feature.properties.MUNICIPAL_NAME_SHORTFORM===area.sourceName);const landFeature=matches.sort((a,b)=>featureDistance(a,area.label)-featureDistance(b,area.label))[0];if(landFeature)paths[area.name]=geometryPath(landFeature)});featurePaths.value=paths}finally{loading.value=false}});
async function selectArea(area:MapArea){selectedName.value=area.name;await nextTick();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)animate('.gta-area-details',{opacity:[.55,1],x:[18,0]},{duration:.42,ease:[.16,1,.3,1]})}
function onAreaKeydown(event:KeyboardEvent,area:MapArea){if(event.key==='Enter'||event.key===' '){event.preventDefault();selectArea(area)}}
</script>

<template>
  <section id="service-areas" class="reference-map-section py-16 sm:py-24">
    <div class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div class="reference-map-heading flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div class="max-w-3xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#A7D52C]">Interactive GTA service area</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-white sm:text-5xl">Select your municipality on the GTA map.</h2><p class="mt-4 max-w-2xl text-sm leading-7 text-white/60">Choose a municipality to see local pickup coverage, postal information and the dispatch team serving your vehicle.</p></div>
      </div>
      <div class="reference-map-experience mt-9">
        <div class="reference-map-board">
          <div v-if="loading" class="map-loading">Drawing municipal borders…</div>
          <svg v-else class="gta-vector-map" :viewBox="`0 0 ${MAP.width} ${MAP.height}`" role="img" aria-labelledby="gta-map-title gta-map-desc">
            <title id="gta-map-title">Interactive Greater Toronto Area service map</title><desc id="gta-map-desc">Code-drawn municipal boundaries for 25 service areas. Select a municipality for pickup details.</desc>
            <defs><filter id="map-shadow" x="-35%" y="-35%" width="180%" height="190%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#A7D52C" flood-opacity=".82"/></filter></defs>
            <g class="map-shadows" aria-hidden="true"><path v-for="area in areas" :key="`shadow-${area.name}`" :d="featurePaths[area.name]" :class="{active:selectedName===area.name}"/></g>
            <g v-for="area in areas" :key="area.name" class="map-municipality" :class="{active:selectedName===area.name}" role="button" tabindex="0" :aria-label="`Show ${area.name} pickup coverage`" :aria-pressed="selectedName===area.name" @click="selectArea(area)" @keydown="onAreaKeydown($event,area)">
              <path :d="featurePaths[area.name]"/>
            </g>
            <g class="map-labels" aria-hidden="true"><text v-for="area in areas" :key="`label-${area.name}`" :x="labelPoint(area)[0]" :y="labelPoint(area)[1]" text-anchor="middle" dominant-baseline="central" :class="{small:area.smallLabel,active:selectedName===area.name}"><template v-if="area.labelLines"><tspan v-for="(line,index) in area.labelLines" :key="line" :x="labelPoint(area)[0]" :dy="index?20:-8">{{line}}</tspan></template><template v-else>{{area.name}}</template></text></g>
          </svg>
          <div class="map-board-toolbar"><span><Navigation class="h-4 w-4"/> Click any municipality</span></div>
        </div>
        <aside class="gta-area-details" aria-live="polite">
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.12em] text-[#759D16]"><MapPin class="h-4 w-4"/>{{selected.region}}</span><span class="map-active-status"><i></i>Pickup active</span></div>
          <h3 class="mt-7 text-4xl font-black text-[#0D2935] sm:text-5xl">{{selected.name}}</h3><p class="mt-3 text-sm leading-6 text-[#687277]">{{selected.nearby}}</p>
          <dl class="mt-7 divide-y divide-[#0D2935]/10 border-y border-[#0D2935]/10"><div><dt><Truck class="h-4 w-4"/>Coverage</dt><dd>Same-day pickup available</dd></div><div><dt><MapPin class="h-4 w-4"/>Postal areas</dt><dd>{{selected.postals}}</dd></div><div><dt><Clock3 class="h-4 w-4"/>Pickup hours</dt><dd>Daily · 7 AM–9 PM</dd></div><div><dt><Navigation class="h-4 w-4"/>Dispatch</dt><dd>{{selected.region}} route</dd></div></dl>
          <div class="mt-5 flex gap-3 rounded-2xl bg-[#EEF1EB] p-4"><ShieldCheck class="h-5 w-5 shrink-0 text-[#759D16]"/><div><strong class="block text-xs">Door-to-door vehicle pickup</strong><p class="mt-1 text-[11px] leading-5 text-[#687277]">We collect from your home, garage, repair shop or storage address.</p></div></div>
          <button class="map-quote-button mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#A7D52C] text-sm font-black text-[#0D2935]" @click="emit('open-quote',selected.name)">Get {{selected.name}} quote <ArrowRight class="ml-2 h-4 w-4"/></button>
          <a :href="`tel:${siteConfig.contact.phoneRaw}`" class="mt-3 flex h-11 items-center justify-center text-xs font-black text-[#0D2935]"><Phone class="mr-2 h-4 w-4 text-[#759D16]"/>{{siteConfig.contact.phoneFormatted}}</a>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reference-map-section{color:#fff;background:#071e2a;scroll-margin-top:78px}.map-coverage-badge{display:grid;grid-template-columns:9px auto;column-gap:10px;align-items:center;min-width:210px;padding:14px 17px;border:1px solid rgba(255,255,255,.13);border-radius:14px;background:rgba(255,255,255,.05)}.map-coverage-badge>span{grid-row:1/3;width:9px;height:9px;border-radius:50%;background:#A7D52C;box-shadow:0 0 0 5px rgba(167,213,44,.12)}.map-coverage-badge strong{font-size:11px}.map-coverage-badge small{margin-top:3px;color:#9fb6bc;font-size:9px}.reference-map-experience{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(320px,.5fr);height:690px;overflow:hidden;border:1px solid rgba(255,255,255,.14);border-radius:24px;background:#fff;box-shadow:0 32px 80px rgba(0,0,0,.3)}.reference-map-board{position:relative;height:690px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 43%,#fff 0,#f7f8f4 58%,#e9eeeb 100%)}.reference-map-board:before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(13,41,53,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(13,41,53,.035) 1px,transparent 1px);background-size:32px 32px;mask-image:linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)}.gta-vector-map{position:relative;width:96%;height:92%;overflow:visible}.map-loading{color:#0D2935;font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.map-shadows path{fill:#0D2935;opacity:.18;transform:translateY(10px);transition:transform .48s cubic-bezier(.16,1,.3,1),opacity .3s}.map-shadows path.active{opacity:.34;transform:translateY(20px)}.map-municipality{cursor:pointer;outline:none;transform-box:fill-box;transform-origin:center;transition:transform .52s cubic-bezier(.16,1,.3,1),filter .35s}.map-municipality path{fill:#ef4641;stroke:#fff;stroke-width:3.2;vector-effect:non-scaling-stroke;transition:fill .28s,stroke .28s,stroke-width .28s}.map-municipality text{fill:#172329;font-size:19px;font-weight:900;letter-spacing:-.02em;pointer-events:none;paint-order:stroke;stroke:rgba(255,255,255,.55);stroke-width:2px;stroke-linejoin:round}.map-municipality text.small{font-size:14px}.map-municipality:hover{transform:translateY(-5px)}.map-municipality:hover path,.map-municipality:focus-visible path{fill:#ff5a53;stroke:#A7D52C;stroke-width:4.5}.map-municipality.active{filter:url(#map-shadow);transform:translateY(-13px)}.map-municipality.active path{fill:#0D2935;stroke:#A7D52C;stroke-width:5}.map-municipality.active text{fill:#fff;stroke:#0D2935;stroke-width:3px}.map-board-toolbar{position:absolute;z-index:5;left:15px;right:15px;top:15px;display:flex;justify-content:space-between;pointer-events:none}.map-board-toolbar span,.map-board-toolbar button,.map-selected-pill{display:flex;align-items:center;gap:7px;min-height:38px;border:1px solid rgba(255,255,255,.12);border-radius:11px;padding:0 12px;color:#fff;background:rgba(7,30,42,.9);box-shadow:0 8px 22px rgba(7,30,42,.16);font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.08em}.map-board-toolbar button{pointer-events:auto}.map-selected-pill{position:absolute;z-index:5;left:15px;bottom:15px;border-color:rgba(167,213,44,.24)}.map-selected-pill i{width:7px;height:7px;border-radius:50%;background:#A7D52C;box-shadow:0 0 0 4px rgba(167,213,44,.12)}.gta-area-details{min-width:0;height:690px;display:flex;flex-direction:column;overflow-y:auto;padding:30px;color:#151A1D;background:#F7F8F4}.map-active-status{display:flex;align-items:center;gap:6px;color:#4f6d64;font-size:9px;font-weight:900;text-transform:uppercase}.map-active-status i{width:7px;height:7px;border-radius:50%;background:#29a87f;box-shadow:0 0 0 4px rgba(41,168,127,.1)}.gta-area-details dl>div{display:grid;grid-template-columns:1fr 1.25fr;gap:12px;padding:13px 0}.gta-area-details dt{display:flex;align-items:center;gap:7px;color:#526269;font-size:9px;font-weight:900;text-transform:uppercase}.gta-area-details dt svg{color:#759D16}.gta-area-details dd{margin:0;text-align:right;font-size:9px;font-weight:900}.area-quick-button{min-height:29px;border:1px solid #dce3df;border-radius:7px;padding:0 8px;color:#687277;background:#fff;font-size:8px;font-weight:800;transition:transform .2s,border-color .2s,background .2s}.area-quick-button:hover{transform:translateY(-2px)}.area-quick-button:hover,.area-quick-button.active{color:#0D2935;border-color:#A7D52C;background:#e3f5b5}.map-quote-button{transition:transform .24s cubic-bezier(.16,1,.3,1),box-shadow .24s}.map-quote-button:hover{transform:translateY(-3px) scale(1.01);box-shadow:0 12px 28px rgba(117,157,22,.28)}.reference-map-experience.expanded{position:fixed;z-index:90;inset:12px;height:auto;grid-template-columns:minmax(0,1fr) 390px;border-color:rgba(167,213,44,.4);box-shadow:0 0 0 100vmax rgba(1,11,16,.92)}.reference-map-experience.expanded .reference-map-board,.reference-map-experience.expanded .gta-area-details{height:calc(100vh - 24px)}
@media(max-width:900px){.reference-map-experience{height:auto;grid-template-columns:1fr}.reference-map-board{height:560px}.gta-area-details{height:auto;min-height:620px;overflow:visible}.reference-map-experience.expanded{inset:6px;display:block;overflow:auto}.reference-map-experience.expanded .reference-map-board{height:62vh}.reference-map-experience.expanded .gta-area-details{height:auto}.map-municipality text{font-size:17px}.map-municipality text.small{font-size:12px}}
@media(max-width:560px){.reference-map-board{height:410px}.gta-vector-map{width:108%;height:90%}.map-board-toolbar{left:10px;right:10px;top:10px}.map-board-toolbar span{display:none}.map-board-toolbar button{margin-left:auto;min-height:42px}.map-selected-pill{left:10px;bottom:10px}.gta-area-details{padding:24px 19px}.gta-area-details h3{font-size:42px}.area-quick-button{min-height:34px}.reference-map-experience{border-radius:18px}.map-municipality text{font-size:16px}.map-municipality text.small{font-size:10.5px}.map-municipality path{stroke-width:2}}
@media(prefers-reduced-motion:reduce){.map-municipality,.map-municipality path,.map-shadows path,.area-quick-button,.map-quote-button{transition:none!important}.map-municipality:hover,.map-municipality.active,.area-quick-button:hover,.map-quote-button:hover{transform:none}}
.map-labels{pointer-events:none}.map-labels text{fill:#172329;font-size:19px;font-weight:900;letter-spacing:-.02em;paint-order:stroke;stroke:rgba(255,255,255,.76);stroke-width:2.5px;stroke-linejoin:round}.map-labels text.small{font-size:14px}.map-labels text.active{fill:#fff;stroke:#0D2935;stroke-width:3px}
@media(max-width:900px){.map-labels text{font-size:17px}.map-labels text.small{font-size:12px}}
@media(max-width:560px){.map-labels text{font-size:16px}.map-labels text.small{font-size:10.5px}}

/* Clean, border-led map treatment */
.reference-map-experience{
  grid-template-columns:minmax(0,1.5fr) minmax(320px,.5fr);
  height:690px;
  overflow:hidden;
  border:0;
  border-radius:0;
  background:transparent;
  box-shadow:none;
}
.reference-map-board{
  position:relative;
  height:690px;
  display:grid;
  place-items:center;
  overflow:hidden;
  background:transparent;
}
.reference-map-board:before{
  background-image:none;
  background-size:auto;
  mask-image:none;
}
.gta-area-details{
  min-width:0;
  height:max-content;
  min-height:0;
  display:flex;
  flex-direction:column;
  overflow-y:auto;
  padding:30px;
  color:#151A1D;
  background:#F7F8F4;
  border-radius:20px;
}
.map-shadows path{fill:#000;opacity:.1;transform:translateY(8px)}
.map-shadows path.active{fill:#A7D52C;opacity:.42;transform:translateY(16px)}
.map-municipality path{
  fill:#F7F8F4;
  stroke:#8B969B;
  stroke-width:2.2;
}
.map-municipality:hover path,.map-municipality:focus-visible path{
  fill:#EEF1EB;
  stroke:#A7D52C;
  stroke-width:3.5;
}
.map-municipality.active{filter:url(#map-shadow);transform:translateY(-13px)}
.map-municipality.active path{
  fill:#0A0D0F;
  stroke:#FFFFFF;
  stroke-width:4;
}
.map-labels text{
  fill:#151A1D;
  stroke:#F7F8F4;
  stroke-width:2px;
}
.map-labels text.active{
  fill:#FFFFFF;
  stroke:#0A0D0F;
  stroke-width:3px;
}
.map-board-toolbar{right:auto}
@media(max-width:900px){
  .reference-map-experience{height:auto;grid-template-columns:1fr;overflow:visible}
  .gta-area-details{height:max-content;min-height:0;overflow-y:auto}
}
@media(max-width:560px){
  .map-board-toolbar span{display:flex}
  .reference-map-experience{border-radius:0}
  .gta-area-details{padding:24px 19px}
}
</style>
