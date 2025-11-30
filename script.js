const categories = {
  "mobiles-products": [
    {
      name: "iPhone 14 Pro",
      price: "₹1,29,900",
      image: "https://m.media-amazon.com/images/I/71yzJoE7WlL._AC_SL1500_.jpg",
    },
    {
      name: "Samsung Galaxy S24",
      price: "₹89,999",
      image: "https://m.media-amazon.com/images/I/61VfL-aiToL._AC_SL1500_.jpg",
    },
    {
      name: "Vivo X200 Pro 5G",
      price: "₹94,999",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTCU4yhjgdloUuLep01pM51QKIfdPsuDNub4p-fcs3WF9fcBKlDgs72iTDydo3YwgTzzd9pTDu-8RxMFTv1HBqTM878CFBJELvD954aauJMO9EBA2pDnAcb7A",
    },
    {
      name: 'Samsung 55" 4K Crystal UHD',
      price: "₹47,990",
      image: "https://m.media-amazon.com/images/I/91ItZJh1FDL._AC_SL1500_.jpg",
    },
  ],
  "laptops-products": [
    {
      name: "Dell Inspiron 15",
      price: "₹59,990",
      image:
        "https://th.bing.com/th/id/R.a7969cc8ab347b2afda21cefb9ec883b?rik=AEk9GzvGPpd1iQ&riu=http%3a%2f%2fg-ecx.images-amazon.com%2fimages%2fG%2f01%2felectronics%2fdell%2fcnet_inspiron15_rev3521_gallery_10_800.jpg&ehk=7g7GTc9yTqQp7yEhZdfTNrzYHOJr3g2qjTzn4sENo6g%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      name: "MacBook Air M2",
      price: "₹1,14,900",
      image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._AC_SL1500_.jpg",
    },
  ],
  "audio-products": [
    {
      name: "boAt Rockerz 450",
      price: "₹1,499",
      image: "https://m.media-amazon.com/images/I/61u1VALn6JL._AC_SL1500_.jpg",
    },
    {
      name: "Sony WH-1000XM5",
      price: "₹29,990",
      image: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_SL1500_.jpg",
    },
  ],
  "cameras-products": [
    {
      name: "Canon EOS 1500D DSLR",
      price: "₹45,990",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.neyc_VjPnxAlyfwNZbPsQQAAAA?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      name: "Canon EOS 200D II DSLR",
      price: "₹56,000",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.kLDcdyHTIRMOa7usdrYmvwHaFQ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ],
  "tvs-products": [
    {
      name: "Sony Bravia 2",
      price: "₹₹36,860",
      image:
        "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSYnwfjmCJA886O_kJTea93NHVRlhC73vocEVEmkeP-4KNCNPqTPwoQPpdTpKpc2Dr9YI7Dq--aTybN8zmYrgkyJIf3hqLMbFxfLxw4f5o",
    },
    {
      name: "AE Black 75 Inch 4K Ultra HD Smart Google TV",
      price: "₹80,000",
      image:
        "https://5.imimg.com/data5/SELLER/Default/2024/1/375878827/GH/MR/TN/91528070/751-1000x1000.jpg",
    },
  ],
  "clothes-products": [
    {
      name: "Men's Denim Jacket",
      price: "₹1,299",
      image:
        "https://images-cdn.ubuy.co.in/66bbb687c17df141bf68d3c8-lzler-casual-jean-jacket-for-men-ripped.jpg",
    },
    {
      name: "Women's Kurti Set",
      price: "₹999",
      image:
        "https://cdn.vibecity.in/providers/628dbb9645aa0a001106cddd/307c7eba-a604-4d7b-ad0d-10dfc5a45914_671188ab-e46e-4b15-857c-031971bcab77-3X.png",
    },
  ],
  "electronics-products": [
    {
      name: "Mi Power Bank 20000mAh",
      price: "₹1,899",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyZYMg61elp_2ACpHCRwKzkwK9FR2SeWKDfA&s",
    },
    {
      name: "Philips Trimmer",
      price: "₹999",
      image:
        "https://m.media-amazon.com/images/I/612YnATewQL._AC_UF350,350_QL80_.jpg",
    },
  ],
  "sports-products": [
    {
      name: "Cosco Basketball",
      price: "₹699",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa61ujHOcIrx5gxwcQTqyPY87xHK9lFCZ4lw&s",
    },
    {
      name: "Yonex Badminton Racket",
      price: "₹1,099",
      image:
        "https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_sm_2x/f_auto/primary/tdslyl0pptzs6vst4uq5",
    },
  ],
  "kids-products": [
    {
      name: "LEGO Creative Bricks",
      price: "₹1,249",
      image:
        "https://toycra.com/cdn/shop/products/Lego-11030-Classic-Lots-of-Bricks-Construction-Lego-Toycra_700x700.webp?v=1681468270",
    },
    {
      name: "Barbie Doll",
      price: "₹799",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTME7bXaaWx5G9KRVCKVUMLF146hZC9fgR9bQ&s",
    },
  ],
  "home-products": [
    {
      name: "Milton Thermosteel Flask",
      price: "₹949",
      image: "https://m.media-amazon.com/images/I/51Da+TBexCL.jpg",
    },
    {
      name: "Cello Non-Stick Cookware Set",
      price: "₹2,499",
      image:
        "https://5.imimg.com/data5/SELLER/Default/2024/4/411477143/EM/MJ/JF/92037128/nonstick-cookware-set.jpg",
    },
  ],
  "books-products": [
    {
      name: "Atomic Habits - James Clear",
      price: "₹445",
      image: "https://m.media-amazon.com/images/I/91bYsX41DVL._SL1500_.jpg",
    },
    {
      name: "Classmate Spiral Notebook (Set of 4)",
      price: "₹299",
      image:
        "https://images.jdmagicbox.com/quickquotes/images_main/classmate_pulse_6_sub_spiral_notebook_2100114__11926272_0.jpg",
    },
  ],
  "beauty-products": [
    {
      name: "Maybelline Fit Me Foundation",
      price: "₹549",
      image:
        "https://www.maybelline.co.in/-/media/project/loreal/brand-sites/mny/apac/in/products/face/foundation/fitme-matte-and-poreless-foundation/modules/product-info/128-warm-nude/fmt-bottle_128.jpg?rev=42327bb57fa64062a263ec501934fddb",
    },
    {
      name: "NIVEA Soft Cream (200ml)",
      price: "₹179",
      image:
        "https://img.nivea.com/-/media/miscellaneous/media-center-items/1/b/b/2316218e725b4acb985998fdbcd1a369-web_1010x1180_transparent_png.png",
    },
  ],
};

for (const section in categories) {
  const container = document.getElementById(section);
  categories[section].forEach((product) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button>Add to Cart</button>
    `;
    container.appendChild(div);
  });
}
