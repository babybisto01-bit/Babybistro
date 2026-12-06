export type MenuCategory =
  | 'Burgers'
  | 'Fries'
  | 'Sandwiches'
  | 'Maggi'
  | 'Chinese'
  | 'Shakes & Beverages';

export type DietType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory | 'Combos';
  subGroup?: string;
  diet: DietType;
  dietDetail?: string;
  servingNote?: string;
  description: string;
  price: number | null;
  image: string;
  imagePosition?: string;
  isBestseller?: boolean;
  offerTag?: string;
}

export interface CategoryInfo {
  id: MenuCategory;
  title: string;
  subtitle: string;
  image: string;
  itemCountLabel: string;
}

export const IMAGES = {
  burgerFries: '/src/assets/images/hero_burger_fries_1796542619433.jpg',
  loadedFries: '/src/assets/images/menu_loaded_fries_1796542619588.jpg',
  grilledSandwich: '/src/assets/images/menu_grilled_sandwich_1796542619518.jpg',
  masalaMaggi: '/src/assets/images/menu_masala_maggi_1796542620872.jpg',
  honeyChilliPotato: '/src/assets/images/menu_honey_chilli_potato_1796542620352.jpg',
  shakesCoffee: '/src/assets/images/menu_shakes_coffee_1796542621345.jpg',
};

export const MENU_CATEGORIES: CategoryInfo[] = [
  {
    id: 'Burgers',
    title: 'Burgers',
    subtitle: 'Veg & Non-Veg chicken burgers toasted fresh',
    image: IMAGES.burgerFries,
    itemCountLabel: '10 varieties',
  },
  {
    id: 'Fries',
    title: 'Fries',
    subtitle: 'Golden salted, spiced, cheesy & loaded fries',
    image: IMAGES.loadedFries,
    itemCountLabel: '5 varieties',
  },
  {
    id: 'Sandwiches',
    title: 'Sandwiches',
    subtitle: 'Grilled veg, paneer & chicken sandwiches',
    image: IMAGES.grilledSandwich,
    itemCountLabel: '10 varieties',
  },
  {
    id: 'Maggi',
    title: 'Maggi',
    subtitle: 'Steaming street-style bowls done right',
    image: IMAGES.masalaMaggi,
    itemCountLabel: '5 varieties',
  },
  {
    id: 'Chinese',
    title: 'Chinese',
    subtitle: 'Crispy Indo-Chinese potato favourites',
    image: IMAGES.honeyChilliPotato,
    itemCountLabel: '2 varieties',
  },
  {
    id: 'Shakes & Beverages',
    title: 'Shakes & Beverages',
    subtitle: 'Chilled 300 ml thick shakes & cold coffee',
    image: IMAGES.shakesCoffee,
    itemCountLabel: '5 varieties',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // VEG BURGERS (Page 1)
  {
    id: 'classic-aloo-tikki-burger',
    name: 'Classic Aloo Tikki Burger',
    category: 'Burgers',
    subGroup: 'Veg Burgers',
    diet: 'veg',
    description:
      'Crispy spiced aloo tikki patty layered with fresh lettuce, onion, tomato, and creamy house burger sauce in a toasted bun.',
    price: 99,
    image: IMAGES.burgerFries,
    imagePosition: 'object-left',
    isBestseller: true,
  },
  {
    id: 'crispy-paneer-burger',
    name: 'Crispy Paneer Burger',
    category: 'Burgers',
    subGroup: 'Veg Burgers',
    diet: 'veg',
    description:
      'Golden crumb-fried paneer slab topped with crisp veggies and signature creamy mayo inside a soft sesame bun.',
    price: 159,
    image: IMAGES.burgerFries,
    imagePosition: 'object-center',
  },
  {
    id: 'double-cheese-burger',
    name: 'Double Cheese Burger',
    category: 'Burgers',
    subGroup: 'Veg Burgers',
    diet: 'veg',
    description:
      'Rich double-cheese indulgence stacked with a crisp veg patty, melted cheddar slices, and tangy house dressing.',
    price: 159,
    image: IMAGES.burgerFries,
    imagePosition: 'object-center',
  },
  {
    id: 'tandoori-paneer-burger',
    name: 'Tandoori Paneer Burger',
    category: 'Burgers',
    subGroup: 'Veg Burgers',
    diet: 'veg',
    description:
      'Smoky tandoori-marinated paneer patty paired with crunchy onions, lettuce, and zesty tandoori spread.',
    price: 169,
    image: IMAGES.burgerFries,
    imagePosition: 'object-left',
  },
  {
    id: 'tandoori-veg-burger',
    name: 'Tandoori Veg Burger',
    category: 'Burgers',
    subGroup: 'Veg Burgers',
    diet: 'veg',
    description:
      'Crispy vegetable patty finished with rich smoky tandoori sauce, fresh greens, and toasted burger buns.',
    price: 129,
    image: IMAGES.burgerFries,
    imagePosition: 'object-left',
  },

  // NON-VEG BURGERS (Page 1)
  {
    id: 'classic-chicken-burger',
    name: 'Classic Chicken Burger',
    category: 'Burgers',
    subGroup: 'Non-Veg Burgers',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Juicy, tender chicken patty with crisp lettuce, fresh tomato, and classic creamy mayo in a warm toasted bun.',
    price: 139,
    image: IMAGES.burgerFries,
    imagePosition: 'object-center',
  },
  {
    id: 'chicken-cheese-burger',
    name: 'Chicken Cheese Burger',
    category: 'Burgers',
    subGroup: 'Non-Veg Burgers',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Crispy chicken patty topped with rich melted cheddar cheese, crunchy greens, and house burger dressing.',
    price: 179,
    image: IMAGES.burgerFries,
    imagePosition: 'object-center',
  },
  {
    id: 'spicy-zinger-burger',
    name: 'Spicy Zinger Burger',
    category: 'Burgers',
    subGroup: 'Non-Veg Burgers',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Extra-crunchy spiced zinger chicken fillet layered with crisp lettuce and fiery signature sauce.',
    price: 169,
    image: IMAGES.burgerFries,
    imagePosition: 'object-center',
    isBestseller: true,
  },
  {
    id: 'tandoori-chicken-burger',
    name: 'Tandoori Chicken Burger',
    category: 'Burgers',
    subGroup: 'Non-Veg Burgers',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Succulent chicken patty coated in smoky tandoori spices with crisp onions and creamy tandoori mayo.',
    price: 169,
    image: IMAGES.burgerFries,
    imagePosition: 'object-left',
  },
  {
    id: 'double-chicken-burger',
    name: 'Double Chicken Burger',
    category: 'Burgers',
    subGroup: 'Non-Veg Burgers',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Two stacked crispy chicken patties layered with melted cheese, fresh lettuce, and smoky house sauce.',
    price: 199,
    image: IMAGES.burgerFries,
    imagePosition: 'object-center',
  },

  // FRENCH FRIES (Page 2)
  {
    id: 'classic-salted-fries',
    name: 'Classic Salted Fries',
    category: 'Fries',
    diet: 'veg',
    description:
      'Golden, crisp-edged potato fries cooked fresh to order and lightly tossed in fine sea salt.',
    price: 99,
    image: IMAGES.loadedFries,
    imagePosition: 'object-center',
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'Fries',
    diet: 'veg',
    description:
      'Hot, crunchy golden fries generously dusted with bold, tangy peri-peri spice blend.',
    price: 109,
    image: IMAGES.loadedFries,
    imagePosition: 'object-left',
  },
  {
    id: 'masala-fries',
    name: 'Masala Fries',
    category: 'Fries',
    diet: 'veg',
    description:
      'Chatpata Indian street-style fries tossed with aromatic masala spices and roasted cumin.',
    price: 109,
    image: IMAGES.loadedFries,
    imagePosition: 'object-right',
  },
  {
    id: 'cheesy-fries',
    name: 'Cheesy Fries',
    category: 'Fries',
    diet: 'veg',
    description:
      'Crisp golden fries smothered in warm, velvety melted cheddar cheese sauce.',
    price: 149,
    image: IMAGES.loadedFries,
    imagePosition: 'object-center',
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'Fries',
    diet: 'veg',
    description:
      'Generous sharing tray of spiced fries topped with melted cheese, seasoning, fresh herbs, and creamy dip.',
    price: 179,
    image: IMAGES.loadedFries,
    imagePosition: 'object-center',
    isBestseller: true,
  },

  // VEG SANDWICHES (Page 2)
  {
    id: 'classic-veg-sandwich',
    name: 'Classic Veg Sandwich',
    category: 'Sandwiches',
    subGroup: 'Veg Sandwiches',
    diet: 'veg',
    description:
      'Golden butter-toasted sandwich layered with crisp cucumber, tomato, onion, and zesty house spread.',
    price: 119,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-center',
  },
  {
    id: 'cheese-corn-sandwich',
    name: 'Cheese Corn Sandwich',
    category: 'Sandwiches',
    subGroup: 'Veg Sandwiches',
    diet: 'veg',
    description:
      'Sweet golden corn kernels, diced bell peppers, and gooey melted cheese grilled crisp.',
    price: 159,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-left',
  },
  {
    id: 'paneer-tikka-sandwich',
    name: 'Paneer Tikka Sandwich',
    category: 'Sandwiches',
    subGroup: 'Veg Sandwiches',
    diet: 'veg',
    description:
      'Char-spiced paneer tikka cubes, crunchy veggies, and melted cheese toasted to golden perfection.',
    price: 179,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-center',
    isBestseller: true,
  },
  {
    id: 'peri-peri-paneer-sandwich',
    name: 'Peri Peri Paneer Sandwich',
    category: 'Sandwiches',
    subGroup: 'Veg Sandwiches',
    diet: 'veg',
    description:
      'Spiced paneer tossed in fiery peri-peri seasoning with crisp vegetables and melted cheese.',
    price: 179,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-right',
  },
  {
    id: 'tandoori-paneer-sandwich',
    name: 'Tandoori Paneer Sandwich',
    category: 'Sandwiches',
    subGroup: 'Veg Sandwiches',
    diet: 'veg',
    description:
      'Rich tandoori-spiced paneer, crunchy capsicum, onions, and creamy tandoori dressing grilled golden.',
    price: 189,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-center',
  },

  // NON-VEG SANDWICHES (Page 3)
  {
    id: 'chicken-mayo-sandwich',
    name: 'Chicken Mayo Sandwich',
    category: 'Sandwiches',
    subGroup: 'Non-Veg Sandwiches',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Tender shredded chicken folded in creamy herb mayonnaise with crisp lettuce on toasted bread.',
    price: 159,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-left',
  },
  {
    id: 'chicken-cheese-sandwich',
    name: 'Chicken Cheese Sandwich',
    category: 'Sandwiches',
    subGroup: 'Non-Veg Sandwiches',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Seasoned grilled chicken generously layered with melted cheese and toasted golden brown.',
    price: 199,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-center',
  },
  {
    id: 'tandoori-chicken-sandwich',
    name: 'Tandoori Chicken Sandwich',
    category: 'Sandwiches',
    subGroup: 'Non-Veg Sandwiches',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Smoky tandoori chicken filling paired with crisp onions, capsicum, and creamy tandoori spread.',
    price: 179,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-right',
  },
  {
    id: 'crispy-chicken-sandwich',
    name: 'Crispy Chicken Sandwich',
    category: 'Sandwiches',
    subGroup: 'Non-Veg Sandwiches',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Crunchy golden fried chicken strips layered with fresh veggies and signature house mayo.',
    price: 189,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-center',
  },
  {
    id: 'chicken-tikka-sandwich',
    name: 'Chicken Tikka Sandwich',
    category: 'Sandwiches',
    subGroup: 'Non-Veg Sandwiches',
    diet: 'non-veg',
    dietDetail: 'Chicken',
    description:
      'Aromatic chicken tikka chunks, melted cheese, and crunchy veggies pressed golden on the grill.',
    price: 199,
    image: IMAGES.grilledSandwich,
    imagePosition: 'object-center',
  },

  // MAGGI (Page 5)
  {
    id: 'classic-masala-maggi',
    name: 'Classic Masala Maggi',
    category: 'Maggi',
    diet: 'veg',
    description:
      'Steaming hot nostalgic masala Maggi noodles cooked just right with aromatic spices.',
    price: 79,
    image: IMAGES.masalaMaggi,
    imagePosition: 'object-center',
  },
  {
    id: 'veg-maggi',
    name: 'Veg Maggi',
    category: 'Maggi',
    diet: 'veg',
    description:
      'Classic masala Maggi loaded with sautéed onions, sweet corn, crunchy capsicum, and fresh veggies.',
    price: 99,
    image: IMAGES.masalaMaggi,
    imagePosition: 'object-left',
  },
  {
    id: 'peri-peri-maggi',
    name: 'Peri Peri Maggi',
    category: 'Maggi',
    diet: 'veg',
    description:
      'Fiery twist on your favourite comfort bowl tossed with zesty peri-peri spice mix and herbs.',
    price: 109,
    image: IMAGES.masalaMaggi,
    imagePosition: 'object-right',
  },
  {
    id: 'cheese-maggi',
    name: 'Cheese Maggi',
    category: 'Maggi',
    diet: 'veg',
    description:
      'Rich, extra-creamy masala Maggi topped with melted cheddar cheese, sweet corn, and chilli flakes.',
    price: 129,
    image: IMAGES.masalaMaggi,
    imagePosition: 'object-center',
    isBestseller: true,
  },
  {
    id: 'paneer-maggi',
    name: 'Paneer Maggi',
    category: 'Maggi',
    diet: 'veg',
    description:
      'Hearty spiced masala Maggi tossed with soft golden paneer cubes, bell peppers, and fresh coriander.',
    price: 149,
    image: IMAGES.masalaMaggi,
    imagePosition: 'object-center',
  },

  // CHINESE (Page 4)
  {
    id: 'chilli-potato',
    name: 'Chilli Potato',
    category: 'Chinese',
    diet: 'veg',
    description:
      'Extra-crispy potato fingers wok-tossed with garlic, crunchy capsicum, onions, and spicy soy-chilli glaze.',
    price: 180,
    image: IMAGES.honeyChilliPotato,
    imagePosition: 'object-left',
  },
  {
    id: 'honey-chilli-potato',
    name: 'Honey Chilli Potato',
    category: 'Chinese',
    diet: 'veg',
    description:
      'Crisp golden potato strips coated in a glossy sweet-and-spicy honey chilli glaze, toasted sesame, and spring onions.',
    price: 180,
    image: IMAGES.honeyChilliPotato,
    imagePosition: 'object-center',
    isBestseller: true,
  },

  // SHAKES • 300 ML EACH (Page 4)
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    category: 'Shakes & Beverages',
    diet: 'veg',
    servingNote: '300 ml',
    description:
      'Rich, chilled dark chocolate milkshake blended thick and creamy with smooth cocoa notes.',
    price: 159,
    image: IMAGES.shakesCoffee,
    imagePosition: 'object-left',
  },
  {
    id: 'vanilla-shake',
    name: 'Vanilla Shake',
    category: 'Shakes & Beverages',
    diet: 'veg',
    servingNote: '300 ml',
    description:
      'Classic smooth and velvety vanilla milkshake served chilled in a 300 ml portion.',
    price: 149,
    image: IMAGES.shakesCoffee,
    imagePosition: 'object-center',
  },
  {
    id: 'strawberry-shake',
    name: 'Strawberry Shake',
    category: 'Shakes & Beverages',
    diet: 'veg',
    servingNote: '300 ml',
    description:
      'Sweet, refreshing strawberry thickshake blended creamy and smooth.',
    price: 159,
    image: IMAGES.shakesCoffee,
    imagePosition: 'object-center',
  },
  {
    id: 'oreo-shake',
    name: 'Oreo Shake',
    category: 'Shakes & Beverages',
    diet: 'veg',
    servingNote: '300 ml',
    description:
      'Thick chocolate cookies-and-cream shake blended with crunchy Oreo cookies and topped with cream.',
    price: 179,
    image: IMAGES.shakesCoffee,
    imagePosition: 'object-left',
  },
  {
    id: 'cold-coffee-shake',
    name: 'Cold Coffee Shake',
    category: 'Shakes & Beverages',
    diet: 'veg',
    servingNote: '300 ml',
    description:
      'Frothy, bold cafe-style iced cold coffee shake blended chilled with caramel notes.',
    price: 169,
    image: IMAGES.shakesCoffee,
    imagePosition: 'object-right',
  },
];

export const SPECIAL_OFFERS: MenuItem[] = [
  {
    id: 'combo-burger-fries',
    name: 'Good Mood Burger Combo',
    category: 'Combos',
    diet: 'veg',
    description:
      '1 Classic Aloo Tikki Burger + Classic Salted Fries + Cold Coffee Shake — crafted for an effortless solo feast.',
    price: null,
    image: IMAGES.burgerFries,
    offerTag: 'Combo Deal · Placeholder',
  },
  {
    id: 'combo-maggi-shake',
    name: 'Evening Cravings Duo',
    category: 'Combos',
    diet: 'veg',
    description:
      '1 Cheese Maggi + 1 Oreo Shake (300 ml) — warm, comforting noodles paired with our signature thickshake.',
    price: null,
    image: IMAGES.masalaMaggi,
    offerTag: 'Bistro Deal · Placeholder',
  },
  {
    id: 'combo-share-box',
    name: 'Meerut Hangout Platter',
    category: 'Combos',
    diet: 'veg',
    description:
      '1 Honey Chilli Potato + 1 Loaded Fries + 2 Cold Coffee Shakes — made for sharing with friends.',
    price: null,
    image: IMAGES.honeyChilliPotato,
    offerTag: 'Group Deal · Placeholder',
  },
];

export function formatPrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return '₹[Price]';
  }
  return `₹${price.toLocaleString('en-IN')}`;
}
