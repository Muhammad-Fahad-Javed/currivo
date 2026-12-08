"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface GlobeCity {
  id: string;
  city: string;
  country: string;
  currencyCode: string;
  currencyName: string;
  flagCode: string;
  lat: number;
  lon: number;
  primary?: boolean;
  mobileVisible?: boolean;
  subtlePulse?: boolean;
}

export const GLOBE_CITIES: GlobeCity[] = [
  // 12 primary currency hubs (flag + code pill)
  { id: "nyc", city: "New York", country: "United States", currencyCode: "USD", currencyName: "US Dollar", flagCode: "us", lat: 40.7128, lon: -74.006, primary: true, mobileVisible: true, subtlePulse: true },
  { id: "lon", city: "London", country: "United Kingdom", currencyCode: "GBP", currencyName: "British Pound", flagCode: "gb", lat: 51.5074, lon: -0.1278, primary: true, mobileVisible: true },
  { id: "khi", city: "Karachi", country: "Pakistan", currencyCode: "PKR", currencyName: "Pakistani Rupee", flagCode: "pk", lat: 24.8607, lon: 67.0011, primary: true, mobileVisible: true, subtlePulse: true },
  { id: "gru", city: "São Paulo", country: "Brazil", currencyCode: "BRL", currencyName: "Brazilian Real", flagCode: "br", lat: -23.5505, lon: -46.6333, primary: true, mobileVisible: true },
  { id: "fra", city: "Frankfurt", country: "Eurozone", currencyCode: "EUR", currencyName: "Euro", flagCode: "eu", lat: 50.1109, lon: 8.6821, primary: true, mobileVisible: true },
  { id: "dxb", city: "Dubai", country: "United Arab Emirates", currencyCode: "AED", currencyName: "UAE Dirham", flagCode: "ae", lat: 25.2048, lon: 55.2708, primary: true },
  { id: "ruh", city: "Riyadh", country: "Saudi Arabia", currencyCode: "SAR", currencyName: "Saudi Riyal", flagCode: "sa", lat: 24.7136, lon: 46.6753, primary: true },
  { id: "tyo", city: "Tokyo", country: "Japan", currencyCode: "JPY", currencyName: "Japanese Yen", flagCode: "jp", lat: 35.6762, lon: 139.6503, primary: true, mobileVisible: true, subtlePulse: true },
  { id: "syd", city: "Sydney", country: "Australia", currencyCode: "AUD", currencyName: "Australian Dollar", flagCode: "au", lat: -33.8688, lon: 151.2093, primary: true },
  { id: "tor", city: "Toronto", country: "Canada", currencyCode: "CAD", currencyName: "Canadian Dollar", flagCode: "ca", lat: 43.6532, lon: -79.3832, primary: true },
  { id: "sgp", city: "Singapore", country: "Singapore", currencyCode: "SGD", currencyName: "Singapore Dollar", flagCode: "sg", lat: 1.3521, lon: 103.8198, primary: true },
  { id: "bom", city: "Mumbai", country: "India", currencyCode: "INR", currencyName: "Indian Rupee", flagCode: "in", lat: 19.076, lon: 72.8777, primary: true },

  // 24 additional global currency hubs (crisp circular flag pins across all continents)
  { id: "sha", city: "Shanghai", country: "China", currencyCode: "CNY", currencyName: "Chinese Yuan", flagCode: "cn", lat: 31.2304, lon: 121.4737 },
  { id: "zrh", city: "Zurich", country: "Switzerland", currencyCode: "CHF", currencyName: "Swiss Franc", flagCode: "ch", lat: 47.3769, lon: 8.5417 },
  { id: "hkg", city: "Hong Kong", country: "Hong Kong", currencyCode: "HKD", currencyName: "Hong Kong Dollar", flagCode: "hk", lat: 22.3193, lon: 114.1694 },
  { id: "akl", city: "Auckland", country: "New Zealand", currencyCode: "NZD", currencyName: "New Zealand Dollar", flagCode: "nz", lat: -36.8485, lon: 174.7633 },
  { id: "mex", city: "Mexico City", country: "Mexico", currencyCode: "MXN", currencyName: "Mexican Peso", flagCode: "mx", lat: 19.4326, lon: -99.1332 },
  { id: "dac", city: "Dhaka", country: "Bangladesh", currencyCode: "BDT", currencyName: "Bangladeshi Taka", flagCode: "bd", lat: 23.8103, lon: 90.4125 },
  { id: "ist", city: "Istanbul", country: "Turkey", currencyCode: "TRY", currencyName: "Turkish Lira", flagCode: "tr", lat: 41.0082, lon: 28.9784 },
  { id: "jnb", city: "Johannesburg", country: "South Africa", currencyCode: "ZAR", currencyName: "South African Rand", flagCode: "za", lat: -26.2041, lon: 28.0473, mobileVisible: true },
  { id: "kul", city: "Kuala Lumpur", country: "Malaysia", currencyCode: "MYR", currencyName: "Malaysian Ringgit", flagCode: "my", lat: 3.139, lon: 101.6869 },
  { id: "bkk", city: "Bangkok", country: "Thailand", currencyCode: "THB", currencyName: "Thai Baht", flagCode: "th", lat: 13.7563, lon: 100.5018 },
  { id: "jkt", city: "Jakarta", country: "Indonesia", currencyCode: "IDR", currencyName: "Indonesian Rupiah", flagCode: "id", lat: -6.2088, lon: 106.8456 },
  { id: "mnl", city: "Manila", country: "Philippines", currencyCode: "PHP", currencyName: "Philippine Peso", flagCode: "ph", lat: 14.5995, lon: 120.9842 },
  { id: "sel", city: "Seoul", country: "South Korea", currencyCode: "KRW", currencyName: "South Korean Won", flagCode: "kr", lat: 37.5665, lon: 126.978 },
  { id: "waw", city: "Warsaw", country: "Poland", currencyCode: "PLN", currencyName: "Polish Zloty", flagCode: "pl", lat: 52.2297, lon: 21.0122 },
  { id: "prg", city: "Prague", country: "Czech Republic", currencyCode: "CZK", currencyName: "Czech Koruna", flagCode: "cz", lat: 50.0755, lon: 14.4378 },
  { id: "bud", city: "Budapest", country: "Hungary", currencyCode: "HUF", currencyName: "Hungarian Forint", flagCode: "hu", lat: 47.4979, lon: 19.0402 },
  { id: "buh", city: "Bucharest", country: "Romania", currencyCode: "RON", currencyName: "Romanian Leu", flagCode: "ro", lat: 44.4268, lon: 26.1025 },
  { id: "tlv", city: "Tel Aviv", country: "Israel", currencyCode: "ILS", currencyName: "Israeli New Shekel", flagCode: "il", lat: 32.0853, lon: 34.7818 },
  { id: "doh", city: "Doha", country: "Qatar", currencyCode: "QAR", currencyName: "Qatari Riyal", flagCode: "qa", lat: 25.2854, lon: 51.531 },
  { id: "kwi", city: "Kuwait City", country: "Kuwait", currencyCode: "KWD", currencyName: "Kuwaiti Dinar", flagCode: "kw", lat: 29.3759, lon: 47.9774 },
  { id: "mct", city: "Muscat", country: "Oman", currencyCode: "OMR", currencyName: "Omani Rial", flagCode: "om", lat: 23.588, lon: 58.3829 },
  { id: "sto", city: "Stockholm", country: "Sweden", currencyCode: "SEK", currencyName: "Swedish Krona", flagCode: "se", lat: 59.3293, lon: 18.0686 },
  { id: "osl", city: "Oslo", country: "Norway", currencyCode: "NOK", currencyName: "Norwegian Krone", flagCode: "no", lat: 59.9139, lon: 10.7522 },
  { id: "cph", city: "Copenhagen", country: "Denmark", currencyCode: "DKK", currencyName: "Danish Krone", flagCode: "dk", lat: 55.6761, lon: 12.5683 },
];

const CORRIDOR_PAIRS: [string, string][] = [
  ["nyc", "lon"],
  ["lon", "dxb"],
  ["dxb", "khi"],
  ["khi", "sgp"],
  ["sgp", "tyo"],
  ["gru", "nyc"],
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function isWebGLSupported(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function EarthGlobe({
  onSelectCurrency,
}: {
  onSelectCurrency: (currencyCode: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoveredRef = useRef(false);

  const [selectedCity, setSelectedCity] = useState<GlobeCity>(
    () => GLOBE_CITIES.find((c) => c.currencyCode === "PKR") || GLOBE_CITIES[0]
  );
  const [hoveredCity, setHoveredCity] = useState<GlobeCity | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [webglOk, setWebglOk] = useState(() => isWebGLSupported());
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMounted(true);
      setIsMobileView(window.innerWidth < 768);
    });
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onMq);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglOk) return;

    const isMobile = window.innerWidth < 768;
    let width = container.clientWidth || 460;
    let height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.12, isMobile ? 3.35 : 3.05);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      requestAnimationFrame(() => setWebglOk(false));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Natural directional sunlight + subtle night-side ambient + restrained limb rim (PRESERVED)
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.45);
    sunLight.position.set(5, 1.9, 3.8);
    scene.add(sunLight);

    const ambientLight = new THREE.AmbientLight(0x1e293b, 0.28);
    scene.add(ambientLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
    rimLight.position.set(-5, -1.2, -3);
    scene.add(rimLight);

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(12);
    tiltGroup.rotation.x = THREE.MathUtils.degToRad(8);
    scene.add(tiltGroup);

    const earthGroup = new THREE.Group();
    earthGroup.rotation.y = -Math.PI * 0.64;
    tiltGroup.add(earthGroup);

    const loader = new THREE.TextureLoader();
    const colorMap = loader.load("/textures/earth/earth_atmos_2048.jpg");
    colorMap.colorSpace = THREE.SRGBColorSpace;
    const specularMap = loader.load("/textures/earth/earth_specular_2048.jpg");
    const normalMap = loader.load("/textures/earth/earth_normal_2048.jpg");
    const cloudsMap = loader.load("/textures/earth/earth_clouds_1024.png");

    const segments = isMobile ? 40 : 64;
    const earthGeo = new THREE.SphereGeometry(1, segments, segments);
    const earthMat = new THREE.MeshPhongMaterial({
      map: colorMap,
      specularMap,
      normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      specular: new THREE.Color(0x2a3a4d),
      shininess: 14,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    const cloudGeo = new THREE.SphereGeometry(1.013, segments, segments);
    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudsMap,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // Subtle atmospheric horizon scattering (PRESERVED)
    const atmosGeo = new THREE.SphereGeometry(1.055, segments, segments);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.60 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.8);
          gl_FragColor = vec4(0.45, 0.70, 0.96, 1.0) * intensity * 0.55;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    tiltGroup.add(atmosMesh);

    // 3D geographical surface anchors for all 12 cities
    const visibleCities = isMobile
      ? GLOBE_CITIES.filter((c) => c.mobileVisible)
      : GLOBE_CITIES;

    const cityAnchors: { city: GlobeCity; anchor: THREE.Object3D }[] = [];
    const pinGeo = new THREE.SphereGeometry(0.011, 10, 10);
    const pinMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

    visibleCities.forEach((city) => {
      const pos = latLonToVector3(city.lat, city.lon, 1.018);
      const anchor = new THREE.Mesh(pinGeo, pinMat);
      anchor.position.copy(pos);
      earthGroup.add(anchor);
      cityAnchors.push({ city, anchor });
    });

    // Subtle thin blue-green international route arcs following globe curvature
    const activePairs = isMobile ? CORRIDOR_PAIRS.slice(0, 3) : CORRIDOR_PAIRS;
    const arcTravelers: {
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      offset: number;
      speed: number;
    }[] = [];

    const arcDisposables: { dispose: () => void }[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.011, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xd1fae5,
      transparent: true,
      opacity: 0.85,
    });
    arcDisposables.push(pulseGeo, pulseMat);

    activePairs.forEach(([fromId, toId], idx) => {
      const fromCity = GLOBE_CITIES.find((c) => c.id === fromId);
      const toCity = GLOBE_CITIES.find((c) => c.id === toId);
      if (!fromCity || !toCity) return;

      const start = latLonToVector3(fromCity.lat, fromCity.lon, 1.017);
      const end = latLonToVector3(toCity.lat, toCity.lon, 1.017);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const distance = start.distanceTo(end);
      mid.normalize().multiplyScalar(1.035 + distance * 0.2);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(48);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.34,
      });
      earthGroup.add(new THREE.Line(arcGeo, arcMat));
      arcDisposables.push(arcGeo, arcMat);

      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      earthGroup.add(pulseMesh);

      arcTravelers.push({
        curve,
        mesh: pulseMesh,
        offset: idx * 0.16,
        speed: 0.18 + (idx % 2) * 0.04,
      });
    });

    let dragging = false;
    let prevX = 0;
    let prevY = 0;

    function onPointerDown(e: PointerEvent) {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    }

    function onPointerMove(e: PointerEvent) {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      earthGroup.rotation.y += dx * 0.005;
      tiltGroup.rotation.x = THREE.MathUtils.clamp(
        tiltGroup.rotation.x + dy * 0.0025,
        -0.4,
        0.55
      );
      prevX = e.clientX;
      prevY = e.clientY;
    }

    function onPointerUp() {
      dragging = false;
    }

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let inViewport = true;
    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(container);

    function onResize() {
      if (!container) return;
      width = container.clientWidth || 460;
      height = container.clientHeight || 460;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      setIsMobileView(window.innerWidth < 768);
    }
    window.addEventListener("resize", onResize);

    const tmpWorldPos = new THREE.Vector3();
    const tmpEarthCenter = new THREE.Vector3();
    const tmpNormal = new THREE.Vector3();
    const tmpToCamera = new THREE.Vector3();
    const tmpProj = new THREE.Vector3();

    function projectMarkers() {
      earthGroup.updateMatrixWorld(true);
      earthGroup.getWorldPosition(tmpEarthCenter);

      for (const { city, anchor } of cityAnchors) {
        const el = markerRefs.current[city.id];
        if (!el) continue;

        anchor.getWorldPosition(tmpWorldPos);
        tmpNormal.copy(tmpWorldPos).sub(tmpEarthCenter).normalize();
        tmpToCamera.copy(camera.position).sub(tmpWorldPos).normalize();
        const facing = tmpNormal.dot(tmpToCamera);

        if (facing <= 0.14) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        tmpProj.copy(tmpWorldPos).project(camera);
        const px = (tmpProj.x * 0.5 + 0.5) * width;
        const py = (-tmpProj.y * 0.5 + 0.5) * height;
        const fade = THREE.MathUtils.clamp((facing - 0.14) / 0.2, 0, 1);
        const scale = 0.88 + fade * 0.12;

        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = fade.toFixed(2);
        el.style.pointerEvents = fade > 0.25 ? "auto" : "none";
      }
    }

    let rafId = 0;
    let lastTime = performance.now();

    function animate(now: number) {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!inViewport) return;

      if (!dragging && !reducedMotion && !hoveredRef.current) {
        earthGroup.rotation.y += delta * 0.022;
        cloudMesh.rotation.y += delta * 0.008;
      }

      if (!reducedMotion) {
        arcTravelers.forEach((t) => {
          t.offset = (t.offset + delta * t.speed) % 1;
          t.curve.getPoint(t.offset, t.mesh.position);
        });
      }

      projectMarkers();
      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      earthGeo.dispose();
      earthMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      arcDisposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [webglOk, reducedMotion]);

  const renderedCities = isMobileView
    ? GLOBE_CITIES.filter((c) => c.mobileVisible)
    : GLOBE_CITIES;

  const activeInfo = hoveredCity || selectedCity;

  function handleMarkerClick(city: GlobeCity) {
    setSelectedCity(city);
    onSelectCurrency(city.currencyCode);
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[300px] w-full max-w-[480px] sm:h-[380px] lg:h-[440px]">
        {webglOk ? (
          <>
            <div
              ref={containerRef}
              role="img"
              className="h-full w-full"
              aria-label="Interactive 3D rotating Earth"
            />

            {/* Geographically projected 3D currency markers */}
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                mounted ? "opacity-100" : "opacity-0"
              }`}
            >
              {renderedCities.map((city) => {
                const isSelected = selectedCity.id === city.id;
                const isHovered = hoveredCity?.id === city.id;
                const showPulse = !reducedMotion && (isSelected || city.subtlePulse);

                return (
                  <button
                    key={city.id}
                    ref={(el) => {
                      markerRefs.current[city.id] = el;
                    }}
                    type="button"
                    onClick={() => handleMarkerClick(city)}
                    onMouseEnter={() => {
                      hoveredRef.current = true;
                      setHoveredCity(city);
                    }}
                    onMouseLeave={() => {
                      hoveredRef.current = false;
                      setHoveredCity((cur) => (cur?.id === city.id ? null : cur));
                    }}
                    onFocus={() => setHoveredCity(city)}
                    onBlur={() => setHoveredCity((cur) => (cur?.id === city.id ? null : cur))}
                    aria-label={`${city.country} — ${city.currencyCode} (${city.currencyName})`}
                    style={{ opacity: 0, left: 0, top: 0 }}
                    className={`group absolute flex items-center rounded-full border bg-[#0b1017]/85 text-left transition-colors duration-200 focus:outline-none ${
                      city.primary || isSelected || isHovered
                        ? "gap-1.5 py-0.5 pl-0.5 pr-2"
                        : "p-0.5"
                    } ${
                      isSelected
                        ? "z-20 border-emerald-400/90 ring-2 ring-emerald-400/35"
                        : isHovered
                        ? "z-30 border-white/60"
                        : "z-10 border-white/25 hover:border-white/55"
                    }`}
                  >
                    {/* Restrained outer pulse on selected/featured hubs */}
                    {showPulse && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1 rounded-full border border-emerald-400/35 animate-ping"
                        style={{ animationDuration: "3.6s" }}
                      />
                    )}

                    <span className="relative h-4 w-4 shrink-0 overflow-hidden rounded-full border border-white/30 bg-black/40 sm:h-5 sm:w-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/flags/${city.flagCode}.svg`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-full w-full object-cover"
                      />
                    </span>

                    {(city.primary || isSelected || isHovered) && (
                      <span className="font-mono text-[10px] font-medium tracking-tight text-white sm:text-[11px]">
                        {city.currencyCode}
                      </span>
                    )}

                    {/* Hover / Focus Tooltip */}
                    {isHovered && (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#0b1017]/95 px-2.5 py-1.5 text-left shadow-lg"
                      >
                        <span className="flex items-center gap-1.5 text-[11px] font-medium text-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`/flags/${city.flagCode}.svg`}
                            alt=""
                            width={14}
                            height={14}
                            className="h-3.5 w-3.5 rounded-full object-cover"
                          />
                          <span>{city.country}</span>
                        </span>
                        <span className="mt-0.5 block text-[10px] text-white/75">
                          {city.currencyName}{" "}
                          <span className="font-mono font-semibold text-emerald-300">
                            {city.currencyCode}
                          </span>
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="relative h-60 w-60 overflow-hidden rounded-full border border-dark-border sm:h-72 sm:w-72">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/textures/earth/earth_atmos_2048.jpg"
                alt="Planet Earth view"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>

      {/* Minimal inline caption below globe — never obscures the planet */}
      <div className="mt-2 flex min-h-[28px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-on-dark-muted">
        {activeInfo ? (
          <>
            <span className="inline-flex items-center gap-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/flags/${activeInfo.flagCode}.svg`}
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 rounded-full object-cover"
              />
              <span>
                {activeInfo.city}, {activeInfo.country} ·{" "}
                <span className="font-mono text-on-dark">{activeInfo.currencyCode}</span> (
                {activeInfo.currencyName})
              </span>
            </span>
            <button
              type="button"
              onClick={() => onSelectCurrency(activeInfo.currencyCode)}
              className="font-medium text-on-dark underline underline-offset-4 hover:text-on-dark/80"
            >
              Convert to {activeInfo.currencyCode} →
            </button>
          </>
        ) : (
          <span>Drag globe to inspect · Click a currency marker to select it</span>
        )}
      </div>
    </div>
  );
}
