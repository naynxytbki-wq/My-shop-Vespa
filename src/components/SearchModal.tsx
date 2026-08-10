import React, { useState } from 'react';
import { VESPA_MODELS } from '../data/models';
import { VespaModel } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectModel: (model: VespaModel) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectModel
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredModels = VESPA_MODELS.filter((m) => {
    const q = query.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.tagline.toLowerCase().includes(q) ||
      m.series.includes(q) ||
      m.cc.toString().includes(q) ||
      m.colorName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 px-4 animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        
        {/* Search Header Input */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <span className="material-symbols-outlined text-gray-400 text-2xl">search</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by model (e.g., Primavera 125, GTS 300, Elettrica, 150cc)..."
            autoFocus
            className="w-full text-base font-medium text-gray-800 placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100 flex items-center gap-2 overflow-x-auto text-xs text-gray-500">
          <span className="font-semibold text-gray-400 uppercase tracking-wider text-[10px]">Popular:</span>
          {['125 Series', 'GTS 300', '150cc', 'Electric', 'Collector Edition'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag.replace(' Series', '').replace('cc', ''))}
              className="px-2.5 py-1 bg-white rounded-full border border-gray-200 hover:border-[#002147] hover:text-[#002147] transition-colors whitespace-nowrap"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 divide-y divide-gray-100">
          {filteredModels.length > 0 ? (
            filteredModels.map((model) => (
              <div
                key={model.id}
                onClick={() => {
                  onSelectModel(model);
                  onClose();
                }}
                className="py-3 px-2 flex items-center gap-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors group"
              >
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-16 h-16 object-contain bg-gray-100 rounded-lg p-1 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif font-bold text-gray-900 group-hover:text-[#002147] transition-colors">
                      {model.name}
                    </h4>
                    {model.badge && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[#002147]/10 text-[#002147] rounded">
                        {model.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 truncate">{model.tagline}</p>
                  <p className="text-xs font-semibold text-gray-700 mt-0.5">
                    {model.cc}cc Engine • €{model.price.toLocaleString()}
                  </p>
                </div>
                <span className="material-symbols-outlined text-gray-300 group-hover:text-[#002147] group-hover:translate-x-1 transition-all">
                  chevron_right
                </span>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-gray-400">
              <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
              <p className="text-sm font-medium">No Vespa models match "{query}"</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
