import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowDown, ArrowRight, Camera, Check, ChevronRight, CircleHelp, Clock3, ShieldCheck, Sparkles, Search, X } from "lucide-react";
import { Header } from "@/components/Header";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import Footer from "@/components/Footer";
import LocalSEOSection from "@/components/seo/LocalSEOSection";

const cameraModels: Record<string, string[]> = {
  "Sony": [
    "Alpha 1", "Alpha 1 II", "Alpha 9", "Alpha 9 II",
    "Alpha 9 III", "Alpha 7", "Alpha 7 II", "Alpha 7 III",
    "Alpha 7 IV", "Alpha 7 V", "Alpha 7R", "Alpha 7R II",
    "Alpha 7R III", "Alpha 7R IV", "Alpha 7R V", "Alpha 7S",
    "Alpha 7S II", "Alpha 7S III", "Alpha 7C", "Alpha 7C II",
    "Alpha 7CR", "Alpha 7C R", "A3000", "A5000",
    "A5100", "A6000", "A6100", "A6300",
    "A6400", "A6500", "A6600", "A6700",
    "NEX-5", "NEX-6", "NEX-7", "ZV-E10",
    "ZV-E10 II", "ZV-E1", "ZV-1", "ZV-1 II",
    "ZV-1F", "RX1R II", "RX10 III", "RX10 IV",
    "RX100 III", "RX100 IV", "RX100 V", "RX100 VI",
    "RX100 VII", "FX3", "FX30", "FX6",
    "FX9",
  ],
  "Canon": [
    "EOS R1", "EOS R3", "EOS R5", "EOS R5 Mark II",
    "EOS R6", "EOS R6 Mark II", "EOS R6 Mark III", "EOS R7",
    "EOS R8", "EOS R10", "EOS R50", "EOS R50 V",
    "EOS R100", "EOS RP", "EOS Ra", "EOS 5D",
    "EOS 5D Mark II", "EOS 5D Mark III", "EOS 5D Mark IV", "EOS 5DS",
    "EOS 5DS R", "EOS 6D", "EOS 6D Mark II", "EOS 7D",
    "EOS 7D Mark II", "EOS 90D", "EOS 80D", "EOS 77D",
    "EOS 70D", "EOS 60D", "EOS 50D", "EOS 40D",
    "EOS 250D", "EOS 200D", "EOS 200D II", "EOS 850D",
    "EOS 800D", "EOS 750D", "EOS 700D", "EOS 600D",
    "EOS 550D", "EOS 4000D", "EOS 2000D", "EOS 1300D",
    "EOS 1200D", "EOS M", "EOS M50", "EOS M50 Mark II",
    "EOS M6 Mark II", "EOS M200", "PowerShot G1 X Mark III", "PowerShot G5 X",
    "PowerShot G7 X Mark II", "PowerShot G7 X Mark III", "PowerShot G9 X", "PowerShot SX70 HS",
    "PowerShot V10", "PowerShot V1", "EOS C70", "EOS C80",
    "EOS C300", "EOS C500",
  ],
  "Nikon": [
    "Z9", "Z8", "Z7", "Z7 II",
    "Z6", "Z6 II", "Z6 III", "Z5",
    "Z5 II", "Zf", "Zfc", "Z50",
    "Z50 II", "Z30", "D6", "D5",
    "D850", "D810", "D800", "D780",
    "D750", "D7500", "D7200", "D7100",
    "D7000", "D5600", "D5500", "D5300",
    "D5200", "D3500", "D3400", "D3300",
    "D3200", "D500", "D300S", "D300",
    "D90", "D80", "D60", "D40",
    "Coolpix P1000", "Coolpix P950", "Coolpix P900", "Coolpix A1000",
    "Coolpix B600", "Coolpix W300",
  ],
  "Fujifilm": [
    "GFX100", "GFX100 II", "GFX100S", "GFX100S II",
    "GFX50S", "GFX50S II", "GFX50R", "X-H1",
    "X-H2", "X-H2S", "X-Pro1", "X-Pro2",
    "X-Pro3", "X-T1", "X-T2", "X-T3",
    "X-T4", "X-T5", "X-T50", "X-S10",
    "X-S20", "X-E1", "X-E2", "X-E3",
    "X-E4", "X-M5", "X-A3", "X-A5",
    "X-A7", "X100", "X100S", "X100T",
    "X100F", "X100V", "X100VI", "XF10",
    "FinePix XP140", "Instax Mini Evo", "Instax Mini 99",
  ],
  "Panasonic Lumix": [
    "Lumix S1", "Lumix S1R", "Lumix S1H", "Lumix S5",
    "Lumix S5 II", "Lumix S5 IIX", "Lumix S9", "Lumix S1R II",
    "Lumix GH4", "Lumix GH5", "Lumix GH5 II", "Lumix GH5S",
    "Lumix GH6", "Lumix GH7", "Lumix G9", "Lumix G9 II",
    "Lumix G7", "Lumix G85", "Lumix G95", "Lumix G100",
    "Lumix GX8", "Lumix GX9", "Lumix GM1", "Lumix LX100",
    "Lumix LX100 II", "Lumix FZ1000", "Lumix FZ1000 II", "Lumix FZ2500",
    "Lumix TZ100", "Lumix TZ200",
  ],
  "OM System / Olympus": [
    "OM-1", "OM-1 Mark II", "OM-3", "OM-5",
    "OM-D E-M1", "OM-D E-M1 II", "OM-D E-M1 III", "OM-D E-M1X",
    "OM-D E-M5", "OM-D E-M5 II", "OM-D E-M5 III", "OM-D E-M10",
    "OM-D E-M10 II", "OM-D E-M10 III", "OM-D E-M10 IV", "PEN-F",
    "PEN E-PL7", "PEN E-PL8", "PEN E-PL9", "PEN E-PL10",
    "E-5", "E-3", "Tough TG-6", "Tough TG-7",
  ],
  "Leica": [
    "M8", "M9", "M10", "M10-R",
    "M10-P", "M11", "M11-P", "M11-D",
    "M Monochrom", "M10 Monochrom", "Q", "Q2",
    "Q2 Monochrom", "Q3", "Q3 43", "SL",
    "SL2", "SL2-S", "SL3", "CL",
    "TL2", "D-Lux 7", "D-Lux 8", "V-Lux 5",
    "Sofort 2",
  ],
  "GoPro": [
    "HERO", "HERO3", "HERO3+", "HERO4",
    "HERO5 Black", "HERO6 Black", "HERO7 Black", "HERO8 Black",
    "HERO9 Black", "HERO10 Black", "HERO11 Black", "HERO12 Black",
    "HERO13 Black", "HERO11 Mini", "HERO Session", "MAX",
    "MAX 360", "Fusion",
  ],
  "DJI": [
    "Osmo Action", "Osmo Action 2", "Osmo Action 3", "Osmo Action 4",
    "Osmo Action 5 Pro", "Osmo Pocket", "Osmo Pocket 2", "Osmo Pocket 3",
    "Action 2 Dual-Screen Combo", "Ronin 4D",
  ],
  "Kodak": [
    "Pixpro AZ421", "Pixpro AZ425", "Pixpro AZ528", "Pixpro FZ45",
    "Pixpro FZ55", "Pixpro WPZ2", "Pixpro S-1", "EasyShare Z990",
    "EasyShare M series", "Ektar H35", "Mini Shot 2", "Mini Shot 3",
  ],
  "Ricoh / Pentax": [
    "GR", "GR II", "GR III", "GR IIIx",
    "GR III HDF", "GR IV", "Theta SC2", "Theta Z1",
    "Pentax K-1", "K-1 Mark II", "K-3", "K-3 Mark III",
    "K-70", "KP", "K-50", "K-5",
    "K-5 II", "K-30", "K-01", "645Z",
    "Q-S1", "WG-6",
  ],
  "Hasselblad": [
    "X1D", "X1D II 50C", "X2D 100C", "907X",
    "907X 50C", "907X 100C", "500C/M", "503CW",
    "501C", "H5D", "H6D", "H6D-100c",
  ],
  "Sigma": [
    "fp", "fp L", "sd Quattro", "sd Quattro H",
    "DP1 Merrill", "DP2 Merrill", "DP3 Merrill", "dp0 Quattro",
    "dp1 Quattro", "dp2 Quattro", "dp3 Quattro",
  ],
  "Blackmagic Design": [
    "Pocket Cinema Camera 4K", "Pocket Cinema Camera 6K", "Pocket Cinema Camera 6K Pro", "Pocket Cinema Camera 6K G2",
    "Cinema Camera 6K", "URSA Mini Pro 4.6K", "URSA Mini Pro 12K", "PYXIS 6K",
  ],
  "GoPro / Insta360": [
    "Insta360 ONE X", "ONE X2", "ONE X3", "X4",
    "X5", "ONE RS", "ONE R", "Ace",
    "Ace Pro", "Ace Pro 2", "GO 2", "GO 3",
    "GO 3S", "X2", "Pro 2", "Titan",
  ],
  "Other brands": [
    "Sony-compatible cinema cameras", "Canon cinema cameras", "Nikon film cameras", "Minolta film cameras",
    "Yashica film cameras", "Mamiya medium format cameras", "Phase One cameras", "Zeiss cameras",
    "JVC cameras", "RED cinema cameras", "ARRI cameras", "Vivitar cameras",
    "Polaroid cameras", "Lomography cameras",
  ],
};

const cameraBrands = Object.keys(cameraModels);

const Cameras = () => {
  const [selected, setSelected] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredModels = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return cameraBrands
      .map((brand) => ({
        brand,
        models: cameraModels[brand].filter((model) =>
          !term || model.toLowerCase().includes(term) || brand.toLowerCase().includes(term)
        ),
      }))
      .filter((group) => group.models.length > 0);
  }, [searchTerm]);

  const chooseModel = (name: string) => {
    setSelected(name);
    setSearchTerm(name);
    setDropdownOpen(false);
    window.setTimeout(() => {
      document.getElementById("camera-quote")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
  };

  const scrollToModels = () => document.getElementById("camera-models")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Helmet>
        <title>Sell Cameras in Toronto & GTA | DSLR and Mirrorless | Road2Resell</title>
        <meta name="description" content="Sell your used DSLR, mirrorless or action camera for cash in Toronto and the GTA. Get a free quote, free doorstep pickup throughout the GTA and cash paid on the spot at collection." />
        <meta name="keywords" content="sell camera, sell DSLR, sell mirrorless camera, sell camera lens, Sony camera buyer, Canon camera buyer" />
        <link rel="canonical" href="https://road2resell.ca/cameras" />
        <meta property="og:title" content="Sell Cameras & Lenses | Road2Resell" />
        <meta property="og:description" content="Turn your camera gear into cash with a simple, convenient quote process." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://road2resell.ca/cameras" />
      </Helmet>

      <div className="min-h-screen bg-white text-[#171b19]">
        <Header />

        <section id="camera-models" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4d805b]">Find your camera</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">Select Your Camera</h2>
              <p className="mx-auto mt-4 max-w-2xl text-[#748078]">
                Search by camera brand or model. Select your camera and we’ll take you straight to the quote form.
              </p>
            </div>

            <div className="relative mx-auto mt-10 max-w-2xl">
              <label htmlFor="camera-search" className="mb-3 block text-sm font-semibold text-[#26352a]">
                Search or select your camera model
              </label>
              <div className="relative">
                <Search size={19} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#829087]" />
                <input
                  id="camera-search"
                  type="text"
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setSelected("");
                    setDropdownOpen(true);
                  }}
                  onFocus={() => setDropdownOpen(true)}
                  placeholder="Start typing a brand or model (e.g. Sony A7 IV)"
                  autoComplete="off"
                  aria-expanded={dropdownOpen}
                  aria-controls="camera-model-options"
                  role="combobox"
                  className="w-full rounded-2xl border border-[#dce5dd] bg-white py-5 pl-14 pr-12 text-base text-[#202923] shadow-sm outline-none transition placeholder:text-[#a0aaa2] focus:border-[#477d55] focus:ring-4 focus:ring-[#477d55]/10"
                />
                {searchTerm && (
                  <button
                    type="button"
                    aria-label="Clear camera search"
                    onClick={() => {
                      setSearchTerm("");
                      setSelected("");
                      setDropdownOpen(true);
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#829087] hover:bg-[#f1f5f1]"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              {dropdownOpen && (
                <div
                  id="camera-model-options"
                  role="listbox"
                  className="absolute z-30 mt-2 max-h-[360px] w-full overflow-y-auto rounded-2xl border border-[#e1e9e2] bg-white p-3 shadow-[0_24px_65px_-28px_rgba(20,48,30,0.35)]"
                >
                  {filteredModels.length > 0 ? filteredModels.map((group) => (
                    <div key={group.brand} className="mb-3 last:mb-0">
                      <p className="sticky top-0 rounded-lg bg-[#f3f7f3] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#52705a]">
                        {group.brand}
                      </p>
                      <div className="mt-1 grid grid-cols-1 gap-1 sm:grid-cols-2">
                        {group.models.map((model) => (
                          <button
                            type="button"
                            role="option"
                            aria-selected={selected === model}
                            key={`${group.brand}-${model}`}
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => chooseModel(model)}
                            className="rounded-xl px-3 py-2.5 text-left text-sm text-[#344239] transition hover:bg-[#edf5ef] hover:text-[#183c29]"
                          >
                            {model}
                          </button>
                        ))}
                      </div>
                    </div>
                  )) : (
                    <p className="px-3 py-5 text-center text-sm text-[#778279]">
                      No exact match found. Choose “Other / Not Listed” below.
                    </p>
                  )}
                  <div className="mt-3 border-t border-[#edf0ed] pt-3">
                    <button
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => chooseModel(searchTerm.trim() ? `Other camera: ${searchTerm.trim()}` : "Other / Not Listed")}
                      className="w-full rounded-xl bg-[#f4f8f4] px-4 py-3 text-left text-sm font-semibold text-[#315d40] transition hover:bg-[#e8f1e9]"
                    >
                      + Use a different camera / model not listed
                    </button>
                  </div>
                </div>
              )}

              {selected && (
                <div className="mt-4 flex items-center justify-between rounded-xl border border-[#d8e6da] bg-[#f4f8f4] px-5 py-4 text-sm">
                  <span className="text-[#526458]">Selected camera: <strong className="text-[#244a31]">{selected}</strong></span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected("");
                      setSearchTerm("");
                      setDropdownOpen(true);
                    }}
                    className="font-semibold text-[#477d55] hover:underline"
                  >
                    Change
                  </button>
                </div>
              )}
            </div>

            <div className="mt-8 rounded-2xl border border-[#dce8dd] bg-[#f5f8f5] px-6 py-6 text-center">
              <h3 className="text-lg font-bold text-[#183c29]">We buy cameras from all major brands.</h3>
              <p className="mt-2 text-sm leading-6 text-[#627267]">
                Can’t find your exact model? Select “Other / Not Listed” and enter the camera details in the quote form. Our team can review older and less common models too.
              </p>
            </div>
          </div>
        </section>

        <section id="camera-quote" className="scroll-mt-16 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8 rounded-[1.75rem] bg-[#183c29] px-7 py-9 text-white md:flex md:items-center md:justify-between md:px-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b8d2bd]">Ready when you are</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">Let’s find your gear a new home.</h2>
                <p className="mt-2 text-sm text-white/65">A free quote is the first step. No pressure to proceed.</p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#d5e6d8] md:mt-0">
                <CircleHelp size={18} /> Questions? Call <a className="underline underline-offset-4" href="tel:+19426603737">our team</a>
              </div>
            </div>

            {selected && (
              <div className="mb-5 flex items-center justify-between rounded-xl border border-[#d8e6da] bg-[#f4f8f4] px-5 py-4 text-sm">
                <span className="text-[#526458]">Selected item: <strong className="text-[#244a31]">{selected}</strong></span>
                <button onClick={() => setSelected("")} className="font-semibold text-[#477d55]">Clear</button>
              </div>
            )}

            <QuoteFormSection selectedConsole={selected} />
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#f5f7f4]">
          <div className="absolute -right-24 -top-28 h-[520px] w-[520px] rounded-full bg-[#dce9df] blur-3xl opacity-70" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[0.95fr_1.05fr] md:py-24">
            <div className="max-w-xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e2d8] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315d40]">
                <Camera size={14} /> The camera collection
              </div>

              <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Sell cameras in Toronto<br /><span className="text-[#3f7650]">& the GTA.</span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-7 text-[#66716a] md:text-lg">
                Ready to part with your camera gear? Turn your DSLR, mirrorless body, lenses and accessories into value—with a straightforward quote and a convenient handoff.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button onClick={scrollToModels} className="inline-flex items-center gap-3 rounded-full bg-[#183c29] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#28563a]">
                  Explore cameras <ArrowDown size={16} />
                </button>
                <a href="tel:+19426603737" className="rounded-full border border-[#cbd6cd] bg-white px-7 py-4 text-sm font-semibold text-[#244a31] transition hover:border-[#244a31]">Talk to our team</a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#68736c]">
                <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> Free quote</span>
                <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> No obligation</span>
                <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#3f7650]" /> Simple process</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute inset-8 rounded-[2.5rem] bg-[#dce8dd] blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] bg-[#e7ece7] shadow-[0_35px_90px_-45px_rgba(20,48,30,0.45)]">
                <img src="/images/cameras.jpg" alt="Camera equipment and photography gear" className="h-[340px] w-full object-cover sm:h-[470px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101a13]/50 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/75">Make room for</p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight">What’s next.</p>
                  </div>
                  <div className="rounded-full border border-white/40 bg-white/15 p-3 backdrop-blur"><Camera size={22} /></div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:block">
                <p className="text-xs font-medium text-[#778078]">A better way to sell</p>
                <p className="mt-1 text-sm font-semibold text-[#244a31]">Camera bodies · Lenses · Gear</p>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial hero */}

        {/* Brand strip */}
        <section className="border-b border-[#edf0ed] bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-7 text-sm text-[#8a938c]">
            <span className="text-xs font-bold uppercase tracking-[0.18em]">We’re interested in gear from</span>
            {cameraBrands.map((brand) => (
              <span key={brand} className="text-sm font-semibold tracking-tight text-[#59635c]">{brand}</span>
            ))}
          </div>
        </section>

        {/* Model browser */}

        {/* Lenses and extras */}
        <section className="bg-[#172c20] py-20 text-white md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
            <div className="order-2 overflow-hidden rounded-[1.75rem] bg-[#253d2e] md:order-1">
              <img src="/images/dslr2.jpg" alt="Camera and lens equipment" loading="lazy" className="h-[300px] w-full object-cover md:h-[430px]" />
            </div>

            <div className="order-1 md:order-2">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a7c8ae]">More than camera bodies</p>
              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">The kit can go<br />with the camera.</h2>
              <p className="mt-6 max-w-lg leading-7 text-white/65">Have lenses or accessories you no longer use? Include them in your request. We can review complete kits as well as individual pieces.</p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {['Camera lenses', 'Flash & lighting', 'Gimbals & stabilisers', 'Batteries & accessories', 'Camera bags', 'Action cameras'].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85">
                    <Check size={14} className="shrink-0 text-[#a7c8ae]" />
                    {item}
                  </div>
                ))}
              </div>

              <button onClick={() => chooseModel("Camera lens or photography accessories")} className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#183c29] transition hover:bg-[#e8f0e9]">
                Get a gear quote <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4d805b]">Easy from start to finish</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">A few details.<br />Then we take it from there.</h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-4">
              {[
                { n: '01', title: 'Choose your gear', desc: 'Select your camera model or tell us about your kit.', icon: Camera },
                { n: '02', title: 'Request a quote', desc: 'Share its condition and a few useful details.', icon: Sparkles },
                { n: '03', title: 'Arrange handoff', desc: 'Our team will coordinate the next steps with you.', icon: Clock3 },
                { n: '04', title: 'Get paid', desc: 'After inspection and agreement, receive payment.', icon: ShieldCheck },
              ].map((step) => (
                <div key={step.n} className="relative rounded-2xl border border-[#e9ede9] p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-[0.15em] text-[#8ca392]">{step.n}</span>
                    <step.icon size={21} className="text-[#477d55]" />
                  </div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#7c877f]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Condition + FAQ */}
        <section className="bg-[#f5f7f4] py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4d805b]">Before you send it in</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em]">A little detail<br />goes a long way.</h2>
              <p className="mt-5 leading-7 text-[#778279]">Be as accurate as you can when describing the condition. Cosmetic wear doesn’t automatically mean we can’t review your gear.</p>

              <ul className="mt-7 space-y-4 text-sm text-[#536057]">
                {['Mention any scratches, dents or wear.', 'Tell us if buttons, dials and ports work.', 'Disclose lens fungus, haze or focus issues.', 'Include batteries, chargers and original accessories if available.'].map((line) => (
                  <li key={line} className="flex gap-3">
                    <Check size={17} className="mt-0.5 shrink-0 text-[#477d55]" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              {[
                ['Do you buy both DSLR and mirrorless cameras?', 'Yes. Share the brand and model of your DSLR or mirrorless camera and our team can review it.'],
                ['Can I sell lenses separately?', 'Yes. Include the lens brand, model and mount in your quote request.'],
                ['What if my camera has cosmetic damage?', 'Tell us about the damage and include clear photos. We can review the details before confirming whether we can make an offer.'],
                ['Do I need the original box?', 'Not necessarily. Include any accessories you still have and mention what is missing.'],
              ].map(([q, a]) => (
                <details key={q} className="group rounded-2xl border border-[#e4eae4] bg-white p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#26352a]">
                    {q}
                    <ChevronRight size={18} className="shrink-0 text-[#62806a] transition group-open:rotate-90" />
                  </summary>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-[#778279]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Quote */}

        <LocalSEOSection
          device="cameras"
          intro={"Road2Resell accepts quote requests for used DSLR, mirrorless and action cameras. Include the exact body model, shutter count if available, lens bundle and any sensor or autofocus issues."}
          whatWeReview={[
            "Camera body model and shutter count if known",
            "Sensor, screen, buttons and ports",
            "Autofocus, stabilisation and recording",
            "Battery, charger, lens and accessories"
          ]}
          faqs={[
            ["Can I sell a camera body without a lens?", "Yes. Submit the camera body separately and list any accessories included."],
            ["Does shutter count matter?", "It can help describe camera usage. Include it if you know it, but do not guess."],
            ["Can I sell a camera with a lens kit?", "Yes. List the body and each included lens with its exact model."],
            ["Should I remove my memory card?", "Yes. Back up your files and remove memory cards before handover."]
          ]}
        />

        <Footer />
      </div>
    </>
  );
};

export default Cameras;