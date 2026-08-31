<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue';
import { animate } from 'motion';
import { ArrowRight, Clock3, MapPin, Navigation, Phone, ShieldCheck, Truck } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';

interface MapArea { name:string; sourceName:string; region:string; postals:string; nearby:string; label:[number,number]; labelLines?:string[]; smallLabel?:boolean }
interface GeoFeature { geometry:{type:'Polygon'|'MultiPolygon';coordinates:number[][][]|number[][][][]}; properties:{OFFICIAL_MUNICIPAL_NAME:string} }

const emit = defineEmits<{ 'open-quote':[area?:string] }>();
const selectedName = ref('Barrie');
const loading = ref(true);
const featurePaths = ref<Record<string,string>>({});
const MAP = { width:800,height:720,pad:30,minLon:-80.36,maxLon:-79.10,minLat:43.91,maxLat:44.92 };

const areas:MapArea[] = [
  {name:'Barrie',sourceName:'CITY OF BARRIE',region:'Barrie Yard',label:[-79.69,44.39],postals:'L4M · L4N',nearby:'456 Tiffin Street · Public drop-off, commercial accounts and vehicle intake.'},
  {name:'Innisfil',sourceName:'TOWN OF INNISFIL',region:'South Simcoe',label:[-79.63,44.30],postals:'L9S',nearby:'Alcona, Stroud, Cookstown and surrounding Innisfil communities.'},
  {name:'Essa',sourceName:'TOWNSHIP OF ESSA',region:'Simcoe County',label:[-79.89,44.26],postals:'L0M',nearby:'Angus, Thornton, Baxter and the Township of Essa.',smallLabel:true},
  {name:'Springwater',sourceName:'TOWNSHIP OF SPRINGWATER',region:'Central Simcoe',label:[-79.91,44.49],postals:'L0L · L4M',nearby:'Midhurst, Minesing, Elmvale and Springwater Township.',smallLabel:true},
  {name:'Orillia',sourceName:'CITY OF ORILLIA',region:'North Simcoe',label:[-79.42,44.61],postals:'L3V',nearby:'Orillia and communities around the north shore of Lake Simcoe.'},
  {name:'Oro-Medonte',sourceName:'TOWNSHIP OF ORO-MEDONTE',region:'Central Simcoe',label:[-79.50,44.53],postals:'L0L · L3V',nearby:'Oro-Medonte communities between Barrie and Orillia.',smallLabel:true},
  {name:'Bradford West Gwillimbury',sourceName:'TOWN OF BRADFORD WEST GWILLIMBURY',region:'South Simcoe',label:[-79.57,44.11],labelLines:['Bradford West','Gwillimbury'],postals:'L3Z',nearby:'Bradford and Bradford West Gwillimbury.',smallLabel:true},
  {name:'New Tecumseth',sourceName:'TOWN OF NEW TECUMSETH',region:'South Simcoe',label:[-79.87,44.10],labelLines:['New','Tecumseth'],postals:'L9R',nearby:'Alliston, Beeton, Tottenham and New Tecumseth.',smallLabel:true},
  {name:'Wasaga Beach',sourceName:'TOWN OF WASAGA BEACH',region:'West Simcoe',label:[-80.02,44.52],labelLines:['Wasaga','Beach'],postals:'L9Z',nearby:'Wasaga Beach and surrounding west Simcoe communities.',smallLabel:true},
  {name:'Collingwood',sourceName:'TOWN OF COLLINGWOOD',region:'Georgian Bay',label:[-80.22,44.49],postals:'L9Y',nearby:'Collingwood and nearby Georgian Bay commercial routes.',smallLabel:true},
  {name:'Midland',sourceName:'TOWN OF MIDLAND',region:'North Simcoe',label:[-79.88,44.75],postals:'L4R',nearby:'Midland, Penetanguishene and nearby North Simcoe routes.'},
  {name:'Penetanguishene',sourceName:'TOWN OF PENETANGUISHENE',region:'North Simcoe',label:[-79.94,44.78],postals:'L9M',nearby:'Penetanguishene and surrounding North Simcoe routes.',smallLabel:true},
  {name:'Tiny',sourceName:'TOWNSHIP OF TINY',region:'North Simcoe',label:[-80.05,44.69],postals:'L0L · L9M',nearby:'Tiny Township and Georgian Bay shoreline communities.',smallLabel:true},
  {name:'Tay',sourceName:'TOWNSHIP OF TAY',region:'North Simcoe',label:[-79.79,44.69],postals:'L0K',nearby:'Tay Township, Port McNicoll, Victoria Harbour and Waubaushene.',smallLabel:true},
  {name:'Severn',sourceName:'TOWNSHIP OF SEVERN',region:'North Simcoe',label:[-79.58,44.78],postals:'L0K · L3V',nearby:'Severn Township and communities north of Orillia.',smallLabel:true},
  {name:'Ramara',sourceName:'TOWNSHIP OF RAMARA',region:'East Simcoe',label:[-79.28,44.65],postals:'L0K',nearby:'Ramara Township and communities east of Lake Simcoe.',smallLabel:true},
  {name:'Clearview',sourceName:'TOWNSHIP OF CLEARVIEW',region:'West Simcoe',label:[-80.04,44.39],postals:'L0M',nearby:'Clearview Township, Stayner and Creemore.',smallLabel:true},
  {name:'Adjala-Tosorontio',sourceName:'TOWNSHIP OF ADJALA-TOSORONTIO',region:'South Simcoe',label:[-80.01,44.02],labelLines:['Adjala-','Tosorontio'],postals:'L0G · L9R',nearby:'Adjala-Tosorontio and surrounding rural suppliers.',smallLabel:true},
];

const selected = computed(()=>areas.find(area=>area.name===selectedName.value)??areas[0]);
const project=([lon,lat]:[number,number])=>[MAP.pad+((lon-MAP.minLon)/(MAP.maxLon-MAP.minLon))*(MAP.width-MAP.pad*2),MAP.pad+((MAP.maxLat-lat)/(MAP.maxLat-MAP.minLat))*(MAP.height-MAP.pad*2)];
const labelPoint=(area:MapArea)=>project(area.label);
const cfbPoint=project([-79.91,44.27]);
const cfbLabel=project([-80.24,44.22]);

function geometryPath(feature:GeoFeature){
  const polygons=feature.geometry.type==='Polygon'?[feature.geometry.coordinates as number[][][]]:feature.geometry.coordinates as number[][][][];
  return polygons.map(polygon=>polygon.map(ring=>ring.map((point,index)=>{const [x,y]=project(point as [number,number]);return `${index?'L':'M'}${x.toFixed(1)},${y.toFixed(1)}`}).join(' ')+' Z').join(' ')).join(' ');
}
onMounted(async()=>{try{const response=await fetch('/data/simcoe-municipalities.geojson');const collection=await response.json() as {features:GeoFeature[]};const paths:Record<string,string>={};areas.forEach(area=>{paths[area.name]=collection.features.filter(feature=>feature.properties.OFFICIAL_MUNICIPAL_NAME===area.sourceName).map(geometryPath).join(' ')});featurePaths.value=paths}finally{loading.value=false}});
async function selectArea(area:MapArea){selectedName.value=area.name;await nextTick();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)animate('.gta-area-details',{opacity:[.55,1],x:[18,0]},{duration:.42,ease:[.16,1,.3,1]})}
function onAreaKeydown(event:KeyboardEvent,area:MapArea){if(event.key==='Enter'||event.key===' '){event.preventDefault();selectArea(area)}}
</script>

<template>
  <section id="service-areas" class="reference-map-section py-16 sm:py-24">
    <div class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div class="reference-map-heading flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div class="max-w-3xl"><span class="text-[11px] font-black uppercase tracking-[.18em] text-[#A7D52C]">Interactive Simcoe County service area</span><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-white sm:text-5xl">Select a municipality on the Simcoe map.</h2><p class="mt-4 max-w-2xl text-sm leading-7 text-white/60">Click a real municipal boundary to see local coverage, postal information and the A&amp;A route serving your material.</p></div>
      </div>
      <div class="reference-map-experience mt-9">
        <div class="reference-map-board">
          <div v-if="loading" class="map-loading">Drawing municipal borders…</div>
          <svg v-else class="gta-vector-map" :viewBox="`0 0 ${MAP.width} ${MAP.height}`" role="img" aria-labelledby="simcoe-map-title simcoe-map-desc">
            <title id="simcoe-map-title">Interactive Barrie and Simcoe County service map</title><desc id="simcoe-map-desc">Official municipal boundaries for A&amp;A service communities. Select a municipality for details.</desc>
            <defs><filter id="map-shadow" x="-35%" y="-35%" width="180%" height="190%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#315E3D" flood-opacity=".72"/></filter></defs>
            <g class="map-shadows" aria-hidden="true"><path v-for="area in areas" :key="`shadow-${area.name}`" :d="featurePaths[area.name]" :class="{active:selectedName===area.name}" fill-rule="evenodd"/></g>
            <g v-for="area in areas" :key="area.name" class="map-municipality" :class="{active:selectedName===area.name}" role="button" tabindex="0" :aria-label="`Show ${area.name} service coverage`" :aria-pressed="selectedName===area.name" @click="selectArea(area)" @keydown="onAreaKeydown($event,area)"><path :d="featurePaths[area.name]" fill-rule="evenodd"/></g>
            <g class="map-labels" aria-hidden="true"><text v-for="area in areas" :key="`label-${area.name}`" :x="labelPoint(area)[0]" :y="labelPoint(area)[1]" text-anchor="middle" dominant-baseline="central" :class="{small:area.smallLabel,active:selectedName===area.name}"><template v-if="area.labelLines"><tspan v-for="(line,index) in area.labelLines" :key="line" :x="labelPoint(area)[0]" :dy="index?18:-7">{{line}}</tspan></template><template v-else>{{area.name}}</template></text></g>
            <g class="map-annotation" aria-hidden="true"><line :x1="cfbLabel[0]+62" :y1="cfbLabel[1]-5" :x2="cfbPoint[0]" :y2="cfbPoint[1]"/><circle :cx="cfbPoint[0]" :cy="cfbPoint[1]" r="3"/><text :x="cfbLabel[0]" :y="cfbLabel[1]-10"><tspan :x="cfbLabel[0]">CFB Borden</tspan><tspan :x="cfbLabel[0]" dy="15">(excluded)</tspan></text></g>
          </svg>
        </div>
        <aside class="gta-area-details" aria-live="polite">
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.12em] text-[#759D16]"><MapPin class="h-4 w-4"/>{{selected.region}}</span><span class="map-active-status"><i></i>Service active</span></div>
          <h3 class="mt-7 text-4xl font-black text-[#0D2935] sm:text-5xl">{{selected.name}}</h3><p class="mt-3 text-sm leading-6 text-[#687277]">{{selected.nearby}}</p>
          <dl class="mt-7 divide-y divide-[#0D2935]/10 border-y border-[#0D2935]/10"><div><dt><Truck class="h-4 w-4"/>Coverage</dt><dd>Pickup or bin by arrangement</dd></div><div><dt><MapPin class="h-4 w-4"/>Postal areas</dt><dd>{{selected.postals}}</dd></div><div><dt><Clock3 class="h-4 w-4"/>Yard hours</dt><dd>Mon–Fri 8–5 · Sat 8–1</dd></div><div><dt><Navigation class="h-4 w-4"/>Route</dt><dd>{{selected.region}}</dd></div></dl>
          <div class="area-quick-grid mt-5"><button v-for="area in areas" :key="`quick-${area.name}`" class="area-quick-button" :class="{active:selectedName===area.name}" @click="selectArea(area)">{{area.name}}</button></div>
          <div class="mt-5 flex gap-3 rounded-2xl bg-[#EEF1EB] p-4"><ShieldCheck class="h-5 w-5 shrink-0 text-[#759D16]"/><div><strong class="block text-xs">Barrie yard + arranged service</strong><p class="mt-1 text-[11px] leading-5 text-[#687277]">Drop off at 456 Tiffin Street or ask about pickup and bins for qualifying material and locations.</p></div></div>
          <button class="map-quote-button mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#A7D52C] text-sm font-black text-[#0D2935]" @click="emit('open-quote',selected.name)">Request {{selected.name}} service <ArrowRight class="ml-2 h-4 w-4"/></button>
          <a :href="`tel:${siteConfig.contact.phoneRaw}`" class="mt-3 flex h-11 items-center justify-center text-xs font-black text-[#0D2935]"><Phone class="mr-2 h-4 w-4 text-[#759D16]"/>{{siteConfig.contact.phoneFormatted}}</a>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reference-map-section{color:#fff;background:#071e2a;scroll-margin-top:78px}.reference-map-experience{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(320px,.5fr);height:690px;overflow:hidden;border:0;background:transparent}.reference-map-board{position:relative;height:690px;display:grid;place-items:center;overflow:hidden;border-radius:20px}.gta-vector-map{position:relative;width:96%;height:92%;overflow:visible}.map-loading{color:#071e2a;font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.map-shadows path{fill:#000;opacity:.1;transform:translateY(8px);transition:transform .48s cubic-bezier(.16,1,.3,1),opacity .3s}.map-shadows path.active{fill:#A7D52C;opacity:.42;transform:translateY(16px)}.map-municipality{cursor:pointer;outline:none;transform-box:fill-box;transform-origin:center;transition:transform .52s cubic-bezier(.16,1,.3,1),filter .35s}.map-municipality path{fill:#fff4c7;stroke:#b59a61;stroke-width:2.2;vector-effect:non-scaling-stroke;transition:fill .28s,stroke .28s,stroke-width .28s}.map-municipality:hover{transform:translateY(-5px)}.map-municipality:hover path,.map-municipality:focus-visible path{fill:#eef5cc;stroke:#A7D52C;stroke-width:3.5}.map-municipality.active{filter:url(#map-shadow);transform:translateY(-13px)}.map-municipality.active path{fill:#0A0D0F;stroke:#fff;stroke-width:4}.map-labels{pointer-events:none}.map-labels text{fill:#151A1D;font-size:17px;font-weight:900;letter-spacing:-.02em;paint-order:stroke;stroke:#fff4c7;stroke-width:2.5px;stroke-linejoin:round}.map-labels text.small{font-size:12px}.map-labels text.active{fill:#fff;stroke:#0A0D0F;stroke-width:3px}.map-annotation{pointer-events:none}.map-annotation line{stroke:#0D2935;stroke-width:1.5;vector-effect:non-scaling-stroke}.map-annotation circle{fill:#0D2935}.map-annotation text{fill:#0D2935;font-size:11px;font-weight:900}.map-board-toolbar{position:absolute;z-index:5;left:15px;right:auto;top:15px;display:flex;pointer-events:none}.map-board-toolbar span{display:flex;align-items:center;gap:7px;min-height:38px;border:1px solid rgba(255,255,255,.12);border-radius:11px;padding:0 12px;color:#fff;background:rgba(7,30,42,.9);box-shadow:0 8px 22px rgba(7,30,42,.16);font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.08em}.map-separation-note{position:absolute;z-index:5;right:15px;top:15px;border-radius:10px;padding:9px 11px;color:#0D2935;background:rgba(255,244,199,.92);font-size:9px;font-weight:900;line-height:1.4;text-align:right;box-shadow:0 8px 20px rgba(13,41,53,.12)}.gta-area-details{min-width:0;height:690px;display:flex;flex-direction:column;overflow-y:auto;padding:30px;color:#151A1D;background:#F7F8F4;border-radius:20px}.map-active-status{display:flex;align-items:center;gap:6px;color:#4f6d64;font-size:9px;font-weight:900;text-transform:uppercase}.map-active-status i{width:7px;height:7px;border-radius:50%;background:#29a87f;box-shadow:0 0 0 4px rgba(41,168,127,.1)}.gta-area-details dl>div{display:grid;grid-template-columns:1fr 1.25fr;gap:12px;padding:13px 0}.gta-area-details dt{display:flex;align-items:center;gap:7px;color:#526269;font-size:9px;font-weight:900;text-transform:uppercase}.gta-area-details dt svg{color:#759D16}.gta-area-details dd{margin:0;text-align:right;font-size:9px;font-weight:900}.area-quick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.area-quick-button{min-height:29px;border:1px solid #dce3df;border-radius:7px;padding:0 8px;color:#687277;background:#fff;font-size:8px;font-weight:800;transition:transform .2s,border-color .2s,background .2s}.area-quick-button:hover{transform:translateY(-2px)}.area-quick-button:hover,.area-quick-button.active{color:#0D2935;border-color:#A7D52C;background:#e3f5b5}.map-quote-button{transition:transform .24s cubic-bezier(.16,1,.3,1),box-shadow .24s}.map-quote-button:hover{transform:translateY(-3px) scale(1.01);box-shadow:0 12px 28px rgba(117,157,22,.28)}
.area-quick-grid{display:none}
@media(max-width:900px){.reference-map-experience{height:auto;grid-template-columns:1fr;overflow:visible}.reference-map-board{display:none}.gta-area-details{height:max-content}.area-quick-grid{display:grid}.map-labels text{font-size:16px}.map-labels text.small{font-size:11px}}
@media(max-width:560px){.reference-map-board{height:410px}.gta-vector-map{width:108%;height:90%}.map-board-toolbar{left:10px;top:10px}.gta-area-details{padding:24px 19px}.gta-area-details h3{font-size:42px}.area-quick-button{min-height:34px}.map-labels text{font-size:13px}.map-labels text.small{font-size:8.5px}.map-municipality path{stroke-width:2}}
@media(prefers-reduced-motion:reduce){.map-municipality,.map-municipality path,.map-shadows path,.area-quick-button,.map-quote-button{transition:none!important}.map-municipality:hover,.map-municipality.active,.area-quick-button:hover,.map-quote-button:hover{transform:none}}
</style>
