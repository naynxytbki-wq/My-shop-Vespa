import React from 'react';

interface AboutViewProps {
  onOpenTestRide: () => void;
  setCurrentView: (view: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onOpenTestRide, setCurrentView }) => {
  const timeline = [
    {
      year: '1946',
      title: 'Born in Pontedera',
      desc: 'Aeronautical engineer Corradino D’Ascanio designs the MP6 prototype, creating the world’s first steel monocoque motor scooter.'
    },
    {
      year: '1953',
      title: 'Roman Holiday Icon',
      desc: 'Audrey Hepburn and Gregory Peck ride a Vespa 125 through Rome, launching Vespa into worldwide pop-culture fame.'
    },
    {
      year: '1968',
      title: 'The Primavera Debut',
      desc: 'Compact, nimble, and revolutionary. The Primavera becomes the symbol of youth freedom across Europe.'
    },
    {
      year: '2026',
      title: 'Digital & Electric Future',
      desc: 'Combining zero-emission Elettrica powertrains with real-time 3D customization and heritage craftsmanship.'
    }
  ];

  const showrooms = [
    { city: 'Rome', name: 'Via del Corso Flagship', address: 'Via del Corso 88, 00186 Roma' },
    { city: 'Milan', name: 'Galleria Atelier', address: 'Galleria Vittorio Emanuele II, 20121 Milano' },
    { city: 'Paris', name: 'Saint-Germain Boutique', address: 'Bd Saint-Germain 142, 75006 Paris' },
    { city: 'London', name: 'Mayfair Showroom', address: 'Berkeley Square 12, W1J 6BD London' },
    { city: 'New York', name: 'Soho Heritage Center', address: 'Spring Street 412, NY 10012' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#002147]">
          Pontedera • Tuscany • Italy
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#000a1e]">
          Seventy-Five Years of Italian Style
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          More than a scooter — Vespa is a symbol of mobility, freedom, and artistic industrial design. Every curve is shaped by Italian passion.
        </p>
      </div>

      {/* Monocoque Philosophy Section */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#002147]">
            Core Engineering
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#000a1e]">
            The Pressed Steel Monocoque
          </h2>
          <p className="text-xs text-gray-600 leading-relaxed">
            Unlike standard tubular frame motorcycles clad in plastic fairings, a Vespa is built from a single unibody sheet of stamped high-tensile steel. This unibody design provides superior structural rigidity, shielding riders from road debris while creating iconic seamless curves.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setCurrentView('models')}
              className="px-6 py-3 bg-[#002147] text-white rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-black transition-colors"
            >
              Explore Collection
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBEddf9QbjLcpQ3_tD_XlUAejh-xppAEZiTEbpeQNo_Dd-zZAEgMcoY_g-4ZZNVuLaGj8wxaCkfzG3FW-u7WgN-vK1bjgorfUOzk_f4qoWq8der7ocC02rT3iL6bNImvsKV3XgJ1R-0Qs1HPqf2fEaMOT2b4PO7Jq52GUzixJzHT0Jr-qaBnZCrLeA6Fae9zTT8ga5FflW6NaU1u6fWgStUA6nIkQBnImfj3l8sguppa71bf-Kn811-w"
            alt="Vespa Vintage Restoration"
            className="w-full h-80 object-cover rounded-2xl shadow-md"
          />
        </div>
      </div>

      {/* Timeline Section */}
      <section className="space-y-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#002147]">
            Milestones
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#000a1e] mt-1">
            Vespa Heritage Timeline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative space-y-3"
            >
              <span className="font-serif font-bold text-3xl text-[#002147] block">
                {item.year}
              </span>
              <h3 className="font-serif font-bold text-lg text-gray-900">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Flagship Boutiques */}
      <section className="bg-gray-100 p-8 sm:p-12 rounded-3xl border border-gray-200 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-300 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#002147]">
              Visit Our Ateliers
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#000a1e] mt-1">
              Global Vespa Showrooms
            </h2>
          </div>

          <button
            onClick={onOpenTestRide}
            className="px-5 py-2.5 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
          >
            Book VIP Appointment
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {showrooms.map((s) => (
            <div
              key={s.city}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-2"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                Official Atelier
              </span>
              <h3 className="font-serif font-bold text-lg text-[#000a1e]">
                {s.city} • {s.name}
              </h3>
              <p className="text-xs text-gray-500">{s.address}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
