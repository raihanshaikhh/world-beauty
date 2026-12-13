 import jasmineblack from "../assets/products/jasmine_black.png";
 import jasmineolive from "../assets/products/jasminefab_olive.png";
 import koreanblack from "../assets/products/korean_black.png";
 import premiummarvelblack from "../assets/products/premium_marvel_black.png";
  import premiummarvel from "../assets/products/premium_marvel.png";
  import tiktokblack from "../assets/products/tiktok_imp_black.png";

const premiumProducts = [
  {
    id: 101,
    slug: "jasmine-black-abaya",
    name: "jasmine fabric Black Abaya",
    price: "₹680",
    image: jasmineblack,
    description: "An elevated abaya designed with refined detailing.",
    fabric: "Premium Jasmine Fabric",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 102,
    slug: "olive-grace-abaya",
    name: "Olive Grace Abaya",
    price: "₹680",
    image: jasmineolive,
    description: "A sophisticated silhouette with a luxurious finish.",
    fabric: "Premium Jasmine Fabric",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 103,
    slug: "korean-black-abaya",
    name: "Korean Black Abaya",
    price: "₹680",
    image: koreanblack,
    description: "Timeless elegance in a beautifully understated design.",
    fabric: "Premium Korean Fabric",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 104,
    slug: "premium-marvel-black-abaya",
    name: "Premium Marvel Black Abaya",
    price: "₹1400",
    image: premiummarvelblack,
    description: "A statement piece that exudes confidence and grace.",
    fabric: "Premium Marvel Fabric",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 105,
    slug: "premium-marvel-abaya",
    name: "Premium Marvel Abaya",
    price: "₹1400",
    image: premiummarvel,
    description: "A luxurious abaya that combines comfort with style.",
    fabric: "Premium Marvel Fabric",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 106,
    slug: "tiktok-imp-black-abaya",
    name: "TikTok Imp Black Abaya",
    price: "₹1700",
    image: tiktokblack,
    description: "A trendy abaya that captures the essence of modern fashion.",
    fabric: "Premium TikTok Fabric",
    sizes: ["S", "M", "L", "XL"],
  }
];
export default premiumProducts;