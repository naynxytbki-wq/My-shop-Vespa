import React, { useState } from 'react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  onOpenTestRide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, onOpenTestRide }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#000a1e] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white text-[#000a1e] flex items-center justify-center font-serif font-bold text-lg">
                V
              </div>
              <span className="font-serif font-bold text-2xl tracking-wider text-white">
                VESPA HERITAGE
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Since 1946, Vespa has symbolized freedom, Italian craftsmanship, and effortless style. Designed in Pontedera, Italy, ridden across the globe.
            </p>
            
            {/* Italian Flag Bar */}
            <div className="flex h-1.5 w-28 rounded-full overflow-hidden">
              <div className="w-1/3 bg-[#009246]" />
              <div className="w-1/3 bg-[#f1f2f1]" />
              <div className="w-1/3 bg-[#ce2b37]" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-gray-200 mb-4">
              Collection
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button onClick={() => setCurrentView('models')} className="hover:text-white transition-colors">
                  Primavera Series
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('models')} className="hover:text-white transition-colors">
                  GTS Touring Series
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('models')} className="hover:text-white transition-colors">
                  Sprint Racing Sixties
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('models')} className="hover:text-white transition-colors">
                  Vespa Elettrica
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('models')} className="hover:text-white transition-colors">
                  1955 Collector GS Edition
                </button>
              </li>
            </ul>
          </div>

          {/* Experience */}
          <div>
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-gray-200 mb-4">
              Experience
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button onClick={() => setCurrentView('studio')} className="hover:text-white transition-colors">
                  Interactive 3D Configurator
                </button>
              </li>
              <li>
                <button onClick={onOpenTestRide} className="hover:text-white transition-colors">
                  Book VIP Test Ride
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="hover:text-white transition-colors">
                  Pontedera Heritage Museum
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('about')} className="hover:text-white transition-colors">
                  Custom Restoration Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-gray-200 mb-4">
              Heritage Gazette
            </h4>
            <p className="text-xs text-gray-400 mb-3">
              Subscribe to private collection unveilings and special edition releases.
            </p>
            {subscribed ? (
              <div className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 p-2.5 rounded text-xs">
                Grazie! You are subscribed to Vespa Heritage.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-xs text-white placeholder-gray-400 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-white text-[#000a1e] rounded text-xs font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Join Gazette
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Vespa Heritage S.p.A. All Rights Reserved. Pontedera, Italy.</p>
          <div className="flex space-x-6">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
