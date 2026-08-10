import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { VESPA_MODELS } from '../data/models';
import { TestRideBooking, VespaModel } from '../types';

interface TestRideModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedModel?: VespaModel | null;
}

export const TestRideModal: React.FC<TestRideModalProps> = ({
  isOpen,
  onClose,
  preselectedModel
}) => {
  const [selectedModelId, setSelectedModelId] = useState(
    preselectedModel ? preselectedModel.id : VESPA_MODELS[0].id
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showroom, setShowroom] = useState('Rome Flagship - Via del Corso 88');
  const [date, setDate] = useState('2026-08-15');
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const selectedModel = VESPA_MODELS.find((m) => m.id === selectedModelId) || VESPA_MODELS[0];

  const showrooms = [
    'Rome Flagship - Via del Corso 88',
    'Milan Atelier - Galleria Vittorio Emanuele II',
    'Paris Boutique - Boulevard Saint-Germain',
    'London Showroom - Mayfair Berkeley Square',
    'New York - Soho Heritage Center'
  ];

  const timeSlots = ['10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '05:30 PM'];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-[#002147] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-amber-400">two_wheeler</span>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-300">
              VIP Experience
            </span>
          </div>
          <h3 className="font-serif font-bold text-2xl tracking-wide">
            Book a Vespa Test Ride
          </h3>
          <p className="text-xs text-blue-100 mt-1">
            Experience timeless Italian mobility at your nearest official Vespa Heritage atelier.
          </p>
        </div>

        {submitted ? (
          /* Confirmation View */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h4 className="font-serif font-bold text-2xl text-gray-900">
              Test Ride Reserved!
            </h4>
            <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
              Grazie, <strong className="text-gray-900">{fullName}</strong>! Your VIP test ride for the{' '}
              <strong className="text-[#002147]">{selectedModel.name}</strong> has been scheduled.
            </p>

            <div className="bg-gray-50 p-4 rounded-xl text-left border border-gray-200 text-xs text-gray-700 space-y-2 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-gray-500">Showroom:</span>
                <span className="font-semibold text-right">{showroom}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date & Time:</span>
                <span className="font-semibold">{date} at {timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Confirmation Code:</span>
                <span className="font-mono font-bold text-[#002147]">VESPA-2026-RIDE</span>
              </div>
            </div>

            <p className="text-xs text-gray-400">
              A confirmation email and SMS reminder have been sent to {email}. Please present your driver's license upon arrival.
            </p>

            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-[#002147] text-white text-xs font-semibold uppercase tracking-wider rounded-lg shadow hover:bg-black transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Scooter Model Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Select Vespa Model
              </label>
              <select
                value={selectedModelId}
                onChange={(e) => setSelectedModelId(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 font-medium focus:ring-2 focus:ring-[#002147] focus:outline-none"
              >
                {VESPA_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.cc}cc) - €{m.price.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            {/* Showroom Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Select Showroom Location
              </label>
              <select
                value={showroom}
                onChange={(e) => setShowroom(e.target.value)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 font-medium focus:ring-2 focus:ring-[#002147] focus:outline-none"
              >
                {showrooms.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Time Slot Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-[#002147] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Time Slot
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-[#002147] focus:outline-none"
                >
                  {timeSlots.map((ts) => (
                    <option key={ts} value={ts}>
                      {ts}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3 pt-2 border-t border-gray-200">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
                Your Contact Details
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                required
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#002147] focus:outline-none"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  required
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#002147] focus:outline-none"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  required
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#002147] focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-widest hover:bg-black transition-colors shadow-md mt-2 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">event_available</span>
              Confirm VIP Test Ride
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
