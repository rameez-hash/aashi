export const collections = [
  {
    slug: 'chandeliers',
    title: 'Chandeliers',
    label: 'Signature Collection',
    count: '120+ Designs',
    cardImage: '/assets/images/collection-chandelier.jpg',
    cardDesc: 'Crystal and brass statement pieces for grand living spaces.',
    large: true,
    hero: '/assets/images/collection-chandelier.jpg',
    gallery: [
      '/assets/images/collection-chandelier.jpg',
      '/assets/images/hero-chandelier.jpg',
      '/assets/images/about-showroom.jpg',
    ],
    intro:
      'Make a grand statement with crystal, brass, and contemporary chandeliers designed for living rooms, dining halls, and luxury lobbies.',
    points: [
      ['fa-gem', 'Crystal & Glass', 'Hand-finished crystals that catch light beautifully across large volumes.'],
      ['fa-crown', 'Brass & Gold Finishes', 'Warm metallic frames that elevate classic and modern interiors.'],
      ['fa-ruler-combined', 'Custom Sizing', 'Scaled options for double-height spaces and intimate dining rooms.'],
    ],
    body: 'Our chandelier collection balances timeless elegance with modern craftsmanship. From multi-tier crystal centrepieces to streamlined contemporary rings, each piece is curated for presence, proportion, and glow.',
  },
  {
    slug: 'pendant-lights',
    title: 'Pendant Lights',
    label: 'Modern Essentials',
    count: '200+ Designs',
    cardImage: '/assets/images/pendant-lights.jpg',
    cardDesc: 'Modern pendants for kitchens, dining, and living spaces.',
    hero: '/assets/images/pendant-lights.jpg',
    gallery: [
      '/assets/images/pendant-lights.jpg',
      '/assets/images/hero-slide-2.jpg',
      '/assets/images/about-secondary.jpg',
    ],
    intro:
      'Layered pendant lighting for kitchens, islands, dining tables, and intimate living corners — sculptural forms with soft ambient glow.',
    points: [
      ['fa-lightbulb', 'Island & Dining Focus', 'Perfect drop heights for task and mood lighting over tables.'],
      ['fa-shapes', 'Glass & Metal Forms', 'Amber globes, linear bars, and minimal cylinders in trending finishes.'],
      ['fa-sliders', 'Dimmable Options', 'Create soft evenings or bright work lighting with ease.'],
    ],
    body: 'Pendants are the most versatile way to define a space. We offer single statement drops, clustered compositions, and linear systems for open kitchens.',
  },
  {
    slug: 'table-floor-lamps',
    title: 'Table & Floor Lamps',
    label: 'Layered Comfort',
    count: '150+ Designs',
    cardImage: '/assets/images/table-lamp.jpg',
    cardDesc: 'Designer lamps that add warmth to bedrooms and reading nooks.',
    hero: '/assets/images/table-lamp.jpg',
    gallery: [
      '/assets/images/table-lamp.jpg',
      '/assets/images/hero-slide-1.jpg',
      '/assets/images/about-showroom.jpg',
    ],
    intro:
      'Portable elegance for bedrooms, lounges, and reading corners — warm shades, sculptural bases, and flexible placement.',
    points: [
      ['fa-bed', 'Bedroom Ambiance', 'Soft bedside glow that feels calm and refined.'],
      ['fa-book-open', 'Reading Comfort', 'Floor lamps designed for focused light without glare.'],
      ['fa-palette', 'Designer Materials', 'Linen, ceramic, marble, and metal finishes that pair with any palette.'],
    ],
    body: 'Great rooms are built in layers. Table and floor lamps add intimacy that ceiling lights alone cannot create.',
  },
  {
    slug: 'outdoor-garden',
    title: 'Outdoor & Garden',
    label: 'Exterior Glow',
    count: '80+ Designs',
    cardImage: '/assets/images/outdoor-garden.jpg',
    cardDesc: 'Architectural and landscape lighting for exteriors and pathways.',
    hero: '/assets/images/outdoor-garden.jpg',
    gallery: [
      '/assets/images/outdoor-garden.jpg',
      '/assets/images/hero-slide-4.jpg',
      '/assets/images/collection-commercial.jpg',
    ],
    intro:
      'Weather-ready architectural lighting for façades, pathways, gardens, and outdoor living — warm, safe, and beautifully dramatic after dark.',
    points: [
      ['fa-road', 'Pathway Safety', 'Bollards and ground lights that guide guests with style.'],
      ['fa-tree', 'Landscape Drama', 'Uplights and accents that reveal trees, textures, and water features.'],
      ['fa-house', 'Façade Highlights', 'Wall washers and spotlights that frame architecture at night.'],
    ],
    body: 'Outdoor lighting transforms how a home feels from dusk to late evening. We specify durable fixtures with the right IP rating and colour temperature.',
  },
  {
    slug: 'wall-sconces',
    title: 'Wall Sconces',
    label: 'Feature Walls',
    count: '90+ Designs',
    cardImage: '/assets/images/collection-sconce.jpg',
    cardDesc: 'Elegant wall lighting for corridors, bedrooms, and feature walls.',
    hero: '/assets/images/collection-sconce.jpg',
    gallery: [
      '/assets/images/collection-sconce.jpg',
      '/assets/images/wall-sconce.jpg',
      '/assets/images/hero-slide-4.jpg',
    ],
    intro:
      'Elegant wall lighting for corridors, staircases, bedrooms, and vanity spaces — soft up/down glow with architectural presence.',
    points: [
      ['fa-stairs', 'Corridor Rhythm', 'Create a refined cadence along hallways and stairs.'],
      ['fa-mirror', 'Vanity Soft Light', 'Flattering illumination for bathrooms and dressing areas.'],
      ['fa-vector-square', 'Texture Play', 'Wash plaster, stone, and wood panels with beautiful shadow.'],
    ],
    body: 'Wall sconces are the quiet detail that makes interiors feel finished. Choose from cylindrical up-down lights and slim contemporary plates.',
  },
  {
    slug: 'commercial-led',
    title: 'Commercial & LED',
    label: 'Professional Systems',
    count: '300+ Designs',
    cardImage: '/assets/images/collection-commercial.jpg',
    cardDesc: 'Energy-efficient commercial solutions, spotlights, and smart LED systems.',
    wide: true,
    hero: '/assets/images/collection-commercial.jpg',
    gallery: [
      '/assets/images/collection-commercial.jpg',
      '/assets/images/showroom-interior.jpg',
      '/assets/images/hero-slide-3.jpg',
    ],
    intro:
      'Efficient LED systems for offices, retail, hospitality, and showrooms — precise optics, long life, and polished visual comfort.',
    points: [
      ['fa-building', 'Project Ready', 'Solutions for lobbies, shops, restaurants, and workplaces.'],
      ['fa-bolt', 'Energy Efficient', 'High-output LEDs that reduce running costs without losing warmth.'],
      ['fa-crosshairs', 'Spot & Track', 'Flexible aiming for displays, art, and product highlights.'],
    ],
    body: 'Commercial lighting must look refined and perform every day. Our LED catalogue covers linear profiles, recessed downlights, and track systems.',
  },
];

export function getCollection(slug) {
  return collections.find((c) => c.slug === slug);
}
