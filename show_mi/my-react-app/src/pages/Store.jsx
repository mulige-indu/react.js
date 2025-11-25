import { ShieldCheck, Truck, Wrench, Globe } from "lucide-react";

let Store = () => {

    const navItems = [
        { name: "Phone",img:"https://i03.appmifile.com/586_operator_in/27/05/2025/5381642f8863692241876d9a10b76a88.png?thumb=1&w=220&f=webp&q=85" },
        { name: "Smart TV",img:"https://i03.appmifile.com/61_item_in/26/06/2025/9853cb17738f02e33b29bd6b7d13cd67.png?thumb=1&w=400&f=webp&q=85" },
        { name: "Tablet",img:"https://i03.appmifile.com/511_operator_in/27/05/2025/dfa93b41670758e1d361df0ad6789d4f.png?thumb=1&w=220&f=webp&q=85" },
        { name: "Smartwatch",img:"https://i03.appmifile.com/216_item_in/21/04/2025/1dbf2ade6022a7d3a20077f08d24d9e1.png?thumb=1&w=200&q=85" },
        { name: "Buds & Speaker",img:"https://i03.appmifile.com/592_operator_in/27/05/2025/934d7cc3d66468b3ae0651b0fc36ed0d.png?thumb=1&w=220&f=webp&q=85" },
        { name: "Phone Accessories" ,img:"https://i03.appmifile.com/293_operator_in/27/05/2025/3954521265e1c90290e85102c6e7ca40.png?thumb=1&w=220&f=webp&q=85"},
        { name: "Bundles",img:"https://i03.appmifile.com/154_operator_in/27/05/2025/44a2a071d52180de76368085d6659bb0.png?thumb=1&w=220&f=webp&q=85" },
        { name: "Xiaomi Rewards Club",img:"https://i03.appmifile.com/325_operator_in/27/05/2025/1382c5f584a6e993b55ebe182217bbf5.png?thumb=1&w=220&f=webp&q=85" },
    ];

    const offerings = [
        {
            title: "Exclusive Bundles",
            image: "https://i02.appmifile.com/38_operatorx_operatorx_xm/27/11/2024/f7184560e02644c9c4cf5d23b0618c6c.png?thumb=1&f=webp&q=85", 
        },
        {
            title: "Special Rewards",
            image: "https://i03.appmifile.com/823_operator_in/16/06/2025/e5ae94971baf9c77036f348a6afea1e3.jpg?thumb=1&f=webp&q=85",
        },
        {
            title: "Get the Xiaomi Store App",
            image: "https://i02.appmifile.com/500_operatorx_operatorx_xm/27/11/2024/9ea7b5fd29f11b0100e9a0b6d3eeebe8.png?thumb=1&q=85",
        },
    ];

    const products = [
        {
            title: "Xiaomi Smart QLED TV F Pro 55 2025",
            subtitle: "The Quantum Magic 4K QLED Display",
            image: "https://i03.appmifile.com/134_item_in/03/07/2025/7f55bbd251990520a8d6d01e75736b0d.png?thumb=1&h=2880&f=webp&q=85",
            price: "₹37,999",
            oldPrice: "₹69,999",
            isBig: true,
        },
        {
            title: "Xiaomi Smart QLED TV G 32 2025",
            subtitle: "QLED Display",
            image: "https://i03.appmifile.com/61_item_in/26/06/2025/9853cb17738f02e33b29bd6b7d13cd67.png?thumb=1",
            price: "₹13,999",
            oldPrice: "₹26,999",
        },
        {
            title: "Xiaomi Smart 4K TV F 43 2025",
            subtitle: "Fantastic 4K",
            image: "https://i03.appmifile.com/71_item_in/23/06/2025/42b6a1bd3667c00ae4e888a71717e9ff.png?thumb=1&w=400&f=webp&q=85",
            price: "₹24,999",
            oldPrice: "₹42,999",
        },
        {
            title: "Redmi Pad",
            subtitle: "Built For More",
            image: "https://i03.appmifile.com/640_item_in/02/07/2025/4017127087b2afe0cb4134901c4bd11f.png?thumb=1&w=240&f=webp&q=85",
            price: "₹13,999",
            oldPrice: "₹22,999",
        },
    ];
const tabs = ["Recommend", "Xiaomi Phones", "Redmi Phones", "Phone Accessories"];

const products1 = [
  {
    name: "Xiaomi 15",
    image: "https://i03.appmifile.com/29_item_in/06/01/2025/95acf558eae2c8a52b1cd7d79207f3b7.png?thumb=1&w=200&q=85",
    price: "₹64,999",
    oldPrice: "₹79,999",
    badges: ["Save ₹15,000", "Exchange Bonus"],
  },
  {
    name: "Redmi Note 14 Pro+ 5G",
    image: "https://i03.appmifile.com/60_item_in/11/07/2024/ce940cd17384789d29ef4259f88b69ae.jpg?thumb=1&w=200&q=85",
    price: "From ₹27,999",
    oldPrice: "₹34,999",
    badges: ["Save ₹7,000"],
  },
  {
    name: "Redmi Note 14 Pro 5G",
    image: "https://i03.appmifile.com/154_item_in/11/04/2025/50f7e9d6090496422a43f1c5647f2e9c.png?thumb=1&w=200&q=85",
    price: "From ₹22,999",
    oldPrice: "₹28,999",
    badges: ["Save ₹6,000"],
  },
  {
    name: "Redmi Note 14 5G",
    image: "https://i03.appmifile.com/468_item_in/15/04/2025/8283866e709e6d7e71a41c491837caa5.png?thumb=1&w=200&q=85",
    price: "From ₹16,999",
    oldPrice: "₹21,999",
    badges: ["Save ₹5,000"],
  },
  {
    name: "Xiaomi 15 Ultra",
    image: "https://i03.appmifile.com/266_item_in/17/04/2025/2c4653d747e6240e77b8fc58d563276d.jpg?thumb=1&w=200&q=85",
    price: "₹1,09,999",
    oldPrice: "",
    badges: ["Exchange Bonus"],
  },
  {
    name: "Redmi 14C 5G",
    image: "https://i03.appmifile.com/329_item_in/11/04/2025/2a9e8ffe9a3772b764bc3b9cb4e83576.png?thumb=1&w=200&q=85",
    price: "From ₹9,499",
    oldPrice: "₹12,999",
    badges: ["Save ₹3,500"],
  },
  {
    name: "All Products",
    image: "https://i03.appmifile.com/343_item_in/21/01/2025/57963bb57ad1a92735070525f0350b85.png?thumb=1&w=200&q=85",
    price: "",
    oldPrice: "",
    badges: [],
  },
];

const tabs1 = ["Recommend", "Redmi Pad", "Tablet Accessories"];

const tablets = [
  {
    name: "Xiaomi Pad 7",
    subtitle: "Snapdragon 7+ Gen3",
    image: "https://i03.appmifile.com/73_item_in/20/09/2024/dc37ef4d28b9a4afe4c870f3860024fc.png?thumb=1&w=200&q=85",
    price: "From ₹27,999",
    oldPrice: "₹34,999",
    badges: ["Save ₹7000"],
  },
  {
    name: "Redmi Pad Pro 5G",
    subtitle: "",
    image: "https://i03.appmifile.com/65_item_in/30/04/2025/0cd4401c29f791ceaf356871344d265b.jpg?thumb=1&w=200&q=85",
    price: "From ₹24,999",
    oldPrice: "₹27,999",
    badges: ["Save ₹3000"],
  },
  {
    name: "Redmi Pad SE",
    subtitle: "11'' FHD+ eye-care display",
    image: "https://i03.appmifile.com/793_item_in/20/09/2024/a96353b8bee875ee28bf585762ac2479.png?thumb=1&w=200&q=85",
    price: "From ₹11,999",
    oldPrice: "₹14,999",
    badges: ["Save ₹3000"],
  },
  {
    name: "Redmi Pad SE 4G",
    subtitle: "",
    image: "https://i03.appmifile.com/953_item_in/16/06/2025/b90889ab567040b1cfba15a97c54360c.jpg?thumb=1&w=200&q=85",
    price: "From ₹9,999",
    oldPrice: "₹15,999",
    badges: ["Save ₹6000"],
  },
  {
    name: "Redmi Pad 2 Wifi + Cellular",
    subtitle: "",
    image: "https://i03.appmifile.com/826_item_in/20/09/2024/377a210d58d4034e4d5a49d37f51355a.png?thumb=1&w=200&q=85",
    price: "From ₹15,999",
    oldPrice: "₹19,999",
    badges: ["New", "Save ₹4000"],
  },
  {
    name: "Xiaomi Focus Pen",
    subtitle: "",
    image: "https://i03.appmifile.com/720_item_in/30/04/2025/eb75ab41d15aec25802406a63c1865b7.jpg?thumb=1&w=200&q=85",
    price: "₹5,999",
    oldPrice: "₹8,999",
    badges: ["Save ₹3000"],
  },
  {
    name: "All Products",
    subtitle: "",
    image: "https://i03.appmifile.com/616_item_in/16/06/2025/c49cc08b3714d5cbaea165dca1344769.jpg?thumb=1&w=400&f=webp&q=85",
    price: "",
    oldPrice: "",
    badges: [],
  },
];

const tabs2 = ["Recommend", "TV", "Smart Home"];

const tvItems = [
  {
    name: "Xiaomi Smart Fire TV 32 (80 cm) 2025",
    subtitle: "",
    image: "https://i03.appmifile.com/55_item_in/26/06/2025/91280d84baa76263ae59a6e560facc52.png?thumb=1&w=400&f=webp&q=85",
    price: "₹12,999",
    oldPrice: "₹24,999",
    badges: ["New", "Save ₹12,000"],
  },
  {
    name: "Xiaomi QLED TV X Pro Series 2025 Edition",
    subtitle: "",
    image: "https://i03.appmifile.com/61_item_in/26/06/2025/9853cb17738f02e33b29bd6b7d13cd67.png?thumb=1&w=400&f=webp&q=85",
    price: "₹31,999",
    oldPrice: "₹49,999",
    badges: ["Save ₹18,000"],
  },
  {
    name: "Xiaomi Smart TV FX Pro QLED Series 55 (138 cm)",
    subtitle: "",
    image: "https://i03.appmifile.com/71_item_in/23/06/2025/42b6a1bd3667c00ae4e888a71717e9ff.png?thumb=1&w=240&f=webp&q=85",
    price: "₹39,999",
    oldPrice: "₹69,999",
    badges: ["New", "Save ₹30,000"],
  },
  {
    name: "Xiaomi Smart TV FX Pro QLED Series 43 (108 cm)",
    subtitle: "",
    image: "https://i03.appmifile.com/640_item_in/02/07/2025/4017127087b2afe0cb4134901c4bd11f.png?thumb=1&w=240&f=webp&q=85",
    price: "₹27,999",
    oldPrice: "₹49,999",
    badges: ["New", "Save ₹22,000"],
  },
  {
    name: "Xiaomi Smart QLED TV F Pro 55 2025",
    subtitle: "",
    image: "https://i03.appmifile.com/55_item_in/26/06/2025/91280d84baa76263ae59a6e560facc52.png?thumb=1&w=240&f=webp&q=85",
    price: "₹37,999",
    oldPrice: "₹69,999",
    badges: ["New", "Save ₹32,000"],
  },
  {
    name: "Xiaomi 4K LED TV LD FX Series 55 (138 cm)",
    subtitle: "",
    image: "https://i03.appmifile.com/628_item_in/02/07/2025/a53f79aee77089a98e45438f39dcb86f.png?thumb=1&w=240&f=webp&q=85",
    price: "₹35,999",
    oldPrice: "₹54,999",
    badges: ["Save ₹19,000"],
  },
  {
    name: "All Products",
    subtitle: "",
    image: "https://i03.appmifile.com/11_operator_in/27/05/2025/bd96981e1a6232de39d0d0121d691741.png?thumb=1&w=220&f=webp&q=85",
    price: "",
    oldPrice: "",
    badges: [],
  },
];

const tabs3 = ["Recommend", "Smartwatch", "Audio", "Lifestyle"];

const products2 = [
  {
    name: "Redmi Buds 6",
    image: "https://i03.appmifile.com/279_item_in/04/07/2024/cbd9f7eaddb57b2be09727b8674720f9.png?thumb=1&w=200&q=85",
    price: "₹2,999",
    oldPrice: "₹4,999",
    badges: ["Save ₹2,000"],
  },
  {
    name: "Redmi Watch Move",
    image: "https://i03.appmifile.com/54_item_in/21/04/2025/756a8b36570f89e71f292b9647d4c42c.png?thumb=1&w=200&q=85",
    price: "₹1,999",
    oldPrice: "₹3,999",
    badges: ["Save ₹2,000"],
  },
  {
    name: "Redmi Watch 5 Lite",
    image: "https://i03.appmifile.com/672_item_in/27/08/2024/95145e9498f9e7009dcd6b8e1a78e3fb.png?thumb=1&w=200&q=85",
    price: "₹3,499",
    oldPrice: "₹6,999",
    badges: ["Save ₹3,500"],
  },
  {
    name: "Xiaomi Type-C Earphones",
    image: "https://i03.appmifile.com/860_item_in/29/10/2024/c9d7203200c82f5f229205d27e31114b.png?thumb=1&w=200&q=85",
    price: "₹599",
    oldPrice: "₹999",
    badges: ["Save ₹400"],
  },
  {
    name: "Redmi Buds 5C",
    image: "https://i03.appmifile.com/950_item_in/18/07/2024/8947fd143078b3252308e8041b63390b.png?thumb=1&w=200&q=85",
    price: "₹1,799",
    oldPrice: "₹4,999",
    badges: ["Save ₹3,200"],
  },
  {
    name: "Redmi Watch 5 Active & Watch 5 Lite Strap",
    image: "https://i03.appmifile.com/706_item_in/24/09/2024/9b1c0a7d6be9eaf7bea0e49784da2d11.png?thumb=1&w=200&q=85",
    price: "₹499",
    oldPrice: "₹999",
    badges: ["Save ₹500"],
  },
  {
    name: "All Products",
    image: "https://i03.appmifile.com/447_item_in/21/04/2025/d3d9479fd433f31884774ca9f1c70cad.png?thumb=1&w=200&q=85",
    price: "",
    oldPrice: "",
    badges: [],
  },
];

const products3 = [
  {
    name: "Redmi Note 14 Pro 5G",
    image: "https://i03.appmifile.com/329_item_in/11/04/2025/2a9e8ffe9a3772b764bc3b9cb4e83576.png?thumb=1&w=200&q=85",
    price: "₹22,999",
    oldPrice: "₹28,999",
    badges: ["20% off", "Exchange Bonus"],
  },
  {
    name: "Xiaomi Pad 7",
    image: "https://i03.appmifile.com/65_item_in/30/04/2025/0cd4401c29f791ceaf356871344d265b.jpg?thumb=1&w=200&q=85",
    price: "₹27,999",
    oldPrice: "₹34,999",
    badges: ["20% off"],
  },
  {
    name: "Redmi A4 5G",
    image: "https://i03.appmifile.com/738_item_in/21/01/2025/d8f5a301a8af8c815d4889b5cd9171f8.png?thumb=1&w=800&f=webp&q=85",
    price: "₹8,499",
    oldPrice: "₹10,999",
    badges: ["22% off"],
  },
  {
    name: "Redmi Watch Move",
    image: "https://i03.appmifile.com/672_item_in/27/08/2024/95145e9498f9e7009dcd6b8e1a78e3fb.png?thumb=1&w=800&f=webp&q=85",
    price: "₹1,999",
    oldPrice: "₹3,999",
    badges: ["50% off"],
  },
  {
    name: "Redmi Note 14 Pro+ 5G",
    image: "https://i03.appmifile.com/563_item_in/21/01/2025/7cdc8fb1f218454c14392e1f767e4b16.png?thumb=1&w=560&f=webp&q=85",
    price: "₹27,999",
    oldPrice: "₹34,999",
    badges: ["20% off"],
  },
  {
    name: "Redmi Pad 2",
    image: "https://i03.appmifile.com/953_item_in/16/06/2025/b90889ab567040b1cfba15a97c54360c.jpg?thumb=1&w=560&f=webp&q=85",
    price: "₹13,999",
    oldPrice: "₹16,999",
    badges: ["New", "17% off"],
  },
  {
    name: "Redmi 14C 5G",
    image: "https://i03.appmifile.com/783_item_in/17/03/2025/d8ecae0f2ed29d943d83c44afac14873.png?thumb=1&w=560&f=webp&q=85",
    price: "₹9,499",
    oldPrice: "₹12,999",
    badges: ["26% off"],
  },
  {
    name: "Redmi Pad 2 Wifi + Cellular",
    image: "https://i03.appmifile.com/720_item_in/30/04/2025/eb75ab41d15aec25802406a63c1865b7.jpg?thumb=1&w=560&f=webp&q=85",
    price: "₹15,999",
    oldPrice: "₹19,999",
    badges: ["New", "20% off"],
  },
];

const deals = [
  {
    name: "Redmi Pad 2",
    price: "₹13,999",
    oldPrice: "₹16,999",
    discount: "17% off",
    image: "https://i03.appmifile.com/953_item_in/16/06/2025/b90889ab567040b1cfba15a97c54360c.jpg?thumb=1&w=280&q=85",
    isNew: true,
  },
  {
    name: "Redmi 14C 5G",
    price: "₹9,499",
    oldPrice: "₹12,999",
    discount: "26% off",
    image: "https://i03.appmifile.com/29_item_in/06/01/2025/95acf558eae2c8a52b1cd7d79207f3b7.png?thumb=1&w=400&f=webp&q=85",
  },
  {
    name: "Redmi Pad 2 Wifi + Cellular",
    price: "₹15,999",
    oldPrice: "₹19,999",
    discount: "20% off",
    image: "https://i03.appmifile.com/720_item_in/30/04/2025/eb75ab41d15aec25802406a63c1865b7.jpg?thumb=1&w=400&f=webp&q=85",
    isNew: true,
  },
  {
    name: "Redmi Note 14 5G",
    price: "₹16,999",
    oldPrice: "₹21,999",
    discount: "22% off",
    image: "https://i03.appmifile.com/329_item_in/11/04/2025/2a9e8ffe9a3772b764bc3b9cb4e83576.png?thumb=1&w=400&f=webp&q=85",
  },
  {
    name: "Redmi Watch 5 Lite",
    price: "₹3,499",
    oldPrice: "₹6,999",
    discount: "50% off",
    image: "https://i03.appmifile.com/216_item_in/21/04/2025/1dbf2ade6022a7d3a20077f08d24d9e1.png?thumb=1&w=400&f=webp&q=85",
  },
  {
    name: "Xiaomi Smart Fire TV 32",
    price: "₹12,999",
    oldPrice: "₹24,999",
    discount: "48% off",
    image: "https://i03.appmifile.com/71_item_in/23/06/2025/42b6a1bd3667c00ae4e888a71717e9ff.png?thumb=1&w=400&f=webp&q=85",
    isNew: true,
  },
  {
    name: "Xiaomi Type-C Earphones",
    price: "₹599",
    oldPrice: "₹999",
    discount: "40% off",
    image: "https://i03.appmifile.com/860_item_in/29/10/2024/c9d7203200c82f5f229205d27e31114b.png?thumb=1&w=400&f=webp&q=85",
  },
  {
    name: "Xiaomi Smart QLED TV F Pro 55",
    price: "₹37,999",
    oldPrice: "₹69,999",
    discount: "45% off",
    image: "https://i03.appmifile.com/518_item_in/10/04/2025/ed9c8b21efd0daa68823bcc50d16ca1c.png?thumb=1&w=400&f=webp&q=85",
    isNew: true,
  },
  {
    name: "Redmi Buds 5A",
    price: "₹1,299",
    oldPrice: "₹2,999",
    discount: "56% off",
    image: "https://i03.appmifile.com/619_item_in/04/07/2024/aa22d4b98c26bff1a1a5031792c120e5.png?thumb=1&w=400&f=webp&q=85",
  },
  {
    name: "Redmi 13 5G",
    price: "₹12,499",
    oldPrice: "₹17,999",
    discount: "30% off",
    image: "https://i03.appmifile.com/60_item_in/11/07/2024/ce940cd17384789d29ef4259f88b69ae.jpg?thumb=1&w=400&f=webp&q=85",
  },
  {
    name: "Redmi Buds 5C",
    price: "₹1,799",
    oldPrice: "₹4,999",
    discount: "64% off",
    image: "https://i03.appmifile.com/158_item_in/18/07/2024/4a56bd7594daf13225563a8a550d12c2.jpg?thumb=1&w=400&f=webp&q=85",
  },
];

  const items = [
    { icon: <ShieldCheck size={24} />, text: "Official website" },
    { icon: <Truck size={24} />, text: "Delivery in 2–5 days" },
    { icon: <Wrench size={24} />, text: "Xiaomi Official Warranty Service" },
    { icon: <Globe size={24} />, text: "Full Service (Phone/Chat/Email/FAQ)" },
  ];

  const footerLinks = [
    {
      title: "Support",
      links: [
        "Online Help",
        "Customer Service",
        "Shipping FAQ",
        "Warranty",
        "Xiaomi Exchange",
        "User Guide",
        "Laptop Drivers",
        "Mi Screen Protect",
        "Mi Extended Warranty",
        "Mi Complete Protect",
        "Certification",
        "Service Centre",
        "Xiaomi Easy Finance",
        "Xiaomi Spotify India",
      ],
    },
    {
      title: "Shop and Learn",
      links: [
        "Xiaomi Phones",
        "Redmi Phones",
        "TVs",
        "Laptops and Tablets",
        "Audio",
        "Lifestyle",
        "Smart Home",
      ],
    },
    {
      title: "Retail Store",
      links: ["Mi Home", "Mi Authorized Store", "Mi Store Franchise"],
    },
    {
      title: "About Us",
      links: [
        "Xiaomi",
        "Privacy Policy",
        "User Agreement",
        "Integrity & Compliance",
        "CSR and Disclosures",
        "E-Waste Management",
        "In The Press",
        "Trust Center",
        "Culture",
        "Smartphone Quality",
        "TV Quality",
        "Service Quality",
        "Xiaomi HyperOS",
        "Join Our Team",
      ],
    },
  ];


    return <>
        <div>
            <div className="relative w-full h-[500px] overflow-hidden">
                <img
                    src="https://i03.appmifile.com/811_operator_in/16/06/2025/d461bd5f9a5f611f602d929b7b78740d.jpg?thumb=1&w=5120&f=webp&q=85"
                    alt="Hero"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col justify-center items-start px-10 text-white  bg-opacity-40">
                    <h2 className="text-4xl font-bold mb-2">Redmi Note 14 Pro+</h2>
                    <p className="text-lg mb-4">Iconic shots, AI crafted</p>
                    <button className="bg-orange-500 px-5 py-2 rounded hover:bg-orange-600">Learn more</button>
                </div>
            </div>
        </div>
        {/* /////////////////////////////////////// */}

        {/* Category Icons */}
        <div className="flex overflow-x-auto px-4 py-4 gap-6 bg-gray-50  justify-evenly">
            {navItems.map((item, index) => (
                <div key={index} className="flex flex-col items-center text-sm min-w-[80px]">
                    <div className="w-20 h-20  rounded-full mb-2 " >
                        <img src={item.img} alt="" />
                    </div>
                    <span className="text-center">{item.name}</span>
                </div>
            ))}
        </div>

        {/* Offerings Section */}
        <section className="px-6 py-8">
            <h2 className="text-2xl font-bold mb-4">Xiaomi Exclusive Offerings</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {offerings.map((offer, index) => (
                    <div key={index} className=" rounded-lg overflow-hidden shadow-sm">
                        <img src={offer.image} alt={offer.title} className="w-full h-48 " />
                        <div className="p-4 text-center font-medium">{offer.title}</div>
                    </div>
                ))}
            </div>
        </section>

        {/* ////////////////////// */}

        <div className="px-6 py-8 bg-white">
            <h2 className="text-2xl font-bold mb-4">New Launches &gt;</h2>

            <div className="flex gap-4 overflow-x-auto pb-2">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className={`flex-shrink-0 rounded-xl  shadow-sm p-4 ${product.isBig ? "w-[350px]" : "w-[250px]"
                            }`}
                    >
                        <div className="text-orange-500 text-sm font-medium mb-1">New</div>
                        <div className="font-semibold text-lg leading-tight">{product.title}</div>
                        <div className="text-gray-500 text-sm mb-2">{product.subtitle}</div>

                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-40 object-contain my-2"
                        />

                        <div className="flex gap-2 items-center font-semibold">
                            <span className="text-lg">{product.price}</span>
                            <span className="text-sm text-gray-400 line-through">
                                {product.oldPrice}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* ////////////////////////////////// */}

        <div className="bg-gray-100 px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">Phones</h2>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 text-sm">
        {tabs.map((tab, idx) => (
          <div
            key={idx}
            className={`cursor-pointer pb-2 ${
              idx === 0
                ? "border-b-2 border-orange-500 text-orange-500 font-semibold"
                : "text-gray-600"
            }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products1.map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow hover:shadow-md">
            <div className="mb-2 space-x-2">
              {item.badges.map((badge, i) => (
                <span
                  key={i}
                  className="bg-yellow-100 text-yellow-600 text-xs font-medium px-2 py-0.5 rounded"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="font-semibold text-md mb-1">{item.name}</div>
            {item.price && (
              <div className="text-lg font-bold text-black mb-2">{item.price}</div>
            )}
            {item.oldPrice && (
              <div className="text-sm text-gray-400 line-through">{item.oldPrice}</div>
            )}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-contain mt-2"
            />
          </div>
        ))}
      </div>
    </div>
    {/* //////////////////// */}

    <div className="bg-gray-100 px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">Tablets</h2>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 text-sm">
        {tabs1.map((tab, idx) => (
          <div
            key={idx}
            className={`cursor-pointer pb-2 ${
              idx === 0
                ? "border-b-2 border-orange-500 text-orange-500 font-semibold"
                : "text-gray-600"
            }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tablets.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="mb-2 space-x-2 flex flex-wrap">
              {item.badges.map((badge, i) => (
                <span
                  key={i}
                  className={`${
                    badge === "New"
                      ? "bg-orange-100 text-orange-500"
                      : "bg-yellow-100 text-yellow-600"
                  } text-xs font-medium px-2 py-0.5 rounded`}
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="font-semibold text-md">{item.name}</div>
            {item.subtitle && (
              <div className="text-gray-500 text-sm mb-1">{item.subtitle}</div>
            )}
            {item.price && (
              <div className="text-lg font-bold text-black">{item.price}</div>
            )}
            {item.oldPrice && (
              <div className="text-sm text-gray-400 line-through mb-2">
                {item.oldPrice}
              </div>
            )}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-contain mt-2"
            />
          </div>
        ))}
      </div>
    </div>

    {/* ///////////////////// */}

    <div className="bg-gray-100 px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">TV & Smart Home</h2>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 text-sm">
        {tabs2.map((tab, idx) => (
          <div
            key={idx}
            className={`cursor-pointer pb-2 ${
              idx === 0
                ? "border-b-2 border-orange-500 text-orange-500 font-semibold"
                : "text-gray-600"
            }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tvItems.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="mb-2 space-x-2 flex flex-wrap">
              {item.badges.map((badge, i) => (
                <span
                  key={i}
                  className={`${
                    badge === "New"
                      ? "bg-orange-100 text-orange-500"
                      : "bg-yellow-100 text-yellow-600"
                  } text-xs font-medium px-2 py-0.5 rounded`}
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="font-semibold text-md">{item.name}</div>
            {item.price && (
              <div className="text-lg font-bold text-black">{item.price}</div>
            )}
            {item.oldPrice && (
              <div className="text-sm text-gray-400 line-through mb-2">
                {item.oldPrice}
              </div>
            )}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-contain mt-2"
            />
          </div>
        ))}
      </div>
    </div>
    {/* ////////////////////////////////// */}

    <div className="bg-gray-100 px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">Smart Watch & Audio</h2>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 text-sm">
        {tabs3.map((tab, idx) => (
          <div
            key={idx}
            className={`cursor-pointer pb-2 ${
              idx === 0
                ? "border-b-2 border-orange-500 text-orange-500 font-semibold"
                : "text-gray-600"
            }`}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products2.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="mb-2 space-x-2 flex flex-wrap">
              {item.badges.map((badge, i) => (
                <span
                  key={i}
                  className="bg-yellow-100 text-yellow-600 text-xs font-medium px-2 py-0.5 rounded"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="font-semibold text-md">{item.name}</div>
            {item.price && (
              <div className="text-lg font-bold text-black">{item.price}</div>
            )}
            {item.oldPrice && (
              <div className="text-sm text-gray-400 line-through mb-2">
                {item.oldPrice}
              </div>
            )}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-contain mt-2"
            />
          </div>
        ))}
      </div>
    </div>

    {/* //////////////////////////////////// */}

     <div className="bg-gray-50 px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">More recommendations</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products3.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <div className="space-x-2 mb-2 flex flex-wrap">
              {item.badges.map((badge, i) => (
                <span
                  key={i}
                  className="bg-yellow-100 text-yellow-600 text-xs font-medium px-2 py-0.5 rounded"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="font-semibold text-md">{item.name}</div>
            <div className="text-sm text-gray-500 mt-1">From</div>
            <div className="text-lg font-bold">{item.price}</div>
            <div className="text-sm text-gray-400 line-through">
              {item.oldPrice}
            </div>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-contain mt-3"
            />
          </div>
        ))}
      </div>
    </div>

    {/* /////////////////////// */}

    <div className="bg-gray-50 px-6 py-10">
      <h2 className="text-2xl font-bold mb-4">🔥 Smart Deals</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {deals.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="flex flex-wrap gap-1 mb-2">
              {item.isNew && (
                <span className="bg-orange-100 text-orange-600 text-xs px-2 py-0.5 rounded">
                  New
                </span>
              )}
              <span className="bg-yellow-100 text-yellow-600 text-xs px-2 py-0.5 rounded">
                {item.discount}
              </span>
            </div>
            <div className="font-medium">{item.name}</div>
            <div className="text-sm text-gray-500">From</div>
            <div className="text-lg font-bold">{item.price}</div>
            <div className="text-sm text-gray-400 line-through">
              {item.oldPrice}
            </div>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-contain mt-2"
            />
          </div>
        ))}
      </div>
    </div>
    {/* //////////////////////////// */}
    <div className="bg-white py-10 px-4">
      <h2 className="text-2xl font-semibold text-center mb-8">
        Why Shop on mi.com
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-6xl mx-auto">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-2 text-gray-700"
          >
            <div className="text-orange-500">{item.icon}</div>
            <div>{item.text}</div>
          </div>
        ))}
      </div>
    </div>

    {/* //////////////////// */}

    <div className="bg-gray-100 py-10 px-4 text-center">
      <h2 className="text-xl font-bold mb-2">To subscribe to our newsletters</h2>
      <p className="text-gray-600 mb-6">
        Subscribe to get the latest news and exclusive offers
      </p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-2">
        <input
          type="email"
          placeholder="Enter Email Address"
          className="w-full md:w-96 px-4 py-2 rounded-md border border-gray-300 focus:outline-none"
        />
        <button className="bg-gray-800 text-white px-6 py-2 rounded-md hover:bg-gray-700 transition">
          Subscribe
        </button>
      </div>
      <div className="mt-4">
        <input type="checkbox" className="mr-2" />
        <label className="text-sm text-gray-600">
          I have read and agree to Xiaomi's{" "}
          <a href="#" className="text-blue-500 underline">
            Privacy Policy
          </a>
        </label>
      </div>
    </div>

    {/* /////////////////////// */}

     <footer className="bg-black text-white px-4 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 text-sm">
        {footerLinks.map((section, i) => (
          <div key={i}>
            <h3 className="font-bold mb-2">{section.title}</h3>
            <ul className="space-y-1 text-gray-400">
              {section.links.map((link, j) => (
                <li key={j} className="hover:text-white cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Follow Section */}
        <div>
          <h3 className="font-bold mb-2">Follow Mi</h3>
          <div className="flex gap-3 mb-4">
            <span>📘</span>
            <span>🐦</span>
            <span>📷</span>
          </div>
          <h3 className="font-bold mb-2">Let’s stay in touch</h3>
          <div className="flex border border-gray-600 rounded-md overflow-hidden mb-4">
            <input
              type="email"
              placeholder="Enter email address"
              className="bg-black px-3 py-2 text-sm w-full outline-none"
            />
            <button className="bg-gray-800 px-4">→</button>
          </div>
          <div className="border border-gray-600 rounded-md p-3 text-sm">
            <p className="mb-2">📱 Get mi store app</p>
            <p className="text-gray-400">Scan for better shopping</p>
            <button className="mt-2 bg-gray-800 px-4 py-1 rounded">
              📥 Google Play
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-10">
        <p>Copyright © 2010 - 2025 Xiaomi. All Rights Reserved</p>
        <p>Sitemap · India / English 🌐</p>
      </div>
    </footer>
    </>
}
export default Store