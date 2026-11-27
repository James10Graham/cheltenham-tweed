import type { HoursOverride } from './hours';

/** Single source of truth for business details used across the site. */
export const site = {
  name: 'Cheltenham Tweed Co',
  tagline: 'Classic Quality Menswear',
  description:
    'Classic quality menswear on the Promenade in Cheltenham: suits, tweed, tuxedos, shoes and a personal tailoring service.',
  url: 'https://www.cheltenhamtweed.co.uk',
  phone: '01242 50 22 82',
  email: 'info@cheltenhamtweed.co.uk',
  address: {
    street: '9 Promenade',
    town: 'Cheltenham',
    postcode: 'GL50 1LN',
  },
  // weekdays use JS numbering: 0 = Sunday.
  hours: [
    {
      days: 'Monday to Saturday',
      weekdays: [1, 2, 3, 4, 5, 6],
      open: '10:00',
      close: '17:00',
    },
    { days: 'Sunday', weekdays: [0], open: '11:00', close: '16:00' },
  ],
  // Bank holidays, Festival week, one-off closures: { date: '2027-03-16', open: '09:00', close: '18:00' }
  // or { date: '2026-12-25' } for closed all day. Keeps the open/closed status truthful.
  hoursOverrides: [] as HoursOverride[],
  // From the OpenStreetMap entry for the shop (node 6504400380). Confirm the pin
  // sits on the doorway when the map is checked.
  geo: { lat: 51.9008531, lon: -2.0753222 },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=9+Promenade%2C+Cheltenham+GL50+1LN',
  // Flip onlineShop to true once Shopify is connected: shows "Shop online" links,
  // the basket and the featured products section.
  features: { onlineShop: false as boolean },
  social: {
    instagram: 'https://www.instagram.com/cheltenham_tweed_co',
    facebook: 'https://www.facebook.com/cheltenhamtweed',
  },
  nav: [
    { label: 'Shop', href: '/shop' },
    { label: 'Tailoring', href: '/tailoring' },
    { label: 'Weddings', href: '/weddings' },
    { label: 'News', href: '/news' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
