// Product image: put a URL as the 8th item of a row below, OR paste it in IMAGES by id.
const IMAGES = {
  0: "", // Nexora X1 Headphones
  1: "", // Nexora Fit Pro Watch
  2: "", // Nexora Buds 2
  3: "", // Nexora SoundBar+
  4: "", // Nexora Wireless Charger
  5: "", // Nexora Travel Backpack
  6: "", // Nexora Shades Pro
  7: "", // Nexora Buds 3
  8: "", // Nexora Watch Ultra
  9: "", // Nexora Mini Speaker
  10: "", // Nexora Power Bank 20K
  11: "", // Nexora Duffle Bag
  12: "", // Nexora Studio Pro
  13: "", // Nexora Smart Band
  14: "", // Nexora Party Box
  15: "", // Nexora Fast Cable 3-Pack
  16: "", // Nexora Studio Buds Pro
  17: "", // Nexora Sport Watch
  18: "", // Nexora Boom 360
  19: "", // Nexora MagSafe Case
  20: "", // Nexora City Sling
  21: "", // Nexora Gaming Headset
  22: "", // Nexora Desk Speaker
  23: "", // Nexora Smart Ring
};

// CATS: [name, emoji, imageURL] - put a category image URL as the 3rd item.
export const CATS = [["Headphones", "🎧", "https://i.pinimg.com/736x/a5/a8/2d/a5a82d44f9fdaf25c4daaba1cac1e0fa.jpg"], 
["Smartwatches", "⌚", "https://i.pinimg.com/736x/9d/6e/ea/9d6eeac5cb3590d2329c174efc58b535.jpg"],
 ["Speakers", "🔊", "https://i.pinimg.com/736x/12/0f/15/120f150c08844980afd2068b6a4793f2.jpg"],
  ["Accessories", "🔌", "https://i.pinimg.com/736x/1d/14/36/1d1436a43a714a404907c92982a7c8e7.jpg"],
   ["Lifestyle", "🎒", "https://i.pinimg.com/736x/25/5d/2d/255d2d8de594eb6086a5bbaeecc2fad6.jpg"]];

// P rows: [name, category, price, oldPrice (0 = none), rating, reviews, emoji, imageURL]
export const P = [
  ["Nexora X1 Headphones", "Headphones", 159.99, 199.99, 4.8, 235, "🎧", "https://i.pinimg.com/736x/db/c0/78/dbc078d9d172c3dc1a7464b8225aa039.jpg"],
  ["Nexora Fit Pro Watch", "Smartwatches", 169.99, 199.99, 4.7, 189, "⌚", "https://i.pinimg.com/736x/7a/d1/1a/7ad11ae29394645439277a4b8d4e8d7c.jpg"],
  ["Nexora Buds 2", "Headphones", 89.99, 0, 4.6, 320, "🎵", "https://i.pinimg.com/736x/4d/c1/47/4dc1475c9d1baccec8ea4e7cd76660e0.jpg"],
  ["Nexora SoundBar+", "Speakers", 179.99, 229.99, 4.9, 145, "🔊", "https://i.pinimg.com/1200x/12/0f/15/120f150c08844980afd2068b6a4793f2.jpg"],
  ["Nexora Wireless Charger", "Accessories", 49.99, 0, 4.5, 98, "🔌", "https://i.pinimg.com/736x/da/0a/45/da0a4589dd57374a92aa5ea7953f2db7.jpg"],
  ["Nexora Travel Backpack", "Lifestyle", 129.99, 0, 4.7, 76, "🎒", "https://i.pinimg.com/736x/73/a9/26/73a926c7e5aa323392b47d276cb41630.jpg"],
  ["Nexora Shades Pro", "Lifestyle", 79.99, 0, 4.6, 52, "🕶️", "https://i.pinimg.com/1200x/dd/2c/ba/dd2cba41074a9dd8608790383e3c706d.jpg"],


  ["Nexora Buds 3", "Headphones", 99.99, 0, 4.7, 81, "🎧", "https://i.pinimg.com/736x/06/92/1c/06921cf866d899583866927bf62c2932.jpg"],
  ["Nexora Watch Ultra", "Smartwatches", 249.99, 0, 4.9, 67, "⌚", "https://i.pinimg.com/736x/87/ed/26/87ed26639087a7d70ba27e4381f1e844.jpg"],
  ["Nexora Mini Speaker", "Speakers", 59.99, 0, 4.5, 110, "🔊", "https://i.pinimg.com/1200x/4b/d3/4b/4bd34b88e32a9f08eee01094fa5da360.jpg"],
  ["Nexora Power Bank 20K", "Accessories", 49.99, 69.99, 4.7, 143, "🔋", "https://i.pinimg.com/736x/38/16/b3/3816b31fd4104c964c033847b3ddca9e.jpg"],
  ["Nexora Duffle Bag", "Lifestyle", 89.99, 119.99, 4.6, 58, "🧳", "https://i.pinimg.com/1200x/dd/d2/33/ddd23399648d1fc3a17828b4b33697ed.jpg"],


  ["Nexora Studio Pro", "Headphones", 199.99, 249.99, 4.9, 92, "🎧", "https://i.pinimg.com/736x/13/ee/27/13ee27d5c8ca760bf7d723e9ff2dbf8c.jpg"],
  ["Nexora Smart Band", "Smartwatches", 59.99, 79.99, 4.5, 134, "⌚", "https://i.pinimg.com/736x/99/b2/62/99b26222cc197ac46c7a93ff80592e9c.jpg"],
  ["Nexora Party Box", "Speakers", 219.99, 279.99, 4.8, 63, "🔊", "https://i.pinimg.com/1200x/17/1f/c8/171fc884b0771dfdb3a183e42dd1fb5e.jpg"],
  ["Nexora Fast Cable 3-Pack", "Accessories", 29.99, 0, 4.6, 205, "🔌", "https://i.pinimg.com/736x/58/75/76/587576bf2038811ba338de1a088ff909.jpg"],
  ["Nexora Studio Buds Pro", "Headphones", 129.99, 159.99, 4.7, 167, "🎧", "https://i.pinimg.com/736x/00/b8/16/00b81607e2a612d0156f0c63b6490338.jpg"],
  ["Nexora Sport Watch", "Smartwatches", 119.99, 149.99, 4.5, 170, "⌚", "https://i.pinimg.com/1200x/69/2f/27/692f2792341c33081755432f59a1df2e.jpg"],
  ["Nexora Boom 360", "Speakers", 199.99, 0, 4.8, 64, "🔊", "https://i.pinimg.com/736x/06/73/67/06736755770e116ef95368d786adf8b7.jpg"],
  ["Nexora MagSafe Case", "Accessories", 29.99, 0, 4.4, 230, "📱", "https://i.pinimg.com/1200x/99/90/23/999023fb0d90406356f81762e374c35a.jpg"],
  ["Nexora City Sling", "Lifestyle", 69.99, 89.99, 4.6, 58, "👜", "https://i.pinimg.com/736x/1c/7e/bb/1c7ebb293450db4f1816f42362b972aa.jpg"],
  ["Nexora Gaming Headset", "Headphones", 109.99, 139.99, 4.6, 99, "🎮", "https://i.pinimg.com/736x/a5/a8/2d/a5a82d44f9fdaf25c4daaba1cac1e0fa.jpg"],
  ["Nexora Desk Speaker", "Speakers", 79.99, 0, 4.5, 73, "🔊", "https://i.pinimg.com/1200x/50/4d/5a/504d5a841674b9bee2bbf4f72aacd435.jpg"],
  ["Nexora Smart Ring", "Smartwatches", 199.99, 0, 4.7, 38, "💍", "https://i.pinimg.com/736x/b2/5c/bc/b25cbc46234550ddaf0aba5e39fa5c42.jpg"]
].map((a, i) => ({ id: i, name: a[0], cat: a[1], price: a[2], old: a[3], rate: a[4], rev: a[5], ic: a[6], img: a[7] || IMAGES[i] || "" }));

export const money = n => "$" + n.toFixed(2); export const PAGES = [["home", "Home"], ["shop", "Shop"], ["deals", "Deals"], ["about", "About Us"]];