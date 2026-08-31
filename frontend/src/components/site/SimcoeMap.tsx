"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Clock3, MapPin, Navigation, Phone, ShieldCheck, Truck } from "lucide-react";
import { serviceAreas, serviceAreasSection, siteInfo, type ServiceArea } from "@/data/data";
import { SiteButton } from "./SiteButton";
import { cn } from "@/lib/utils";

interface GeoFeature {
  geometry: { type: "Polygon" | "MultiPolygon"; coordinates: number[][][] | number[][][][] };
  properties: { OFFICIAL_MUNICIPAL_NAME: string };
}

const VIEW = { width: 820, pad: 34 };
const EXTRUDE = 26;

type Ring = number[][];

function rings(feature: GeoFeature): Ring[] {
  const polygons =
    feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates as number[][][]]
      : (feature.geometry.coordinates as number[][][][]);
  return polygons.flatMap((polygon) => polygon as Ring[]);
}


function buildProjection(features: GeoFeature[]) {
  let minLon = Infinity,
    maxLon = -Infinity,
    minLat = Infinity,
    maxLat = -Infinity;
  features.forEach((feature) =>
    rings(feature).forEach((ring) =>
      ring.forEach(([lon, lat]) => {
        minLon = Math.min(minLon, lon);
        maxLon = Math.max(maxLon, lon);
        minLat = Math.min(minLat, lat);
        maxLat = Math.max(maxLat, lat);
      })
    )
  );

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

function ringCentroid(ring: [number, number][]): [number, number] {
  let twiceArea = 0,
    x = 0,
    y = 0;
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
  return rings(feature)
    .map(
      (ring) =>
        ring
          .map((point, index) => {
            const [x, y] = project(point as [number, number]);
            return `${index ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ") + " Z"
    )
    .join(" ");
}

export default function SimcoeMap() {
  const [selectedName, setSelectedName] = useState(serviceAreas[0].name);
  const [loading, setLoading] = useState(true);
  const [featurePaths, setFeaturePaths] = useState<Record<string, string>>({});
  const [labelPoints, setLabelPoints] = useState<Record<string, [number, number]>>({});
  const [viewHeight, setViewHeight] = useState(760);
  const detailsRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  const selected = useMemo<ServiceArea>(
    () => serviceAreas.find((area) => area.name === selectedName) ?? serviceAreas[0],
    [selectedName]
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/data/simcoe-municipalities.geojson")
      .then((response) => response.json())
      .then((collection: { features: GeoFeature[] }) => {
        if (cancelled) return;
        const wanted = new Set(serviceAreas.map((area) => area.sourceName));
        const features = collection.features.filter((feature) => wanted.has(feature.properties.OFFICIAL_MUNICIPAL_NAME));
        const { project, height } = buildProjection(features);
        setViewHeight(height);

        const paths: Record<string, string> = {};
        const anchors: Record<string, [number, number]> = {};
        serviceAreas.forEach((area) => {
          const owned = features.filter((feature) => feature.properties.OFFICIAL_MUNICIPAL_NAME === area.sourceName);
          paths[area.name] = owned.map((feature) => geometryPath(feature, project)).join(" ");
          const largest = owned
            .flatMap(rings)
            .sort((a, b) => polygonArea(b) - polygonArea(a))[0];
          if (largest) anchors[area.name] = project(ringCentroid(largest as [number, number][]));
        });
        setFeaturePaths(paths);
        setLabelPoints(anchors);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!detailsRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      detailsRef.current,
      { opacity: 0.55, x: 18 },
      { opacity: 1, x: 0, duration: 0.42, ease: "power3.out" }
    );
  }, [selectedName]);

  function selectArea(area: ServiceArea) {
    setSelectedName(area.name);
  }

  function onAreaKeydown(event: React.KeyboardEvent, area: ServiceArea) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectArea(area);
    }
  }

  const labelPoint = (area: ServiceArea): [number, number] => labelPoints[area.name] ?? [0, 0];

  return (
    <section id="service-areas" className="service-areas">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ color: "var(--lime)" }}>
              {serviceAreasSection.eyebrow}
            </div>
            <h2>{serviceAreasSection.heading}</h2>
          </div>
          <p>{serviceAreasSection.description}</p>
        </div>

        <div className="map-experience">
          <div className="map-board">
            {loading ? (
              <span className="map-loading">{serviceAreasSection.loadingLabel}</span>
            ) : (
              <svg
                className="map-svg"
                viewBox={`0 0 ${VIEW.width} ${viewHeight}`}
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-labelledby="simcoe-map-title simcoe-map-desc"
              >
                <title id="simcoe-map-title">Interactive Barrie and Simcoe County service map</title>
                <desc id="simcoe-map-desc">
                  Official municipal boundaries for A&amp;A service communities. Select a municipality for details.
                </desc>

                <g className="map-extrude" aria-hidden="true">
                  {serviceAreas.map((area) => (
                    <path
                      key={`extrude-${area.name}`}
                      d={featurePaths[area.name]}
                      className={cn(selectedName === area.name && "active")}
                      transform={`translate(0 ${EXTRUDE})`}
                      fillRule="evenodd"
                    />
                  ))}
                </g>

                {serviceAreas.map((area) => (
                  <g
                    key={area.name}
                    className={cn("map-municipality", selectedName === area.name && "active")}
                    role="button"
                    tabIndex={0}
                    aria-label={`Show ${area.name} service coverage`}
                    aria-pressed={selectedName === area.name}
                    onClick={() => selectArea(area)}
                    onKeyDown={(event) => onAreaKeydown(event, area)}
                  >
                    <path d={featurePaths[area.name]} fillRule="evenodd" />
                  </g>
                ))}

                <g className="map-labels" aria-hidden="true">
                  {serviceAreas.map((area) => {
                    const [x, y] = labelPoint(area);
                    return (
                      <text
                        key={`label-${area.name}`}
                        x={x}
                        y={y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className={cn(area.smallLabel && "small", selectedName === area.name && "active")}
                      >
                        {area.labelLines ? (
                          area.labelLines.map((line, index) => (
                            <tspan key={line} x={x} dy={index ? 15 : -7}>
                              {line}
                            </tspan>
                          ))
                        ) : (
                          area.name
                        )}
                      </text>
                    );
                  })}
                </g>
              </svg>
            )}
          </div>

          <aside className="map-details" ref={detailsRef} aria-live="polite">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <span className="stream-footer-note">
                <MapPin size={15} /> {selected.region}
              </span>
              <span className="status">
                <span className="dot"></span>
                {serviceAreasSection.statusLabel}
              </span>
            </div>

            <h3>{selected.name}</h3>
            <p>{selected.nearby}</p>

            <div className="map-facts">
              <div className="map-fact">
                <span className="map-fact-label">
                  <Truck size={15} /> Coverage
                </span>
                <span className="map-fact-value">{serviceAreasSection.coverageNote}</span>
              </div>
              <div className="map-fact">
                <span className="map-fact-label">
                  <MapPin size={15} /> Postal areas
                </span>
                <span className="map-fact-value">{selected.postals}</span>
              </div>
              <div className="map-fact">
                <span className="map-fact-label">
                  <Clock3 size={15} /> Yard hours
                </span>
                <span className="map-fact-value">{serviceAreasSection.hoursNote}</span>
              </div>
              <div className="map-fact">
                <span className="map-fact-label">
                  <Navigation size={15} /> Route
                </span>
                <span className="map-fact-value">{selected.region}</span>
              </div>
            </div>

            <div className="map-quick-grid">
              {serviceAreas.map((area) => (
                <button
                  key={`quick-${area.name}`}
                  className={cn("tab", selectedName === area.name && "active")}
                  onClick={() => selectArea(area)}
                  type="button"
                >
                  {area.name}
                </button>
              ))}
            </div>

            <div className="map-note">
              <ShieldCheck size={18} />
              <div>
                <strong>{serviceAreasSection.noteTitle}</strong>
                <p>{serviceAreasSection.note}</p>
              </div>
            </div>

            <SiteButton href="#hero" variant="green" className="mt-6" style={{ width: "100%", justifyContent: "center" }}>
              {serviceAreasSection.cta}
            </SiteButton>
            <a href={`tel:${siteInfo.contact.phoneRaw}`} className="map-phone">
              <Phone size={15} /> {siteInfo.contact.phoneFormatted}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
