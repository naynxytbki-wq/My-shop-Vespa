import React, { useEffect, useState } from 'react';
import { ThreeScooterCanvas } from '../components/ThreeScooterCanvas';
import { VESPA_MODELS } from '../data/models';
import { VespaModel } from '../types';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  onSelectModel: (model: VespaModel) => void;
  onOpenTestRide: (model?: VespaModel) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setCurrentView,
  onSelectModel,
  onOpenTestRide
}) => {
  // Live Flash Sale Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Hotlinked images from prompt
  const heroRomeImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlaSwSxJjHy049DEOUc-xa-vuG_jMzzlUCzXhuYb3fXLVuTSKIuCThPxWSrV_isYE8JBvyNenn0twFeXuAVaMRca6LTDCuP1TcxnKfiwWgYh2kaapKYc_rbXFXmhoyoOceywI1DDS_fOHiGm6_rL96IqdSveDAFKpzYhLnZtbGz9ikYCbp2snVnw0BISQrBOQVxsIMqhlbA7UEm0pr7l6pkf3Ac3nwJ10A-tdErN3fUdlQfOZu0mO_Pg';
  const chromeGrilleImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAU9N2UJX-iyG_1oZNdUkrMxvqzQRjiYCdh9pyenS14I9OwcD4YK8yZa4Mj9_kH-H5wRkpzs1FQQgHvwYfwmPeRSajJVb8BCmAvrp8_EU0CBmSPvUPFolYVaZSE2qhi_xPNnN0BS-wvAYsM5-ovhmFuJysNNb1TvN8dpiKYzzhGQrLgOeucxYYIfvOZkfeOVLBDDWAy8YW5_q5SBsLdZMLQJRil7I82qyxL_y3h9A6hlX4dZwsa0cgsKg';

  const seriesCategoryImages = [
    {
      series: '125',
      title: '125 Series',
      subtitle: 'Effortless Urban Agility',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6KpejBVh_nSqfAC7BVPltJa2GpOdZip445lZ3FfOopXw6Qvlgr_b5mMvVbCnR2F-_fWMr6jylodFzZCqWXJ0s3nzRLd_LZucIXuhB153a-rYM2XeT3s3qJsLChlAB5A3swWZRQW4EJ4GzeZyJ8qnYpReVsly4HpxFKsX_qqmi8BTRC4ANE_-E5kdcOr1-dyEJLlZYOb9RTRclyFM8uUz_m5PCIt4h22U0GhC8PMayATntCKmuHCs-ew'
    },
    {
      series: '150',
      title: '150 Series',
      subtitle: 'Sporty & Versatile Performance',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuYXaBmmfar0DwvtJSuHteMLF3d3pQuU_6u8mBUu0CTcWZUq3_2YkZeAedxKUeo-viz3g-Qz_eSHqW3vwr3Nwwn2F12ZPJMj8wgYlJJBiO2I_XEttlIm1y3JrGDYKOTlcthSOp7uX2KgtqL7NhSTeeyJAdHIWChC33m4Eyl1bJfrr9hCoCt5w18lGN6Ln1eG9ITwF54O4RKFjjI9Oem-X4UOzBhwKd0S6TStUZdmCwelGJQYZ39NiuDQ'
    },
    {
      series: '180',
      title: '180 Series',
      subtitle: 'Classic Super Sport Muscle',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxHSATn4bGRA6zQ0KgJch1DukSy98HFrBGkQ_SNKoNQDeD3vmbKtsC9ir_MUkrC0gHKC1lIRV-BkFm1yC0bx1PpycyORPuxPqFAN-N2fCfLLiwSvG-OtU9s90SxXqrmU7ld9Zq62S4ymyricKRtlOd8stm-E1L6SORuv_MZmkNQ0qAC3PAQzZR7Lnd0dCxk-OxLsZWNMlI7qa5UH1r-9RoUBwAHoj5pZ9RnWBk9yaGG6Qzi9D81rRZ2A'
    },
    {
      series: '300',
      title: '300 Series',
      subtitle: 'Grand Touring & Power Supremacy',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfx3QeUx4K4DE2gXbI2n5UTLT_nAL8MVF4onfdifVQfALccJ-ukiGiaQn0lV1cPsuiU5zTNtoXDy-IUKcyAXdCkSZZFkNUSIU_W8HDdpVdsuWeuyj1_HQ17f_oWegmdlVpR8svWjqGsLIEu0yZhliRRUEF0JoYRvpELmAso3Djsz6ca7nKIoFFRcxsJtTD3tBLgUduvG8eEH5211CQIi6c8cn2gD4mOVmzNJVrhxY11nt0fZobLhMOgA'
    }
  ];

  const flashSaleModels = VESPA_MODELS.filter((m) => m.isSpecialOffer);

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#e0deda]/40 pt-8 pb-16 lg:py-20 border-b border-[#c4c6cf]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002147]/10 text-[#002147] text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#002147]" />
                PONTEDERA, ITALY • EST. 1946
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#000a1e] leading-[1.15]">
                The Timeless Icon
              </h1>

              <p className="text-base text-[#44474e] leading-relaxed max-w-lg">
                Italian design, legendary mechanical heritage, and modern urban performance. Explore classic models or custom configure your Vespa in real-time 3D.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setCurrentView('models')}
                  className="px-6 py-3.5 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-widest hover:bg-black transition-all shadow-md flex items-center gap-2"
                >
                  Discover Models
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>

                <button
                  onClick={() => setCurrentView('studio')}
                  className="px-6 py-3.5 bg-white text-[#002147] border border-[#002147] rounded-lg text-xs font-semibold uppercase tracking-widest hover:bg-[#002147] hover:text-white transition-all shadow-sm flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">view_in_ar</span>
                  Launch 3D Studio
                </button>
              </div>

              {/* Quick Specs Pill Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-300/60 max-w-md">
                <div>
                  <span className="block font-serif font-bold text-xl text-[#000a1e]">75+ Yrs</span>
                  <span className="text-[11px] text-[#74777f]">Italian Heritage</span>
                </div>
                <div>
                  <span className="block font-serif font-bold text-xl text-[#000a1e]">300 cc</span>
                  <span className="text-[11px] text-[#74777f]">HPE Engine Max</span>
                </div>
                <div>
                  <span className="block font-serif font-bold text-xl text-[#000a1e]">100%</span>
                  <span className="text-[11px] text-[#74777f]">Steel Monocoque</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card with Hotlink */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-white group">
                <img
                  src={heroRomeImage}
                  alt="Vespa Heritage Rome Showcase"
                  className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                    Heritage Spotlight
                  </span>
                  <h3 className="font-serif font-bold text-2xl mt-1">
                    Rome Street Edition
                  </h3>
                  <p className="text-xs text-gray-300 mt-1 max-w-md">
                    Photographed on Via del Corso. Featuring classic monocoque steel frame and polished chrome accents.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FLASH SALE: THE HERITAGE EVENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#002147] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Italian Flag accent top bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 flex">
            <div className="w-1/3 bg-[#009246]" />
            <div className="w-1/3 bg-[#f1f2f1]" />
            <div className="w-1/3 bg-[#ce2b37]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Flash Sale Header & Countdown */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-[#000a1e] text-[11px] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">schedule</span>
                Limited Time Event
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
                The Heritage Event
              </h2>

              <p className="text-xs text-blue-100 leading-relaxed">
                Enjoy exclusive pricing on select Primavera 125 and GTS 300 Super models directly from our Pontedera reserve.
              </p>

              {/* Countdown Timer Display */}
              <div className="flex items-center gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center min-w-[64px] border border-white/20">
                  <span className="font-mono text-2xl font-bold block">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-gray-300">Hours</span>
                </div>
                <span className="font-mono text-xl font-bold text-amber-300">:</span>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center min-w-[64px] border border-white/20">
                  <span className="font-mono text-2xl font-bold block">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-gray-300">Mins</span>
                </div>
                <span className="font-mono text-xl font-bold text-amber-300">:</span>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center min-w-[64px] border border-white/20">
                  <span className="font-mono text-2xl font-bold block text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase tracking-wider text-amber-200">Secs</span>
                </div>
              </div>
            </div>

            {/* Flash Sale Offer Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {flashSaleModels.map((model) => (
                <div
                  key={model.id}
                  onClick={() => onSelectModel(model)}
                  className="bg-white text-[#000a1e] rounded-2xl p-4 shadow-lg cursor-pointer hover:-translate-y-1 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 rounded text-[10px] font-bold uppercase tracking-wider">
                        Special Price
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        {model.cc}cc
                      </span>
                    </div>

                    <div className="h-36 flex items-center justify-center my-2">
                      <img
                        src={model.image}
                        alt={model.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <h4 className="font-serif font-bold text-lg text-[#000a1e] group-hover:text-[#002147]">
                      {model.name}
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{model.tagline}</p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-3">
                    <div>
                      <span className="text-xs text-gray-400 line-through mr-1.5">
                        €{model.originalPrice?.toLocaleString()}
                      </span>
                      <span className="font-serif font-bold text-lg text-[#002147]">
                        €{model.price.toLocaleString()}
                      </span>
                    </div>

                    <button className="px-3 py-1.5 bg-[#002147] text-white rounded text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors">
                      View Model
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS BY SERIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#002147]">
              Engineered for Freedom
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#000a1e] mt-1">
              Featured Series Collections
            </h2>
          </div>
          <button
            onClick={() => setCurrentView('models')}
            className="text-xs font-semibold uppercase tracking-widest text-[#002147] hover:underline flex items-center gap-1"
          >
            Explore All Models
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {seriesCategoryImages.map((cat) => (
            <div
              key={cat.series}
              onClick={() => setCurrentView('models')}
              className="group relative rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-md cursor-pointer hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="h-64 overflow-hidden bg-gray-100">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#002147]">
                  Vespa Series
                </span>
                <h3 className="font-serif font-bold text-xl text-[#000a1e] mt-0.5">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{cat.subtitle}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#002147] group-hover:translate-x-1 transition-transform">
                  Browse Series
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. THREE.JS 3D INTERACTIVE STUDIO HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Real-Time 3D Engine
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#000a1e]">
                Interactive 3D Vespa Studio
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Rotate 360°, test finishes, toggle LED headlights, and hear the engine idle.
              </p>
            </div>

            <button
              onClick={() => setCurrentView('studio')}
              className="px-5 py-2.5 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors shadow flex items-center gap-2 self-start sm:self-auto"
            >
              <span className="material-symbols-outlined text-base">open_in_full</span>
              Fullscreen Studio
            </button>
          </div>

          {/* Render 3D Canvas directly inside card */}
          <ThreeScooterCanvas className="w-full h-[450px]" />
        </div>
      </section>

      {/* 5. CRAFTSMANSHIP DETAILS STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-100 rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-gray-200">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#002147]">
              Unmistakable Aesthetics
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#000a1e]">
              Italian Precision & Monocoque Steel
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Unlike ordinary plastic scooters, every Vespa is constructed around an all-steel monocoque body that serves as both frame and exterior shell. This rigid structure provides unmatched durability, precise handling, and timeless acoustic resonant depth.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setCurrentView('about')}
                className="text-xs font-semibold uppercase tracking-widest text-[#002147] hover:underline flex items-center gap-1"
              >
                Read Heritage Story
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-white">
              <img
                src={chromeGrilleImage}
                alt="Vespa Chrome Horn Cover Detail"
                className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 6. TEST RIDE CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#002147] to-[#00102b] text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Personal Atelier Invitation
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl">
              Ready to Feel the Vespa Ride?
            </h3>
            <p className="text-xs text-blue-100 max-w-lg">
              Reserve a private test ride at any official Vespa Heritage boutique in Rome, Milan, Paris, London, or New York.
            </p>
          </div>

          <button
            onClick={() => onOpenTestRide()}
            className="px-8 py-4 bg-amber-400 text-[#000a1e] rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-colors shadow-lg whitespace-nowrap flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">two_wheeler</span>
            Book VIP Test Ride
          </button>
        </div>
      </section>

    </div>
  );
};
