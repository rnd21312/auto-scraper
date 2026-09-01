<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import gsap from 'gsap';
import { Clock3, MapPin, Navigation, Phone, ShieldCheck, Truck } from '@lucide/vue';
import { serviceAreas, serviceAreasSection, siteInfo, type ServiceArea } from '../../data/siteContent';
import SiteButton from '../ui/SiteButton.vue';

interface GeoFeature {
  geometry: { type: 'Polygon' | 'MultiPolygon'; coordinates: number[][][] | number[][][][] };
  properties: { OFFICIAL_MUNICIPAL_NAME: string };
}

const VIEW = { width: 820, pad: 34 };
const EXTRUDE = 26;
type Ring = number[][];

const selectedName = ref(serviceAreas[0].name);
const loading = ref(true);
const loadError = ref(false);
const featurePaths = ref<Record<string, string>>({});
const labelPoints = ref<Record<string, [number, number]>>({});
const viewHeight = ref(760);
const details = ref<HTMLElement>();
const selected = computed(() => serviceAreas.find(area => area.name === selectedName.value) ?? serviceAreas[0]);

function rings(feature: GeoFeature): Ring[] {
  const polygons = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates as number[][][]] : feature.geometry.coordinates as number[][][][];
  return polygons.flatMap(polygon => polygon as Ring[]);
}

function buildProjection(features: GeoFeature[]) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  features.forEach(feature => rings(feature).forEach(ring => ring.forEach(([lon, lat]) => {
    minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon); minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
  })));
  const lonScale = Math.cos(((minLat + maxLat) / 2) * Math.PI / 180);
  const spanX = (maxLon - minLon) * lonScale;
  const spanY = maxLat - minLat;
  const scale = (VIEW.width - VIEW.pad * 2) / spanX;
  return {
    height: spanY * scale + VIEW.pad * 2 + EXTRUDE,
    project: ([lon, lat]: [number, number]): [number, number] => [VIEW.pad + (lon - minLon) * lonScale * scale, VIEW.pad + (maxLat - lat) * scale],
  };
}

function ringCentroid(ring: [number, number][]): [number, number] {
  let twiceArea = 0, x = 0, y = 0;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
    const cross = ring[previous][0] * ring[index][1] - ring[index][0] * ring[previous][1];
    twiceArea += cross; x += (ring[previous][0] + ring[index][0]) * cross; y += (ring[previous][1] + ring[index][1]) * cross;
  }
  return twiceArea ? [x / (3 * twiceArea), y / (3 * twiceArea)] : ring[0];
}

function polygonArea(ring: number[][]) {
  let total = 0;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) total += ring[previous][0] * ring[index][1] - ring[index][0] * ring[previous][1];
  return Math.abs(total / 2);
}

function geometryPath(feature: GeoFeature, project: (point: [number, number]) => [number, number]) {
  return rings(feature).map(ring => `${ring.map((point, index) => {
    const [x, y] = project(point as [number, number]); return `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ')} Z`).join(' ');
}

function selectArea(area: ServiceArea) { selectedName.value = area.name; }
function labelPoint(area: ServiceArea): [number, number] { return labelPoints.value[area.name] ?? [0, 0]; }

onMounted(async () => {
  try {
    const response = await fetch('/data/simcoe-municipalities.geojson');
    if (!response.ok) throw new Error(`Map request failed: ${response.status}`);
    const collection = await response.json() as { features: GeoFeature[] };
    const wanted = new Set(serviceAreas.map(area => area.sourceName));
    const features = collection.features.filter(feature => wanted.has(feature.properties.OFFICIAL_MUNICIPAL_NAME));
    const { project, height } = buildProjection(features); viewHeight.value = height;
    const paths: Record<string, string> = {}; const anchors: Record<string, [number, number]> = {};
    serviceAreas.forEach(area => {
      const owned = features.filter(feature => feature.properties.OFFICIAL_MUNICIPAL_NAME === area.sourceName);
      paths[area.name] = owned.map(feature => geometryPath(feature, project)).join(' ');
      const largest = owned.flatMap(rings).sort((a, b) => polygonArea(b) - polygonArea(a))[0];
      if (largest) anchors[area.name] = project(ringCentroid(largest as [number, number][]));
    });
    featurePaths.value = paths; labelPoints.value = anchors;
  } catch {
    loadError.value = true;
  } finally {
    loading.value = false;
  }
});

watch(selectedName, () => {
  if (!details.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.fromTo(details.value, { autoAlpha: .55, x: 18 }, { autoAlpha: 1, x: 0, duration: .42, ease: 'power3.out', overwrite: 'auto' });
});
</script>

<template>
  <section id="service-areas" class="service-areas">
    <div class="container">
      <div class="section-head"><div><div class="eyebrow">{{ serviceAreasSection.eyebrow }}</div><h2>{{ serviceAreasSection.heading }}</h2></div><p>{{ serviceAreasSection.description }}</p></div>
      <div class="map-experience">
        <div class="map-board">
          <span v-if="loading" class="map-loading">{{ serviceAreasSection.loadingLabel }}</span>
          <span v-else-if="loadError" class="map-loading">Map unavailable. Use the municipality list.</span>
          <svg v-else class="map-svg" :viewBox="`0 0 ${VIEW.width} ${viewHeight}`" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="simcoe-map-title simcoe-map-desc">
            <title id="simcoe-map-title">Interactive Barrie and Simcoe County service map</title><desc id="simcoe-map-desc">Official municipal boundaries for A&A service communities. Select a municipality for details.</desc>
            <g class="map-extrude" aria-hidden="true"><path v-for="area in serviceAreas" :key="`extrude-${area.name}`" :d="featurePaths[area.name]" :class="{ active: selectedName === area.name }" :transform="`translate(0 ${EXTRUDE})`" fill-rule="evenodd" /></g>
            <g v-for="area in serviceAreas" :key="area.name" class="map-municipality" :class="{ active: selectedName === area.name }" role="button" tabindex="0" :aria-label="`Show ${area.name} service coverage`" :aria-pressed="selectedName === area.name" @click="selectArea(area)" @keydown.enter.prevent="selectArea(area)" @keydown.space.prevent="selectArea(area)"><path :d="featurePaths[area.name]" fill-rule="evenodd" /></g>
            <g class="map-labels" aria-hidden="true"><text v-for="area in serviceAreas" :key="`label-${area.name}`" :x="labelPoint(area)[0]" :y="labelPoint(area)[1]" text-anchor="middle" dominant-baseline="central" :class="{ small: area.smallLabel, active: selectedName === area.name }"><template v-if="area.labelLines"><tspan v-for="(line,index) in area.labelLines" :key="line" :x="labelPoint(area)[0]" :dy="index ? 15 : -7">{{ line }}</tspan></template><template v-else>{{ area.name }}</template></text></g>
          </svg>
        </div>
        <aside ref="details" class="map-details" aria-live="polite">
          <div class="map-details-top"><span class="stream-footer-note"><MapPin :size="15" aria-hidden="true" /> {{ selected.region }}</span><span class="status"><span class="dot" />{{ serviceAreasSection.statusLabel }}</span></div>
          <h3>{{ selected.name }}</h3><p>{{ selected.nearby }}</p>
          <div class="map-facts">
            <div class="map-fact"><span class="map-fact-label"><Truck :size="15" /> Coverage</span><span class="map-fact-value">{{ serviceAreasSection.coverageNote }}</span></div>
            <div class="map-fact"><span class="map-fact-label"><MapPin :size="15" /> Postal areas</span><span class="map-fact-value">{{ selected.postals }}</span></div>
            <div class="map-fact"><span class="map-fact-label"><Clock3 :size="15" /> Yard hours</span><span class="map-fact-value">{{ serviceAreasSection.hoursNote }}</span></div>
            <div class="map-fact"><span class="map-fact-label"><Navigation :size="15" /> Route</span><span class="map-fact-value">{{ selected.region }}</span></div>
          </div>
          <div class="map-quick-grid"><button v-for="area in serviceAreas" :key="`quick-${area.name}`" type="button" class="tab" :class="{ active: selectedName === area.name }" @click="selectArea(area)">{{ area.name }}</button></div>
          <div class="map-note"><ShieldCheck :size="18" /><div><strong>{{ serviceAreasSection.noteTitle }}</strong><p>{{ serviceAreasSection.note }}</p></div></div>
          <SiteButton href="/#hero" variant="green">{{ serviceAreasSection.cta }}</SiteButton>
          <a :href="`tel:${siteInfo.contact.phoneRaw}`" class="map-phone"><Phone :size="15" /> {{ siteInfo.contact.phoneFormatted }}</a>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped src="../../styles/sections/service-areas.css" />
