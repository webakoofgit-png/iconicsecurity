import { services } from '../../app/navigation';
import { serviceDetails } from '../services/serviceDetails';

export const chapters = [
  {
    ...services[0],
    id: 'security',
    label: 'On-site protection',
    image: serviceDetails[services[0].path].image,
    imagePosition: 'center 36%',
    offerings: ['Corporate & industrial security', 'Guard deployment', 'Access control'],
  },
  {
    ...services[1],
    id: 'facility',
    label: 'Facility operations',
    image: serviceDetails[services[1].path].image,
    imagePosition: 'center 30%',
    offerings: ['Commercial housekeeping', 'Common area maintenance', 'Facility supervision'],
  },
  {
    ...services[2],
    id: 'pest',
    label: 'Inspection & prevention',
    image: serviceDetails[services[2].path].image,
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
