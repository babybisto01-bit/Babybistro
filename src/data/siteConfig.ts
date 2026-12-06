export interface TestimonialPlaceholder {
  id: string;
  headline: string;
  customerName: string;
  locality: string;
  orderedItem: string;
  quote: string;
}

export const SITE_CONFIG = {
  brandName: 'Baby Bistro',
  tagline: 'Good Food. Great Mood.',
  subTagline: 'Freshly prepared favourites, delicious flavours and happiness in every bite.',
  city: 'Kanker Khera, Meerut, Uttar Pradesh',
  shortLocation: 'Kanker Khera, Meerut',
  country: 'India',
  whatsappDigits: '919773677372',
  whatsappDisplay: '+91 97736 77372',
  phoneDisplay: '+91 97736 77372',
  emailDisplay: 'babybisto01@gmail.com',
  addressDisplay: 'Kanker Khera, Meerut, Uttar Pradesh',
  businessHours: '9:00 AM – 11:45 PM, Open Daily',
  prepTimePlaceholder: '[Est. Preparation & Delivery Time]',
  social: {
    instagramUrl: 'https://www.instagram.com/baby_bistro__?knvt=MWxjZG84NjFzOXk4eQ==',
    instagramHandle: '@baby_bistro__',
    youtubeUrl: 'https://www.youtube.com/@BabysBistro',
    youtubeHandle: '@BabysBistro',
  },
  testimonials: [
    {
      id: 'review-1',
      headline: 'Loved the food and flavours!',
      customerName: 'Aarav Sharma',
      locality: 'Meerut, Uttar Pradesh',
      orderedItem: 'Ordered: Burger & Crispy Fries',
      quote:
        '"The burger was delicious, the fries were crispy and everything looked freshly prepared. Definitely a place I\'d love to try again!"',
    },
    {
      id: 'review-2',
      headline: 'Great taste and lovely presentation!',
      customerName: 'Rohan Gupta',
      locality: 'Meerut, Uttar Pradesh',
      orderedItem: 'Ordered: Sandwiches & Peri Peri Fries',
      quote:
        '"Ordered sandwiches and peri peri fries. The flavours were amazing and the packaging looked neat. Highly recommended!"',
    },
    {
      id: 'review-3',
      headline: 'Perfect for evening cravings!',
      customerName: 'Priya Verma',
      locality: 'Meerut, Uttar Pradesh',
      orderedItem: 'Ordered: Cheese Maggi & Cold Coffee',
      quote:
        '"Tried the cheesy Maggi and cold coffee. Both were really satisfying. Loved the combination!"',
    },
  ] as TestimonialPlaceholder[],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  const digits = SITE_CONFIG.whatsappDigits.replace(/\D/g, '');
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
