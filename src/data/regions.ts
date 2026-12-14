import { RegionData } from '../types/common';

export const SENEGAL_REGIONS: RegionData[] = [
  { name: 'Dakar', x: 58, y: 138, talents: 312 },
  { name: 'Thiès', x: 95, y: 128, talents: 98 },
  { name: 'Diourbel', x: 130, y: 118, talents: 54 },
  { name: 'Louga', x: 135, y: 75, talents: 37 },
  { name: 'Saint-Louis', x: 118, y: 28, talents: 61 },
  { name: 'Matam', x: 240, y: 48, talents: 22 },
  { name: 'Tambacounda', x: 278, y: 152, talents: 44 },
  { name: 'Kédougou', x: 298, y: 210, talents: 18 },
  { name: 'Kaolack', x: 160, y: 155, talents: 71 },
  { name: 'Fatick', x: 138, y: 160, talents: 39 },
  { name: 'Kaffrine', x: 190, y: 148, talents: 28 },
  { name: 'Kolda', x: 200, y: 208, talents: 33 },
  { name: 'Sédhiou', x: 152, y: 212, talents: 19 },
  { name: 'Ziguinchor', x: 95, y: 228, talents: 47 },
];

export const REGIONS_LIST: string[] = SENEGAL_REGIONS.map((r) => r.name);

