
// Demo product catalogue: 5 products in each category (20 total).
// Prices, ratings and reviews are sample frontend data.

// PRODUCT IMAGES
const phoneImages = [
  "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&q=85",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=85",
  "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&q=85",
  "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=700&q=85",
  "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&q=85",
];

const laptopImages = [
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=85",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85",
  "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85",
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=700&q=85",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdlTPdnTBarYhk0nzSyn5HYvYhmzfVmA4KFTSJalJGlQ&s=10",
];

const tvImages = [
  "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&q=85",
  "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=700&q=85",
  "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=700&q=85",
  "https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=700&q=85",
  "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=700&q=85",
];

const tabletImages = [
  "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=85",
  "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=700&q=85",
  "https://m.media-amazon.com/images/I/61HTBi5HNQL.jpg",
  "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/xiaomi/494493855/0/vjaK-bkq3x-UnVaQuMot1-XiaomiPad7-494493855-i-1-1200Wx1200H.jpeg",
  "https://p3-ofp.static.pub//fes/cms/2024/04/04/ghwexcwlw4vmt7rs2ntprag1rcp2br805360.png?width=584&height=584",
];

// PRODUCT FORMAT:
// [id, name, brand, price, originalPrice, rating, reviews, badge, imageUrl]

// SMARTPHONES
const phoneData = [
  [
    1, "iPhone 16 Pro", "Apple",
    119900, 129900, 4.8, 1240, "BESTSELLER",
    "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-deserttitanium-select?wid=1200&hei=1200&fmt=png-alpha"
  ],
  [
    2, "Galaxy S25 Ultra", "Samsung",
    109999, 129999, 4.7, 980, "POPULAR",
    "https://images.samsung.com/in/smartphones/galaxy-s25-ultra/images/galaxy-s25-ultra-features-kv.jpg?imbypass=true"
  ],
  [
    9, "iPhone 16", "Apple",
    79900, 89900, 4.8, 920, "POPULAR",
    "https://itechcolombia.co/wp-content/uploads/2024/09/233664-233669-233674-iphone-16-ultramarine.webp"
  ],
  [
    10, "OnePlus 13", "OnePlus",
    69999, 74999, 4.7, 540, "NEW ARRIVAL",
    "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/phones/13/specs/13-white.png"
  ],
  [
    15, "Google Pixel 9 Pro", "Google",
    99999, 109999, 4.8, 610, "POPULAR",
    "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/P9P9PThumbnail_16x9_Opt2_2.width-1300.jpg"
  ],
];

// LAPTOPS
const laptopData = [
  [3, "MacBook Air M4", "Apple", 99900, 109900, 4.9, 850, "NEW ARRIVAL", laptopImages[0]],
  [4, "ASUS Zenbook 14", "ASUS", 84990, 94990, 4.6, 540, "DEAL", laptopImages[1]],
  [32, "MacBook Pro 14 M4", "Apple", 169900, 179900, 4.9, 620, "BESTSELLER", laptopImages[2]],
  [35, "Dell XPS 14", "Dell", 159990, 174990, 4.7, 320, "PREMIUM", laptopImages[3]],
  [42, "Lenovo LOQ 15", "Lenovo", 79990, 89990, 4.6, 560, "GAMING", laptopImages[4]],
];

// TELEVISIONS
const tvData = [
  [5, "LG OLED C4 55", "LG", 139990, 159990, 4.9, 420, "BESTSELLER", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7BdZziyYtyeBvZGN1pJR5tin2yJ5jnq56qWSDeuKzlg&s=10"],
  [6, "Samsung Crystal UHD 4K 55", "Samsung", 44990, 54990, 4.5, 420, "DEAL", tvImages[1]],
  [55, "Samsung Neo QLED 65", "Samsung", 149990, 169990, 4.9, 360, "PREMIUM", tvImages[2]],
  [61, "Sony Bravia 3 55", "Sony", 69990, 79990, 4.6, 280, "POPULAR", tvImages[3]],
  [64, "TCL C655 QLED 55", "TCL", 44990, 52990, 4.5, 350, "DEAL", tvImages[4]],
];

// TABLETS
const tabletData = [
  [7, "iPad Air", "Apple", 59900, 64900, 4.8, 760, "BESTSELLER", tabletImages[0]],
  [8, "Galaxy Tab S10", "Samsung", 52999, 59999, 4.6, 390, "NEW ARRIVAL", tabletImages[1]],
  [86, "OnePlus Pad Go 2", "OnePlus", 39999, 44999, 4.7, 230, "NEW ARRIVAL", tabletImages[2]],
  [88, "Xiaomi Pad 7", "Xiaomi", 27999, 31999, 4.5, 210, "NEW ARRIVAL", tabletImages[3]],
  [90, "Lenovo Tab P12", "Lenovo", 29999, 34999, 4.5, 180, "POPULAR", tabletImages[4]],
];

// CREATE PRODUCTS
function createProducts(data, category, fallbackImages) {
  return data.map((item, index) => {
    const [
      id,
      name,
      brand,
      price,
      originalPrice,
      rating,
      reviews,
      badge,
      imageUrl,
    ] = item;

    return {
      id,
      name,
      brand,
      category,
      price,
      originalPrice,
      rating,
      reviews,
      badge,
      image: imageUrl || fallbackImages[index % fallbackImages.length],
      description: `${name} by ${brand}. Explore its design, features and performance in our ${category.toLowerCase()} collection.`,
    };
  });
}

// FINAL PRODUCT LIST
export const products = [
  ...createProducts(phoneData, "Smartphones", phoneImages),
  ...createProducts(laptopData, "Laptops", laptopImages),
  ...createProducts(tvData, "Televisions", tvImages),
  ...createProducts(tabletData, "Tablets", tabletImages),
];

// PRICE FORMATTER
export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
