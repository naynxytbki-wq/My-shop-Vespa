import React, { useState } from 'react';
import { VESPA_MODELS } from '../data/models';
import { VespaModel } from '../types';

interface ProductDetailViewProps {
  model: VespaModel;
  onAddToCart: (model: VespaModel, color: string, quantity: number) => void;
  onOpenTestRide: (model: VespaModel) => void;
  onSelectModel: (model: VespaModel) => void;
  onOpenStudio: (colorHex: string) => void;
  onBack: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  model,
  onAddToCart,
  onOpenTestRide,
  onSelectModel,
  onOpenStudio,
  onBack
}) => {
  const [selectedColor, setSelectedColor] = useState(
    model.availableColors[0] || { name: model.colorName, hex: model.colorHex }
  );
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  const handleAddToCartClick = () => {
    onAddToCart(model, selectedColor.name, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const relatedModels = VESPA_MODELS.filter(
    (m) => m.id !== model.id && (m.series === model.series || m.cc === model.cc)
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Top Back Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#002147] hover:underline"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to Collection
        </button>

        <span className="text-xs text-gray-400">
          Series {model.series} • Model Code: {model.id.toUpperCase()}
        </span>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Product Image & Interactive Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-md relative overflow-hidden flex items-center justify-center min-h-[420px] group">
            
            {model.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#002147] text-white rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm z-10">
                {model.badge}
              </span>
            )}

            <img
              src={selectedColor.image || model.image}
              alt={model.name}
              className="max-h-[380px] w-auto object-contain transition-all duration-500 group-hover:scale-105"
            />

            {/* Launch in 3D Configurator Pill */}
            <button
              onClick={() => onOpenStudio(selectedColor.hex)}
              className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-gray-300 shadow-sm text-xs font-semibold text-[#002147] hover:bg-[#002147] hover:text-white transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">view_in_ar</span>
              Inspect in 3D Studio
            </button>
          </div>

          {/* Color Finish Selection Row */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                Selected Body Finish:
              </span>
              <span className="font-serif font-bold text-sm text-[#000a1e]">
                {selectedColor.name}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {model.availableColors.map((col) => (
                <button
                  key={col.name}
                  onClick={() => setSelectedColor(col)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                    selectedColor.name === col.name
                      ? 'border-[#002147] scale-110 shadow-md ring-2 ring-[#002147]/20'
                      : 'border-white'
                  }`}
                  style={{ backgroundColor: col.hex }}
                  title={col.name}
                >
                  {selectedColor.name === col.name && (
                    <span className={`material-symbols-outlined text-sm ${col.hex === '#FFFFFF' || col.hex === '#F0EAD6' ? 'text-black' : 'text-white'}`}>
                      check
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Product Details & Order Panel */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-md space-y-6">
          
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-emerald-600 text-sm">check_circle</span>
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                In Stock & Hand-Inspected
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold text-[#000a1e]">
              {model.name}
            </h1>

            <p className="text-xs text-gray-500 italic mt-1">
              "{model.tagline}"
            </p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif font-bold text-3xl text-[#002147]">
                €{model.price.toLocaleString()}
              </span>
              {model.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  €{model.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed pt-3 border-t border-gray-100">
            {model.description}
          </p>

          {/* Quantity Controls & Add to Cart */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                Quantity:
              </span>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-gray-600 hover:bg-gray-200 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-gray-800">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-gray-600 hover:bg-gray-200 text-sm font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={handleAddToCartClick}
                className="w-full py-3.5 bg-[#002147] text-white rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">shopping_bag</span>
                Add to Selection Cart
              </button>

              <button
                onClick={() => onOpenTestRide(model)}
                className="w-full py-3 bg-amber-400 text-[#000a1e] rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-colors shadow flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">two_wheeler</span>
                Book VIP Test Ride
              </button>
            </div>

            {/* Toast Success Alert */}
            {addedToast && (
              <div className="bg-emerald-100 text-emerald-800 border border-emerald-300 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
                <span className="material-symbols-outlined text-base">check_circle</span>
                Added {quantity} x {model.name} ({selectedColor.name}) to cart!
              </div>
            )}
          </div>

          {/* Key Heritage Highlights */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-[#002147]">verified</span>
              <span>2-Year Official Factory Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-[#002147]">local_shipping</span>
              <span>Enclosed White-Glove Transport</span>
            </div>
          </div>

        </div>

      </div>

      {/* Technical Specifications Table */}
      <section className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
        <div className="border-b border-gray-200 pb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#002147]">
            Mechanical Precision
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#000a1e] mt-0.5">
            Technical Specifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-xs divide-y md:divide-y-0 divide-gray-100">
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Engine Type</span>
              <span className="font-semibold text-gray-900">{model.specs.engine}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Max Output Power</span>
              <span className="font-semibold text-gray-900">{model.specs.power}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Max Torque</span>
              <span className="font-semibold text-gray-900">{model.specs.torque}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Fuel Tank Capacity</span>
              <span className="font-semibold text-gray-900">{model.specs.fuelCapacity}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Transmission</span>
              <span className="font-semibold text-gray-900">{model.specs.transmission}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Braking System</span>
              <span className="font-semibold text-gray-900">{model.specs.brakes}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Max Speed</span>
              <span className="font-semibold text-gray-900">{model.specs.topSpeed || '100 km/h'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Curb Weight</span>
              <span className="font-semibold text-gray-900">{model.specs.weight || '135 kg'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Related Models Section */}
      {relatedModels.length > 0 && (
        <section className="space-y-6 pt-4">
          <h3 className="font-serif font-bold text-xl text-[#000a1e]">
            Complementary Models
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedModels.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectModel(rel)}
                className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm cursor-pointer hover:-translate-y-1 transition-all group"
              >
                <div className="h-40 bg-gray-50 rounded-xl p-2 flex items-center justify-center mb-3">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="max-h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="font-serif font-bold text-base text-[#000a1e] group-hover:text-[#002147]">
                  {rel.name}
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">{rel.cc}cc • €{rel.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
