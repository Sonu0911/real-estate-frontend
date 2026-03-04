export const PROPERTY_CONFIGURATIONS = [
  '1BHK',
  '2BHK',
  '3BHK',
  '4BHK',
  '5BHK',
  'Villa',
  'Plot',
];

export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'plot', label: 'Plot' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'studio', label: 'Studio' },
];

export const CITIES = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Surat',
];

export const PRICE_RANGES = [
  { label: 'Under 50L', min: 0, max: 5000000 },
  { label: '50L - 1Cr', min: 5000000, max: 10000000 },
  { label: '1Cr - 2Cr', min: 10000000, max: 20000000 },
  { label: '2Cr - 5Cr', min: 20000000, max: 50000000 },
  { label: 'Above 5Cr', min: 50000000, max: 999999999 },
];

export const USER_ROLES = {
  BUYER: 'buyer',
  SELLER: 'seller',
  ADMIN: 'admin',
};