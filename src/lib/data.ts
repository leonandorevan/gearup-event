import type { Product, Order } from './types';

export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Pro PA Speaker Pair',
    category: 'Audio',
    description: 'A pair of high-performance 12-inch active PA speakers, perfect for small to medium-sized venues. Comes with stands and cables.',
    pricePerDay: 50,
    stock: 5,
    imageId: 'speaker-1',
    specs: {
      Power: '1000W Peak',
      'Frequency Response': '50Hz - 20kHz',
      'Max SPL': '126 dB',
      Includes: '2x Speakers, 2x Stands, XLR cables'
    }
  },
  {
    id: 'prod-002',
    name: '16-Channel Digital Mixer',
    category: 'Audio',
    description: 'A powerful and intuitive 16-channel digital mixer with built-in effects and wireless control via tablet.',
    pricePerDay: 75,
    stock: 3,
    imageId: 'mixer-1',
    specs: {
      Channels: '16',
      Effects: 'Reverb, Delay, Chorus, etc.',
      Connectivity: 'Wi-Fi, Ethernet, USB',
      'Phantom Power': 'Yes'
    }
  },
  {
    id: 'prod-003',
    name: 'Full HD Laser Projector',
    category: 'Visuals',
    description: 'Bright and vibrant 5000 lumens Full HD laser projector. Ideal for presentations, movie nights, or VJing.',
    pricePerDay: 120,
    stock: 4,
    imageId: 'projector-1',
    specs: {
      Brightness: '5000 Lumens',
      Resolution: '1920x1080 (Full HD)',
      'Contrast Ratio': '100,000:1',
      Inputs: 'HDMI, VGA, USB'
    }
  },
  {
    id: 'prod-004',
    name: 'Dual Wireless Mic System',
    category: 'Audio',
    description: 'Reliable dual-channel wireless microphone system with handheld transmitters. Excellent vocal clarity and freedom of movement.',
    pricePerDay: 40,
    stock: 8,
    imageId: 'mic-1',
    specs: {
      Type: 'UHF Wireless',
      Channels: '2',
      Range: 'Up to 300 ft',
      'Battery Life': 'Approx. 8 hours'
    }
  },
  {
    id: 'prod-005',
    name: 'LED Par Can Stage Light 4-Pack',
    category: 'Lighting',
    description: 'A pack of four bright, versatile LED par can lights. DMX controllable with sound-activated modes for dynamic lighting effects.',
    pricePerDay: 60,
    stock: 6,
    imageId: 'lighting-1',
    specs: {
      'Light Source': 'RGBW LED',
      'Control Modes': 'DMX, Sound-Active, Auto',
      Power: '15W per light',
      Includes: '4x Par Cans, Power Cables, DMX Cable'
    }
  },
  {
    id: 'prod-006',
    name: 'Professional DJ Controller',
    category: 'DJ Gear',
    description: 'A 4-channel professional DJ controller with large jog wheels, performance pads, and seamless software integration.',
    pricePerDay: 90,
    stock: 3,
    imageId: 'dj-deck-1',
    specs: {
      Channels: '4',
      Decks: '4',
      Pads: '16 RGB Performance Pads',
      Software: 'Serato DJ Pro / Rekordbox compatible'
    }
  },
  {
    id: 'prod-007',
    name: 'Compact Fog Machine',
    category: 'Effects',
    description: 'Easy-to-use 900W fog machine to add atmosphere to any party or performance. Includes a wired remote.',
    pricePerDay: 25,
    stock: 10,
    imageId: 'fog-machine-1',
    specs: {
      Power: '900W',
      'Heat-up Time': '5 minutes',
      'Tank Capacity': '1 Liter',
      'Output': '5,000 CFM'
    }
  }
];

export const orders: Order[] = [
  {
    id: 'ORD-2024-001',
    customerName: 'Alice Johnson',
    orderDate: '2024-07-15',
    rentalPeriod: { start: '2024-07-20', end: '2024-07-22' },
    items: [
      { productId: 'prod-001', name: 'Pro PA Speaker Pair', quantity: 1 },
      { productId: 'prod-004', name: 'Dual Wireless Mic System', quantity: 1 }
    ],
    total: 180, // (50 * 2 days) + (40 * 2 days)
    status: 'Completed',
  },
  {
    id: 'ORD-2024-002',
    customerName: 'Bob Williams',
    orderDate: '2024-07-18',
    rentalPeriod: { start: '2024-07-25', end: '2024-07-26' },
    items: [{ productId: 'prod-006', name: 'Professional DJ Controller', quantity: 1 }],
    total: 90, // 90 * 1 day
    status: 'Shipped',
  },
  {
    id: 'ORD-2024-003',
    customerName: 'Charlie Brown',
    orderDate: '2024-07-20',
    rentalPeriod: { start: '2024-08-01', end: '2024-08-04' },
    items: [
      { productId: 'prod-003', name: 'Full HD Laser Projector', quantity: 1 },
      { productId: 'prod-005', name: 'LED Par Can Stage Light 4-Pack', quantity: 2 }
    ],
    total: 720, // (120 * 3 days) + (60 * 2 * 3 days)
    status: 'Processing',
  },
  {
    id: 'ORD-2024-004',
    customerName: 'Diana Prince',
    orderDate: '2024-07-21',
    rentalPeriod: { start: '2024-07-28', end: '2024-07-29' },
    items: [{ productId: 'prod-002', name: '16-Channel Digital Mixer', quantity: 1 }],
    total: 75,
    status: 'Pending',
  },
  {
    id: 'ORD-2024-005',
    customerName: 'Ethan Hunt',
    orderDate: '2024-07-22',
    rentalPeriod: { start: '2024-07-26', end: '2024-07-27' },
    items: [{ productId: 'prod-001', name: 'Pro PA Speaker Pair', quantity: 1 }],
    total: 50,
    status: 'Cancelled',
  },
];
