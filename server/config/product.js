
const PRODUCTS_CATALOG = {
  berberine: {
    id: 'berberine',
    name: 'BERBERINE 500mg',
    category: 'Dietary Supplement',
    packages: {
      'pack-1': {
        id: 'pack-1',
        name: '1 Bottle',
        units: 1,
        unitPrice: 17500,
      },
      'pack-2': {
        id: 'pack-2',
        name: '2 Bottles',
        units: 2,
        unitPrice: 27000,
      },
      'pack-4': {
        id: 'pack-4',
        name: '4 Bottles',
        units: 4,
        unitPrice: 45000,
      },
    },
  },

  'steering-lock': {
    id: 'steering-lock',
    name: 'STEERING LOCK',
    category: 'Automotive Security Accessory',
    packages: {
      'pack-1': {
        id: 'pack-1',
        name: '1 Steering Lock',
        units: 1,
        unitPrice: 18500,
      },
      'pack-2': {
        id: 'pack-2',
        name: '2 Steering Locks',
        units: 2,
        unitPrice: 29000,
      },
      'pack-4': {
        id: 'pack-4',
        name: '4 Steering Locks',
        units: 4,
        unitPrice: 48000,
      },
    },
  },
};

module.exports = PRODUCTS_CATALOG;
