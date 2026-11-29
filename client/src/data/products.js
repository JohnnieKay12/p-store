
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT - Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

export const PRODUCTS_DATA = {
  berberine: {
    id: 'berberine',
    name: 'BERBERINE 500mg',
    route: '/berberine/',
    themeClass: 'theme-berberine',
    category: 'Dietary Supplement',

    image: '/images/berberine-500mg.png',

    promoBanner: 'SPECIAL OFFER: Enjoy Nationwide Delivery & Convenient Ordering!',

    hero: {
      eyebrow: "NATURE'S FIELD BERBERINE 500mg",
      headline: 'Discover Nature’s Field Berberine 500mg',
      subheadline:
        'Explore Nature’s Field Berberine 500mg, a dietary supplement presented in a convenient capsule format. Discover the product details and ordering options.',
      ctaText: 'Order Berberine Now',
      offerNote: 'Special Introductory Offer • Order Today',
      imageCaption: "Nature's Field Berberine 500mg Supplement",
      trustBadges: [
        "Nature's Field Product",
        '500mg Strength',
        'Convenient Capsule Format',
      ],
    },

    problem: {
      eyebrow: 'GET TO KNOW BERBERINE',
      title: 'Discover More About Berberine 500mg',
      description:
        "Looking for information about Nature's Field Berberine? Explore the product packaging, strength, available package options and important information before placing your order.",
      points: [
        "Nature's Field Berberine supplement",
        '500mg strength as displayed on the product label',
        'Capsule-based supplement format',
        'Product information and packaging details',
        'Convenient ordering options',
      ],
      disclaimer:
        'Berberine is a dietary supplement, not a substitute for prescribed medication or professional medical care. Individual results are not guaranteed. Consult a qualified healthcare professional before use, especially if you take medication or have an existing medical condition.',
    },

    introduction: {
      eyebrow: "INTRODUCING NATURE'S FIELD",
      title: 'Nature’s Field Berberine 500mg',
      description:
        "Discover Nature's Field Berberine 500mg. This product is presented in a convenient bottle format with a clearly displayed 500mg strength.",
      highlights: [
        "Nature's Field product branding",
        '500mg strength displayed on packaging',
        'Convenient capsule format',
        'Product packaging available for inspection',
      ],
    },

    features: [
      {
        title: '500mg Strength',
        description: 'The product label displays Berberine 500mg.',
        icon: 'Pill',
      },
      {
        title: "Nature's Field",
        description: "A supplement product carrying the Nature's Field brand.",
        icon: 'Leaf',
      },
      {
        title: 'Convenient Packaging',
        description: 'A compact bottle format designed for convenient storage.',
        icon: 'Package',
      },
    ],

    ingredients: [
      {
        name: 'Berberine',
        role: 'The featured supplement ingredient identified on the product label.',
      },
      {
        name: 'Additional Ingredients',
        role:
          'To be updated using the complete ingredient list from the official product packaging.',
      },
      {
        name: 'Other Product Information',
        role:
          'Additional formulation details will be added after the manufacturer information is provided.',
      },
    ],

    benefits: [
      'Clearly identified 500mg product strength',
      "Nature's Field branded supplement",
      'Convenient capsule format',
      'Easy-to-identify product packaging',
    ],

    usage: {
      instructions:
        'Follow the serving instructions printed on the official product label. Do not exceed the recommended serving.',
      safety:
        'Consult a qualified healthcare professional before using Berberine, especially if you take medication, have a medical condition, are pregnant or breastfeeding. Berberine may interact with certain medicines. Keep out of reach of children.',
    },

    testimonials: [
      {
        name: 'Chiamaka Okafor',
        quote: 'I found the product information easy to understand, and the ordering process was straightforward.',
        rating: 5,
        location: 'Lagos',
      },
      {
        name: 'Emeka Nwosu',
        quote: 'The package options are clearly displayed, and I like that I can choose the quantity that suits me.',
        rating: 5,
        location: 'Owerri',
      },
      {
        name: 'Aisha Bello',
        quote: 'The product details were helpful, and the order form was simple to complete.',
        rating: 5,
        location: 'Abuja',
      },
    ],

    packages: [
      {
        id: 'pack-1',
        name: '1 Bottle',
        quantityLabel: '1 Bottle of Berberine 500mg',
        price: 17500,
        originalPrice: 22000,
        recommended: false,
        badge: 'Starter',
        features: [
          '1 Bottle of Berberine',
          'Nationwide Delivery',
          'Order Confirmation',
        ],
      },
      {
        id: 'pack-2',
        name: '2 Bottles',
        quantityLabel: '2 Bottles of Berberine 500mg',
        price: 27000,
        originalPrice: 38000,
        recommended: true,
        badge: 'Most Popular',
        features: [
          '2 Bottles of Berberine',
          'Promotional Package',
          'Nationwide Delivery',
        ],
      },
      {
        id: 'pack-4',
        name: '4 Bottles',
        quantityLabel: '4 Bottles of Berberine 500mg',
        price: 45000,
        originalPrice: 72000,
        recommended: false,
        badge: 'Best Value',
        features: [
          '4 Bottles of Berberine',
          'Promotional Package',
          'Nationwide Delivery',
        ],
      },
    ],

    faqs: [
      {
        question: 'What is Berberine 500mg?',
        answer:
          "It is a dietary supplement from Nature's Field displaying Berberine 500mg on its packaging.",
      },
      {
        question: 'How do I place an order?',
        answer:
          'Click any Order Now button, select your preferred package, complete the order form and submit your details.',
      },
      {
        question: 'How do I use Berberine?',
        answer:
          'Follow the instructions on the official product label. Consult a healthcare professional if you are unsure whether it is suitable for you.',
      },
      {
        question: 'Can Berberine interact with medication?',
        answer:
          'Yes. Berberine can interact with certain medications. Speak with a qualified healthcare professional before using it alongside prescription medicines.',
      },
      {
        question: 'How do I receive my order?',
        answer:
          'After submitting your order, the sales team will contact you to confirm your order and delivery details.',
      },
    ],
  },

  
  steeringLock: {
    id: 'steering-lock', // Keep this internal ID to preserve the existing page.
    name: 'STEERING LOCK',
    route: '/steering-lock/',
    themeClass: 'theme-steering-lock',
    category: 'Automotive Security Accessory',

    // Add your product photos inside:
    // client/public/images/steering-lock/
    image: '/images/steering-lock.jpg',

    imageGallery: [
      {
        src: '/images/steering-lock/steering-lock-main.jpg',
        alt: 'Steering Lock with red protective covering and black locking mechanism',
        caption: 'Steering Lock - Main Product View',
      },
      {
        src: '/images/steering-lock/steering-lock-side.jpg',
        alt: 'Steering Lock from another angle',
        caption: 'Steering Lock - Side View',
      },
      {
        src: '/images/steering-lock/steering-lock-detail.jpg',
        alt: 'Close-up view of the Steering Lock mechanism and keys',
        caption: 'Steering Lock - Locking Mechanism',
      },
    ],

    promoBanner:
      'SPECIAL OFFER: Get Your Steering Lock Delivered to Your Doorstep!',

    hero: {
      eyebrow: 'VEHICLE SECURITY ACCESSORY',
      headline:
        'Add an Extra Layer of Security to Your Vehicle with the Steering Lock',
      subheadline:
        'Protect your vehicle with a practical steering wheel locking device. Designed to secure around your steering wheel, it provides a visible physical security measure when your vehicle is parked.',
      ctaText: 'Order Steering Lock Now',
      offerNote: 'Special Promotional Packages Available',
      imageCaption: 'Steering Wheel Anti-Theft Lock',
      trustBadges: [
        'Visible Security Deterrent',
        'Locking Mechanism with Keys',
        'Convenient Vehicle Accessory',
      ],
    },

    problem: {
      eyebrow: 'WHY VEHICLE SECURITY MATTERS',
      title: 'Is Your Vehicle Properly Secured When You Park?',
      description:
        'Leaving your vehicle unattended can create security concerns. A steering wheel lock provides an additional physical security measure that can make unauthorized use more difficult.',
      points: [
        'Concern about vehicle theft when parked',
        'Want an additional physical security measure',
        'Looking for a visible vehicle security accessory',
        'Need a locking device that can be removed when driving',
        'Want an extra layer of protection alongside your existing vehicle security',
      ],
      disclaimer:
        'A steering wheel lock is a physical security deterrent, not a guarantee against theft. It should be used alongside responsible parking habits and other appropriate vehicle security measures.',
    },

    introduction: {
      eyebrow: 'INTRODUCING THE STEERING LOCK',
      title: 'A Practical Extra Layer of Vehicle Security',
      description:
        'The Steering Lock is a vehicle security accessory designed to fit around the steering wheel and secure in place using its locking mechanism. Its red protective covering and black locking assembly give it a distinctive, visible appearance.',
      highlights: [
        'Designed for steering wheel security',
        'Locking mechanism with keys',
        'Red protective fabric covering',
        'Visible physical security deterrent',
        'Removable when you are ready to drive',
      ],
    },

    features: [
      {
        title: 'Steering Wheel Security',
        description:
          'Designed to secure around the steering wheel and provide an additional physical barrier against unauthorized vehicle use.',
        icon: 'ShieldCheck',
      },
      {
        title: 'Key-Locking Mechanism',
        description:
          'Comes with keys for locking and unlocking the device.',
        icon: 'Lock',
      },
      {
        title: 'Protective Red Covering',
        description:
          'Features a distinctive red fabric covering around the flexible section of the lock.',
        icon: 'Shield',
      },
    ],

    // Kept in the existing data structure because the current page
    // already renders an IngredientsSection component.
    // These entries describe visible product components, not ingredients.
    ingredients: [
      {
        name: 'Locking Mechanism',
        role:
          'The black locking assembly used to secure and release the device.',
      },
      {
        name: 'Red Protective Covering',
        role:
          'The fabric covering around the flexible section of the steering lock.',
      },
      {
        name: 'Keys',
        role:
          'Keys supplied with the product for operating its locking mechanism.',
      },
    ],

    benefits: [
      'Provides an additional physical vehicle security measure',
      'Creates a visible deterrent when the vehicle is parked',
      'Uses a key-operated locking mechanism',
      'Removable when the vehicle is ready to be driven',
      'Can complement other responsible vehicle security practices',
    ],

    usage: {
      instructions:
        'With the vehicle safely parked and switched off, position and secure the lock according to the manufacturer’s supplied instructions. Check that it is properly locked before leaving the vehicle. Unlock and remove it completely before starting or driving the vehicle.',
      safety:
        'Never attempt to drive with the steering lock attached. Keep the keys in a safe place, keep the device away from children, and inspect it regularly for damage. Check that the product is compatible with your vehicle and follow the supplied installation instructions.',
    },

    // Add genuine customer feedback here when it becomes available.
    testimonials: [],

    packages: [
      {
        id: 'pack-1',
        name: '1 Steering Lock',
        quantityLabel: '1 Steering Wheel Lock',
        price: 18500,
        originalPrice: 24000,
        recommended: false,
        badge: 'Starter',
        features: [
          '1 Steering Lock',
          'Keys Included',
          'Order Confirmation',
        ],
      },
      {
        id: 'pack-2',
        name: '2 Steering Locks',
        quantityLabel: '2 Steering Wheel Locks',
        price: 29000,
        originalPrice: 42000,
        recommended: true,
        badge: 'Most Popular',
        features: [
          '2 Steering Locks',
          'Keys Included',
          'Great for Multiple Vehicles',
        ],
      },
      {
        id: 'pack-4',
        name: '4 Steering Locks',
        quantityLabel: '4 Steering Wheel Locks',
        price: 48000,
        originalPrice: 76000,
        recommended: false,
        badge: 'Best Value',
        features: [
          '4 Steering Locks',
          'Keys Included',
          'Suitable for Multiple Vehicles',
        ],
      },
    ],

    faqs: [
      {
        question: 'What is a Steering Lock?',
        answer:
          'A Steering Lock is a physical vehicle security accessory designed to secure around the steering wheel and make unauthorized use of the vehicle more difficult.',
      },
      {
        question: 'Does the Steering Lock come with keys?',
        answer:
          'Yes. The product shown includes keys for operating its locking mechanism.',
      },
      {
        question: 'How do I install the Steering Lock?',
        answer:
          'Position and secure the device according to the instructions supplied with the product. Make sure it is properly locked before leaving your vehicle.',
      },
      {
        question: 'Can I drive with the Steering Lock attached?',
        answer:
          'No. Always unlock and completely remove the Steering Lock before starting or driving your vehicle.',
      },
      {
        question: 'Will it fit every vehicle?',
        answer:
          'Vehicle steering wheel designs differ. Please confirm compatibility with your vehicle before ordering.',
      },
      {
        question: 'Does the Steering Lock guarantee that my vehicle cannot be stolen?',
        answer:
          'No security device can guarantee complete protection against theft. The Steering Lock is an additional physical deterrent and should be used alongside other vehicle security measures.',
      },
      {
        question: 'How do I place an order?',
        answer:
          'Choose your preferred package, click an Order Now button, complete the order form and submit your details. Our team will contact you to confirm your order.',
      },
    ],
  },

};

export const formatNaira = (amount) => {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
};
