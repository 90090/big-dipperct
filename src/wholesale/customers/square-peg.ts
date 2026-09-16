import type { CustomerConfig } from '../types';

const squarePeg: CustomerConfig = {
  id: 'square-peg',
  name: 'Square Peg',
  leadTimeDays: 0,

  catalog: [
    {
      heading: 'Ice Cream',
      items: [
        'Vanilla', 'Chocolate', 'Chocolate Peanut Butter', 'Mississippi Mud', 'Mint', 'Toasted Almond', 'Strawberry', 'Graham Jam',
        'Oreo', 'Cookie dough', 'Black raspberry','Vegan Chocolate','Vegan Vanilla'
      ],
    },
    {
      heading: 'UFOs',
      items: [
        'Choc Chip - Van UFO', 'Choc Chip - VAN - SP UFO', 'Wafer - Choc - SP UFO',
        'Wafer - Vanilla UFO', 'Wafer - Vanilla SP UFO',
      ],
    },
  ],
};

export default squarePeg;
