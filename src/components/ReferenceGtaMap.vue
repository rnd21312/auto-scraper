<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue';
import { animate } from 'motion';
import { ArrowRight, Clock3, MapPin, Navigation, Phone, ShieldCheck, Truck } from '@lucide/vue';
import { siteConfig } from '../config/siteConfig';

interface MapArea { name:string; sourceName:string; region:string; postals:string; nearby:string; labelLines?:string[]; smallLabel?:boolean }
interface GeoFeature { geometry:{type:'Polygon'|'MultiPolygon';coordinates:number[][][]|number[][][][]}; properties:{OFFICIAL_MUNICIPAL_NAME:string} }

const emit = defineEmits<{ 'open-quote':[area?:string] }>();
const selectedName = ref('Barrie');
const loading = ref(true);
const featurePaths = ref<Record<string,string>>({});
const VIEW = { width: 820, pad: 34 };
const viewHeight = ref(760);
const labelPoints = ref<Record<string, [number, number]>>({});

/** Depth of the extruded side wall, in view units. Tuned against the board tilt. */
const EXTRUDE = 26;

const areas:MapArea[] = [
  {name:'Barrie',sourceName:'CITY OF BARRIE',region:'Barrie Yard',postals:'L4M · L4N',nearby:'456 Tiffin Street · Public drop-off, commercial accounts and vehicle intake.'},
  {name:'Innisfil',sourceName:'TOWN OF INNISFIL',region:'South Simcoe',postals:'L9S',nearby:'Alcona, Stroud, Cookstown and surrounding Innisfil communities.'},
  {name:'Essa',sourceName:'TOWNSHIP OF ESSA',region:'Simcoe County',postals:'L0M',nearby:'Angus, Thornton, Baxter and the Township of Essa.',smallLabel:true},
  {name:'Springwater',sourceName:'TOWNSHIP OF SPRINGWATER',region:'Central Simcoe',postals:'L0L · L4M',nearby:'Midhurst, Minesing, Elmvale and Springwater Township.',smallLabel:true},
  {name:'Orillia',sourceName:'CITY OF ORILLIA',region:'North Simcoe',postals:'L3V',nearby:'Orillia and communities around the north shore of Lake Simcoe.'},
  {name:'Oro-Medonte',sourceName:'TOWNSHIP OF ORO-MEDONTE',region:'Central Simcoe',postals:'L0L · L3V',nearby:'Oro-Medonte communities between Barrie and Orillia.',smallLabel:true},
  {name:'Bradford West Gwillimbury',sourceName:'TOWN OF BRADFORD WEST GWILLIMBURY',region:'South Simcoe',labelLines:['Bradford West','Gwillimbury'],postals:'L3Z',nearby:'Bradford and Bradford West Gwillimbury.',smallLabel:true},
  {name:'New Tecumseth',sourceName:'TOWN OF NEW TECUMSETH',region:'South Simcoe',labelLines:['New','Tecumseth'],postals:'L9R',nearby:'Alliston, Beeton, Tottenham and New Tecumseth.',smallLabel:true},
  {name:'Wasaga Beach',sourceName:'TOWN OF WASAGA BEACH',region:'West Simcoe',labelLines:['Wasaga','Beach'],postals:'L9Z',nearby:'Wasaga Beach and surrounding west Simcoe communities.',smallLabel:true},
  {name:'Collingwood',sourceName:'TOWN OF COLLINGWOOD',region:'Georgian Bay',postals:'L9Y',nearby:'Collingwood and nearby Georgian Bay commercial routes.',smallLabel:true},
  {name:'Midland',sourceName:'TOWN OF MIDLAND',region:'North Simcoe',postals:'L4R',nearby:'Midland, Penetanguishene and nearby North Simcoe routes.'},
  {name:'Penetanguishene',sourceName:'TOWN OF PENETANGUISHENE',region:'North Simcoe',postals:'L9M',nearby:'Penetanguishene and surrounding North Simcoe routes.',smallLabel:true},
  {name:'Tiny',sourceName:'TOWNSHIP OF TINY',region:'North Simcoe',postals:'L0L · L9M',nearby:'Tiny Township and Georgian Bay shoreline communities.',smallLabel:true},
  {name:'Tay',sourceName:'TOWNSHIP OF TAY',region:'North Simcoe',postals:'L0K',nearby:'Tay Township, Port McNicoll, Victoria Harbour and Waubaushene.',smallLabel:true},
  {name:'Severn',sourceName:'TOWNSHIP OF SEVERN',region:'North Simcoe',postals:'L0K · L3V',nearby:'Severn Township and communities north of Orillia.',smallLabel:true},
  {name:'Ramara',sourceName:'TOWNSHIP OF RAMARA',region:'East Simcoe',postals:'L0K',nearby:'Ramara Township and communities east of Lake Simcoe.',smallLabel:true},
  {name:'Clearview',sourceName:'TOWNSHIP OF CLEARVIEW',region:'West Simcoe',postals:'L0M',nearby:'Clearview Township, Stayner and Creemore.',smallLabel:true},
  {name:'Adjala-Tosorontio',sourceName:'TOWNSHIP OF ADJALA-TOSORONTIO',region:'South Simcoe',labelLines:['Adjala-','Tosorontio'],postals:'L0G · L9R',nearby:'Adjala-Tosorontio and surrounding rural suppliers.',smallLabel:true},
];

const selected = computed(() => areas.find(area => area.name === selectedName.value) ?? areas[0]);

type Ring = number[][];

function rings(feature: GeoFeature): Ring[] {
  const polygons = feature.geometry.type === 'Polygon'
    ? [feature.geometry.coordinates as number[][][]]
    : feature.geometry.coordinates as number[][][][];
  return polygons.flatMap(polygon => polygon as Ring[]);
}

/**
 * Equirectangular projection fitted to the data itself. The longitude axis is scaled
 * by cos(latitude) so municipal outlines keep their real proportions, and the frame is
 * derived from the geometry rather than hard-coded — otherwise the western townships
 * fall outside the viewBox and the map reads as cropped.
 */
function buildProjection(features: GeoFeature[]) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  features.forEach(feature => rings(feature).forEach(ring => ring.forEach(([lon, lat]) => {
    minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
    minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
  })));

  const lonScale = Math.cos(((minLat + maxLat) / 2) * Math.PI / 180);
  const spanX = (maxLon - minLon) * lonScale;
  const spanY = maxLat - minLat;
  const inner = VIEW.width - VIEW.pad * 2;
  const scale = inner / spanX;
  const height = spanY * scale + VIEW.pad * 2 + EXTRUDE;

  return {
    height,
    project: ([lon, lat]: [number, number]): [number, number] => [
      VIEW.pad + (lon - minLon) * lonScale * scale,
      VIEW.pad + (maxLat - lat) * scale,
    ],
  };
}

/** Area-weighted centroid of the largest ring, so labels land inside their shape. */
function ringCentroid(ring: [number, number][]): [number, number] {
  let twiceArea = 0, x = 0, y = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const cross = ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    twiceArea += cross;
    x += (ring[j][0] + ring[i][0]) * cross;
    y += (ring[j][1] + ring[i][1]) * cross;
  }
  if (!twiceArea) return ring[0];
  return [x / (3 * twiceArea), y / (3 * twiceArea)];
}

function polygonArea(ring: number[][]) {
  let total = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    total += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
  }
  return Math.abs(total / 2);
}

function geometryPath(feature: GeoFeature, project: (point: [number, number]) => [number, number]) {
  return rings(feature).map(ring => ring.map((point, index) => {
    const [x, y] = project(point as [number, number]);
    return `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ') + ' Z').join(' ');
}

onMounted(async () => {
  try {
    const response = await fetch('/data/simcoe-municipalities.geojson');
    const collection = await response.json() as { features: GeoFeature[] };
    const wanted = new Set(areas.map(area => area.sourceName));
    const features = collection.features.filter(feature => wanted.has(feature.properties.OFFICIAL_MUNICIPAL_NAME));
    const { project, height } = buildProjection(features);
    viewHeight.value = height;

    const paths: Record<string, string> = {};
    const anchors: Record<string, [number, number]> = {};
    areas.forEach(area => {
      const owned = features.filter(feature => feature.properties.OFFICIAL_MUNICIPAL_NAME === area.sourceName);
      paths[area.name] = owned.map(feature => geometryPath(feature, project)).join(' ');
      const largest = owned.flatMap(rings).sort((a, b) => polygonArea(b) - polygonArea(a))[0];
      if (largest) anchors[area.name] = project(ringCentroid(largest as [number, number][]));
    });
    featurePaths.value = paths;
    labelPoints.value = anchors;
  } finally {
    loading.value = false;
  }
});

const labelPoint = (area: MapArea): [number, number] => labelPoints.value[area.name] ?? [0, 0];

async function selectArea(area:MapArea){selectedName.value=area.name;await nextTick();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)animate('.gta-area-details',{opacity:[.55,1],x:[18,0]},{duration:.42,ease:[.16,1,.3,1]})}
function onAreaKeydown(event:KeyboardEvent,area:MapArea){if(event.key==='Enter'||event.key===' '){event.preventDefault();selectArea(area)}}
</script>

<template>
  <section id="service-areas" class="reference-map-section py-16 sm:py-24">
    <div class="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <div class="reference-map-heading flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div class="max-w-3xl"><h2 class="mt-3 text-3xl font-black tracking-[-.035em] text-white sm:text-5xl">Select a municipality on the Simcoe map.</h2><p class="mt-4 max-w-2xl text-sm leading-7 text-white/60">Click a real municipal boundary to see local coverage, postal information and the A&amp;A route serving your material.</p></div>
      </div>
      <div class="reference-map-experience mt-9">
        <div class="reference-map-board">
          <div v-if="loading" class="map-loading">Drawing municipal borders…</div>
          <svg
            v-else
            class="gta-vector-map"
            :viewBox="`0 0 ${VIEW.width} ${viewHeight}`"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-labelledby="simcoe-map-title simcoe-map-desc"
          >
            <title id="simcoe-map-title">Interactive Barrie and Simcoe County service map</title>
            <desc id="simcoe-map-desc">Official municipal boundaries for A&amp;A service communities. Select a municipality for details.</desc>

            <!-- Extruded side walls sit under the top faces to give the board real depth. -->
            <g class="map-extrude" aria-hidden="true">
              <path
                v-for="area in areas"
                :key="`extrude-${area.name}`"
                :d="featurePaths[area.name]"
                :class="{ active: selectedName === area.name }"
                :transform="`translate(0 ${EXTRUDE})`"
                fill-rule="evenodd"
              />
            </g>

            <g
              v-for="area in areas"
              :key="area.name"
              class="map-municipality"
              :class="{ active: selectedName === area.name }"
              role="button"
              tabindex="0"
              :aria-label="`Show ${area.name} service coverage`"
              :aria-pressed="selectedName === area.name"
              @click="selectArea(area)"
              @keydown="onAreaKeydown($event, area)"
            ><path :d="featurePaths[area.name]" fill-rule="evenodd" /></g>

            <g class="map-labels" aria-hidden="true">
              <text
                v-for="area in areas"
                :key="`label-${area.name}`"
                :x="labelPoint(area)[0]"
                :y="labelPoint(area)[1]"
                text-anchor="middle"
                dominant-baseline="central"
                :class="{ small: area.smallLabel, active: selectedName === area.name }"
              >
                <template v-if="area.labelLines">
                  <tspan v-for="(line, index) in area.labelLines" :key="line" :x="labelPoint(area)[0]" :dy="index ? 15 : -7">{{ line }}</tspan>
                </template>
                <template v-else>{{ area.name }}</template>
              </text>
            </g>
          </svg>
        </div>
        <aside class="gta-area-details" aria-live="polite">
          <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-1.5 text-xs text-[#78837D]"><MapPin class="h-4 w-4"/>{{selected.region}}</span><span class="map-active-status"><i></i>Service active</span></div>
          <h3 class="mt-7 text-4xl font-black text-[#0D2935] sm:text-5xl">{{selected.name}}</h3><p class="mt-3 text-sm leading-6 text-[#687277]">{{selected.nearby}}</p>
          <dl class="mt-7 divide-y divide-[#0D2935]/10 border-y border-[#0D2935]/10"><div><dt><Truck class="h-4 w-4"/>Coverage</dt><dd>Pickup or bin by arrangement</dd></div><div><dt><MapPin class="h-4 w-4"/>Postal areas</dt><dd>{{selected.postals}}</dd></div><div><dt><Clock3 class="h-4 w-4"/>Yard hours</dt><dd>Mon–Fri 8–5 · Sat 8–1</dd></div><div><dt><Navigation class="h-4 w-4"/>Route</dt><dd>{{selected.region}}</dd></div></dl>
          <div class="area-quick-grid mt-5"><button v-for="area in areas" :key="`quick-${area.name}`" class="area-quick-button" :class="{active:selectedName===area.name}" @click="selectArea(area)">{{area.name}}</button></div>
          <div class="mt-5 flex gap-3 rounded-2xl bg-[#EEF1EB] p-4"><ShieldCheck class="h-5 w-5 shrink-0 text-[#78837D]"/><div><strong class="block text-xs">Barrie yard + arranged service</strong><p class="mt-1 text-[11px] leading-5 text-[#687277]">Drop off at 456 Tiffin Street or ask about pickup and bins for qualifying material and locations.</p></div></div>
          <button class="map-quote-button mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#315E3D] text-sm font-black text-[#0D2935]" @click="emit('open-quote',selected.name)">Request {{selected.name}} service <ArrowRight class="ml-2 h-4 w-4"/></button>
          <a :href="`tel:${siteConfig.contact.phoneRaw}`" class="mt-3 flex h-11 items-center justify-center text-xs font-black text-[#0D2935]"><Phone class="mr-2 h-4 w-4 text-[#78837D]"/>{{siteConfig.contact.phoneFormatted}}</a>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reference-map-section{color:#fff;background:#071e2a;scroll-margin-top:78px}.reference-map-experience{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(320px,.5fr);gap:18px;height:690px;border:0;background:transparent}.reference-map-board{position:relative;min-width:0;height:690px;display:grid;place-items:center;overflow:hidden;border-radius:20px;perspective:1500px;perspective-origin:50% 42%}.gta-vector-map{position:absolute;inset:0;width:100%;height:100%;transform:rotateX(30deg) scale(1.06);transform-origin:50% 46%;transition:transform .6s cubic-bezier(.16,1,.3,1)}.map-loading{color:#071e2a;font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.map-extrude{pointer-events:none}.map-extrude path{fill:#a8adaa;stroke:#8d938f;stroke-width:1.5;vector-effect:non-scaling-stroke;transition:transform .5s cubic-bezier(.16,1,.3,1)}.map-extrude path.active{fill:#10171a;stroke:#0a1012}.map-municipality{cursor:pointer;outline:none;transform-box:fill-box;transform-origin:center;transition:transform .52s cubic-bezier(.16,1,.3,1),filter .35s}.map-municipality path{fill:#d7d9d7;stroke:#858d89;stroke-width:2.2;vector-effect:non-scaling-stroke;transition:fill .28s,stroke .28s,stroke-width .28s}.map-municipality{filter:drop-shadow(0 3px 3px rgba(7,30,42,.28))}.map-municipality:hover{transform:translateY(-6px)}.map-municipality:hover path,.map-municipality:focus-visible path{fill:#eef5cc;stroke:#315E3D;stroke-width:3.5}.map-municipality.active{filter:drop-shadow(0 14px 16px rgba(4,18,10,.5));transform:translateY(-14px)}.map-municipality.active path{fill:#202728;stroke:#f2f4f3;stroke-width:3}.map-labels{pointer-events:none}.map-labels text{transform-box:fill-box;transform-origin:center}.map-labels text{fill:#252b2d;font-size:15px;font-weight:800;letter-spacing:-.01em;paint-order:stroke;stroke:#e5e8e6;stroke-width:3px;stroke-linejoin:round}.map-labels text.active{fill:#f3f5f4;stroke:#202728;stroke-width:3.5px}.gta-area-details{min-width:0;height:690px;display:flex;flex-direction:column;overflow-y:auto;padding:32px;color:#151A1D;background:#F7F8F4;border-radius:20px}.gta-area-details h3{font-size:clamp(2rem,3vw,2.75rem);line-height:1.02;letter-spacing:-.03em}.map-active-status{display:flex;align-items:center;gap:6px;color:#4f6d64;font-size:12px;white-space:nowrap}.map-active-status i{width:7px;height:7px;border-radius:50%;background:#29a87f;box-shadow:0 0 0 4px rgba(41,168,127,.1)}.gta-area-details dl>div{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:14px;padding:13px 0}.gta-area-details dt{display:flex;align-items:center;gap:8px;color:#526269;font-size:13px;font-weight:600;white-space:nowrap}.gta-area-details dt svg{flex:none;color:#78837D}.gta-area-details dd{min-width:0;margin:0;text-align:right;color:#1d262a;font-size:13px;font-weight:800;line-height:1.35}.area-quick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.area-quick-button{min-height:38px;display:flex;align-items:center;justify-content:center;border:1px solid #dce3df;border-radius:9px;padding:0 10px;color:#687277;background:#fff;font-size:11px;font-weight:800;line-height:1.2;text-align:center;transition:transform .2s,border-color .2s,background .2s}.area-quick-button:hover{transform:translateY(-2px)}.area-quick-button:hover,.area-quick-button.active{color:#0D2935;border-color:#315E3D;background:#e4e9e5}.map-quote-button{transition:transform .24s cubic-bezier(.16,1,.3,1),box-shadow .24s}.map-quote-button:hover{transform:translateY(-3px) scale(1.01);box-shadow:0 12px 28px rgba(49,94,61,.28)}
.area-quick-grid{display:none}
@media(max-width:900px){.reference-map-experience{height:auto;grid-template-columns:1fr;gap:14px;overflow:visible}.reference-map-board{display:none}.gta-area-details{height:max-content}.area-quick-grid{display:grid}}
@media(max-width:560px){.gta-area-details h3{font-size:clamp(2.1rem,10vw,2.75rem)}.gta-area-details dl>div{grid-template-columns:1fr;gap:5px;padding:12px 0}.gta-area-details dd{text-align:left;font-size:14px}.gta-area-details dt{font-size:10px}.area-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.area-quick-button{min-height:44px;font-size:12px}}
@media(prefers-reduced-motion:reduce){.map-municipality,.map-municipality path,.map-shadows path,.area-quick-button,.map-quote-button{transition:none!important}.map-municipality:hover,.map-municipality.active,.area-quick-button:hover,.map-quote-button:hover{transform:none}}
</style>
