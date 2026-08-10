import React, { useState } from 'react';
import { VESPA_MODELS } from '../data/models';
import { FilterState, VespaModel } from '../types';

interface ModelsViewProps {
  onSelectModel: (model: VespaModel) => void;
  onAddToCart: (model: VespaModel) => void;
  onOpenTestRide: (model: VespaModel) => void;
}

export const ModelsView: React.FC<ModelsViewProps> = ({
  onSelectModel,
  onAddToCart,
  onOpenTestRide
}) => {
  const [filters, setFilters] = useState<FilterState>({
    priceRanges: [],
    engineSize: null,
    searchQuery: '',
    sortBy: 'featured'
  });

  const togglePriceRange = (range: string) => {
    setFilters((prev) => {
      const exists = prev.priceRanges.includes(range);
      return {
        ...prev,
        priceRanges: exists
          ? prev.priceRanges.filter((r) => r !== range)
          : [...prev.priceRanges, range]
      };
    });
  };

  const filteredModels = VESPA_MODELS.filter((m) => {
    // Search Filter
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matches =
        m.name.toLowerCase().includes(q) ||
        m.tagline.toLowerCase().includes(q) ||
        m.colorName.toLowerCase().includes(q) ||
        m.cc.toString().includes(q);
      if (!matches) return false;
    }

    // Engine cc Filter
    if (filters.engineSize !== null && m.cc !== filters.engineSize) {
      return false;
    }

    // Price Range Filter
    if (filters.priceRanges.length > 0) {
      const p = m.price;
      const matchesRange = filters.priceRanges.some((range) => {
        if (range === 'under-5k') return p < 5000;
        if (range === '5k-7k') return p >= 5000 && p <= 7000;
        if (range === '7k-10k') return p > 7000 && p <= 10000;
        if (range === 'over-10k') return p > 10000;
        return true;
      });
      if (!matchesRange) return false;
    }

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-asc') return a.price - b.price;
    if (filters.sortBy === 'price-desc') return b.price - a.price;
    if (filters.sortBy === 'name') return a.name.localeCompare(b.name);
    return 0; // featured default
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#002147]">
            Vespa Heritage Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#000a1e] mt-1">
            Discover Your Classic
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-xl">
            Filter through our curated collection of classic and modern Vespa models, engineered in Pontedera, Italy.
          </p>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Sort:</span>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
            className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#002147]"
          >
            <option value="featured">Featured Collection</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Model Name</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Filters */}
        <div className="lg:col-span-3 space-y-6 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-serif font-bold text-base text-[#000a1e] flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">tune</span>
              Refine Search
            </h3>
            <button
              onClick={() =>
                setFilters({
                  priceRanges: [],
                  engineSize: null,
                  searchQuery: '',
                  sortBy: 'featured'
                })
              }
              className="text-[11px] font-semibold text-[#002147] hover:underline"
            >
              Reset All
            </button>
          </div>

          {/* Search Input */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Keyword Search
            </label>
            <div className="relative">
              <input
                type="text"
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                placeholder="Search Primavera, GTS, 300..."
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:ring-2 focus:ring-[#002147] focus:outline-none"
              />
              <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-gray-400 text-sm">
                search
              </span>
            </div>
          </div>

          {/* Engine cc Filter Pills */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Engine Displacement
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setFilters({ ...filters, engineSize: null })}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all border ${
                  filters.engineSize === null
                    ? 'bg-[#002147] text-white border-[#002147]'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                All cc
              </button>
              {[125, 150, 180, 300].map((cc) => (
                <button
                  key={cc}
                  onClick={() => setFilters({ ...filters, engineSize: cc })}
                  className={`py-1.5 rounded-lg text-xs font-medium transition-all border ${
                    filters.engineSize === cc
                      ? 'bg-[#002147] text-white border-[#002147]'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {cc}cc
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Checkboxes */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Price Category
            </label>
            <div className="space-y-2">
              {[
                { id: 'under-5k', label: 'Under €5,000' },
                { id: '5k-7k', label: '€5,000 – €7,000' },
                { id: '7k-10k', label: '€7,000 – €10,000' }
              ].map((range) => (
                <label
                  key={range.id}
                  className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer hover:text-[#002147]"
                >
                  <input
                    type="checkbox"
                    checked={filters.priceRanges.includes(range.id)}
                    onChange={() => togglePriceRange(range.id)}
                    className="w-4 h-4 rounded text-[#002147] focus:ring-[#002147]"
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Models Grid */}
        <div className="lg:col-span-9">
          {filteredModels.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModels.map((model) => (
                <div
                  key={model.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Image Container */}
                  <div
                    onClick={() => onSelectModel(model)}
                    className="relative h-56 bg-gradient-to-b from-gray-50 to-gray-100 p-4 cursor-pointer flex items-center justify-center overflow-hidden"
                  >
                    {model.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#002147] text-white rounded text-[10px] font-semibold uppercase tracking-wider shadow-sm z-10">
                        {model.badge}
                      </span>
                    )}

                    <img
                      src={model.image}
                      alt={model.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute bottom-2 right-2 flex items-center gap-1">
                      {model.availableColors.map((c) => (
                        <span
                          key={c.name}
                          className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3
                          onClick={() => onSelectModel(model)}
                          className="font-serif font-bold text-lg text-[#000a1e] group-hover:text-[#002147] cursor-pointer transition-colors"
                        >
                          {model.name}
                        </h3>
                        <span className="text-xs font-semibold text-gray-500">
                          {model.cc}cc
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
                        {model.tagline}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="font-serif font-bold text-xl text-[#002147]">
                          €{model.price.toLocaleString()}
                        </span>
                        {model.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">
                            €{model.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {/* Card Action Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => onAddToCart(model)}
                          className="py-2.5 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors flex items-center justify-center gap-1 shadow-sm"
                        >
                          <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                          Add Cart
                        </button>

                        <button
                          onClick={() => onOpenTestRide(model)}
                          className="py-2.5 bg-gray-100 text-[#002147] border border-gray-300 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                        >
                          <span className="material-symbols-outlined text-sm">two_wheeler</span>
                          Test Ride
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 shadow-sm space-y-3">
              <span className="material-symbols-outlined text-5xl text-gray-300">
                two_wheeler
              </span>
              <h3 className="font-serif font-bold text-xl text-gray-800">
                No Vespa models match your current filters
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Try clearing your price range selection or keyword query to see all available models.
              </p>
              <button
                onClick={() =>
                  setFilters({
                    priceRanges: [],
                    engineSize: null,
                    searchQuery: '',
                    sortBy: 'featured'
                  })
                }
                className="mt-2 px-5 py-2 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
