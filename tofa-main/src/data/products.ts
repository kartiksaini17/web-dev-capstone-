export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  // Category 01: Threads/Crochet items
  { id: 1, name: "Thread Bracelet", price: 199, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400", category: "Threads/Crochet", description: "Handmade thread bracelet with intricate patterns" },
  { id: 2, name: "Thread Ring", price: 149, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400", category: "Threads/Crochet", description: "Delicate thread ring in vibrant colors" },
  { id: 3, name: "Keychain", price: 99, image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400", category: "Threads/Crochet", description: "Colorful thread keychain" },
  { id: 4, name: "Tote Bag", price: 399, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400", category: "Threads/Crochet", description: "Handcrafted crochet tote bag" },
  { id: 5, name: "Plushie", price: 499, image: "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=400", category: "Threads/Crochet", description: "Adorable crochet plushie" },
  { id: 6, name: "Scarf/Muffler", price: 599, image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400", category: "Threads/Crochet", description: "Cozy crochet scarf" },
  { id: 7, name: "Wall Decor", price: 799, image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400", category: "Threads/Crochet", description: "Beautiful wall hanging decoration" },

  // Category 02: Accessories/Jewelleries
  { id: 8, name: "Jute Jewellery", price: 249, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400", category: "Accessories/Jewellery", description: "Eco-friendly jute jewellery set" },
  { id: 9, name: "Fashion Bracelet", price: 299, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400", category: "Accessories/Jewellery", description: "Trendy handmade bracelet" },
  { id: 10, name: "Designer Ring", price: 199, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400", category: "Accessories/Jewellery", description: "Stylish designer ring" },
  { id: 11, name: "Earrings", price: 349, image: "https://images.unsplash.com/photo-1535556116002-6281ff3e9f59?w=400", category: "Accessories/Jewellery", description: "Elegant beaded earrings" },
  { id: 12, name: "Scrunchies Set", price: 179, image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400", category: "Accessories/Jewellery", description: "Set of colorful scrunchies" },
  { id: 13, name: "Wallet", price: 449, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", category: "Accessories/Jewellery", description: "Handcrafted wallet" },
  { id: 14, name: "Tie", price: 399, image: "https://images.unsplash.com/photo-1589756823695-278bc8382f24?w=400", category: "Accessories/Jewellery", description: "Stylish handmade tie" },
  { id: 15, name: "Bandana/Scarf", price: 249, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400", category: "Accessories/Jewellery", description: "Fashionable bandana" },
  { id: 16, name: "Pendant/Locket", price: 299, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400", category: "Accessories/Jewellery", description: "Beautiful pendant locket" },
  { id: 17, name: "Resin Jewellery", price: 499, image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400", category: "Accessories/Jewellery", description: "Unique resin jewellery piece" },
  { id: 18, name: "Keychain", price: 149, image: "https://images.unsplash.com/photo-1623859006907-9996e2295a6b?w=400", category: "Accessories/Jewellery", description: "Decorative keychain" },
  { id: 19, name: "Mini Mirror", price: 199, image: "https://images.unsplash.com/photo-1583334109993-6f5fc6ba4e89?w=400", category: "Accessories/Jewellery", description: "Compact mini mirror" },
  { id: 20, name: "Goggles", price: 599, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400", category: "Accessories/Jewellery", description: "Stylish sunglasses" },
  { id: 21, name: "Watch", price: 899, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400", category: "Accessories/Jewellery", description: "Designer watch" },

  // Category 03: Customized Items
  { id: 22, name: "Custom T-Shirt", price: 599, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", category: "Customized Items", description: "Personalized printed t-shirt" },
  { id: 23, name: "Custom Mug", price: 349, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400", category: "Customized Items", description: "Personalized ceramic mug" },
  { id: 24, name: "Photo Frame", price: 449, image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400", category: "Customized Items", description: "Custom photo frame" },
  { id: 25, name: "Custom Tote Bag", price: 499, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400", category: "Customized Items", description: "Personalized tote bag" },
  { id: 26, name: "Pillow Cover", price: 399, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400", category: "Customized Items", description: "Custom printed pillow cover" },
  { id: 27, name: "Phone Cover", price: 299, image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400", category: "Customized Items", description: "Personalized phone case" },
  { id: 28, name: "Bookmark", price: 99, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400", category: "Customized Items", description: "Custom bookmark" },
  { id: 29, name: "Custom Keychain", price: 149, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400", category: "Customized Items", description: "Personalized keychain" },
  { id: 30, name: "Diary/Journal", price: 549, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400", category: "Customized Items", description: "Custom diary or journal" },
  { id: 31, name: "Poster", price: 249, image: "https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=400", category: "Customized Items", description: "Personalized poster" },
  { id: 32, name: "Paper Bag", price: 199, image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400", category: "Customized Items", description: "Custom paper bag" },
  { id: 33, name: "Badge", price: 79, image: "https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?w=400", category: "Customized Items", description: "Personalized badge" },

  // Category 04: Mugs/Tumblers
  { id: 34, name: "Plastic Sipper", price: 299, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400", category: "Mugs/Tumblers", description: "BPA-free plastic sipper" },
  { id: 35, name: "Glass Bottle", price: 449, image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400", category: "Mugs/Tumblers", description: "Elegant glass bottle" },
  { id: 36, name: "Steel Tumbler", price: 599, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400", category: "Mugs/Tumbers", description: "Insulated steel tumbler" },
  { id: 37, name: "Ceramic Mug", price: 349, image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=400", category: "Mugs/Tumblers", description: "Handpainted ceramic mug" },
  { id: 38, name: "Steel Mug", price: 399, image: "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=400", category: "Mugs/Tumblers", description: "Durable steel mug" },
  { id: 39, name: "Pottery Mug", price: 449, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400", category: "Mugs/Tumblers", description: "Artisan pottery mug" },

  // Category 05: Crafts
  { id: 40, name: "Gift Diary", price: 449, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400", category: "Crafts", description: "Handbound gift diary" },
  { id: 41, name: "Polaroid Frame", price: 199, image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400", category: "Crafts", description: "DIY polaroid frame" },
  { id: 42, name: "Paper Bouquet", price: 599, image: "https://images.unsplash.com/photo-1563241714-b7ea7885d9a1?w=400", category: "Crafts", description: "Handcrafted paper flowers" },
  { id: 43, name: "Gift Cards", price: 149, image: "https://images.unsplash.com/photo-1582556915308-e4cb6f5c4c32?w=400", category: "Crafts", description: "Handmade greeting cards" },
  { id: 44, name: "Letters/Notes", price: 99, image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400", category: "Crafts", description: "Decorative letters" },
  { id: 45, name: "Mini Canvas", price: 299, image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400", category: "Crafts", description: "Small canvas for art" },
  { id: 46, name: "Stickers", price: 79, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400", category: "Crafts", description: "Custom sticker pack" },
  { id: 47, name: "Paper Frame", price: 199, image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400", category: "Crafts", description: "Decorative paper frame" },

  // Category 06: Decor
  { id: 48, name: "Scented Candle", price: 399, image: "https://images.unsplash.com/photo-1602874801006-27071e92e4e9?w=400", category: "Decor", description: "Handmade scented candle" },
  { id: 49, name: "Mini Plant", price: 299, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400", category: "Decor", description: "Small decorative plant" },
  { id: 50, name: "Decorative Lamp", price: 1299, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400", category: "Decor", description: "Artisan table lamp" },
  { id: 51, name: "Action Figure", price: 599, image: "https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=400", category: "Decor", description: "Mini sculpture figure" },
  { id: 52, name: "Dream Catcher", price: 499, image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400", category: "Decor", description: "Handmade dream catcher" },
  { id: 53, name: "Resin Decor", price: 799, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400", category: "Decor", description: "Unique resin decoration" },
  { id: 54, name: "Flower Pot", price: 349, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400", category: "Decor", description: "Handpainted flower pot" },
];

export const bestSellers = [1, 5, 9, 22, 34, 40];

export const categories = [
  {
    name: "Threads/Crochet",
    description: "Thread bracelets, rings, keychains, tote bags, plushies & more",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
  },
  {
    name: "Accessories/Jewellery",
    description: "Jute jewellery, bracelets, rings, earrings, scrunchies & more",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600",
  },
  {
    name: "Customized Items",
    description: "Personalized tees, mugs, frames, bags, phone covers & more",
    image: "https://images.unsplash.com/photo-1513094776385-30a3223f6420?w=600",
  },
  {
    name: "Mugs/Tumblers",
    description: "Plastic sippers, glass bottles, steel tumblers & ceramic mugs",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
  },
  {
    name: "Crafts",
    description: "Gift diaries, polaroids, paper bouquets, cards & stickers",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600",
  },
  {
    name: "Decor",
    description: "Candles, mini plants, lamps, dream catchers & flower pots",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600",
  },
];
