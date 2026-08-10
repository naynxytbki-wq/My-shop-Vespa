import React, { useState } from 'react';
import { ThreeScooterCanvas } from '../components/ThreeScooterCanvas';
import { VESPA_MODELS } from '../data/models';
import { VespaModel } from '../types';

interface StudioViewProps {
  initialColorHex?: string;
  onAddToCart: (model: VespaModel, colorName: string, quantity: number) => void;
  onOpenTestRide: (model: VespaModel) => void;
}

export const StudioView: React.FC<StudioViewProps> = ({
  initialColorHex = '#002147',
  onAddToCart,
  onOpenTestRide
}) => {
  const [activeColorHex, setActiveColorHex] = useState(initialColorHex);
  const [selectedModel, setSelectedModel] = useState<VespaModel>(VESPA_MODELS[0]);
  const [addedToast, setAddedToast] = useState(false);

  const finishes = [
    { name: 'Deep Navy', hex: '#002147' },
    { name: 'Vintage Mint', hex: '#63987E' },
    { name: 'Celeste Blue', hex: '#77A3C1' },
    { name: 'Cream White', hex: '#F5F1E6' },
    { name: 'Racing Red', hex: '#B22222' },
    { name: 'Titanium Silver', hex: '#A8A9AD' },
    { name: 'Nero Black', hex: '#1C1C1E' }
  ];

  const currentFinishName =
    finishes.find((f) => f.hex === activeColorHex)?.name || 'Custom Finish';

  const handleSaveBuild = () => {
    onAddToCart(selectedModel, currentFinishName, 1);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002147]/10 text-[#002147] text-xs font-semibold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Interactive 3D Configurator
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#000a1e]">
            Vespa 3D Custom Studio
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Build your bespoke Vespa model in real-time. Inspect materials, lighting, and mechanical components.
          </p>
        </div>

        {/* Model Selector Pill */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Model Base:</span>
          <select
            value={selectedModel.id}
            onChange={(e) => {
              const found = VESPA_MODELS.find((m) => m.id === e.target.value);
              if (found) setSelectedModel(found);
            }}
            className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#002147]"
          >
            {VESPA_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.cc}cc)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: 3D Three.js Render Stage */}
        <div className="lg:col-span-8 bg-white p-4 sm:p-6 rounded-3xl border border-gray-200 shadow-lg space-y-4">
          <ThreeScooterCanvas
            currentColorHex={activeColorHex}
            autoRotate={false}
            className="w-full h-[520px] rounded-2xl"
          />

          <div className="flex items-center justify-between text-xs text-gray-500 px-2">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">touch_app</span>
              Left click + drag to rotate 360°
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">zoom_in</span>
              Scroll wheel to zoom
            </span>
          </div>
        </div>

        {/* Right: Studio Customization Panel */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-md space-y-6">
          
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#002147]">
              Studio Palette
            </span>
            <h3 className="font-serif font-bold text-xl text-[#000a1e] mt-0.5">
              Select Body Paint
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Current: <strong className="text-gray-900">{currentFinishName}</strong>
            </p>
          </div>

          {/* Color Grid */}
          <div className="grid grid-cols-4 gap-3">
            {finishes.map((f) => (
              <button
                key={f.hex}
                onClick={() => setActiveColorHex(f.hex)}
                className={`p-2 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                  activeColorHex === f.hex
                    ? 'border-[#002147] bg-[#002147]/5 shadow-sm scale-105'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                <span
                  className="w-7 h-7 rounded-full shadow-inner border border-black/10"
                  style={{ backgroundColor: f.hex }}
                />
                <span className="text-[10px] font-semibold text-gray-700 truncate max-w-full">
                  {f.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Selected Model Summary */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="font-serif font-bold text-sm text-[#000a1e]">
                {selectedModel.name}
              </span>
              <span className="font-serif font-bold text-sm text-[#002147]">
                €{selectedModel.price.toLocaleString()}
              </span>
            </div>
            <p className="text-gray-500 line-clamp-2">{selectedModel.tagline}</p>
            <div className="pt-2 border-t border-gray-200 flex justify-between text-gray-600">
              <span>Engine: {selectedModel.cc}cc HPE</span>
              <span>Frame: Steel Monocoque</span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleSaveBuild}
              className="w-full py-3.5 bg-[#002147] text-white rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">shopping_bag</span>
              Save Custom Build to Cart
            </button>

            <button
              onClick={() => onOpenTestRide(selectedModel)}
              className="w-full py-3 bg-amber-400 text-[#000a1e] rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-colors shadow flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">two_wheeler</span>
              Book Test Ride for This Build
            </button>

            {addedToast && (
              <div className="bg-emerald-100 text-emerald-800 border border-emerald-300 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
                <span className="material-symbols-outlined text-base">check_circle</span>
                Saved {selectedModel.name} ({currentFinishName}) build to cart!
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
