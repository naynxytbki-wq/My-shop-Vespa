import { VespaModel } from '../types';

export const VESPA_MODELS: VespaModel[] = [
  {
    id: 'vespa-300-gtv',
    name: 'Vespa 300 GTV',
    series: '300',
    cc: 300,
    price: 7599,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCd6oHN2rMLuC4Vax4nHfCvrIfojy5XhO7wHt9X6Ap4A-2y_UFJDPDJKgoBsv9gAOUOs7DSen6gx4iATt9igsLrIJwdmqCb8VC_1rlcww7-RZmJtc0cYDIOKcZbbbhX7H2kWZkm6EZHoF-18JicSyHhSyBxHKN_UJ9KLc3iA5dC__PlKp2c8FrJ_C-2FJH9gRZLyyWsr_lZbdJglMlZY5IHElahdCBanv39IU5nG_FfZ5YdBKbEn1UP5A',
    badge: 'IN STOCK',
    tagline: 'A celebration of Italian craftsmanship and timeless design.',
    description: 'The Vespa 300 GTV combines the classic aesthetic of the 1950s with modern engineering, featuring a powerful 300cc engine, refined ergonomics, and signature heritage detailing for the discerning urban rider.',
    colorName: 'Vintage Gray',
    colorHex: '#808285',
    availableColors: [
      { name: 'Vintage Gray', hex: '#808285' },
      { name: 'Deep Navy', hex: '#002147' },
      { name: 'Cream White', hex: '#FDFBF7' }
    ],
    inStock: true,
    specs: {
      engine: '300cc HPE, 4-stroke, 4-valve',
      power: '23.8 hp @ 8,250 rpm',
      torque: '19.17 ft-lb @ 5,250 rpm',
      fuelCapacity: '2.2 Gallons',
      transmission: 'CVT Automatic',
      brakes: 'ABS / ASR Traction Control',
      topSpeed: '120 km/h',
      weight: '158 kg'
    }
  },
  {
    id: 'primavera-150',
    name: 'Primavera 150',
    series: '150',
    cc: 150,
    price: 5899,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyEfTvTyJ-_IM64AySwdK42ZPnnzXUDeW0eYeJ87PaCs2N2U4VVtN_pT7XbW0D6tnnyUlmwoRl_3RMSaano1w5SZYx1AV6QFMnvdF-8kMavfHLgmtnSX15rdZBXgERxrr5XiKic6Nt_IbU7flqaX74UE8ViYfeTSG6aHdayaTL_cfq3RfaqAApjPgzvlI6GOcBWoK9SyFuGUpYFqEUbQk4ZO3cD3PsCYuGvSLywMEbtiL4Eci6fhvBXg',
    badge: 'New Arrival',
    tagline: 'The timeless icon of Italian style, reinvented for modern city riding.',
    description: 'Lightweight, agile, and iconic. The Primavera 150 brings fresh vibrant energy to city streets with smooth power delivery and ergonomic leather seating.',
    colorName: 'Celeste Blue',
    colorHex: '#87CEEB',
    availableColors: [
      { name: 'Celeste Blue', hex: '#87CEEB' },
      { name: 'Pastel Mint', hex: '#B2AC88' },
      { name: 'Gloss White', hex: '#FFFFFF' }
    ],
    inStock: true,
    specs: {
      engine: '150cc i-Get 3-valve 4-stroke',
      power: '12.9 hp @ 7,750 rpm',
      torque: '9.4 ft-lb @ 6,500 rpm',
      fuelCapacity: '2.1 Gallons',
      transmission: 'CVT Automatic',
      brakes: 'Front Disc ABS / Rear Drum',
      topSpeed: '98 km/h',
      weight: '130 kg'
    }
  },
  {
    id: 'gts-300-super',
    name: 'GTS 300 Super',
    series: '300',
    cc: 300,
    price: 5799,
    originalPrice: 6299,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt3uXQGjjowhWYVA2s6p71HynbsE_vtj54RByYAswMvdmd_p69QNk7_Rf-ZKnWLhzd9OpVhqwJ1Tk0oHCLuQcPYv8JnEVxaXzuoaTLS8CuoQ1QV_RC7YqIFKtToJY155C4c_s2IrNYGF-2iVmCNal9ozvpGCAqYwnlXkEFKEIu6JXOKycjSC35NhgEwILNY6U_AfKiznFcjsaCI3x61By8x2D7AHI3FXNIIPuHMG_F-3_yetjuJlzQXg',
    badge: 'Special Price',
    tagline: 'Uncompromising power meets timeless elegance for the open road.',
    description: 'The GTS 300 Super represents the peak of Vespa touring capability with its high-performance engine, muscular frame, and comfortable long-distance geometry.',
    colorName: 'Deep Navy Blue',
    colorHex: '#001b3d',
    availableColors: [
      { name: 'Deep Navy Blue', hex: '#001b3d' },
      { name: 'Matte Gray', hex: '#4A4E51' },
      { name: 'Nero Lucido', hex: '#111111' }
    ],
    inStock: true,
    isSpecialOffer: true,
    specs: {
      engine: '300cc HPE Liquid-Cooled Single Cylinder',
      power: '23.8 hp @ 8,250 rpm',
      torque: '19.17 ft-lb @ 5,250 rpm',
      fuelCapacity: '2.2 Gallons',
      transmission: 'CVT Automatic',
      brakes: 'Dual Disc ABS with ASR',
      topSpeed: '125 km/h',
      weight: '160 kg'
    }
  },
  {
    id: 'primavera-125',
    name: 'Primavera 125',
    series: '125',
    cc: 125,
    price: 4199,
    originalPrice: 4599,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlDGHvdiBYw3RzvS3F-Z-Z8LB0cqMrmDO2lxbH8s-rr6FmTxivDQmVzXU3e_Rr-syK3MIk4FAVrsWpeQXxbjMn4lGd9WzHtcxMDGfS92d9nuw66Qrf3vYoiMq_I09YnvDhVVU_n0C6WL1Udsi3LvXpFJeEisTwqLlqohYcjkHqJA7H44Dh18wRmRIB8LRqK1TA3BCAZloVbcu3zqPVjjSY-6vyt0Wzdi3NFBibEQbuzoKXwfq6_JbcaQ',
    badge: 'Special Price',
    tagline: 'The essential urban icon, reimagined for the contemporary rider.',
    description: 'Compact, efficient, and effortlessly stylish. The Primavera 125 is the quintessential urban commuter with low environmental impact and maximum maneuverability.',
    colorName: 'Navy Metallic',
    colorHex: '#1B2A4A',
    availableColors: [
      { name: 'Navy Metallic', hex: '#1B2A4A' },
      { name: 'Classic Red', hex: '#A81C1C' },
      { name: 'Ivory White', hex: '#F8F6F0' }
    ],
    inStock: true,
    isSpecialOffer: true,
    specs: {
      engine: '124.5cc i-Get 4-stroke 3V',
      power: '11.0 hp @ 8,000 rpm',
      torque: '7.7 ft-lb @ 6,750 rpm',
      fuelCapacity: '2.1 Gallons',
      transmission: 'CVT Automatic',
      brakes: 'Front Disc ABS / Rear Drum',
      topSpeed: '91 km/h',
      weight: '126 kg'
    }
  },
  {
    id: 'sprint-150-racing',
    name: 'Sprint 150 Racing Sixties',
    series: '150',
    cc: 150,
    price: 6199,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOBuqFL7KgyBQLj60vU8RsDUVqqIz6MzfaTEZ_AcHl-2KswgmKXkWCehwctHtiER5mWpD5b-Foctydv3uzxT8bGEwhkx4yday8yes6c49Tlj9b3YXzXB6UNN4UlJsh6yQX7MnhGTR-mB-GevsEoY5k51Yz8TUQoT8DDcHzWj30inprTyJ9rB9YcfOJiIbj14ogegPKUOFj8KVbgaZNy1277M53MWb8z7VtWIEsAR6p6cT4w4LCijo2FA',
    badge: 'Limited Edition',
    tagline: 'A tribute to the golden age of racing with distinctive aesthetic details.',
    description: 'Inspired by the gentleman racers of the 1960s. Features classic racing graphics, gold rim accents, rectangular headlight, and custom leather saddle.',
    colorName: 'Cream & Gold',
    colorHex: '#F0EAD6',
    availableColors: [
      { name: 'Cream & Gold', hex: '#F0EAD6' },
      { name: 'Racing Green', hex: '#1C392B' }
    ],
    inStock: true,
    specs: {
      engine: '150cc i-Get 3-valve 4-stroke',
      power: '12.9 hp @ 7,750 rpm',
      torque: '9.4 ft-lb @ 6,500 rpm',
      fuelCapacity: '2.1 Gallons',
      transmission: 'CVT Automatic',
      brakes: 'Front Disc ABS / Rear Drum',
      topSpeed: '98 km/h',
      weight: '131 kg'
    }
  },
  {
    id: 'vespa-elettrica',
    name: 'Vespa Elettrica',
    series: '150',
    cc: 150,
    price: 7499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzR4o0R5-jvVxn75C4_XVemF6EbS73Rxxtf-xXRjWDtmtOlXT5mFCKxGmPipPDqqgHZWk6M7FnjQBA8esZV-pV2Spt70uH2MQ87FNRI7fJzOWq8fiGJzOpMq5OMeAdg_y8dLFudr9P9z5SGmX1aD5nbSAT_LI3y9STXjU0FNaaqbyZ1hGFG8OsWsMxSnzQm4vcWgbbLJSHGE3szV_TJ7JJXvdMWgVV5jPtdfGX0vbyM-Q3lvaKIdAxyw',
    badge: 'Electric Icon',
    tagline: 'The future of mobility wrapped in the iconic Vespa silhouette.',
    description: 'Zero emissions, instant torque, silent electric power. Combines futuristic lithium-ion technology with classic Italian design.',
    colorName: 'Azzurro Electric',
    colorHex: '#4169E1',
    availableColors: [
      { name: 'Azzurro Electric', hex: '#4169E1' },
      { name: 'Titanium Silver', hex: '#C0C0C0' }
    ],
    inStock: true,
    specs: {
      engine: '4 kW Continuous Electric Motor',
      power: '5.4 hp Peak Electric',
      torque: '147.5 ft-lb at Wheel',
      fuelCapacity: '4.2 kWh Lithium-Ion Battery (100km range)',
      transmission: 'Direct Drive',
      brakes: 'KERS Regenerative Braking + ABS',
      topSpeed: '70 km/h',
      weight: '130 kg'
    }
  },
  {
    id: 'vespa-150-gs',
    name: 'Vespa 150 GS',
    series: '150',
    cc: 150,
    price: 8400,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJir0W4Cy8DGk4sSdPvSo8UP0w5yBx1ikEDSJbWdmB7YYeZiD3Xa4W9jvtSLIik-9SmHqchgw4bHNFZ5AuPw4MZ9ZdZiSOPOI_sfjYniRBVplKQsFwvrPIqDivCjbol5cnO73wyccmiUA6-1Rd8yDAS3DKCj-w-4uya_-qQySbQat8WwhCBY1jFEEBsj14oI10W_fqGCOp8w7D_bbZZzjTT7fVvIF6ONN0u_sbtOcyp5kROa4_ZqGo8w',
    badge: '1955 Edition',
    tagline: 'The definitive sports model of the 1950s.',
    description: 'Restored heritage edition featuring the iconic aerodynamic body, concealed cables, hand-stitched leather saddle, and vintage silver metallic finish.',
    colorName: 'Silver Metallic',
    colorHex: '#D3D3D3',
    availableColors: [
      { name: 'Silver Metallic', hex: '#D3D3D3' }
    ],
    inStock: true,
    specs: {
      engine: '145.6cc 2-Stroke Single Cylinder Heritage',
      power: '8.0 hp @ 7,500 rpm',
      torque: '7.2 ft-lb @ 5,000 rpm',
      fuelCapacity: '3.1 Gallons (Premix)',
      transmission: '4-Speed Manual Hand Shift',
      brakes: 'Front & Rear Drum',
      topSpeed: '101 km/h',
      weight: '111 kg'
    }
  },
  {
    id: 'sprint-150-classic',
    name: 'Sprint 150',
    series: '150',
    cc: 150,
    price: 5799,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8373tEjpVC_3ipsr5ltHQpk_89Ma2a-eF-kTsVgZvY4Y8qvsvwWAnxywAv1nfj4WQI_sxaI6o--0GOmcuFhMpi80ldoYt2zbbtDFZ2ExzDaOS2LRmGNf02FXevsExh2Msr133m9KXmc0C8Ki92as0w4jK0guqdTIxC72XoD6-UHkHuCzkGFvZzP_Hewg-swTBO26pbnvl2XGKBQWgxWW2VpE6dEEZSiIrA5FJNbXiYe1_K3tyYApxIA',
    badge: 'Popular',
    tagline: 'Dynamic character and distinctive rectangular headlight.',
    description: 'Youthful and energetic, the Sprint 150 combines high-tech features with iconic sporty aesthetics.',
    colorName: 'Verde Green',
    colorHex: '#2E5A44',
    availableColors: [
      { name: 'Verde Green', hex: '#2E5A44' },
      { name: 'Giallo Yellow', hex: '#E6B800' }
    ],
    inStock: true,
    specs: {
      engine: '150cc i-Get 3-valve 4-stroke',
      power: '12.9 hp @ 7,750 rpm',
      torque: '9.4 ft-lb @ 6,500 rpm',
      fuelCapacity: '2.1 Gallons',
      transmission: 'CVT Automatic',
      brakes: 'Front Disc ABS / Rear Drum',
      topSpeed: '98 km/h',
      weight: '128 kg'
    }
  },
  {
    id: 'vespa-180-ss',
    name: 'Vespa 180 Super Sport',
    series: '180',
    cc: 180,
    price: 7890,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxHSATn4bGRA6zQ0KgJch1DukSy98HFrBGkQ_SNKoNQDeD3vmbKtsC9ir_MUkrC0gHKC1lIRV-BkFm1yC0bx1PpycyORPuxPqFAN-N2fCfLLiwSvG-OtU9s90SxXqrmU7ld9Zq62S4ymyricKRtlOd8stm-E1L6SORuv_MZmkNQ0qAC3PAQzZR7Lnd0dCxk-OxLsZWNMlI7qa5UH1r-9RoUBwAHoj5pZ9RnWBk9yaGG6Qzi9D81rRZ2A',
    badge: 'Collector Choice',
    tagline: 'The legendary muscle scooter of the 1960s.',
    description: 'A moody, aggressive classic model crafted for purists who appreciate raw mechanical heritage and striking angular bodywork.',
    colorName: 'Anthracite Gray',
    colorHex: '#383E42',
    availableColors: [
      { name: 'Anthracite Gray', hex: '#383E42' }
    ],
    inStock: true,
    specs: {
      engine: '181.1cc 2-stroke Single Cylinder',
      power: '10.0 hp @ 6,250 rpm',
      torque: '11.8 ft-lb @ 4,800 rpm',
      fuelCapacity: '2.6 Gallons',
      transmission: '4-Speed Manual Hand Shift',
      brakes: 'Front & Rear Drum',
      topSpeed: '105 km/h',
      weight: '116 kg'
    }
  }
];

export const INITIAL_CART: { modelId: string; selectedColor: string; quantity: number }[] = [
  { modelId: 'vespa-150-gs', selectedColor: 'Silver Metallic', quantity: 1 },
  { modelId: 'primavera-125', selectedColor: 'Deep Navy', quantity: 1 }
];
