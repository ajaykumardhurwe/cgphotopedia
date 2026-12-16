import type { ServiceLevel } from './config';

export interface CameraRental {
  id: string;
  name: string;
  category: 'camera' | 'lens' | 'accessory';
  perDay: number;
  specs: string;
}

// Market-standard indicative rates in Rs/day for CG (Raipur/Bilaspur market).
export const CAMERA_RENTALS: CameraRental[] = [
  { id: 'a7iii', name: 'Sony A7 III', category: 'camera', perDay: 2500, specs: '24MP full-frame, 4K video' },
  { id: 'a7iv', name: 'Sony A7 IV', category: 'camera', perDay: 3500, specs: '33MP full-frame, 4K60' },
  { id: 'a7siii', name: 'Sony A7S III', category: 'camera', perDay: 4500, specs: 'Low-light king, 4K120' },
  { id: 'a7riv', name: 'Sony A7R IV', category: 'camera', perDay: 4000, specs: '61MP resolution' },
  { id: 'a1', name: 'Sony A1', category: 'camera', perDay: 7000, specs: 'Flagship 50MP, 8K' },
  { id: 'a6400', name: 'Sony A6400', category: 'camera', perDay: 1500, specs: 'APS-C, vlogging favourite' },
  { id: 'zv1', name: 'Sony ZV-1', category: 'camera', perDay: 900, specs: 'Compact content camera' },
  { id: '2470', name: 'Sony 24-70mm f/2.8 GM', category: 'lens', perDay: 1800, specs: 'Standard zoom' },
  { id: '70200', name: 'Sony 70-200mm f/2.8 GM II', category: 'lens', perDay: 2200, specs: 'Telephoto zoom' },
  { id: '35', name: 'Sony 35mm f/1.4 GM', category: 'lens', perDay: 1500, specs: 'Wide prime' },
  { id: '85', name: 'Sony 85mm f/1.4 GM', category: 'lens', perDay: 1600, specs: 'Portrait prime' },
  { id: 'dji3', name: 'DJI Ronin SC3 Gimbal', category: 'accessory', perDay: 800, specs: 'Camera stabiliser' },
  { id: 'drone', name: 'DJI Air 3 Drone', category: 'accessory', perDay: 2500, specs: 'Aerial shots (with operator)' },
  { id: 'light', name: 'Godox AD200 Pro Light', category: 'accessory', perDay: 700, specs: 'Portable flash' },
];
