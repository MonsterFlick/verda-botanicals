import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Droplets, Flower2, Leaf, Sprout, Sun, Wind } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LAYERS = [
  {
    id: 'flora',
    name: 'Native Flora Blanket',
    depth: '140 mm canopy',
    spec: '32 drought-hardy perennial grasses & wild yarrow',
    cooling: '-4.2Â°C roof delta',
  },
  {
    id: 'soil',
    name: 'Volcanic Mineral Soil',
    depth: '110 mm substrate',
    spec: 'Lightweight pumice, expanded shale & slow biochar',
    cooling: '82% rain retention',
  },
  {
    id: 'drain',
    name: 'Root-Safe Drainage',
    depth: '40 mm reservoir',
    spec: 'Recycled honeycomb cells holding capillary moisture',
    cooling: '3.6Ã— slower runoff',
  },
];

const BLOOM_MONTHS = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const BLOOM_VALUES = [28, 52, 78, 94, 88, 74, 58, 36];

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState(LAYERS[0]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { __LENIS__?: typeof lenis }).__LENIS__ = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to('.v-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.25 },
      });

      gsap.from('.v-hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('.v-hero-fade', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.v-canvas', {
        y: 54,
        scale: 0.96,
        opacity: 0,
        duration: 1.15,
        delay: 0.3,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.v-hero-bg', {
        scale: 1.08,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '.v-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.utils.toArray<HTMLElement>('.v-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      gsap.fromTo(
        '.v-bento',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.v-bento-grid', start: 'top 92%', once: true },
        }
      );

      gsap.utils.toArray<SVGPathElement>('.v-draw').forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: path, start: 'top 88%', once: true },
        });
      });

      gsap.fromTo(
        '.v-bloom-bar',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          transformOrigin: 'bottom center',
          scrollTrigger: { trigger: '.v-bloom-chart', start: 'top 90%', once: true },
        }
      );
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-white text-[#0D1A3B]">
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none">
        <div className="v-progress h-full w-full origin-left scale-x-0 bg-[#1D52F0]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-10 py-5">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between text-white">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1D52F0]">
              <Leaf className="w-3.5 h-3.5" />
            </span>
            <span>Verda</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-[0.14em] text-white/90">
            <a href="#districts" className="hover:text-white transition-colors">Districts</a>
            <a href="#systems" className="hover:text-white transition-colors">Soil Systems</a>
            <a href="#bloom" className="hover:text-white transition-colors">Bloom Index</a>
            <a href="#studio" className="hover:text-white transition-colors">Pavilion</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#studio"
              className="hidden sm:inline-flex px-4 py-2 text-xs font-medium border border-white/35 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#1D52F0] transition-colors"
            >
              Field Notes
            </a>
            <a
              href="#districts"
              className="inline-flex px-4 py-2 text-xs font-semibold bg-white text-[#0D1A3B] hover:bg-[#0D1A3B] hover:text-white transition-colors"
            >
              Start a Roof
            </a>
          </div>
        </div>
      </header>

      {/* HERO WITH SKY + MEADOW HORIZON */}
      <section id="top" className="v-hero relative overflow-hidden bg-[#1D52F0] pt-28 sm:pt-32">
        <img
          src="./images/meadow-hero.jpg"
          alt="Cobalt sky meeting a sunlit green rooftop wildflower meadow"
          className="v-hero-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A4CE8]/85 via-[#1D52F0]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#193B14]/75 via-[#193B14]/30 to-transparent" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
          <div className="v-hero-fade inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em]">
            <Flower2 className="w-3.5 h-3.5" />
            <span>99.2% Native Perennial Survival</span>
          </div>

          <h1 className="mt-6 font-serif text-[clamp(3.2rem,7vw,5.9rem)] leading-[0.95] tracking-[-0.02em]">
            <span className="reveal-mask">
              <span className="v-hero-line block">Living meadows</span>
            </span>
            <span className="reveal-mask">
              <span className="v-hero-line block">
                above <span className="italic">every skyline</span>
              </span>
            </span>
          </h1>

          <p className="v-hero-fade mx-auto mt-5 max-w-lg text-sm sm:text-base text-white/85 leading-relaxed">
            We transform flat concrete rooftops into self-sustaining wildflower habitats that cool cities, absorb
            stormwater, and bring pollinators back to dense blocks.
          </p>

          <div className="v-hero-fade mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#districts"
              className="inline-flex items-center gap-2 bg-[#0B1020] px-6 py-3 text-xs font-medium tracking-wide text-white hover:bg-white hover:text-[#0D1A3B] transition-colors"
            >
              Explore Districts
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#systems"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium text-white/95 hover:text-white transition-colors"
            >
              Inspect Soil Layers â†’
            </a>
          </div>
        </div>

        {/* FLOATING ARCHITECTURAL LAYER CANVAS */}
        <div id="systems" className="v-canvas relative z-10 mx-auto mt-12 max-w-[1060px] px-4 sm:px-6">
          <div className="rounded-lg bg-white/96 backdrop-blur-xl shadow-[0_32px_90px_rgba(13,26,59,0.28)] border border-white/70 overflow-hidden">
            {/* Canvas Topbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0D1A3B]/8 px-5 py-3 bg-[#F6F8FC]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0D1A3B]">
                <Sprout className="w-4 h-4 text-[#2F7A28]" />
                <span>Verda Blueprint</span>
                <span className="text-[#0D1A3B]/35">/</span>
                <span className="text-[#0D1A3B]/65">Civic Roof Section B-12</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                {LAYERS.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer)}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      activeLayer.id === layer.id
                        ? 'bg-[#1D52F0] text-white'
                        : 'bg-white text-[#0D1A3B]/70 border border-[#0D1A3B]/10 hover:bg-[#EDF2FF]'
                    }`}
                  >
                    {layer.id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Canvas Body */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#0D1A3B]/8 p-5 space-y-3 bg-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D52F0]">Active Stratum</p>
                <h3 className="font-serif text-3xl leading-none text-[#0D1A3B]">{activeLayer.name}</h3>
                <p className="text-xs leading-relaxed text-[#4C5A7A]">{activeLayer.spec}</p>
                <div className="pt-3 border-t border-[#0D1A3B]/8 grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <span className="block font-mono text-[9px] uppercase text-[#6D7994]">Depth</span>
                    <span className="font-semibold text-[#0D1A3B]">{activeLayer.depth}</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase text-[#6D7994]">Impact</span>
                    <span className="font-semibold text-[#2F7A28]">{activeLayer.cooling}</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 p-6 bg-[radial-gradient(#D7E1F5_1px,transparent_1px)] [background-size:18px_18px] flex flex-col justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                  {LAYERS.map((layer, idx) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer)}
                      className={`text-left p-4 rounded-md border transition-all duration-300 cursor-pointer ${
                        activeLayer.id === layer.id
                          ? 'bg-white border-[#1D52F0] shadow-[0_12px_30px_rgba(29,82,240,0.14)] -translate-y-0.5'
                          : 'bg-white/80 border-[#0D1A3B]/10 hover:border-[#1D52F0]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-[#6D7994]">
                        <span>0{idx + 1}</span>
                        <span>{layer.depth.split(' ')[0]}mm</span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-[#0D1A3B]">{layer.name}</p>
                      <p className="mt-1 text-[11px] text-[#2F7A28] font-medium">{layer.cooling}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Civic Partner Strip over Meadow */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 py-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/90">
          <span>Nordic Canopy</span>
          <span>Oslo Parks</span>
          <span>Botanica Lab</span>
          <span>Alder Works</span>
          <span>Meadow Trust</span>
        </div>
      </section>

      {/* BENTO DISTRICTS SECTION */}
      <section id="districts" className="py-24 sm:py-28 px-6 bg-white">
        <div className="mx-auto max-w-[1220px]">
          <div className="v-reveal inline-flex items-center gap-2 rounded-full bg-[#F1F4FA] border border-[#0D1A3B]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0D1A3B] mb-6">
            <Sun className="w-3.5 h-3.5 text-[#1D52F0]" />
            <span>District Applications</span>
          </div>

          <div className="v-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="font-serif text-[clamp(2.5rem,4.8vw,4rem)] leading-[0.98] tracking-[-0.02em] text-[#0D1A3B]">
              Wild habitats for
              <br />
              every neighborhood
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#526080]">
              Verda coordinates structural engineers, botanists, and municipal rainwater planners so living roofs thrive
              across decades.
            </p>
          </div>

          <div className="v-bento-grid grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* 1/3 Card */}
            <div className="v-bento lg:col-span-5 relative overflow-hidden rounded-lg min-h-[340px] p-8 text-white flex flex-col justify-between bg-[#0E2B7A]">
              <img
                src="./images/meadow-hero.jpg"
                alt="Green meadow canopy texture"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-35 mix-blend-luminosity"
              />
              <div className="relative z-10 flex items-center justify-center my-6">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#1D52F0] shadow-xl">
                  <Wind className="w-9 h-9" />
                  <span className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#2F7A28] text-white border-2 border-white">
                    <Droplets className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div className="relative z-10 text-center">
                <h3 className="text-xl font-semibold tracking-tight">Civic Cooling Corridors</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80 max-w-xs mx-auto">
                  Linking library, school, and transit roofs to lower peak summer heat islands across dense districts.
                </p>
              </div>
            </div>

            {/* 2/3 Card */}
            <div className="v-bento lg:col-span-7 relative overflow-hidden rounded-lg min-h-[340px] p-8 text-white flex flex-col justify-between bg-[#102E82]">
              <img
                src="./images/meadow-hero.jpg"
                alt="Native meadow soil texture"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-40"
              />
              <div className="relative z-10 grid grid-cols-3 gap-3 my-4">
                {[
                  { label: 'Survey', title: 'Load & Sun Map', note: 'Static check' },
                  { label: 'Seed', title: 'Native Broadcast', note: '32 species' },
                  { label: 'Thrive', title: 'Annual Check', note: 'Low water' },
                ].map((node, i) => (
                  <div
                    key={node.title}
                    className={`rounded-md border p-4 backdrop-blur-md ${
                      i === 1
                        ? 'bg-[#1D52F0]/90 border-white/60 shadow-xl'
                        : 'bg-[#0A1E5A]/80 border-white/20'
                    }`}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/70">{node.label}</span>
                    <p className="mt-2 text-xs sm:text-sm font-semibold">{node.title}</p>
                    <p className="mt-1 text-[10px] text-white/75">{node.note}</p>
                  </div>
                ))}
              </div>
              <div className="relative z-10 text-center">
                <h3 className="text-xl font-semibold tracking-tight">Botanical Hydrology &amp; Drainage</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80 max-w-md mx-auto">
                  Volcanic mineral beds store cloudburst rain right where it lands, preventing sewer overflow while
                  irrigating perennial roots.
                </p>
              </div>
            </div>

            {/* Full-width Bloom Index Card */}
            <div
              id="bloom"
              className="v-bento v-bloom-chart lg:col-span-12 relative overflow-hidden rounded-lg p-8 sm:p-10 text-white bg-gradient-to-br from-[#0F2F8A] via-[#1D52F0] to-[#235432]"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                    Seasonal Bloom Index
                  </span>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl leading-none">
                    Peak pollinator activity, March to October
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white text-[#0D1A3B] px-4 py-1.5 font-mono text-xs font-medium">
                  +42 species recorded
                </span>
              </div>

              <div className="grid grid-cols-8 gap-3 sm:gap-5 items-end h-44 border-b border-white/20 pb-3">
                {BLOOM_VALUES.map((val, i) => (
                  <div key={BLOOM_MONTHS[i]} className="flex flex-col items-center gap-2 h-full justify-end">
                    <div
                      className="v-bloom-bar w-full rounded-t-sm bg-white/85 hover:bg-white transition-colors"
                      style={{ height: `${val}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-8 gap-3 sm:gap-5 text-center font-mono text-[10px] uppercase tracking-wider text-white/75">
                {BLOOM_MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAVILION FEATURE */}
      <section id="studio" className="bg-[#F4F7FC] py-24 px-6">
        <div className="mx-auto max-w-[1220px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 v-reveal">
            <div className="overflow-hidden rounded-lg shadow-[0_24px_60px_rgba(13,26,59,0.12)]">
              <img
                src="./images/timber-pavilion.jpg"
                alt="Nordic timber pavilion topped with native wildflower meadow roof"
                className="w-full aspect-[16/10] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
          <div className="lg:col-span-5 v-reveal">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1D52F0]">
              Case Study Â· Aarhus
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2.3rem,4vw,3.4rem)] leading-[1.02] text-[#0D1A3B]">
              Timber Pavilion &amp; Meadow Deck
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#526080]">
              Built with cross-laminated local pine and seeded with coastal yarrow, fescue, and wild thyme. In its first
              summer, roof surface temperatures dropped by 19Â°C compared to surrounding asphalt.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#0D1A3B]/10 pt-6">
              <div>
                <p className="font-serif text-4xl text-[#0D1A3B]">1,420mÂ²</p>
                <p className="font-mono text-[10px] uppercase text-[#6D7994] mt-1">Living Roof Area</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-[#2F7A28]">-19Â°C</p>
                <p className="font-mono text-[10px] uppercase text-[#6D7994] mt-1">Peak Surface Drop</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0D1A3B] text-white py-20 px-6">
        <div className="mx-auto max-w-[1220px] flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <p className="font-serif text-[clamp(3.6rem,9vw,7.5rem)] leading-[0.85] tracking-[-0.02em]">
              Verda<span className="text-[#5F8BFF]">.</span>
            </p>
            <p className="mt-4 text-xs text-white/60 max-w-sm">
              Urban meadow architecture and native wildflower roof restoration across Copenhagen, Oslo, and Zurich.
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-2">
            <a
              href="https://sowebuild.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 hover:text-white transition-colors"
            >
              <img src="./brand/sowebuild-symbol.svg" alt="SoWeBuild" className="h-3.5 w-3.5" />
              <span>Crafted by sowebuild.in</span>
            </a>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
              Â© 2027 Verda Botanicals Lab
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
