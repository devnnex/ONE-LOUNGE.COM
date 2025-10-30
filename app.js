// app.js — lógica completa para One Lounge (con imágenes locales)

// ---------- Config ----------
const BUSINESS_PHONE = '573222707326'; // <- reemplaza por el número real (sin '+')
const DELIVERY_FEE = 5000; // tarifa por defecto de domicilio

// ---------- Datos de ejemplo ----------
const products = [
 {
    id: 'ent1',
    category: 'Entradas',
    title: 'Chorizo Coctelero',
    price: 18000,
    desc: '(5) Chorizos tipo cóctel con crujientes papas a la francesa.',
    image: 'images/chorizo-coctelero.png',
    ingredients: ['Chorizo tipo cóctel', 'Papas a la francesa'],
    extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'ent2',
    category: 'Entradas',
    title: 'Papas One',
    price: 12000,
    desc: 'Crujientes papas a la francesa con tocineta picada y queso parmesano.',
    image: 'images/papas-one.png',
    ingredients: ['Papas a la francesa', 'Tocineta picada', 'Queso parmesano'],
   extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'ent3',
    category: 'Entradas',
    title: 'Yucas One',
    price: 10000,
    desc: '(5) Deliciosas croquetas de yuca acompañadas con queso doble crema al gratín.',
    image: 'images/yucas-one.png',
    ingredients: ['Croquetas de yuca', 'Queso doble crema', 'Salsa de la casa'],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'ent4',
    category: 'Entradas',
    title: 'Crispy One',
    price: 18000,
    desc: '(5) Deliciosas nuggets de pollo apanadas con salsa especial de la casa.',
    image: 'images/crispy-one.png',
    ingredients: ['Nuggets de pollo', 'Salsa de la casa'],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'ent5',
    category: 'Entradas',
    title: 'Muslitos de Pollo',
    price: 29000,
    desc: '(5) Crujientes y deliciosos muslos de pollo acompañados de salsa BBQ y papas a la francesa.',
    image: 'images/muslitos-pollo.png',
    ingredients: ['Muslos de pollo', 'Salsa BBQ', 'Papas a la francesa'],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'crep1',
    category: 'Crepes',
    title: 'Fussion One',
    price: 30000,
    desc: 'Tortilla francesa con pollo desmenuzado, tocineta, champiñones, pimentón y queso en salsa de la casa.',
    image: 'images/crepe-fussion-one.png',
    ingredients: [
      'Tortilla francesa',
      'Pollo desmenuzado',
      'Tocineta crocante',
      'Champiñones frescos',
      'Pimentón',
      'Queso derretido',
      'Salsa de la casa',
      'Queso parmesano',
      'Tostaditas de ajo'
    ],
    extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'crep2',
    category: 'Crepes',
    title: 'Carne',
    price: 32000,
    desc: 'Tortilla francesa con solomito, champiñones y cebolla grill en cremosa salsa de queso.',
    image: 'images/crepe-carne.png',
    ingredients: [
      'Tortilla francesa',
      'Solomito fino',
      'Champiñones salteados',
      'Cebolla al grill',
      'Salsa cremosa de queso',
      'Tostaditas de ajo'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'crep3',
    category: 'Crepes',
    title: 'Ranchero',
    price: 33000,
    desc: 'Crepe de chorizo, pollo, salchicha y tocineta con irresistible salsa ranchera.',
    image: 'images/crepe-ranchero.png',
    ingredients: [
      'Tortilla francesa',
      'Chorizo ahumado',
      'Pollo desmenuzado',
      'Salchicha ranchera',
      'Tocineta crocante',
      'Champiñones',
      'Salsa ranchera',
      'Queso derretido',
      'Tostaditas de ajo'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'crep4',
    category: 'Crepes',
    title: 'Crepe de la Casa',
    price: 40000,
    desc: 'Nuestra especialidad: tortilla con mariscos, tocineta y champiñones en salsa marinera cremosa.',
    image: 'images/crepe-de-la-casa.png',
    ingredients: [
      'Tortilla francesa',
      'Mariscos mixtos',
      'Tocineta dorada',
      'Maicitos dulces',
      'Champiñones frescos',
      'Salsa marinera',
      'Doble crema',
      'Queso parmesano',
      'Tostaditas de ajo'
    ],
   extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pat1',
    category: 'Patacones',
    title: 'Manhattan Mix',
    price: 35000,
    desc: 'Patacón con pollo, carne de res, tocineta y jamón en salsa gratinada.',
    image: 'images/patacon-manhattan-mix.png',
    ingredients: [
      'Plátano pintón',
      'Pollo desmenuzado',
      'Carne de res',
      'Tocineta crocante',
      'Jamón',
      'Champiñones',
      'Queso crema',
      'Salsa al gratín'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pat2',
    category: 'Patacones',
    title: 'Especial de la Casa',
    price: 40000,
    desc: 'Patacón con pollo, tocineta, chorizo, jamón y camarones en salsa gratinada.',
    image: 'images/patacon-especial-casa.png',
    ingredients: [
      'Plátano pintón',
      'Pollo desmenuzado',
      'Tocineta crocante',
      'Chorizo',
      'Jamón',
      'Champiñones',
      'Maicitos dulces',
      'Camarones',
      'Queso crema',
      'Salsa al gratín'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pat3',
    category: 'Patacones',
    title: 'Especial One Lounge',
    price: 40000,
    desc: 'Patacón con camarones, jamón y tocineta en salsa napolitana gratinada.',
    image: 'images/patacon-one-lounge.png',
    ingredients: [
      'Plátano pintón',
      'Camarones frescos',
      'Tocineta',
      'Jamón',
      'Queso fundido',
      'Salsa napolitana',
      'Salsa al gratín'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pat4',
    category: 'Patacones',
    title: 'Aromas del Mar',
    price: 37000,
    desc: 'Patacón con mariscos, champiñones y queso en salsa marinera gratinada.',
    image: 'images/patacon-aromas-mar.png',
    ingredients: [
      'Plátano pintón',
      'Mariscos variados',
      'Camarones',
      'Champiñones',
      'Queso crema',
      'Salsa marinera',
      'Salsa al gratín'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pat5',
    category: 'Patacones',
    title: 'Ranchero',
    price: 35000,
    desc: 'Patacón con pollo, chorizo, jamón y salchicha ranchera en salsa gratinada.',
    image: 'images/patacon-ranchero.png',
    ingredients: [
      'Plátano pintón',
      'Pollo desmenuzado',
      'Chorizo ahumado',
      'Jamón',
      'Salchicha ranchera',
      'Queso fundido',
      'Salsa ranchera',
      'Salsa al gratín'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'sand1',
    category: 'Sándwiches',
    title: 'Especial One Lounge',
    price: 30000,
    desc: 'Sándwich de pollo, champiñones y tocineta en pan Pullman con salsa gratinada.',
    image: 'images/sandwich-especial-one-lounge.png',
    ingredients: [
      'Pan Pullman',
      'Pollo desmenuzado',
      'Champiñones frescos',
      'Jamón',
      'Tocineta crocante',
      'Queso crema',
      'Queso parmesano',
      'Salsa de la casa al gratín'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'sand2',
    category: 'Sándwiches',
    title: 'Ranchero Lounge',
    price: 29000,
    desc: 'Sándwich con chorizo, jamón y salchicha ranchera en pan tocineta con salsa napolitana.',
    image: 'images/sandwich-ranchero-lounge.png',
    ingredients: [
      'Pan con tocineta',
      'Chorizo ahumado en tiras',
      'Jamón en tiras',
      'Salchicha ranchera picada',
      'Queso crema',
      'Lechuga',
      'Tomate',
      'Salsa napolitana',
      'Tocineta'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg1',
    category: 'Burgers',
    title: 'New York Burger',
    price: 28000,
    desc: 'Clásica hamburguesa con carne de res, arepa y vegetales frescos en pan brioche.',
    image: 'images/new-york-burger.png',
    ingredients: [
      'Pan brioche',
      'Carne de res',
      'Arepa',
      'Queso',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg2',
    category: 'Burgers',
    title: 'Big New York Burger',
    price: 35000,
    desc: 'Hamburguesa doble carne y doble queso con vegetales frescos en pan brioche.',
    image: 'images/big-new-york-burger.png',
    ingredients: [
      'Pan brioche',
      'Doble carne de res',
      'Doble queso',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga',
      'Arepa'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg3',
    category: 'Burgers',
    title: 'Mixta Burger',
    price: 35000,
    desc: 'Hamburguesa mixta de pollo y res con vegetales frescos en pan brioche.',
    image: 'images/mixta-burger.png',
    ingredients: [
      'Pan brioche',
      'Carne de res',
      'Pollo desmenuzado',
      'Tocineta',
      'Queso',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga',
      'Arepa'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg4',
    category: 'Burgers',
    title: 'Original One Burger',
    price: 35000,
    desc: 'Hamburguesa de res y pollo en salsa de la casa con maicitos, arepa y queso.',
    image: 'images/original-one-burger.png',
    ingredients: [
      'Pan brioche',
      'Carne de res',
      'Pollo desmenuzado en salsa de la casa',
      'Maicitos',
      'Tocineta',
      'Arepa',
      'Queso',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg5',
    category: 'Burgers',
    title: 'Texas Big Burger',
    price: 36000,
    desc: 'Hamburguesa de carne con chorizo, tocineta y huevo frito en pan brioche.',
    image: 'images/texas-big-burger.png',
    ingredients: [
      'Pan brioche',
      'Carne de res',
      'Arepa',
      'Chorizo riojana',
      'Tocineta',
      'Huevo frito',
      'Queso',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg6',
    category: 'Burgers',
    title: 'Paris Burger',
    price: 40000,
    desc: 'Hamburguesa doble carne con pollo y tocineta en pan brioche con salsa gratinada.',
    image: 'images/paris-burger.png',
    ingredients: [
      'Pan brioche',
      'Doble carne de res',
      'Pollo desmenuzado',
      'Tocineta crocante',
      'Queso crema',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga',
      'Salsa al gratín'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'burg7',
    category: 'Burgers',
    title: 'Bacon Burger',
    price: 40000,
    desc: 'Hamburguesa con carne de res y tocineta ahumada en pan brioche.',
    image: 'images/bacon-burger.png',
    ingredients: [
      'Pan brioche',
      'Carne de res',
      'Tocineta premium ahumada',
      'Queso',
      'Tomate fresco',
      'Cebolla fresca',
      'Lechuga'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },

  {
    id: 'dog1',
    category: 'Dogs',
    title: 'American Dog',
    price: 23000,
    desc: 'Salchicha americana con tocineta, cebolla fresca y queso gratinado.',
    image: 'images/american-dog.png',
    ingredients: [
      'Salchicha americana',
      'Tocineta',
      'Cebolla fresca',
      'Queso gratinado',
      'Pan especial'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'dog2',
    category: 'Dogs',
    title: 'Big Crazy Dog',
    price: 27000,
    desc: 'Salchicha americana con queso gratinado, pollo desmenuzado, cebolla fresca y salsa de la casa.',
    image: 'images/big-crazy-dog.png',
    ingredients: [
      'Salchicha americana',
      'Tocineta',
      'Queso gratinado',
      'Pollo desmenuzado',
      'Cebolla fresca',
      'Queso mozzarella',
      'Salsa de la casa',
      'Pan especial'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'dog3',
    category: 'Dogs',
    title: 'Bulldog',
    price: 30000,
    desc: 'Salchicha americana con pollo desmenuzado, tocineta, carne picada y salsa de la casa gratinada.',
    image: 'images/bulldog.png',
    ingredients: [
      'Salchicha americana',
      'Pollo desmenuzado',
      'Tocineta',
      'Trocitos de carne picada',
      'Cebolla fresca',
      'Salsa de la casa',
      'Queso gratinado',
      'Pan especial'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'stk1',
    category: 'Steak',
    title: 'Baby Beef',
    price: 65000,
    desc: 'Exquisito filete de solomito fino a la barbacoa, acompañado de croquetas de yuca.',
    image: 'images/baby-beef.png',
    ingredients: [
      'Filete de solomito fino',
      'Salsa BBQ artesanal',
      'Croquetas de yuca',
      'Especias de la casa'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'stk2',
    category: 'Steak',
    title: 'Pechuga Santo Domingo',
    price: 52000,
    desc: 'Deliciosa pechuga asada a la barbacoa acompañada de trozos de piña calada, jamón alemán, queso y un toque de salsa de la casa con papas a la francesa.',
    image: 'images/pechuga-santo-domingo.png',
    ingredients: [
      'Pechuga de pollo asada a la barbacoa',
      'Piña calada',
      'Jamón alemán',
      'Queso fundido',
      'Salsa de la casa',
      'Papas a la francesa'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'stk3',
    category: 'Steak',
    title: 'Pechuga Barbacoa',
    price: 50000,
    desc: 'Pechuga asada a la barbacoa con champiñones y camarones salteados, bañada en salsa de la casa y queso parmesano, acompañada de papas a la francesa.',
    image: 'images/pechuga-barbacoa.png',
    ingredients: [
      'Pechuga de pollo asada',
      'Salsa BBQ artesanal',
      'Champiñones asados',
      'Camarones salteados',
      'Queso parmesano',
      'Papas a la francesa'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'stk4',
    category: 'Steak',
    title: 'Costillas BBQ',
    price: 54000,
    desc: 'Jugosas costillas de cerdo bañadas en salsa BBQ, acompañadas de crujientes papas a la francesa.',
    image: 'images/costillas-bbq.png',
    ingredients: [
      'Costillas de cerdo',
      'Salsa BBQ artesanal',
      'Papas a la francesa',
      'Especias ahumadas'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },

   {
    id: 'pic1',
    category: 'Picadas',
    title: 'B.B King (Individual)',
    price: 61000,
    desc: 'Deliciosa picada con pollo en julianas, solomito y chorizo riojana, bañada en salsa BBQ con queso parmesano.',
    image: 'images/bb-king-individual.png',
    ingredients: [
      'Pollo en julianas',
      'Solomito de res',
      'Chorizo riojana',
      'Cebolla salteada',
      'Tomate fresco',
      'Salsa BBQ',
      'Queso parmesano'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pic2',
    category: 'Picadas',
    title: 'B.B King (Doble)',
    price: 75000,
    desc: 'Picada grande con pollo, solomito y chorizo riojana, acompañada de cebolla y tomate salteado, salsa BBQ y queso parmesano.',
    image: 'images/bb-king-doble.png',
    ingredients: [
      'Pollo en julianas',
      'Solomito de res',
      'Chorizo riojana',
      'Cebolla salteada',
      'Tomate fresco',
      'Salsa BBQ',
      'Queso parmesano'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pic3',
    category: 'Picadas',
    title: 'Max Lounge (Individual)',
    price: 65000,
    desc: 'Exquisita fusión de pollo, solomito y chorizo riojana con maíz y champiñones en salsa especial de la casa.',
    image: 'images/max-lounge-individual.png',
    ingredients: [
      'Pollo en julianas',
      'Solomito de res',
      'Chorizo riojana',
      'Champiñones salteados',
      'Granos de maíz',
      'Cebolla en julianas',
      'Salsa especial de la casa',
      'Queso parmesano'
    ],
extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pic4',
    category: 'Picadas',
    title: 'Max Lounge (Doble)',
    price: 85000,
    desc: 'Picada doble con pollo, solomito, chorizo riojana, champiñones y maíz en salsa especial de la casa.',
    image: 'images/max-lounge-doble.png',
    ingredients: [
      'Pollo en julianas',
      'Solomito de res',
      'Chorizo riojana',
      'Champiñones salteados',
      'Granos de maíz',
      'Cebolla en julianas',
      'Salsa especial de la casa',
      'Queso parmesano'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pic5',
    category: 'Picadas',
    title: 'Especial One Lounge (Individual)',
    price: 67000,
    desc: 'Picada con solomito, chorizo, costillas y camarones en salsa exclusiva de la casa con queso parmesano.',
    image: 'images/especial-one-lounge-individual.png',
    ingredients: [
      'Solomito de res',
      'Trocitos de pollo',
      'Chorizo riojana',
      'Costillas de cerdo',
      'Camarones salteados',
      'Cebolla en julianas',
      'Salsa exclusiva de la casa',
      'Queso parmesano'
    ],
   extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'pic6',
    category: 'Picadas',
    title: 'Especial One Lounge (Doble)',
    price: 87000,
    desc: 'Picada doble con solomito, pollo, chorizo, costillas y camarones, bañada en salsa exclusiva de la casa con queso parmesano.',
    image: 'images/especial-one-lounge-doble.png',
    ingredients: [
      'Solomito de res',
      'Trocitos de pollo',
      'Chorizo riojana',
      'Costillas de cerdo',
      'Camarones salteados',
      'Cebolla en julianas',
      'Salsa exclusiva de la casa',
      'Queso parmesano'
    ],
  extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'des1',
    category: 'Desgranados',
    title: 'Pollo',
    price: 22000,
    desc: 'Tiernos granos de maíz, pollo desmenuzado y tocineta, con queso crema al gratín y queso parmesano.',
    image: 'images/desgranado-pollo.png',
    ingredients: [
      'Granos de maíz',
      'Pollo desmenuzado',
      'Tocineta',
      'Queso crema',
      'Queso parmesano'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'des2',
    category: 'Desgranados',
    title: 'Mixto',
    price: 25000,
    desc: 'Tiernos granos de maíz con carne en cuadritos, pollo desmenuzado y tocineta, cubiertos con queso crema y queso parmesano al gratín.',
    image: 'images/desgranado-mixto.png',
    ingredients: [
      'Granos de maíz',
      'Carne en cuadritos',
      'Pollo desmenuzado',
      'Tocineta',
      'Queso crema',
      'Queso parmesano'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'des3',
    category: 'Desgranados',
    title: 'Ranchero',
    price: 26000,
    desc: 'Tiernos granos de maíz con chorizo ahumado, carne en cuadritos y tocineta, cubiertos con queso crema al gratín y parmesano.',
    image: 'images/desgranado-ranchero.png',
    ingredients: [
      'Granos de maíz',
      'Chorizo ahumado',
      'Carne en cuadritos',
      'Tocineta',
      'Queso crema',
      'Queso parmesano'
    ],
 extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]

  },
  {
    id: 'des4',
    category: 'Desgranados',
    title: 'Especial Mix Brooklyn',
    price: 28000,
    desc: 'Tiernos granos de maíz, jamón, champiñones, pollo desmenuzado y camarones, con queso crema y parmesano al gratín.',
    image: 'images/desgranado-especial-mix-brooklyn.png',
    ingredients: [
      'Granos de maíz',
      'Jamón',
      'Champiñones',
      'Pollo desmenuzado',
      'Camarones',
      'Queso crema',
      'Queso parmesano'
    ],
    extras: [
  { name: 'Papas a la francesa, Salchicha, Chorizo y Pollo', price: 10000 },
  { name: 'Carne de hamburguesa y trocitos de carne', price: 10000 }
]
 },

 // === JUGOS NATURALES ===
  {
    id: 'jug1',
    category: 'Jugos Naturales',
    title: 'Jugo de Fresa',
    price: 12000,
    desc: 'Refrescante jugo natural de fresa preparado al momento.',
    image: 'images/jugo-fresa.png',
    ingredients: ['Fresa', 'Agua o leche', 'Azúcar al gusto']
  },
  {
    id: 'jug2',
    category: 'Jugos Naturales',
    title: 'Jugo de Mora',
    price: 12000,
    desc: 'Delicioso jugo natural de mora, cremoso y lleno de sabor.',
    image: 'images/jugo-mora.png',
    ingredients: ['Mora', 'Agua o leche', 'Azúcar al gusto']
  },
  {
    id: 'jug3',
    category: 'Jugos Naturales',
    title: 'Jugo de Mango',
    price: 12000,
    desc: 'Dulce jugo natural de mango, una explosión tropical.',
    image: 'images/jugo-mango.png',
    ingredients: ['Mango', 'Agua o leche', 'Azúcar al gusto']
  },
  {
    id: 'jug4',
    category: 'Jugos Naturales',
    title: 'Jugo de Maracuyá',
    price: 12000,
    desc: 'Exótico jugo natural de maracuyá con un toque ácido y refrescante.',
    image: 'images/jugo-maracuya.png',
    ingredients: ['Maracuyá', 'Agua', 'Azúcar al gusto']
  },
  {
    id: 'jug5',
    category: 'Jugos Naturales',
    title: 'Jugo de Naranja',
    price: 12000,
    desc: 'Jugo natural de naranja recién exprimida, lleno de vitamina C.',
    image: 'images/jugo-naranja.png',
    ingredients: ['Naranja natural']
  },
  {
    id: 'jug6',
    category: 'Jugos Naturales',
    title: 'Jugo de Lulo',
    price: 12000,
    desc: 'Jugo natural de lulo, refrescante y con un toque ácido único.',
    image: 'images/jugo-lulo.png',
    ingredients: ['Lulo', 'Agua', 'Azúcar al gusto']
  },
  {
    id: 'jug7',
    category: 'Jugos Naturales',
    title: 'Jugo de Limón',
    price: 12000,
    desc: 'Clásico jugo natural de limón, perfecto para acompañar tus comidas.',
    image: 'images/jugo-limon.png',
    ingredients: ['Limón', 'Agua', 'Azúcar al gusto']
  },
  {
    id: 'jug8',
    category: 'Jugos Naturales',
    title: 'Jugo de Guanábana',
    price: 12000,
    desc: 'Cremoso jugo natural de guanábana con un sabor suave y tropical.',
    image: 'images/jugo-guanabana.png',
    ingredients: ['Guanábana', 'Leche o agua', 'Azúcar al gusto']
  },
  {
    id: 'jug9',
    category: 'Jugos Naturales',
    title: 'Jugo de Maracumango',
    price: 12000,
    desc: 'Combinación perfecta de maracuyá y mango en un jugo natural irresistible.',
    image: 'images/jugo-maracumango.png',
    ingredients: ['Maracuyá', 'Mango', 'Agua', 'Azúcar al gusto']
  },

  // === LIMONADAS ===
   {
    id: 'lim1',
    category: 'Limonadas',
    title: 'Limonada Tradicional',
    price: 10000,
    desc: 'Refrescante limonada natural preparada con limón fresco y azúcar al gusto.',
    image: 'images/limonada-tradicional.png',
    ingredients: ['Limón', 'Agua', 'Azúcar', 'Hielo']
  },
  {
    id: 'lim2',
    category: 'Limonadas',
    title: 'Limonada de Coco',
    price: 14000,
    desc: 'Deliciosa limonada cremosa con leche de coco natural, dulce y refrescante.',
    image: 'images/limonada-coco.png',
    ingredients: ['Limón', 'Leche de coco', 'Azúcar', 'Hielo']
  },
  {
    id: 'lim3',
    category: 'Limonadas',
    title: 'Cerezada',
    price: 14000,
    desc: 'Limonada con sirope de cereza, refrescante y con un toque frutal.',
    image: 'images/limonada-cerezada.png',
    ingredients: ['Limón', 'Sirope de cereza', 'Agua', 'Hielo']
  },
  {
    id: 'lim4',
    category: 'Limonadas',
    title: 'Limonada en Soda',
    price: 14000,
    desc: 'Limonada natural con soda, burbujeante y revitalizante.',
    image: 'images/limonada-soda.png',
    ingredients: ['Limón', 'Agua con gas', 'Azúcar', 'Hielo']
  },
  {
    id: 'lim5',
    category: 'Limonadas',
    title: 'Limonada de Hierbabuena',
    price: 14000,
    desc: 'Limonada natural con hojas frescas de hierbabuena, ideal para refrescarte.',
    image: 'images/limonada-hierbabuena.png',
    ingredients: ['Limón', 'Hierbabuena', 'Agua', 'Azúcar', 'Hielo']
  },

  // === LICORES ===
  {
    id: 'lic1',
    category: 'Licores Importados',
    title: 'Budweiser',
    price: 6000,
    desc: 'Cerveza americana tipo lager, de sabor suave y refrescante.',
    image: 'images/budweiser.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'lic2',
    category: 'Licores Importados',
    title: 'Coronita',
    price: 6000,
    desc: 'Cerveza mexicana ligera, ideal para acompañar con limón y sal.',
    image: 'images/coronita.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'lic3',
    category: 'Licores Importados',
    title: 'Stella Artois',
    price: 9000,
    desc: 'Cerveza belga premium, con cuerpo balanceado y sabor suave.',
    image: 'images/stella-artois.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'lic4',
    category: 'Licores Importados',
    title: 'Heineken',
    price: 8000,
    desc: 'Cerveza holandesa tipo lager con un toque amargo y aroma distintivo.',
    image: 'images/heineken.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'lic5',
    category: 'Licores Importados',
    title: 'Tres Cordilleras',
    price: 8000,
    desc: 'Cerveza artesanal colombiana con cuerpo y sabor característico.',
    image: 'images/tres-cordilleras.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  
  {
    id: 'licn1',
    category: 'Licores Nacionales',
    title: 'Aguila',
    price: 6000,
    desc: 'Cerveza colombiana tipo lager, ligera y refrescante, ideal para cualquier ocasión.',
    image: 'images/aguila.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'licn2',
    category: 'Licores Nacionales',
    title: 'Aguila Light',
    price: 6000,
    desc: 'Versión ligera de la tradicional Águila, con menor contenido de alcohol y sabor suave.',
    image: 'images/aguila-light.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'licn3',
    category: 'Licores Nacionales',
    title: 'Costeña',
    price: 6000,
    desc: 'Cerveza tipo lager con sabor equilibrado, elaborada con ingredientes 100% colombianos.',
    image: 'images/costena.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },
  {
    id: 'licn4',
    category: 'Licores Nacionales',
    title: 'Club Colombia',
    price: 7000,
    desc: 'Cerveza premium colombiana de cuerpo medio y sabor balanceado, disponible en varias presentaciones.',
    image: 'images/club-colombia.png',
    ingredients: ['Cebada malteada', 'Lúpulo', 'Agua', 'Levadura']
  },

  // === MICHELADAS ===
  {
    id: 'mic1',
    category: 'Micheladas',
    title: 'Michelada Limón',
    price: 3000,
    desc: 'Clásica michelada con limón fresco, sal y un toque de picante.',
    image: 'images/michelada-limon.png',
    ingredients: ['Limón fresco', 'Sal', 'Salsa picante', 'Cerveza al gusto']
  },
  {
    id: 'mic2',
    category: 'Micheladas',
    title: 'Michelada Mango',
    price: 8000,
    desc: 'Refrescante michelada con pulpa natural de mango y un toque ácido.',
    image: 'images/michelada-mango.png',
    ingredients: ['Pulpa de mango', 'Limón fresco', 'Sal', 'Cerveza al gusto']
  },
  {
    id: 'mic3',
    category: 'Micheladas',
    title: 'Michelada Cereza',
    price: 1000,
    desc: 'Dulce michelada con esencia de cereza y mezcla frutal refrescante.',
    image: 'images/michelada-cereza.png',
    ingredients: ['Esencia de cereza', 'Limón fresco', 'Sal', 'Cerveza al gusto']
  },
  // === EXTRAS ===
  {
    id: 'ext1',
    category: 'Extras',
    title: 'Botella de Agua',
    price: 5000,
    desc: 'Agua pura y refrescante en presentación individual.',
    image: 'images/botella-agua.png',
    ingredients: ['Agua purificada']
  },
  {
    id: 'ext2',
    category: 'Extras',
    title: 'Coca-Cola',
    price: 5000,
    desc: 'Refrescante bebida gaseosa sabor cola.',
    image: 'images/coca-cola.png',
    ingredients: ['Bebida gaseosa sabor cola']
  },
  {
    id: 'ext3',
    category: 'Extras',
    title: 'Té Durazno',
    price: 5000,
    desc: 'Té frío sabor durazno, ideal para acompañar tus comidas.',
    image: 'images/te-durazno.png',
    ingredients: ['Té frío sabor durazno']
  },
  {
    id: 'ext4',
    category: 'Extras',
    title: 'Té Hatsu',
    price: 7000,
    desc: 'Exclusivo té Hatsu en presentación individual.',
    image: 'images/te-hatsu.png',
    ingredients: ['Té Hatsu natural']
  },
  {
    id: 'ext5',
    category: 'Extras',
    title: 'PET Mini Agua',
    price: 2000,
    desc: 'Bebida gaseosa en presentación pequeña PET.',
    image: 'images/pet-mini.png',
    ingredients: ['Bebida gaseosa en botella PET pequeña']
  },
  {
    id: 'ext6',
    category: 'Extras',
    title: 'PET 400 Gaseosa',
    price: 5000,
    desc: 'Bebida gaseosa en presentación PET de 400 ml.',
    image: 'images/pet-400.png',
    ingredients: ['Bebida gaseosa en botella PET 400 ml']
  }
  // === COMBOS ===
  
];

const categories = [...new Set(products.map(p=>p.category))];

// ---------- Estado ----------
let cart = JSON.parse(localStorage.getItem('tb_cart') || '[]');
let activeCategory = 'Entradas';

// ---------- DOM refs ----------
const catalogEl = document.getElementById('catalog');
const categoriesEl = document.querySelector('.categories');
const navBtns = document.querySelectorAll('.nav-btn');
const cartCountEl = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsEl = document.getElementById('cart-items');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartDeliveryEl = document.getElementById('cart-delivery');
const cartTotalEl = document.getElementById('cart-total');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const productModal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const addressLabel = document.getElementById('address-label');
const checkoutClose = document.getElementById('checkout-close');
const backToCartBtn = document.getElementById('back-to-cart');
const clearCartBtn = document.getElementById('clear-cart');
const searchInput = document.getElementById('search');

// ---------- Init ----------
function init(){
  renderCategories();
  setActiveCategory(activeCategory);
  bindEvents();
  refreshCartUI();
}
init();

// ---------- Render categorías ----------
function renderCategories(){
  categoriesEl.innerHTML = '';
  categories.forEach(cat=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cat === activeCategory ? 'active' : '';
    btn.dataset.cat = cat;
    btn.textContent = capitalize(cat);
    btn.addEventListener('click', ()=> switchCategory(cat));
    categoriesEl.appendChild(btn);
  });
}

// ---------- Cambiar categoría ----------
function setActiveCategory(cat){
  activeCategory = cat;
  Array.from(document.querySelectorAll('.categories button')).forEach(b=> b.classList.toggle('active', b.dataset.cat === cat));
  Array.from(navBtns).forEach(b=> b.classList.toggle('active', b.dataset.cat === cat));
  renderProducts(cat);
}

function switchCategory(cat){
  const ct = catalogEl;
  ct.classList.remove('fade-in');
  ct.classList.add('fade-out');
  setTimeout(()=>{
    setActiveCategory(cat);
    ct.classList.remove('fade-out');
    ct.classList.add('fade-in');
  }, 180);
}

// ---------- Render productos ----------
function renderProducts(cat){
  const q = (searchInput.value || '').trim().toLowerCase();
  const items = products.filter(p => p.category === cat && (p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
  catalogEl.innerHTML = '';

  if(items.length === 0){
    catalogEl.innerHTML = `<div class="no-results">No hay productos</div>`;
    return;
  }

  items.forEach(p=>{
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}">
      <div class="title">${escapeHtml(p.title)}</div>
      <div class="desc">${escapeHtml(p.desc)}</div>
      <div class="meta">
        <div class="price">$${numberWithCommas(p.price)}</div>
        <button class="add" data-id="${p.id}">Agregar</button>
      </div>
    `;
    el.querySelector('.add').addEventListener('click', ()=> openProductModal(p.id));
    catalogEl.appendChild(el);
  });
}

// ---------- Modal producto ----------
function openProductModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;

  productModal.classList.remove('hidden');
  productModal.setAttribute('aria-hidden', 'false');
  modalContent.innerHTML = '';

  const modalInner = document.createElement('div');
  modalInner.className = 'modal-inner';
  modalInner.innerHTML = `
    <div class="modal-header">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="modal-img">
      <h3>${escapeHtml(p.title)} — $${numberWithCommas(p.price)}</h3>
      <p class="desc">${escapeHtml(p.desc)}</p>
    </div>
    <div class="modal-body scrollable-area"></div>
    <div class="modal-footer">
      <div class="qty-controls">
        <button id="qty-decr" type="button">-</button>
        <span id="qty-val">1</span>
        <button id="qty-incr" type="button">+</button>
      </div>
      <div class="price-actions">
        <div id="price-breakdown">
          <div><strong>Subtotal:</strong> <span id="subtotal">$${numberWithCommas(p.price)}</span></div>
          <div><strong>Adicionales:</strong> <span id="extras-total">$0</span></div>
          <div><strong>Total:</strong> <span id="modal-price">$${numberWithCommas(p.price)}</span></div>
        </div>
        <button id="modal-add" class="btn-primary" type="button">Añadir al carrito</button>
      </div>
    </div>
  `;

  const scrollArea = modalInner.querySelector('.scrollable-area');
  let ingSection = null, extrasSection = null;

  // === Sección generadora ===
  function buildSection(title, items, dataAttr) {
    const section = document.createElement('div');
    section.className = 'section collapsed';

    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `<strong>${title} ▼</strong>`;

    const body = document.createElement('div');
    body.className = 'section-body checklist';

    items.forEach((item, idx) => {
      const id = `${dataAttr}-${p.id}-${idx}`;
      const label = document.createElement('label');
      label.className = 'check-item';

      if (dataAttr === 'ing') {
        label.innerHTML = `
          <input type="checkbox" data-ing="${escapeHtml(item)}" id="${id}">
          <span>Quitar ${escapeHtml(item)}</span>
        `;
      } else {
        label.innerHTML = `
          <div class="extra-item">
            <label>
              <input type="checkbox" data-extra="${escapeHtml(item.name)}" data-price="${item.price}" id="${id}">
              <span>${escapeHtml(item.name)} (+$${numberWithCommas(item.price)})</span>
            </label>
            <div class="extra-qty hidden">
              <button type="button" class="ex-decr">-</button>
              <span class="ex-val">1</span>
              <button type="button" class="ex-incr">+</button>
            </div>
          </div>
        `;
      }

      body.appendChild(label);
    });

    section.appendChild(header);
    section.appendChild(body);
    scrollArea.appendChild(section);
    return { section, header };
  }

  // === Ingredientes y adicionales ===
  if (p.ingredients?.length) {
    const { section, header } = buildSection('Quitar ingredientes', p.ingredients, 'ing');
    ingSection = section;
    header.addEventListener('click', () => {
      const open = !ingSection.classList.contains('collapsed');
      ingSection.classList.toggle('collapsed', open);
      header.innerHTML = `<strong>Quitar ingredientes ${open ? '▼' : '▲'}</strong>`;
      if (extrasSection) {
        extrasSection.classList.add('collapsed');
        extrasSection.querySelector('.section-header').innerHTML = '<strong>Agregar adicionales ▼</strong>';
      }
    });
  }

  if (p.extras?.length) {
    const { section, header } = buildSection('Agregar adicionales', p.extras, 'ex');
    extrasSection = section;
    header.addEventListener('click', () => {
      const open = !extrasSection.classList.contains('collapsed');
      extrasSection.classList.toggle('collapsed', open);
      header.innerHTML = `<strong>Agregar adicionales ${open ? '▼' : '▲'}</strong>`;
      if (ingSection) {
        ingSection.classList.add('collapsed');
        ingSection.querySelector('.section-header').innerHTML = '<strong>Quitar ingredientes ▼</strong>';
      }
    });
  }

  modalContent.appendChild(modalInner);

  // === Lógica de cantidad ===
  let qty = 1;
  function getExtrasSum() {
    let total = 0;
    modalContent.querySelectorAll('input[data-extra]:checked').forEach(chk => {
      const price = Number(chk.dataset.price);
      const parent = chk.closest('.extra-item');
      const exQty = Number(parent.querySelector('.ex-val').textContent);
      total += price * exQty;
    });
    return total;
  }

  function updateModalPrice() {
    const extrasSum = getExtrasSum();
    const subtotal = p.price * qty;
    const total = subtotal + extrasSum;

    document.getElementById('subtotal').textContent = '$' + numberWithCommas(subtotal);
    document.getElementById('extras-total').textContent = '$' + numberWithCommas(extrasSum);
    document.getElementById('modal-price').textContent = '$' + numberWithCommas(total);
  }

  // === Eventos de cantidad global ===
  modalContent.querySelector('#qty-decr').addEventListener('click', () => {
    if (qty > 1) qty--;
    document.getElementById('qty-val').textContent = qty;
    updateModalPrice();
  });
  modalContent.querySelector('#qty-incr').addEventListener('click', () => {
    qty++;
    document.getElementById('qty-val').textContent = qty;
    updateModalPrice();
  });

  // === Checkbox adicionales con contador ===
  modalContent.addEventListener('change', e => {
    if (e.target.matches('input[data-extra]')) {
      const extraItem = e.target.closest('.extra-item');
      const qtyBox = extraItem.querySelector('.extra-qty');
      qtyBox.classList.toggle('hidden', !e.target.checked);
      updateModalPrice();
    }
  });

// === Control preciso de botones + y - para adicionales ===
['click', 'touchstart'].forEach(evtType => {
  modalContent.addEventListener(evtType, e => {
    const btn = e.target.closest('.ex-incr, .ex-decr');
    if (!btn) return;

    e.stopPropagation();
    e.preventDefault();

    // Previene clicks múltiples simultáneos
    if (btn.disabled) return;
    btn.disabled = true;
    setTimeout(() => btn.disabled = false, 150);

    const qtyBox = btn.closest('.extra-qty');
    const valEl = qtyBox.querySelector('.ex-val');
    let val = Number(valEl.textContent);

    if (btn.classList.contains('ex-incr')) val++;
    else if (val > 1) val--;

    valEl.textContent = val;
    updateModalPrice();
  });
});



  // === Añadir al carrito ===
  modalContent.querySelector('#modal-add').addEventListener('click', () => {
    const removed = Array.from(modalContent.querySelectorAll('input[data-ing]:checked')).map(i => i.dataset.ing);
    const extras = Array.from(modalContent.querySelectorAll('input[data-extra]:checked')).map(i => {
      const parent = i.closest('.extra-item');
      const exQty = Number(parent.querySelector('.ex-val').textContent);
      return {
        name: i.dataset.extra,
        price: Number(i.dataset.price),
        qty: exQty
      };
    });
    addToCart({ productId: p.id, title: p.title, price: p.price, qty, removed, extras });
    closeProductModal();
  });
}









function closeProductModal(){
  productModal.classList.add('hidden');
  productModal.setAttribute('aria-hidden','true');
  modalContent.innerHTML = '';
}
modalClose.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e)=>{ if(e.target === productModal) closeProductModal(); });

// ---------- Carrito ----------
function addToCart(item){
  const key = generateCartKey(item);
  const existing = cart.find(c => c.key === key);
  if(existing){ existing.qty += item.qty; }
  else{ cart.push({...item, key}); }
  persistCart();
  refreshCartUI();
}

function generateCartKey(it){
  const extrasPart = (it.extras || []).map(e => e.name).sort().join('|') || '';
  const removedPart = (it.removed || []).slice().sort().join('|') || '';
  return `${it.productId}::${extrasPart}::${removedPart}`;
}

function persistCart(){
  localStorage.setItem('tb_cart', JSON.stringify(cart));
}

function refreshCartUI(){
  cartCountEl.textContent = String(cart.reduce((s,i) => s + i.qty, 0));
  cartItemsEl.innerHTML = '';
  let subtotal = 0;

  if(cart.length === 0){
    cartItemsEl.innerHTML = '<div class="muted">Tu carrito está vacío</div>';
  } else {
    cart.forEach((c, idx)=>{
      const extrasText = (c.extras && c.extras.length) ? ('+' + c.extras.map(e=>e.name).join(', ')) : '';
      const removedText = (c.removed && c.removed.length) ? ('(sin ' + c.removed.join(', ') + ')') : '';
      const extrasSum = (c.extras || []).reduce((s,e)=> s + (e.price || 0), 0);
      const itemTotal = (c.price + extrasSum) * c.qty;
      subtotal += itemTotal;

      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div class="info">
          <div><strong>${escapeHtml(c.title)}</strong> ${escapeHtml(removedText)}</div>
          <div class="muted">${escapeHtml(extrasText)}</div>
        </div>
        <div style="text-align:right">
          <div>$${numberWithCommas(itemTotal)}</div>
          <div class="qty-controls">
            <button data-action="decr" data-idx="${idx}" type="button">-</button>
            <span>${c.qty}</span>
            <button data-action="incr" data-idx="${idx}" type="button">+</button>
            <button data-action="del" data-idx="${idx}" type="button">🗑</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });
  }

  cartSubtotalEl.textContent = '$' + numberWithCommas(subtotal);
  
 cartDeliveryEl.textContent = '$0';
cartTotalEl.textContent = '$' + numberWithCommas(subtotal);

  // bind buttons
  cartItemsEl.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const action = btn.dataset.action;
      const i = Number(btn.dataset.idx);
      if(Number.isNaN(i)) return;
      if(action === 'incr') cart[i].qty++;
      else if(action === 'decr') cart[i].qty = Math.max(1, cart[i].qty - 1);
      else if(action === 'del') cart.splice(i, 1);
      persistCart();
      refreshCartUI();
    });
  });
}

// ---------- Interacciones UI ----------
openCartBtn.addEventListener('click', ()=>{ cartDrawer.classList.remove('hidden'); cartDrawer.setAttribute('aria-hidden','false'); });
closeCartBtn.addEventListener('click', ()=>{ cartDrawer.classList.add('hidden'); cartDrawer.setAttribute('aria-hidden','true'); });
checkoutBtn.addEventListener('click', ()=>{ cartDrawer.classList.add('hidden'); openCheckout(); });
clearCartBtn.addEventListener('click', ()=>{ if(confirm('Vaciar carrito?')){ cart = []; persistCart(); refreshCartUI(); } });

// ---------- Checkout ----------
function openCheckout(){
  if(cart.length === 0){ alert('El carrito está vacío.'); return; }
  checkoutForm.reset();
  addressLabel.classList.add('hidden');
  checkoutModal.classList.remove('hidden');
  checkoutModal.setAttribute('aria-hidden','false');
}

checkoutClose.addEventListener('click', ()=>{ checkoutModal.classList.add('hidden'); checkoutModal.setAttribute('aria-hidden','true'); });
backToCartBtn.addEventListener('click', ()=>{ checkoutModal.classList.add('hidden'); cartDrawer.classList.remove('hidden'); });

// Mostrar campo dirección sólo si es domicilio
checkoutForm.addEventListener('change', () => {
  const method = checkoutForm.querySelector('input[name="method"]:checked')?.value || 'recoger';
  const addressLabel = document.getElementById('address-label');
  const envioRow = document.getElementById('envio-row');
  const deliveryEl = document.getElementById('cart-delivery');
  const totalEl = document.getElementById('cart-total-checkout');

  // Mostrar campo de dirección solo si es domicilio
  addressLabel.classList.toggle('hidden', method !== 'domicilio');

  // Calcular subtotal
  const subtotal = cart.reduce((s, i) => {
    const extrasSum = (i.extras || []).reduce((x, e) => x + (e.price || 0), 0);
    return s + (i.price + extrasSum) * i.qty;
  }, 0);

  // Calcular envío y total
  const delivery = method === 'domicilio' && subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  // Mostrar u ocultar fila de envío
  envioRow.classList.toggle('hidden', method !== 'domicilio');

  // Actualizar textos
  deliveryEl.textContent = `$${numberWithCommas(delivery)}`;
  totalEl.textContent = `$${numberWithCommas(total)}`;
});





// Envío por WhatsApp
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fd = new FormData(checkoutForm);
  const clientName = fd.get('name') || '';
  const clientPhone = fd.get('phone') || '';
  const method = fd.get('method') || 'recoger';
  const payment = fd.get('payment') || '';
  const address = fd.get('address') || '';
  const notes = fd.get('notes') || '';

  let textParts = [];
  textParts.push('🧾 *Nuevo Pedido - One Lounge✅*');
  textParts.push(`👤 Cliente: ${clientName}`);
  textParts.push(`📞 Teléfono: ${clientPhone}`);
  textParts.push(`🚚 Tipo: ${method}`);
  if (method === 'domicilio') textParts.push(`🏠 Dirección: ${address}`);
  textParts.push(`💳 Pago: ${payment}`);
  textParts.push('');
  textParts.push('🍔 *Detalle del pedido:*');

  let subtotal = 0;
  cart.forEach(c => {
    const extrasList = (c.extras && c.extras.length)
      ? c.extras.map(x => `   ➕ ${x.qty}x ${x.name} ($${numberWithCommas(x.price * x.qty)})`).join('\n')
      : '';
    const removedText = (c.removed && c.removed.length)
      ? (' sin ' + c.removed.join(', '))
      : '';
    const extrasSum = (c.extras || []).reduce((s, e) => s + (e.price * e.qty || 0), 0);
    const itemTotal = (c.price + extrasSum) * c.qty;
    subtotal += itemTotal;

    textParts.push(`${c.qty}x ${c.title}${removedText} — *$${numberWithCommas(itemTotal)}*`);
    if (extrasList) textParts.push(extrasList);
  });

  const delivery = method === 'domicilio' ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  textParts.push('');
  textParts.push(`🧮 Subtotal: $${numberWithCommas(subtotal)}`);
  if (method === 'domicilio') {
    textParts.push(`🚗 Envío: $${numberWithCommas(delivery)}`);
  } else {
    textParts.push(`🏪 Envío: Sin costo (recoge en el local)`);
  }
  textParts.push(`💰 *Total: $${numberWithCommas(total)}*`);

  if (notes) textParts.push(`📝 Notas: ${notes}`);

  const msg = encodeURIComponent(textParts.join('\n'));
  const bp = String(BUSINESS_PHONE || '').replace(/[^0-9]/g, '');

  if (!bp || bp.length < 8) {
    alert('Configura BUSINESS_PHONE en app.js con el número del negocio.');
    return;
  }

  const waUrl = `https://wa.me/${bp}?text=${msg}`;
  window.open(waUrl, '_blank');
});



// ---------- Utilidades ----------
function bindEvents(){
  navBtns.forEach(b=> b.addEventListener('click', ()=> setActiveCategory(b.dataset.cat)));
  cartCountEl.addEventListener('dblclick', ()=> { if(confirm('Vaciar carrito?')){ cart = []; persistCart(); refreshCartUI(); } });
  checkoutModal.addEventListener('click', (e)=> { if(e.target === checkoutModal) checkoutModal.classList.add('hidden'); });
  searchInput.addEventListener('input', ()=> renderProducts(activeCategory));
}

function capitalize(s){ return String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1); }
function numberWithCommas(x){ return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function escapeHtml(s){ return String(s || '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }



// ====== MENÚ LATERAL ======
const menuBtn = document.getElementById('menu-btn');
const sideMenu = document.getElementById('side-menu');
const closeMenu = document.getElementById('close-menu');

menuBtn.addEventListener('click', () => {
  // Primero activamos el menú
  sideMenu.classList.add('show');
  sideMenu.style.opacity = 0;
  sideMenu.style.transform = 'translateX(-20px)'; // empieza desplazado
  sideMenu.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  // Forzamos el repaint antes de animar
  requestAnimationFrame(() => {
    sideMenu.style.opacity = 1;
    sideMenu.style.transform = 'translateX(0)';
  });
  sideMenu.classList.remove('hidden');
});


closeMenu.addEventListener('click', () => {
  sideMenu.classList.remove('show');
  setTimeout(() => sideMenu.classList.add('hidden'), 350);
});

// Cerrar tocando fuera del panel
sideMenu.addEventListener('click', (e) => {
  if (e.target === sideMenu) {
    sideMenu.classList.remove('show');
    setTimeout(() => sideMenu.classList.add('hidden'), 350);
  }
});




// ====== FORMULARIO DE PAGO ======

document.addEventListener("DOMContentLoaded", () => {
  const paymentSelect = document.getElementById("payment-method");
  const transferInfo = document.getElementById("transfer-info");
  const methodRadios = document.querySelectorAll('input[name="method"]');
  const addressLabel = document.getElementById("address-label");
  const envioRow = document.getElementById("envio-row");
  const cartDelivery = document.getElementById("cart-delivery");
  const DELIVERY_FEE = 5000; // 💰 valor del domicilio
  const accountNumber = document.getElementById("account-number");
  const copyBtn = document.getElementById("copy-account");

  // 🔸 Mostrar u ocultar dirección según método de entrega
  methodRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "domicilio" && radio.checked) {
        addressLabel.classList.remove("hidden");
        envioRow.classList.remove("hidden");
        cartDelivery.textContent = `$${DELIVERY_FEE.toLocaleString()}`;
      } else if (radio.value === "recoger" && radio.checked) {
        addressLabel.classList.add("hidden");
        envioRow.classList.add("hidden");
        cartDelivery.textContent = "$0";
      }
    });
  });

  // 🔸 Mostrar info bancaria solo si selecciona transferencia
  paymentSelect.addEventListener("change", () => {
    if (paymentSelect.value === "transferencia") {
      transferInfo.classList.remove("hidden");
    } else {
      transferInfo.classList.add("hidden");
    }
  });

  // 🔸 Copiar número de cuenta
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(accountNumber.textContent.trim())
      .then(() => {
        copyBtn.textContent = "¡Copiado!";
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = "Copiar";
          copyBtn.classList.remove("copied");
        }, 1800);
      })
      .catch(() => alert("No se pudo copiar"));
  });
});
