import { Hotel } from '../types';

export const HOTELS_DATA: Hotel[] = [
  {
    id: 'haryana-jalebi',
    name: 'Haryana Jalebi',
    category: 'Sweets & Desserts',
    rating: 4.9,
    totalReviews: 540,
    address: 'Main Sweet Market Road, Korutla',
    phone: '+91 98491 55667',
    timings: '08:00 AM - 10:00 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Hot Crisp Jalebi & Balusha',
    offerText: 'PURE GHEE SWEETS',
    deliveryTime: '15-20 mins',
    locationArea: 'Sweet Market',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous sweet house serving authentic hot crisp Haryana Jalebi and mouth-watering Balusha prepared with 100% pure desi ghee.',
    features: ['100% Pure Ghee', 'Fresh Hot Jalebi', 'Pure Veg Sweets', 'Express Delivery'],
    menuCategories: [
      {
        name: 'Jalebi',
        items: [
          { id: 'hj-j1', name: 'Jalebi - 250g', price: 60, type: 'veg' },
          { id: 'hj-j2', name: 'Jalebi - 500g', price: 120, type: 'veg' },
          { id: 'hj-j3', name: 'Jalebi - 1 Kg', price: 240, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Balusha',
        items: [
          { id: 'hj-b1', name: 'Balusha - 250g', price: 70, type: 'veg' },
          { id: 'hj-b2', name: 'Balusha - 500g', price: 140, type: 'veg' },
          { id: 'hj-b3', name: 'Balusha - 1 Kg', price: 280, type: 'veg', isPopular: true }
        ]
      }
    ]
  },
  {
    id: 'delhi-wala-sweet-house',
    name: 'Delhi Wala Sweet House',
    category: 'Sweets, Chat & Bakery',
    rating: 4.8,
    totalReviews: 890,
    address: 'Clock Tower Junction, Korutla',
    phone: '+91 94902 44110',
    timings: '09:00 AM - 10:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Sweets, Paw Bhaji & Pure Veg Cakes',
    offerText: 'FREE DELIVERY ABOVE ₹200',
    deliveryTime: '20-25 mins',
    locationArea: 'Clock Tower',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous spot for authentic North Indian sweets, spicy Paw Bhaji, crispy Chat, pure veg cakes, and cooling Badam Milk & Lassi.',
    features: ['100% Pure Veg', 'Live Chat Counter', 'Fresh Pure Veg Cakes', 'Wide Variety Sweets'],
    menuCategories: [
      {
        name: 'Starters',
        items: [
          { id: 'dw-st1', name: 'Bhel Puri', price: 30, type: 'veg' },
          { id: 'dw-st2', name: 'Dahi Bhel Puri', price: 40, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Paw Bhaji',
        items: [
          { id: 'dw-pb1', name: 'Paw Bhaji', price: 60, type: 'veg', isPopular: true },
          { id: 'dw-pb2', name: 'Paneer Paw Bhaji', price: 70, type: 'veg' },
          { id: 'dw-pb3', name: 'Butter Paw Bhaji', price: 70, type: 'veg', isPopular: true },
          { id: 'dw-pb4', name: 'Masala Paw Bhaji', price: 70, type: 'veg' },
          { id: 'dw-pb5', name: 'Ghee Paw Bhaji', price: 80, type: 'veg' },
          { id: 'dw-pb6', name: 'Extra Paw', price: 15, type: 'veg' }
        ]
      },
      {
        name: 'Chat',
        items: [
          { id: 'dw-ch1', name: 'Samosa Chat', price: 40, type: 'veg', isPopular: true },
          { id: 'dw-ch2', name: 'Papdi Chat', price: 30, type: 'veg' },
          { id: 'dw-ch3', name: 'Kachori Chat', price: 40, type: 'veg' },
          { id: 'dw-ch4', name: 'Aalu Cutlet', price: 40, type: 'veg' },
          { id: 'dw-ch5', name: 'Paneer Cutlet', price: 80, type: 'veg' },
          { id: 'dw-ch6', name: 'Tawa Chat With Papdi', price: 50, type: 'veg' },
          { id: 'dw-ch7', name: 'Panipuri', price: 50, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Special Items',
        items: [
          { id: 'dw-si1', name: 'Samosa', price: 20, type: 'veg', isPopular: true },
          { id: 'dw-si2', name: 'Kachori', price: 20, type: 'veg' }
        ]
      },
      {
        name: 'Sweets',
        items: [
          { id: 'dw-sw1', name: 'Kaju Katli 250g', price: 250, type: 'veg', isPopular: true },
          { id: 'dw-sw2', name: 'Kaju Katli 500g', price: 500, type: 'veg' },
          { id: 'dw-sw3', name: 'Kaju Katli 1Kg', price: 1000, type: 'veg' },
          { id: 'dw-sw4', name: 'Motichur Laddu 250g', price: 120, type: 'veg' },
          { id: 'dw-sw5', name: 'Motichur Laddu 500g', price: 240, type: 'veg' },
          { id: 'dw-sw6', name: 'Motichur Laddu 1Kg', price: 480, type: 'veg' },
          { id: 'dw-sw7', name: 'Kalakand Pieces 250g', price: 120, type: 'veg' },
          { id: 'dw-sw8', name: 'Kalakand Pieces 500g', price: 240, type: 'veg' },
          { id: 'dw-sw9', name: 'Kalakand Pieces 1Kg', price: 480, type: 'veg' },
          { id: 'dw-sw10', name: 'Ajmeri Kalakand Pieces 250g', price: 120, type: 'veg' },
          { id: 'dw-sw11', name: 'Ajmeri Kalakand Pieces 500g', price: 240, type: 'veg' },
          { id: 'dw-sw12', name: 'Ajmeri Kalakand Pieces 1Kg', price: 480, type: 'veg' },
          { id: 'dw-sw13', name: 'Dudh Peda 250g', price: 80, type: 'veg' },
          { id: 'dw-sw14', name: 'Dudh Peda 500g', price: 160, type: 'veg' },
          { id: 'dw-sw15', name: 'Dudh Peda 1Kg', price: 320, type: 'veg' },
          { id: 'dw-sw16', name: 'Malai ChamCham Cup (2pc)', price: 50, type: 'veg', isPopular: true },
          { id: 'dw-sw17', name: 'Malai ChamCham 250g', price: 120, type: 'veg' },
          { id: 'dw-sw18', name: 'Malai ChamCham 500g', price: 240, type: 'veg' },
          { id: 'dw-sw19', name: 'Malai ChamCham 1Kg', price: 480, type: 'veg' },
          { id: 'dw-sw20', name: 'Rasmalai Cup (2pc)', price: 50, type: 'veg', isPopular: true },
          { id: 'dw-sw21', name: 'Rasmalai 250g', price: 120, type: 'veg' },
          { id: 'dw-sw22', name: 'Rasmalai 500g', price: 240, type: 'veg' },
          { id: 'dw-sw23', name: 'Rasmalai 1Kg', price: 480, type: 'veg' },
          { id: 'dw-sw24', name: 'Rabdi Malai Cup', price: 50, type: 'veg' },
          { id: 'dw-sw25', name: 'Rabdi Malai 250g', price: 120, type: 'veg' },
          { id: 'dw-sw26', name: 'Rabdi Malai 500g', price: 240, type: 'veg' },
          { id: 'dw-sw27', name: 'Rabdi Malai 1Kg', price: 480, type: 'veg' },
          { id: 'dw-sw28', name: 'Dry Fruit Laddu 250g', price: 250, type: 'veg' },
          { id: 'dw-sw29', name: 'Dry Fruit Laddu 500g', price: 500, type: 'veg' },
          { id: 'dw-sw30', name: 'Dry Fruit Laddu 1Kg', price: 1000, type: 'veg' },
          { id: 'dw-sw31', name: 'Mothichur Laddu 250g', price: 130, type: 'veg' },
          { id: 'dw-sw32', name: 'Mothichur Laddu 500g', price: 260, type: 'veg' },
          { id: 'dw-sw33', name: 'Mothichur Laddu 1Kg', price: 520, type: 'veg' },
          { id: 'dw-sw34', name: 'Boondi Laddu 250g', price: 100, type: 'veg' },
          { id: 'dw-sw35', name: 'Boondi Laddu 500g', price: 200, type: 'veg' },
          { id: 'dw-sw36', name: 'Boondi Laddu 1Kg', price: 400, type: 'veg' },
          { id: 'dw-sw37', name: 'Ravva Laddu 250g', price: 130, type: 'veg' },
          { id: 'dw-sw38', name: 'Besan Laddu 250g', price: 130, type: 'veg' },
          { id: 'dw-sw39', name: 'Sunnunda 250g', price: 130, type: 'veg' },
          { id: 'dw-sw40', name: 'Milk Mysore Pak 250g', price: 130, type: 'veg' },
          { id: 'dw-sw41', name: 'Kala Jamun 250g', price: 130, type: 'veg' },
          { id: 'dw-sw42', name: 'Gulab Jamun 250g', price: 130, type: 'veg', isPopular: true },
          { id: 'dw-sw43', name: 'Diamond Barfi 250g', price: 130, type: 'veg' }
        ]
      },
      {
        name: 'Pure Veg Cakes',
        items: [
          { id: 'dw-c1', name: 'Pineapple Cake Half Kg', price: 350, type: 'veg' },
          { id: 'dw-c2', name: 'Pineapple Cake 1Kg', price: 650, type: 'veg' },
          { id: 'dw-c3', name: 'Butterscotch Half Kg', price: 350, type: 'veg' },
          { id: 'dw-c4', name: 'Butterscotch 1Kg', price: 650, type: 'veg' },
          { id: 'dw-c5', name: 'Strawberry Cake Half Kg', price: 350, type: 'veg' },
          { id: 'dw-c6', name: 'Strawberry Cake 1Kg', price: 650, type: 'veg' },
          { id: 'dw-c7', name: 'Chocolate Cake Half Kg', price: 380, type: 'veg', isPopular: true },
          { id: 'dw-c8', name: 'Chocolate Cake 1Kg', price: 750, type: 'veg' },
          { id: 'dw-c9', name: 'Blackforest Half Kg', price: 380, type: 'veg', isPopular: true },
          { id: 'dw-c10', name: 'Blackforest 1Kg', price: 750, type: 'veg' },
          { id: 'dw-c11', name: 'Red Velvet Half Kg', price: 500, type: 'veg' },
          { id: 'dw-c12', name: 'Red Velvet 1Kg', price: 750, type: 'veg', isPopular: true },
          { id: 'dw-c13', name: 'Pista Cake Half Kg', price: 400, type: 'veg' },
          { id: 'dw-c14', name: 'Pista Cake 1Kg', price: 800, type: 'veg' },
          { id: 'dw-c15', name: 'ChocoChips Cake Half Kg', price: 450, type: 'veg' },
          { id: 'dw-c16', name: 'ChocoChips Cake 1Kg', price: 900, type: 'veg' }
        ]
      },
      {
        name: 'Summer Special',
        items: [
          { id: 'dw-ss1', name: 'Badam Milk', price: 40, type: 'veg', isPopular: true },
          { id: 'dw-ss2', name: 'Dry Fruit Faluda', price: 80, type: 'veg', isPopular: true },
          { id: 'dw-ss3', name: 'Lassi', price: 50, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'bombay-brunch',
    name: 'Bombay Brunch',
    category: 'Fast Food & Multi-Cuisine',
    rating: 4.8,
    totalReviews: 930,
    address: 'Station Road Market, Korutla',
    phone: '+91 98851 33221',
    timings: '11:00 AM - 11:00 PM',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Pizzas, Burgers, Shawarma & KFC Style Fried Chicken',
    offerText: 'FLAT ₹50 OFF ON COMBO',
    deliveryTime: '20-25 mins',
    locationArea: 'Station Road',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    description: 'Hotspot for Veg & Non-Veg Starters, Fried Rice, Noodles, Pizzas, Sandwiches, Burgers, KFC Style Fried Chicken, Shawarma, and Soups.',
    features: ['Express Delivery', 'AC Dining', 'Wide Variety', 'Live Kitchen'],
    menuCategories: [
      {
        name: 'Veg Starters',
        items: [
          { id: 'bb-vs1', name: 'Veg Manchurian', price: 120, type: 'veg' },
          { id: 'bb-vs2', name: 'Paneer Manchurian', price: 200, type: 'veg' },
          { id: 'bb-vs3', name: 'Paneer Chilli', price: 220, type: 'veg', isPopular: true },
          { id: 'bb-vs4', name: 'Paneer 65', price: 210, type: 'veg' }
        ]
      },
      {
        name: 'Non Veg Starters',
        items: [
          { id: 'bb-nvs1', name: 'Chicken 65', price: 190, type: 'non-veg', isPopular: true },
          { id: 'bb-nvs2', name: 'Chicken Manchurian', price: 180, type: 'non-veg' },
          { id: 'bb-nvs3', name: 'Chicken Chilli', price: 210, type: 'non-veg' },
          { id: 'bb-nvs4', name: 'Chicken Pakoda', price: 180, type: 'non-veg' },
          { id: 'bb-nvs5', name: 'Chicken Lollipop - 6pc', price: 200, type: 'non-veg', isPopular: true },
          { id: 'bb-nvs6', name: 'Chicken Lollipop - Schezwan', price: 220, type: 'non-veg' }
        ]
      },
      {
        name: 'Veg Rice',
        items: [
          { id: 'bb-vr1', name: 'Veg Fried Rice', price: 90, type: 'veg' },
          { id: 'bb-vr2', name: 'Veg Manchurian Fried Rice', price: 140, type: 'veg' },
          { id: 'bb-vr3', name: 'Jeera Fried Rice', price: 120, type: 'veg' },
          { id: 'bb-vr4', name: 'Paneer Fried Rice', price: 160, type: 'veg' },
          { id: 'bb-vr5', name: 'Veg Triple Fried Rice', price: 170, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Non Veg Rice',
        items: [
          { id: 'bb-nvr1', name: 'Egg Fried Rice', price: 110, type: 'egg' },
          { id: 'bb-nvr2', name: 'Egg Schezwan Fried Rice', price: 120, type: 'egg' },
          { id: 'bb-nvr3', name: 'Double Egg Fried Rice', price: 130, type: 'egg' },
          { id: 'bb-nvr4', name: 'Chicken Fried Rice', price: 140, type: 'non-veg', isPopular: true },
          { id: 'bb-nvr5', name: 'Chicken Schezwan Fried Rice', price: 150, type: 'non-veg' },
          { id: 'bb-nvr6', name: 'Double Egg Chicken Fried Rice', price: 160, type: 'non-veg' },
          { id: 'bb-nvr7', name: 'Chicken Manchurian Fried Rice', price: 180, type: 'non-veg' },
          { id: 'bb-nvr8', name: 'Chicken Lollipop Fried Rice', price: 200, type: 'non-veg', isPopular: true },
          { id: 'bb-nvr9', name: 'Chicken Triple Fried Rice', price: 220, type: 'non-veg' }
        ]
      },
      {
        name: 'Veg Noodles',
        items: [
          { id: 'bb-vn1', name: 'Veg Noodles', price: 100, type: 'veg' },
          { id: 'bb-vn2', name: 'Veg Schezwan Noodles', price: 110, type: 'veg' },
          { id: 'bb-vn3', name: 'Veg Manchurian Noodles', price: 140, type: 'veg' },
          { id: 'bb-vn4', name: 'Paneer Noodles', price: 160, type: 'veg' },
          { id: 'bb-vn5', name: 'Veg Triple Noodles', price: 180, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Non Veg Noodles',
        items: [
          { id: 'bb-nvn1', name: 'Egg Noodles', price: 110, type: 'egg' },
          { id: 'bb-nvn2', name: 'Egg Schezwan Noodles', price: 120, type: 'egg' },
          { id: 'bb-nvn3', name: 'Double Egg Noodles', price: 130, type: 'egg' },
          { id: 'bb-nvn4', name: 'Chicken Noodles', price: 140, type: 'non-veg', isPopular: true },
          { id: 'bb-nvn5', name: 'Chicken Schezwan Noodles', price: 150, type: 'non-veg' },
          { id: 'bb-nvn6', name: 'Double Egg Chicken Noodles', price: 160, type: 'non-veg' },
          { id: 'bb-nvn7', name: 'Chicken Manchurian Noodles', price: 180, type: 'non-veg' },
          { id: 'bb-nvn8', name: 'Chicken Triple Noodles', price: 220, type: 'non-veg', isPopular: true }
        ]
      },
      {
        name: 'Pizza',
        items: [
          { id: 'bb-p1', name: 'Plain Cheese Pizza', price: 130, type: 'veg' },
          { id: 'bb-p2', name: 'Corn Cheese Pizza', price: 150, type: 'veg' },
          { id: 'bb-p3', name: 'Veg Cheese Pizza', price: 170, type: 'veg' },
          { id: 'bb-p4', name: 'Paneer Cheese Pizza', price: 200, type: 'veg' },
          { id: 'bb-p5', name: 'Paneer Sweet Corn Pizza', price: 220, type: 'veg' },
          { id: 'bb-p6', name: 'Bombay Special Veg Pizza', price: 240, type: 'veg', isPopular: true },
          { id: 'bb-p7', name: 'Chicken Cheese Pizza', price: 220, type: 'non-veg' },
          { id: 'bb-p8', name: 'Chicken Shawarma Pizza', price: 250, type: 'non-veg', isPopular: true },
          { id: 'bb-p9', name: 'Bombay Special Chicken Pizza', price: 280, type: 'non-veg', isPopular: true },
          { id: 'bb-p10', name: 'Extra Cheese', price: 40, type: 'veg' }
        ]
      },
      {
        name: 'Sandwich',
        items: [
          { id: 'bb-sw1', name: 'Veg Cheese Sandwich', price: 120, type: 'veg' },
          { id: 'bb-sw2', name: 'Paneer Cheese Sandwich', price: 140, type: 'veg' },
          { id: 'bb-sw3', name: 'Bombay Special Veg Sandwich', price: 160, type: 'veg', isPopular: true },
          { id: 'bb-sw4', name: 'Chicken Cheese Sandwich', price: 140, type: 'non-veg' },
          { id: 'bb-sw5', name: 'Chicken Shawarma Sandwich', price: 150, type: 'non-veg', isPopular: true },
          { id: 'bb-sw6', name: 'Bombay Special Chicken Sandwich', price: 180, type: 'non-veg' },
          { id: 'bb-sw7', name: 'Extra Cheese in Sandwich', price: 40, type: 'veg' }
        ]
      },
      {
        name: 'Burger',
        items: [
          { id: 'bb-bg1', name: 'Veg Cheese Burger', price: 120, type: 'veg' },
          { id: 'bb-bg2', name: 'Paneer Cheese Burger', price: 140, type: 'veg' },
          { id: 'bb-bg3', name: 'Bombay Special Veg Burger', price: 160, type: 'veg', isPopular: true },
          { id: 'bb-bg4', name: 'Chicken Cheese Burger', price: 140, type: 'non-veg' },
          { id: 'bb-bg5', name: 'Chicken Crunchy Burger', price: 160, type: 'non-veg', isPopular: true },
          { id: 'bb-bg6', name: 'Bombay Spl Chicken Burger', price: 180, type: 'non-veg' },
          { id: 'bb-bg7', name: 'Extra Cheese in Burger', price: 40, type: 'veg' }
        ]
      },
      {
        name: 'Fried Chicken KFC',
        items: [
          { id: 'bb-kfc1', name: 'Popcorn - 20pc', price: 200, type: 'non-veg', isPopular: true },
          { id: 'bb-kfc2', name: 'Wings - 6pc', price: 200, type: 'non-veg', isPopular: true },
          { id: 'bb-kfc3', name: 'Strips - 4pc', price: 200, type: 'non-veg' }
        ]
      },
      {
        name: 'Shawarma',
        items: [
          { id: 'bb-sh1', name: 'Chicken Shawarma', price: 100, type: 'non-veg', isPopular: true },
          { id: 'bb-sh2', name: 'Chicken Spicy Shawarma', price: 110, type: 'non-veg' },
          { id: 'bb-sh3', name: 'Chicken Cheese Shawarma', price: 130, type: 'non-veg', isPopular: true },
          { id: 'bb-sh4', name: 'Open Shawarma', price: 180, type: 'non-veg' }
        ]
      },
      {
        name: 'French Fries',
        items: [
          { id: 'bb-ff1', name: 'Salted Fries', price: 120, type: 'veg' },
          { id: 'bb-ff2', name: 'Peri Peri Fries', price: 140, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Soups',
        items: [
          { id: 'bb-sp1', name: 'Veg Manchow Soup', price: 100, type: 'veg' },
          { id: 'bb-sp2', name: 'Chicken Manchow Soup', price: 120, type: 'non-veg', isPopular: true },
          { id: 'bb-sp3', name: 'Mushroom Soup', price: 140, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'diamond-hotel',
    name: 'Diamond Hotel',
    category: 'Full-Service Restaurant',
    rating: 4.8,
    totalReviews: 1240,
    address: 'Station Road, Near Bus Stand, Main City',
    phone: '+91 98490 12345',
    timings: '11:00 AM - 11:30 PM',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Famous Biryani & Kebabs',
    offerText: 'ITEMS AT ₹140',
    deliveryTime: '25-30 mins',
    locationArea: 'Station Road',
    isAd: true,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    description: 'Diamond Hotel is renowned for authentic Hyderabadi Dum Biryani, mouth-watering Tandoori Starters, and a grand dining experience.',
    features: ['AC Dining', 'Valet Parking', 'Family Section', 'Table Reservation', 'Pre-Order Available'],
    menuCategories: [
      {
        name: 'Biryani',
        items: [
          { id: 'dh-b1', name: 'Chicken Biryani', price: 250, type: 'non-veg', isPopular: true },
          { id: 'dh-b2', name: 'Diamond Special Chicken Biryani', price: 320, type: 'non-veg', isPopular: true },
          { id: 'dh-b3', name: 'Chicken Biryani Family Pack -4pcs', price: 520, type: 'non-veg' },
          { id: 'dh-b4', name: 'Chicken Biryani Jumbo Pack -6pcs', price: 730, type: 'non-veg' },
          { id: 'dh-b5', name: 'Chicken Biryani Boneless', price: 280, type: 'non-veg' },
          { id: 'dh-b6', name: 'Mutton Biryani', price: 290, type: 'non-veg', isPopular: true },
          { id: 'dh-b7', name: 'Diamond Special Mutton Biryani', price: 360, type: 'non-veg' },
          { id: 'dh-b8', name: 'Mutton Biryani Family Pack', price: 720, type: 'non-veg' },
          { id: 'dh-b9', name: 'Mutton Biryani Jumbo Pack', price: 870, type: 'non-veg' },
          { id: 'dh-b10', name: 'Mutton Biryani Boneless', price: 350, type: 'non-veg' },
          { id: 'dh-b11', name: 'Kheema Biryani', price: 380, type: 'non-veg' },
          { id: 'dh-b12', name: 'Egg Biryani', price: 140, type: 'egg' },
          { id: 'dh-b13', name: 'Fish Biryani', price: 270, type: 'non-veg' },
          { id: 'dh-b14', name: 'Prawns Biryani', price: 290, type: 'non-veg' },
          { id: 'dh-b15', name: 'Paneer Biryani', price: 260, type: 'veg' },
          { id: 'dh-b16', name: 'Veg Biryani', price: 160, type: 'veg' },
          { id: 'dh-b17', name: 'Mushroom Biryani', price: 220, type: 'veg' },
          { id: 'dh-b18', name: 'Plain Biryani Rice', price: 100, type: 'veg' }
        ]
      },
      {
        name: 'Non Veg Starters',
        items: [
          { id: 'dh-nvs1', name: 'Chicken Manchuria -Small', price: 240, type: 'non-veg' },
          { id: 'dh-nvs2', name: 'Chicken Manchuria -Large', price: 460, type: 'non-veg' },
          { id: 'dh-nvs3', name: 'Chilly Chicken -Small', price: 240, type: 'non-veg', isPopular: true },
          { id: 'dh-nvs4', name: 'Chilly Chicken -Large', price: 460, type: 'non-veg' },
          { id: 'dh-nvs5', name: 'Chicken Majestic -Small', price: 260, type: 'non-veg', isPopular: true },
          { id: 'dh-nvs6', name: 'Chicken 65 -Small', price: 240, type: 'non-veg', isPopular: true },
          { id: 'dh-nvs7', name: 'Chicken 65 -Large', price: 460, type: 'non-veg' },
          { id: 'dh-nvs8', name: 'Chicken 555 -Small', price: 260, type: 'non-veg' },
          { id: 'dh-nvs9', name: 'Chicken Potato -6pcs', price: 240, type: 'non-veg' },
          { id: 'dh-nvs10', name: 'Chicken Lollipop -8pcs', price: 300, type: 'non-veg', isPopular: true },
          { id: 'dh-nvs11', name: 'Chicken Drum Sticks -3pcs', price: 280, type: 'non-veg' },
          { id: 'dh-nvs12', name: 'Mutton Roast', price: 320, type: 'non-veg' }
        ]
      },
      {
        name: 'Sea Food Starters',
        items: [
          { id: 'dh-sf1', name: 'Apollo Fish -Small', price: 260, type: 'non-veg', isPopular: true },
          { id: 'dh-sf2', name: 'Apollo Fish -Large', price: 480, type: 'non-veg' },
          { id: 'dh-sf3', name: 'Fish Fingers -Small', price: 260, type: 'non-veg' },
          { id: 'dh-sf4', name: 'Chilly Prawns -Small', price: 280, type: 'non-veg', isPopular: true },
          { id: 'dh-sf5', name: 'Loose Prawns -Small', price: 280, type: 'non-veg' }
        ]
      },
      {
        name: 'Veg Starters',
        items: [
          { id: 'dh-vs1', name: 'Veg Manchuria -Small', price: 160, type: 'veg' },
          { id: 'dh-vs2', name: 'Veg Manchuria -Large', price: 300, type: 'veg' },
          { id: 'dh-vs3', name: 'Paneer Manchuria -Small', price: 240, type: 'veg', isPopular: true },
          { id: 'dh-vs4', name: 'Chilly Paneer -Small', price: 240, type: 'veg' },
          { id: 'dh-vs5', name: 'Paneer Majestic -Small', price: 240, type: 'veg' },
          { id: 'dh-vs6', name: 'Mushroom Manchuria -Small', price: 200, type: 'veg' }
        ]
      },
      {
        name: 'Tandoori Chicken',
        items: [
          { id: 'dh-tc1', name: 'Tandoori Chicken -1pc', price: 100, type: 'non-veg' },
          { id: 'dh-tc2', name: 'Tandoori Chicken -Half Bird', price: 270, type: 'non-veg', isPopular: true },
          { id: 'dh-tc3', name: 'Tandoori Chicken -Full Bird', price: 480, type: 'non-veg', isPopular: true },
          { id: 'dh-tc4', name: 'Tangdi Kabab -2pcs', price: 180, type: 'non-veg' },
          { id: 'dh-tc5', name: 'Malai Kabab', price: 200, type: 'non-veg' },
          { id: 'dh-tc6', name: 'Murgh Musallam', price: 280, type: 'non-veg' }
        ]
      },
      {
        name: 'Roties & Naan',
        items: [
          { id: 'dh-r1', name: 'Butter Roti', price: 25, type: 'veg' },
          { id: 'dh-r2', name: 'Rumali Roti', price: 20, type: 'veg' },
          { id: 'dh-r3', name: 'Butter Naan', price: 40, type: 'veg' },
          { id: 'dh-r4', name: 'Garlic Naan', price: 50, type: 'veg' },
          { id: 'dh-r5', name: 'Roti Basket -5 Types of Roti', price: 200, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Shawarma',
        items: [
          { id: 'dh-s1', name: 'Shawarma', price: 100, type: 'non-veg' },
          { id: 'dh-s2', name: 'Spl Shawarma', price: 170, type: 'non-veg', isPopular: true }
        ]
      }
    ]
  },
  {
    id: 'amogham-restaurant',
    name: 'Amogham Restaurant',
    category: 'Mandi & Multi-Cuisine',
    rating: 4.7,
    totalReviews: 980,
    address: 'Near Lake View, Court Road',
    phone: '+91 94401 88776',
    timings: '12:00 PM - 11:00 PM',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Special Mandi & Biryani',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    description: 'Amogham Restaurant is celebrated for Arabian Mandi, Hyderabadi Kebabs, and aromatic Non-Veg Curries.',
    features: ['Special Mandi Seating', 'Family Dining', 'Private Cabanas', 'Takeaway & Delivery'],
    menuCategories: [
      {
        name: 'Chicken Mandi',
        items: [
          { id: 'am-m1', name: 'Chicken Fry Piece Mandi -1pc', price: 290, type: 'non-veg', isPopular: true },
          { id: 'am-m2', name: 'Chicken Fry Piece Mandi -2pc', price: 540, type: 'non-veg' },
          { id: 'am-m3', name: 'Chicken Juicy Mandi -1pc', price: 300, type: 'non-veg', isPopular: true },
          { id: 'am-m4', name: 'Chicken Juicy Mandi -2pc', price: 560, type: 'non-veg' },
          { id: 'am-m5', name: 'Chicken Alfaham Mandi -1pc', price: 300, type: 'non-veg', isPopular: true },
          { id: 'am-m6', name: 'Chicken Alfaham Mandi -2pc', price: 560, type: 'non-veg' }
        ]
      },
      {
        name: 'Mutton Mandi',
        items: [
          { id: 'am-mm1', name: 'Mutton Fry Mandi -1pc', price: 330, type: 'non-veg' },
          { id: 'am-mm2', name: 'Mutton Fry Mandi -2pc', price: 620, type: 'non-veg' },
          { id: 'am-mm3', name: 'Mutton Juicy Mandi -1pc', price: 350, type: 'non-veg', isPopular: true },
          { id: 'am-mm4', name: 'Mutton Juicy Mandi -2pc', price: 640, type: 'non-veg' }
        ]
      },
      {
        name: 'Non Veg Biryani',
        items: [
          { id: 'am-b1', name: 'Chicken Dum Biryani Mini', price: 150, type: 'non-veg' },
          { id: 'am-b2', name: 'Chicken Dum Biryani Full', price: 250, type: 'non-veg', isPopular: true },
          { id: 'am-b3', name: 'Chicken Dum Biryani Family Pack', price: 600, type: 'non-veg' },
          { id: 'am-b4', name: 'Amogham Special Chicken Biryani', price: 300, type: 'non-veg', isPopular: true },
          { id: 'am-b5', name: 'Mutton Dum Biryani Full', price: 380, type: 'non-veg' },
          { id: 'am-b6', name: 'Mutton Nalli Ghost Biryani', price: 390, type: 'non-veg', isPopular: true },
          { id: 'am-b7', name: 'Mutton Kheema Potlam Biryani', price: 390, type: 'non-veg' }
        ]
      },
      {
        name: 'Kebabs & Tandoor',
        items: [
          { id: 'am-k1', name: 'Tandoori Chicken -Half', price: 320, type: 'non-veg' },
          { id: 'am-k2', name: 'Tandoori Chicken -Full', price: 550, type: 'non-veg', isPopular: true },
          { id: 'am-k3', name: 'Chicken Tikka Kabab', price: 310, type: 'non-veg' },
          { id: 'am-k4', name: 'Murgh Malai Kabab', price: 310, type: 'non-veg' },
          { id: 'am-k5', name: 'Mutton Seekh Kabab', price: 360, type: 'non-veg' }
        ]
      }
    ]
  },
  {
    id: 'bawarchi-restaurant',
    name: 'Bawarchi Restaurant',
    category: 'Casual Dining',
    rating: 4.6,
    totalReviews: 850,
    address: 'RTC X Roads, Opposite Cine Mall',
    phone: '+91 91234 56789',
    timings: '11:30 AM - 11:00 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Classic Hyderabadi Taste',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
    description: 'Iconic local eatery famous for budget-friendly Biryani plates, fast food snacks, and chicken curries.',
    features: ['Quick Service', 'Budget Friendly', 'Takeaway Counter'],
    menuCategories: [
      {
        name: 'Biryani',
        items: [
          { id: 'bw-b1', name: 'Chicken Biryani -Single', price: 110, type: 'non-veg' },
          { id: 'bw-b2', name: 'Chicken Biryani -Plate', price: 140, type: 'non-veg', isPopular: true },
          { id: 'bw-b3', name: 'Bawarchi Special', price: 230, type: 'non-veg', isPopular: true },
          { id: 'bw-b4', name: 'Family Pack', price: 600, type: 'non-veg' },
          { id: 'bw-b5', name: 'Jumbo Pack', price: 800, type: 'non-veg' },
          { id: 'bw-b6', name: 'Plain Biryani Rice', price: 90, type: 'veg' }
        ]
      },
      {
        name: 'Chicken Snacks',
        items: [
          { id: 'bw-s1', name: 'Chicken 65 -Single', price: 120, type: 'non-veg', isPopular: true },
          { id: 'bw-s2', name: 'Chicken 65 -Plate', price: 220, type: 'non-veg' },
          { id: 'bw-s3', name: 'Chicken Manchuriya -Single', price: 120, type: 'non-veg' },
          { id: 'bw-s4', name: 'Chicken Boneless Pakoda -Single', price: 120, type: 'non-veg' },
          { id: 'bw-s5', name: 'Chicken Drumstick -4pieces', price: 120, type: 'non-veg' },
          { id: 'bw-s6', name: 'Chicken Leg Small -1piece', price: 60, type: 'non-veg' }
        ]
      },
      {
        name: 'Shawarma & Noodles',
        items: [
          { id: 'bw-sn1', name: 'Spl Shawarma', price: 100, type: 'non-veg', isPopular: true },
          { id: 'bw-sn2', name: 'Chicken Noodles -Single', price: 90, type: 'non-veg' },
          { id: 'bw-sn3', name: 'Chicken Noodles -Plate', price: 120, type: 'non-veg' },
          { id: 'bw-sn4', name: 'Veg Noodles -Plate', price: 100, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'zaiqa-hotel',
    name: 'Zaiqa Hotel',
    category: 'Mughlai & Biryani',
    rating: 4.5,
    totalReviews: 620,
    address: 'MG Road, Near Clock Tower',
    phone: '+91 99890 44332',
    timings: '11:00 AM - 10:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Rich Mughlai Flavors',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
    description: 'Traditional Mughlai cuisine with aromatic curries, delicious kebabs, and authentic biryanis.',
    features: ['Comfortable Seating', 'A/C Dining', 'Home Delivery'],
    menuCategories: [
      {
        name: 'Biryani & Rice',
        items: [
          { id: 'zq-b1', name: 'Chicken Biryani -Single', price: 100, type: 'non-veg' },
          { id: 'zq-b2', name: 'Chicken Biryani -Plate', price: 140, type: 'non-veg', isPopular: true },
          { id: 'zq-b3', name: 'Chicken Biryani Family Pack', price: 600, type: 'non-veg' },
          { id: 'zq-b4', name: 'Mutton Biryani', price: 300, type: 'non-veg', isPopular: true },
          { id: 'zq-b5', name: 'Chicken Fried Rice', price: 110, type: 'non-veg' },
          { id: 'zq-b6', name: 'Egg Fried Rice', price: 90, type: 'egg' }
        ]
      },
      {
        name: 'Curries',
        items: [
          { id: 'zq-c1', name: 'Zaiqa Special Chicken Curry -Plate', price: 320, type: 'non-veg', isPopular: true },
          { id: 'zq-c2', name: 'Kadai Chicken -Plate', price: 300, type: 'non-veg' },
          { id: 'zq-c3', name: 'Butter Chicken -Plate', price: 300, type: 'non-veg', isPopular: true },
          { id: 'zq-c4', name: 'Chicken Keema Curry -Plate', price: 280, type: 'non-veg' },
          { id: 'zq-c5', name: 'Palak Paneer -Plate', price: 290, type: 'veg' },
          { id: 'zq-c6', name: 'Paneer Masala -Plate', price: 280, type: 'veg' }
        ]
      },
      {
        name: 'Starters & Tandoor',
        items: [
          { id: 'zq-s1', name: 'Chicken Tikka -Plate', price: 320, type: 'non-veg' },
          { id: 'zq-s2', name: 'Hariyali Kebab -Plate', price: 320, type: 'non-veg' },
          { id: 'zq-s3', name: 'Chicken Lollipop -Plate', price: 270, type: 'non-veg', isPopular: true },
          { id: 'zq-s4', name: 'Chicken 65 -Plate', price: 250, type: 'non-veg' },
          { id: 'zq-s5', name: 'Butter Naan', price: 35, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'taaza-flavours',
    name: 'Taaza Flavours',
    category: 'Multi-Cuisine & Family Restaurant',
    rating: 4.7,
    totalReviews: 780,
    address: 'Revenue Colony, Main Highway Junction',
    phone: '+91 97001 22334',
    timings: '12:00 PM - 11:00 PM',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Fresh Tandoori & Bagara Meals',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous for Telangana Bagara Meals, juicy Mandi platters, Tandoor Kababs, and Chinese delicacies.',
    features: ['Spacious Hall', 'Party Bookings', 'Dedicated Chef Specials', 'Air Conditioned'],
    menuCategories: [
      {
        name: 'Bagara Meals',
        items: [
          { id: 'tf-bm1', name: 'Natu Kodi Bagara Khana', price: 220, type: 'non-veg', isPopular: true },
          { id: 'tf-bm2', name: 'Chicken Bagara Khana', price: 180, type: 'non-veg', isPopular: true },
          { id: 'tf-bm3', name: 'Egg Bagara Khana', price: 150, type: 'egg' },
          { id: 'tf-bm4', name: 'Paneer Bagara Khana', price: 180, type: 'veg' },
          { id: 'tf-bm5', name: 'Soya Bagara Khana', price: 130, type: 'veg' }
        ]
      },
      {
        name: 'Mandi Specials',
        items: [
          { id: 'tf-m1', name: 'Chicken Mandi -1 Person 1pc', price: 250, type: 'non-veg', isPopular: true },
          { id: 'tf-m2', name: 'Chicken Mandi -2 Person 2pc', price: 480, type: 'non-veg' },
          { id: 'tf-m3', name: 'Chicken Mandi Juicy -1 Person 1pc', price: 280, type: 'non-veg', isPopular: true },
          { id: 'tf-m4', name: 'Mutton Mandi Juicy -1 Person 1pc', price: 330, type: 'non-veg' }
        ]
      },
      {
        name: 'Non Veg Curries',
        items: [
          { id: 'tf-c1', name: 'Chicken Tikka Masala', price: 270, type: 'non-veg', isPopular: true },
          { id: 'tf-c2', name: 'Butter Chicken', price: 260, type: 'non-veg' },
          { id: 'tf-c3', name: 'Chicken Dum Ka Murg', price: 270, type: 'non-veg' },
          { id: 'tf-c4', name: 'Achari Chicken', price: 270, type: 'non-veg' }
        ]
      }
    ]
  },
  {
    id: 'grand-metro-dhaba',
    name: 'Grand Metro Dhaba',
    category: 'Dhaba & Highway Specialty',
    rating: 4.6,
    totalReviews: 530,
    address: 'Bypass Highway, Near Toll Plaza',
    phone: '+91 98855 66778',
    timings: '12:00 PM - 02:00 AM (Late Night)',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Late Night Dhaba Treats',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=1200&q=80',
    description: 'Rustic Punjabi & Highway Dhaba atmosphere serving clay-oven rotis, spicy chicken starters, and late night Biryani.',
    features: ['Late Night Open', 'Outdoor Seating', 'Live Tandoor', 'Large Parking Space'],
    menuCategories: [
      {
        name: 'Dhaba Chicken Specials',
        items: [
          { id: 'gmd-c1', name: 'Grand Metro Dhaba Chicken - Single', price: 200, type: 'non-veg', isPopular: true },
          { id: 'gmd-c2', name: 'Grand Metro Dhaba Chicken - Full', price: 340, type: 'non-veg', isPopular: true },
          { id: 'gmd-c3', name: 'Chicken Multani - Full', price: 350, type: 'non-veg' },
          { id: 'gmd-c4', name: 'Chicken Rampuri - Single', price: 180, type: 'non-veg' },
          { id: 'gmd-c5', name: 'Chandini Chicken - Full', price: 260, type: 'non-veg' }
        ]
      },
      {
        name: 'Biryanis & Pulav',
        items: [
          { id: 'gmd-b1', name: 'Grand Metro Dhaba Chicken Biryani - Single', price: 180, type: 'non-veg', isPopular: true },
          { id: 'gmd-b2', name: 'Grand Metro Dhaba Chicken Biryani - Full', price: 320, type: 'non-veg', isPopular: true },
          { id: 'gmd-b3', name: 'Paneer Biryani - Full', price: 320, type: 'veg' },
          { id: 'gmd-b4', name: 'Veg Pulav - Full', price: 240, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'rb-restaurant',
    name: 'R.B Restaurant',
    category: 'Fine Dining & Mandi',
    rating: 4.8,
    totalReviews: 1100,
    address: 'Near Jubilee Club, Stadium Road',
    phone: '+91 93930 11223',
    timings: '12:00 PM - 11:30 PM',
    priceRange: '₹₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Premium Mandi & Kebabs',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    description: 'Extensive menu featuring Zurbiyan Mutton Mandi, Chinese Platters, Chicken Angara, and Tandoori Murgh Khazana.',
    features: ['Luxury Interior', 'Private Family Cabins', 'Buffet Option', 'Table Booking'],
    menuCategories: [
      {
        name: 'Special Mandi Platters',
        items: [
          { id: 'rb-m1', name: 'Chicken Al-Faham Mandi -1pc', price: 340, type: 'non-veg', isPopular: true },
          { id: 'rb-m2', name: 'Zurbiyan Mutton Mandi -2 Person', price: 999, type: 'non-veg', isPopular: true },
          { id: 'rb-m3', name: 'Zurbiyan Mutton Mandi -4 Person', price: 1880, type: 'non-veg' },
          { id: 'rb-m4', name: 'RB Special Mix Mandi -4 Person', price: 1900, type: 'non-veg', isPopular: true },
          { id: 'rb-m5', name: 'Chicken 65 Mandi -2 Person', price: 610, type: 'non-veg' }
        ]
      },
      {
        name: 'Biryani Specials',
        items: [
          { id: 'rb-b1', name: 'Chicken Basket Biryani -6pc', price: 920, type: 'non-veg', isPopular: true },
          { id: 'rb-b2', name: 'Mutton Basket Biryani', price: 999, type: 'non-veg' },
          { id: 'rb-b3', name: 'Spl Chicken Biryani', price: 320, type: 'non-veg', isPopular: true },
          { id: 'rb-b4', name: 'Spl Mutton Biryani', price: 390, type: 'non-veg' }
        ]
      },
      {
        name: 'Chinese & Kebabs',
        items: [
          { id: 'rb-c1', name: 'Chinese Platter', price: 999, type: 'non-veg', isPopular: true },
          { id: 'rb-c2', name: 'Tandoori Murgh Khazana', price: 1199, type: 'non-veg', isPopular: true },
          { id: 'rb-c3', name: 'Chicken Angara', price: 460, type: 'non-veg' }
        ]
      }
    ]
  },
  {
    id: 'rr-restaurant',
    name: 'RR Restaurant',
    category: 'Casual Dining',
    rating: 4.4,
    totalReviews: 490,
    address: 'Old Cinema Road, Main Market',
    phone: '+91 91000 88990',
    timings: '11:00 AM - 10:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Quick Bites & Biryani',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'Popular everyday restaurant for local chicken curries, single biryani plates, and fast food noodles.',
    features: ['AC Hall', 'Fast Service', 'Budget Friendly'],
    menuCategories: [
      {
        name: 'Biryani',
        items: [
          { id: 'rr-b1', name: 'Mini Chicken Biryani', price: 120, type: 'non-veg' },
          { id: 'rr-b2', name: 'Chicken Biryani -Plate', price: 160, type: 'non-veg', isPopular: true },
          { id: 'rr-b3', name: 'Chicken Biryani -Full', price: 230, type: 'non-veg' },
          { id: 'rr-b4', name: 'Special Chicken Biryani -Boneless', price: 260, type: 'non-veg', isPopular: true }
        ]
      },
      {
        name: 'Starters',
        items: [
          { id: 'rr-s1', name: 'Chicken Chilli -Full', price: 240, type: 'non-veg' },
          { id: 'rr-s2', name: 'Chicken 65 -Plate', price: 140, type: 'non-veg', isPopular: true },
          { id: 'rr-s3', name: 'Chicken Magestic', price: 300, type: 'non-veg' }
        ]
      }
    ]
  },
  {
    id: 'the-istha',
    name: 'The Istha',
    category: 'Fine Dining Restaurant',
    rating: 4.9,
    totalReviews: 1420,
    address: 'Green Park Avenue, Civil Lines',
    phone: '+91 96522 33445',
    timings: '12:00 PM - 11:30 PM',
    priceRange: '₹₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Fine Dining & Gourmet Curries',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    description: 'High-end culinary destination featuring Master Grade Chicken, Telangana Mutton Curry, and gourmet Paneer specialties.',
    features: ['Valet Parking', 'Luxury Dining', 'Private Event Booking', 'Live Music on Weekends'],
    menuCategories: [
      {
        name: 'Chef Specials',
        items: [
          { id: 'is-cs1', name: 'Master Grade Chicken', price: 280, type: 'non-veg', isPopular: true },
          { id: 'is-cs2', name: 'Ishta Spl Chicken Dry', price: 280, type: 'non-veg', isPopular: true },
          { id: 'is-cs3', name: 'Special Mutton Dry', price: 350, type: 'non-veg' },
          { id: 'is-cs4', name: 'Telangana Mutton Curry', price: 350, type: 'non-veg', isPopular: true }
        ]
      },
      {
        name: 'Biryani & Rice',
        items: [
          { id: 'is-b1', name: 'Chicken Dum Ka Biryani', price: 260, type: 'non-veg', isPopular: true },
          { id: 'is-b2', name: 'Chicken Tikka Biryani', price: 310, type: 'non-veg' },
          { id: 'is-b3', name: 'Chicken Kabab Biryani', price: 320, type: 'non-veg' },
          { id: 'is-b4', name: 'Paneer Tikka Biryani', price: 290, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'cakes-n-bakes',
    name: 'Cakes n Bakes',
    category: 'Bakery, Pizzas & Desserts',
    rating: 4.7,
    totalReviews: 890,
    address: 'College Road, Opp. St. Xaviers',
    phone: '+91 98480 99112',
    timings: '09:00 AM - 10:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Pizzas, Burgers & Custom Cakes',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
    description: 'Freshly baked pizzas, loaded burgers, french fries, rolls, and premium cool cakes for birthdays and celebrations.',
    features: ['Custom Cake Orders', 'Cozy Cafe Seating', 'Quick Delivery', 'Takeaway'],
    menuCategories: [
      {
        name: 'Pizzas',
        items: [
          { id: 'cb-p1', name: 'Veg Pizza - Medium', price: 170, type: 'veg' },
          { id: 'cb-p2', name: 'Cakes n Bakes Special Veg Pizza - Medium', price: 220, type: 'veg', isPopular: true },
          { id: 'cb-p3', name: 'Chicken Pizza - Medium', price: 220, type: 'non-veg', isPopular: true },
          { id: 'cb-p4', name: 'Grill Chicken Pizza - Medium', price: 230, type: 'non-veg' },
          { id: 'cb-p5', name: 'Chicken Supreme Pizza - Medium', price: 240, type: 'non-veg', isPopular: true }
        ]
      },
      {
        name: 'Burgers & Sandwiches',
        items: [
          { id: 'cb-bg1', name: 'Chicken Burger', price: 110, type: 'non-veg' },
          { id: 'cb-bg2', name: 'Chicken Cheese Burger', price: 130, type: 'non-veg', isPopular: true },
          { id: 'cb-bg3', name: 'BBQ Chicken Burger', price: 140, type: 'non-veg', isPopular: true },
          { id: 'cb-bg4', name: 'Veg Cheese Grill Sandwich', price: 100, type: 'veg' },
          { id: 'cb-bg5', name: 'Cheese French Fries', price: 160, type: 'veg' }
        ]
      },
      {
        name: 'Cool Cakes (1 Kg)',
        items: [
          { id: 'cb-c1', name: 'Black Forest 1 Kg', price: 750, type: 'egg', isPopular: true },
          { id: 'cb-c2', name: 'Chocolate 1 Kg', price: 800, type: 'egg', isPopular: true },
          { id: 'cb-c3', name: 'Red Velvet 1 Kg', price: 1000, type: 'egg', isPopular: true },
          { id: 'cb-c4', name: 'Rasmalai 1 Kg', price: 1000, type: 'egg' },
          { id: 'cb-c5', name: 'Belgium Chocolate 1 Kg', price: 1050, type: 'egg' }
        ]
      }
    ]
  },
  {
    id: 'famous-juice-point',
    name: 'Famous Juice Point',
    category: 'Juices, Shakes & Desserts',
    rating: 4.8,
    totalReviews: 1150,
    address: 'Near Gandhi Statue, Center Circle',
    phone: '+91 99499 77112',
    timings: '10:00 AM - 11:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Fresh Juices & Special Malai',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=1200&q=80',
    description: 'Destination for 100% natural fruit juices, thick milkshakes, Kunafa, Matka Fruit Salad, and Shaitooth Malai.',
    features: ['100% Natural Fresh Fruit', 'Pure Veg', 'Quick Outdoor Seating', 'Takeaway'],
    menuCategories: [
      {
        name: 'Our Specials',
        items: [
          { id: 'fjp-sp1', name: 'Shaitooth Malai', price: 120, type: 'veg', isPopular: true },
          { id: 'fjp-sp2', name: 'Sithafal Malai', price: 150, type: 'veg', isPopular: true },
          { id: 'fjp-sp3', name: 'Kunafa', price: 220, type: 'veg', isPopular: true },
          { id: 'fjp-sp4', name: 'Matka Fruit Salad', price: 120, type: 'veg' },
          { id: 'fjp-sp5', name: 'Malai Faluda', price: 120, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Milk Shakes',
        items: [
          { id: 'fjp-ms1', name: 'Oreo Milk Shake', price: 80, type: 'veg' },
          { id: 'fjp-ms2', name: 'KitKat Milk Shake', price: 100, type: 'veg', isPopular: true },
          { id: 'fjp-ms3', name: 'Dry Fruit Milk Shake', price: 150, type: 'veg', isPopular: true },
          { id: 'fjp-ms4', name: 'Avocado With Dry Fruits Milk Shake', price: 180, type: 'veg' }
        ]
      },
      {
        name: 'Fresh Juices',
        items: [
          { id: 'fjp-j1', name: 'Avocado Juice', price: 120, type: 'veg' },
          { id: 'fjp-j2', name: 'Pomegranate Juice', price: 80, type: 'veg' },
          { id: 'fjp-j3', name: 'Mango Juice', price: 70, type: 'veg' },
          { id: 'fjp-j4', name: 'Mosambi Juice', price: 50, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'shaharan-juice-point',
    name: 'Shaharan Juice Point',
    category: 'Juices & Faluda',
    rating: 4.6,
    totalReviews: 670,
    address: 'Charminar Road, Old Market',
    phone: '+91 98495 54321',
    timings: '11:00 AM - 12:00 AM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Jumbo Juices & Special Desserts',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=1200&q=80',
    description: 'Renowned for Matka Malai Fruit Salad, Badam Kaju Shake, Jumbo Juices, and authentic Faluda.',
    features: ['Late Night Service', 'Takeaway', 'Dessert Counter'],
    menuCategories: [
      {
        name: 'Special Desserts',
        items: [
          { id: 'sjp-d1', name: 'Matka Malai Fruit Salad', price: 150, type: 'veg', isPopular: true },
          { id: 'sjp-d2', name: 'Sitaphal Malai', price: 150, type: 'veg', isPopular: true },
          { id: 'sjp-d3', name: 'Faluda Jumbo Special - Small', price: 100, type: 'veg' },
          { id: 'sjp-d4', name: 'Badam Kaju Shake - Small', price: 70, type: 'veg' }
        ]
      },
      {
        name: 'Regular & Jumbo Juices',
        items: [
          { id: 'sjp-j1', name: 'Pineapple Jumbo', price: 60, type: 'veg' },
          { id: 'sjp-j2', name: 'Dragon Juice Jumbo With Ice Cream', price: 80, type: 'veg', isPopular: true },
          { id: 'sjp-j3', name: 'Avocado Dry Fruit With Ice Cream', price: 150, type: 'veg', isPopular: true }
        ]
      }
    ]
  },
  {
    id: 'wafflin',
    name: 'Wafflin',
    category: 'Waffles, Brownies & Shakes',
    rating: 4.8,
    totalReviews: 920,
    address: 'Youth Street, Near Central Library',
    phone: '+91 91212 34343',
    timings: '01:00 PM - 11:30 PM',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Waffles, Popsicles & Thickshakes',
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80',
    description: 'Modern dessert lounge serving handcrafted Stick & Popsicle Waffles, Hot Chocolate Brownies, and Biscoff Thickshakes.',
    features: ['Trendy Ambience', 'Pure Vegetarian Desserts', 'Quick Delivery'],
    menuCategories: [
      {
        name: 'Wafills & Waffles',
        items: [
          { id: 'wf-w1', name: 'Dark Fantasy - Stick', price: 94, type: 'veg', isPopular: true },
          { id: 'wf-w2', name: 'Triple Chocolate - Stick', price: 104, type: 'veg', isPopular: true },
          { id: 'wf-w3', name: 'Naughty Nutella - Stick', price: 123, type: 'veg', isPopular: true },
          { id: 'wf-w4', name: 'Lotus Biscoff - Stick', price: 134, type: 'veg', isPopular: true }
        ]
      },
      {
        name: 'Brownie & Thick Shakes',
        items: [
          { id: 'wf-b1', name: 'Hot Chocolate Brownie', price: 104, type: 'veg' },
          { id: 'wf-b2', name: 'Nutella Brownie', price: 154, type: 'veg', isPopular: true },
          { id: 'wf-b3', name: 'Lotus Biscoff Thickshake', price: 139, type: 'veg', isPopular: true },
          { id: 'wf-b4', name: 'Nutella Thickshake', price: 129, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'dharani-food-court',
    name: 'Dharani Food Court',
    category: 'South Indian & Tiffins',
    rating: 4.7,
    totalReviews: 1050,
    address: 'Temple Road, Near Town Hall',
    phone: '+91 94900 11223',
    timings: '06:30 AM - 10:00 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Ghee Karam Dosa & Tawa Idly',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous South Indian tiffin house serving buttery crispy Dosas, Ghee Karam Idly, Wada, and authentic Veg Meals.',
    features: ['100% Pure Veg', 'Breakfast Special', 'Fast Turnover'],
    menuCategories: [
      {
        name: 'Dosa Specialties',
        items: [
          { id: 'dfc-d1', name: 'Plain Dosa', price: 40, type: 'veg' },
          { id: 'dfc-d2', name: 'Masala Dosa', price: 50, type: 'veg', isPopular: true },
          { id: 'dfc-d3', name: 'Ghee Karam Dosa', price: 70, type: 'veg', isPopular: true },
          { id: 'dfc-d4', name: 'Butter Cheese Paneer Set Dosa', price: 105, type: 'veg', isPopular: true },
          { id: 'dfc-d5', name: 'Ghee Masala Paneer Dosa', price: 85, type: 'veg' }
        ]
      },
      {
        name: 'Idly, Wada & Meals',
        items: [
          { id: 'dfc-i1', name: 'Butter Tawa Idly', price: 65, type: 'veg', isPopular: true },
          { id: 'dfc-i2', name: 'Butter Cheese Paneer Tawa Idly', price: 95, type: 'veg', isPopular: true },
          { id: 'dfc-i3', name: 'Butter Cheese Tawa Wada', price: 70, type: 'veg' },
          { id: 'dfc-i4', name: 'Full Veg Meals', price: 130, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'geetha-bhavan',
    name: 'Geetha Bhavan',
    category: 'Heritage South Indian',
    rating: 4.6,
    totalReviews: 830,
    address: 'Old Bus Stand Road',
    phone: '+91 98492 33110',
    timings: '06:00 AM - 09:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Classic Tiffins & Veg Thali',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80',
    description: 'Heritage vegetarian restaurant delivering traditional morning tiffins, Filter Coffee, and South Indian thalis.',
    features: ['Heritage Taste', 'Pure Veg', 'Fresh Filter Coffee'],
    menuCategories: [
      {
        name: 'Tiffins & Meals',
        items: [
          { id: 'gb-t1', name: 'Idly', price: 40, type: 'veg' },
          { id: 'gb-t2', name: 'Wada', price: 60, type: 'veg' },
          { id: 'gb-t3', name: 'Masala Dosa', price: 60, type: 'veg', isPopular: true },
          { id: 'gb-t4', name: 'Rava Dosa', price: 70, type: 'veg', isPopular: true },
          { id: 'gb-t5', name: 'Poori', price: 60, type: 'veg' },
          { id: 'gb-t6', name: 'Full Meals', price: 130, type: 'veg', isPopular: true }
        ]
      }
    ]
  },
  {
    id: 'vasavi-mess',
    name: 'Vasavi Mess',
    category: 'Homestyle South Indian',
    rating: 4.5,
    totalReviews: 510,
    address: 'Market Lane, Opp. Vasavi Hall',
    phone: '+91 94411 22334',
    timings: '07:00 AM - 10:00 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Homestyle Dosa & Bonda',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
    description: 'Comforting homestyle South Indian breakfasts, piping hot Bondas, Tawa Idlis, and unlimited rice meals.',
    features: ['Homestyle Cooking', 'Pure Veg', 'Economic Meals'],
    menuCategories: [
      {
        name: 'Dosa & Tiffins',
        items: [
          { id: 'vm-d1', name: 'Ghee Masala Dosa', price: 75, type: 'veg', isPopular: true },
          { id: 'vm-d2', name: 'Ghee Karam Cheese Idly', price: 70, type: 'veg' },
          { id: 'vm-d3', name: 'Butter Tawa Cheese Bonda', price: 70, type: 'veg', isPopular: true },
          { id: 'vm-d4', name: 'Full Veg Meals', price: 130, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'vijay-idli-centre',
    name: 'Vijay Idli Centre',
    category: 'Quick Tiffin Center',
    rating: 4.8,
    totalReviews: 950,
    address: 'Station Gate #2 Corner',
    phone: '+91 98850 11998',
    timings: '06:00 AM - 01:00 PM, 05:00 PM - 09:30 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: false,
    tag: 'Super Soft Idli & Wada',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80',
    description: 'Ultra-famous local spot known for cloud-soft steam Idlis, crisp Wadas, and signature ginger coconut chutneys.',
    features: ['Super Fast Service', 'Pocket Friendly ₹35 Flat', 'Hot Chutneys'],
    menuCategories: [
      {
        name: 'Quick Tiffins (Flat ₹35)',
        items: [
          { id: 'vic-t1', name: 'Idly (Plate)', price: 35, type: 'veg', isPopular: true },
          { id: 'vic-t2', name: 'Dosa', price: 35, type: 'veg', isPopular: true },
          { id: 'vic-t3', name: 'Wada', price: 35, type: 'veg', isPopular: true },
          { id: 'vic-t4', name: 'Poori', price: 35, type: 'veg' },
          { id: 'vic-t5', name: 'Bonda', price: 35, type: 'veg' },
          { id: 'vic-t6', name: 'Idly + Wada Combo', price: 35, type: 'veg', isPopular: true }
        ]
      }
    ]
  },
  {
    id: 'korutla-pickles',
    name: 'Korutla Pickles',
    category: 'Speciality Pickles & Gourmet',
    rating: 4.9,
    totalReviews: 1560,
    address: 'Korutla Main Highway Hub',
    phone: '+91 94949 00112',
    timings: '08:00 AM - 09:00 PM',
    priceRange: '₹₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Authentic Homemade Non-Veg Pickles',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous traditional homemade non-veg and veg pickles prepared with pure cold-pressed oil and authentic spices.',
    features: ['Acoustic Sealed Packaging', 'Pan-India Shipping', '100% Preservative Free'],
    menuCategories: [
      {
        name: 'Non Veg Pickles',
        items: [
          { id: 'kp-np1', name: 'Chicken Pickle - Boneless 250g', price: 280, type: 'non-veg', isPopular: true },
          { id: 'kp-np2', name: 'Chicken Pickle - Boneless 500g', price: 550, type: 'non-veg' },
          { id: 'kp-np3', name: 'Prawns Pickle - 250g', price: 420, type: 'non-veg', isPopular: true },
          { id: 'kp-np4', name: 'Fish Pickle - 250g', price: 360, type: 'non-veg' },
          { id: 'kp-np5', name: 'Mutton Pickle - 250g', price: 500, type: 'non-veg', isPopular: true },
          { id: 'kp-np6', name: 'Boti Pickle - 250g', price: 280, type: 'non-veg' }
        ]
      },
      {
        name: 'Veg Pickles',
        items: [
          { id: 'kp-vp1', name: 'Mango Pickle - 250g', price: 150, type: 'veg', isPopular: true },
          { id: 'kp-vp2', name: 'Gongura Pickle - 250g', price: 150, type: 'veg', isPopular: true },
          { id: 'kp-vp3', name: 'Pandu Mirchi Gongura Pickle - 250g', price: 150, type: 'veg' },
          { id: 'kp-vp4', name: 'Elligadda Karam Pickle - 250g', price: 150, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'meena-fast-food',
    name: 'Meena Fast Food',
    category: 'Fast Food & Indo-Chinese',
    rating: 4.5,
    totalReviews: 420,
    address: 'College Corner, Main Street',
    phone: '+91 97000 33441',
    timings: '04:00 PM - 11:00 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Chicken-65 & Fast Food',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80',
    description: 'Hot street-style Indo-Chinese fast food serving piping hot fried rice, chicken-65 roast, noodles, and lollipops.',
    features: ['Quick Wok Cooking', 'Freshly Prepared', 'Takeaway Counter'],
    menuCategories: [
      {
        name: 'Chicken Specialities',
        items: [
          { id: 'mff-c1', name: 'Chicken Fried Rice', price: 80, type: 'non-veg', isPopular: true },
          { id: 'mff-c2', name: 'Chicken Noodles', price: 80, type: 'non-veg' },
          { id: 'mff-c3', name: 'Chicken-65 Roast', price: 100, type: 'non-veg', isPopular: true },
          { id: 'mff-c4', name: 'Chicken-65 Gravy', price: 120, type: 'non-veg' },
          { id: 'mff-c5', name: 'Lollipop (3 Piece)', price: 100, type: 'non-veg', isPopular: true }
        ]
      },
      {
        name: 'Egg & Veg Items',
        items: [
          { id: 'mff-e1', name: 'Egg Fried Rice', price: 70, type: 'egg' },
          { id: 'mff-e2', name: 'Omelette (2 Eggs)', price: 40, type: 'egg' },
          { id: 'mff-v1', name: 'Veg Manchurian', price: 80, type: 'veg' }
        ]
      }
    ]
  },
  {
    id: 'alpha-restaurant',
    name: 'Alpha Restaurant',
    category: 'Biryani & Chinese Fast Food',
    rating: 4.6,
    totalReviews: 610,
    address: 'Station Square, Opposite Platform Gate',
    phone: '+91 98481 44556',
    timings: '11:00 AM - 11:00 PM',
    priceRange: '₹',
    isVeg: true,
    isNonVeg: true,
    tag: 'Quick Biryani & Hakka Noodles',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous budget hub for Chicken Biryani - Plate at ₹120, Hakka Noodles, Chicken 65, and Schezwan Fried Rice.',
    features: ['Fast Service', 'Budget Meals', 'High Turnover'],
    menuCategories: [
      {
        name: 'Biryani & Chicken Snacks',
        items: [
          { id: 'ar-b1', name: 'Chicken Biryani - Plate', price: 120, type: 'non-veg', isPopular: true },
          { id: 'ar-s1', name: 'Chicken Manchurian - Full', price: 220, type: 'non-veg' },
          { id: 'ar-s2', name: 'Chicken 65 - Full', price: 220, type: 'non-veg', isPopular: true },
          { id: 'ar-s3', name: 'Chicken Lollipop - 4pc', price: 120, type: 'non-veg' }
        ]
      },
      {
        name: 'Noodles & Fried Rice',
        items: [
          { id: 'ar-n1', name: 'Chicken Hakka Noodles - Full', price: 150, type: 'non-veg', isPopular: true },
          { id: 'ar-n2', name: 'Special Alpha Noodles - Full', price: 150, type: 'non-veg', isPopular: true },
          { id: 'ar-fr1', name: 'Special Alpha Fried Rice - Full', price: 150, type: 'non-veg' }
        ]
      }
    ]
  }
];
