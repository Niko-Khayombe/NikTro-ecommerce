// Seed data used to initialize the mock local database on first run.
const seedProducts = [
  { _id: 'p1', name: 'Tecno Spark 20 Pro', category: 'Phones', price: 24500, oldPrice: 27900, stock: 18, rating: 4.4, numReviews: 2, specs: ['8GB RAM', '256GB', '108MP Cam'], images: ['/assets/Tecno Spark 20 Pro.jpeg'], badge: 'Best Seller', description: 'A capable everyday phone with a bright 120Hz display and a 108MP main camera that holds up well in low light.', reviews: [
    { _id: 'r1', name: 'Wanjiku M.', rating: 5, comment: 'Camera is excellent for the price. Battery lasts me a full day of heavy use.' },
    { _id: 'r2', name: 'Otieno K.', rating: 4, comment: 'Good phone, gets a bit warm while gaming but otherwise solid.' },
  ] },
  { _id: 'p2', name: 'Samsung Galaxy A15', category: 'Phones', price: 19999, oldPrice: null, stock: 34, rating: 4.2, numReviews: 0, specs: ['4GB RAM', '128GB', '50MP Cam'], images: ['/assets/Samsung Galaxy A15.jpeg'], badge: null, description: "Reliable mid-range performance with Samsung's long software support policy and a durable build.", reviews: [] },
  { _id: 'p3', name: 'Infinix Note 40', category: 'Phones', price: 29900, oldPrice: 33000, stock: 6, rating: 4.5, numReviews: 0, specs: ['8GB RAM', '256GB', '108MP Cam'], images: ['/assets/Infinix Note 40.jpeg'], badge: 'Low Stock', description: 'Fast charging and a large battery make this ideal for people on the move all day.', reviews: [] },
  { _id: 'p4', name: 'HP Pavilion 15', category: 'Laptops', price: 68500, oldPrice: 74000, stock: 11, rating: 4.3, numReviews: 1, specs: ['i5 12th Gen', '8GB RAM', '512GB SSD'], images: ['/assets/HP Pavilion 15.jpeg'], badge: null, description: 'A well-rounded laptop for study and office work, with a comfortable keyboard and all-day battery life.', reviews: [
    { _id: 'r3', name: 'Faith N.', rating: 4, comment: 'Great for university work, keyboard feels premium.' },
  ] },
  { _id: 'p5', name: 'Lenovo IdeaPad Slim 3', category: 'Laptops', price: 52000, oldPrice: null, stock: 22, rating: 4.1, numReviews: 0, specs: ['Ryzen 5', '8GB RAM', '256GB SSD'], images: ['/assets/Lenovo IdeaPad Slim 3.jpeg'], badge: null, description: 'Lightweight and affordable, built for browsing, documents, and light multitasking.', reviews: [] },
  { _id: 'p6', name: 'Dell Inspiron 14', category: 'Laptops', price: 74999, oldPrice: 82000, stock: 4, rating: 4.6, numReviews: 0, specs: ['i7 13th Gen', '16GB RAM', '512GB SSD'], images: ['/assets/Dell Inspiron 14.jpeg'], badge: 'Low Stock', description: 'Strong performance for heavier workloads like video editing and multitasking-heavy days.', reviews: [] },
  { _id: 'p7', name: 'JBL Tune 510BT', category: 'Audio', price: 5499, oldPrice: 6900, stock: 56, rating: 4.5, numReviews: 1, specs: ['Bluetooth 5.0', '40hr Battery'], images: ['/assets/JBL Tune 510BT.jpeg'], badge: 'Best Seller', description: 'Punchy JBL Pure Bass sound with a battery that easily lasts a full work week.', reviews: [
    { _id: 'r4', name: 'Brian O.', rating: 5, comment: 'Sound quality punches above the price point. Very happy.' },
  ] },
  { _id: 'p8', name: 'Oraimo FreePods 4', category: 'Audio', price: 2999, oldPrice: null, stock: 41, rating: 4.0, numReviews: 0, specs: ['ANC', '30hr Battery'], images: ['/assets/Oraimo FreePods 4.jpeg'], badge: null, description: 'Compact true wireless earbuds with active noise cancellation for commutes and calls.', reviews: [] },
  { _id: 'p9', name: 'Boya BY-M1 Mic', category: 'Audio', price: 1899, oldPrice: 2400, stock: 29, rating: 4.4, numReviews: 0, specs: ['Lavalier', '6m Cable'], images: ['/assets/Boya BY-M1 Mic.jpeg'], badge: null, description: 'A clip-on lavalier mic popular with content creators for clean, consistent voice recording.', reviews: [] },
  { _id: 'p10', name: 'Amazfit Bip 5', category: 'Wearables', price: 8999, oldPrice: 10500, stock: 17, rating: 4.2, numReviews: 0, specs: ['1.91" Display', '14-day Battery'], images: ['/assets/Amazfit Bip 5.jpeg'], badge: null, description: 'A large, easy-to-read display and battery life measured in weeks, not days.', reviews: [] },
  { _id: 'p11', name: 'Xiaomi Smart Band 8', category: 'Wearables', price: 4499, oldPrice: null, stock: 63, rating: 4.3, numReviews: 0, specs: ['AMOLED', 'SpO2 Sensor'], images: ['/assets/Xiaomi Smart Band 8.jpeg'], badge: 'Best Seller', description: 'A slim fitness tracker with accurate sleep and heart-rate tracking in a comfortable band.', reviews: [] },
  { _id: 'p12', name: 'Hisense 43" Smart TV', category: 'TVs', price: 32999, oldPrice: 37500, stock: 9, rating: 4.5, numReviews: 0, specs: ['4K UHD', 'Android TV'], images: ['/assets/Hisense 43" Smart TV.jpeg'], badge: null, description: 'Crisp 4K picture with built-in streaming apps, no extra box needed.', reviews: [] },
  { _id: 'p13', name: 'TCL 32" HD TV', category: 'TVs', price: 15999, oldPrice: null, stock: 26, rating: 4.0, numReviews: 0, specs: ['HD Ready', 'HDMI x2'], images: ['/assets/TCL 32" HD TV.jpeg'], badge: null, description: 'A solid budget screen for a bedroom or second room.', reviews: [] },
  { _id: 'p14', name: 'Canon EOS 1500D', category: 'Cameras', price: 54900, oldPrice: 59900, stock: 3, rating: 4.6, numReviews: 0, specs: ['24.1MP', '18-55mm Kit'], images: ['/assets/Canon EOS 1500D.jpeg'], badge: 'Low Stock', description: 'An approachable entry-level DSLR with the image quality to grow into serious photography.', reviews: [] },
  { _id: 'p15', name: 'DJI Osmo Pocket 3', category: 'Cameras', price: 71500, oldPrice: null, stock: 5, rating: 4.7, numReviews: 0, specs: ['4K/120fps', '3-axis Gimbal'], images: ['/assets/DJI Osmo Pocket 3.jpeg'], badge: null, description: 'Gimbal-stabilized 4K video in a pocketable body, built for vloggers and creators.', reviews: [] },
];

const seedAdmin = {
  _id: 'u_admin',
  name: 'Admin',
  email: 'admin@NikTro.com',
  password: 'admin1234',
  role: 'admin',
  phone: '',
  address: '',
  wishlist: [],
};

export { seedProducts, seedAdmin };
