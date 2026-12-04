import { services } from '../../app/navigation';

export const chapters = [
  {
    ...services[0],
    id: 'security',
    label: 'On-site protection',
    image: '/images/security.webp',
    imagePosition: 'center 62%',
    offerings: ['Corporate & industrial security', 'Guard deployment', 'Access control'],
  },
  {
    ...services[1],
    id: 'facility',
    label: 'Facility operations',
    image: '/images/facility.webp',
    imagePosition: 'center 58%',
    offerings: ['Commercial housekeeping', 'Common area maintenance', 'Facility supervision'],
  },
  {
    ...services[2],
    id: 'pest',
    label: 'Inspection & prevention',
    image: '/images/pest.webp',
    imagePosition: 'center 54%',
    offerings: ['Residential & commercial pest control', 'Termite & rodent control', 'Preventive pest management'],
  },
  {
    ...services[3],
    id: 'digital',
    label: 'CCTV & digital surveillance',
    image: '/images/digital.webp',
    imagePosition: 'center',
    offerings: ['CCTV & IP camera installation', 'Camera monitoring solutions', 'Surveillance maintenance'],
  },
];
