export interface ProductVariant {
  id: string;
  color: string;
  colorCode: string;
  status: "In Stock" | "Out of Stock";
  buyId: string;
  price: string;
  image: string;
}

export interface ProductImage {
  id: string;
  url: string;
  isMain?: boolean;
}

export interface ItemSpecification {
  id: string;
  key: string;
  value: string;
}

export interface DraftProduct {
  id: string;
  title: string;
  destination: string;
  supplier: string;
  variantCount: number;
  sourceProductUrl: string;
  image: string;
  collections: string[];
  tags: string[];
  shippingMethod: string;
  brand: string;
  stockMonitoring: boolean;
  priceMonitoring: boolean;
  autoOrder: boolean;
  description: string;
  variants: ProductVariant[];
  images: ProductImage[];
  itemSpecifications: ItemSpecification[];
}

export const dummyDraftProducts: DraftProduct[] = [
  {
    id: "1",
    title: "Magnetic Gym Water Bottle Bag Non Slip Magnetic Gym Sling Bag Portable Magnetic Water Bottle Carrier Holder for Gym Accessories",
    destination: "ai store test 1 2",
    supplier: "Aliexpress US",
    variantCount: 3,
    sourceProductUrl: "https://www.aliexpress.com/item/example1.html",
    image: "https://ae01.alicdn.com/kf/S8e0c8f5e8f5e4f5e8f5e4f5e8f5e4f5e.jpg",
    collections: [],
    tags: ["Sports Shoes,Clothing&Accessories", "Sport Bags", "Gym Bags"],
    shippingMethod: "Cheapest With Tracking",
    brand: "",
    stockMonitoring: false,
    priceMonitoring: false,
    autoOrder: true,
    description: `Bullet Points:
1.Skidproof Design: By utilizing magnetic adsorption technology, our magnetic gym bag provides a secure placement for your water bottle. With an anti-slip design, you can rely on that your bottle will remain in place throughout your workout and avoid accidental spills

2.Made to Last: The magnetic gym bag is constructed from sturdy polyester, offering ideal resistant to wear and tear from frequent gym use. Say goodbye to flimsy gym bags and hello to long-lasting durability

3.More Functions: Suitable for water bottles of various materials and brands, this magnetic gym bag serves multiple purposes that can meet your daily life needs. A general water bottle bag that can be used in different scenarios, such as outdoor travel and gym routines

4.More Style Choices: With versatile options that cater to all tastes, our magnetic gym bag lifts your gym experience. Available in a range of trendy colors, this bag meets the needs of all fitness enthusiasts for a unique and stylish look

5.Ergonomic Standards: Equipped with adjustable shoulder straps to fit the human body, reducing shoulder burden and ensuring comfort even when worn for extended periods

Our sturdy water bottle pouch helps to pay attention to exercise with its tear-resistant material. It's ideal for general use and meets all kinds of different needs. You can wear it for extended periods without discomfort.

Specification:
Name: Magnetic Gym Bag
Material: Polyester
Product Size: about 20.5 x 10cm/8.07 x 3.94in

Packing List:
1*Magnetic Gym Bag
1*Strap
1*Towel Buckle`,
    variants: [
      {
        id: "v1",
        color: "Green",
        colorCode: "200006152",
        status: "In Stock",
        buyId: "$3256808204007290_200006152",
        price: "$9.76",
        image: "https://ae01.alicdn.com/kf/S8e0c8f5e8f5e4f5e8f5e4f5e8f5e4f5e.jpg",
      },
      {
        id: "v2",
        color: "Khaki",
        colorCode: "100018757",
        status: "In Stock",
        buyId: "$3256808204007290_100018757",
        price: "$9.77",
        image: "https://ae01.alicdn.com/kf/S9f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg",
      },
      {
        id: "v3",
        color: "Black Color",
        colorCode: "100018753",
        status: "In Stock",
        buyId: "$3256808204007290_100018753",
        price: "$9.76",
        image: "https://ae01.alicdn.com/kf/S1f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg",
      },
    ],
    images: [
      { id: "img1", url: "https://ae01.alicdn.com/kf/S8e0c8f5e8f5e4f5e8f5e4f5e8f5e4f5e.jpg" },
      { id: "img2", url: "https://ae01.alicdn.com/kf/S9f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img3", url: "https://ae01.alicdn.com/kf/S1f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img4", url: "https://ae01.alicdn.com/kf/S2f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img5", url: "https://ae01.alicdn.com/kf/S3f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img6", url: "https://ae01.alicdn.com/kf/S4f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img7", url: "https://ae01.alicdn.com/kf/S5f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img8", url: "https://ae01.alicdn.com/kf/S6f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img9", url: "https://ae01.alicdn.com/kf/S7f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg", isMain: true },
      { id: "img10", url: "https://ae01.alicdn.com/kf/S8f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img11", url: "https://ae01.alicdn.com/kf/S9f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
      { id: "img12", url: "https://ae01.alicdn.com/kf/S0f5e8f5e4f5e8f5e4f5e8f5e4f5e8f5.jpg" },
    ],
    itemSpecifications: [
      { id: "spec1", key: "origin", value: "Mainland China" },
      { id: "spec2", key: "cn", value: "Guangdong" },
      { id: "spec3", key: "high-concerned chemical", value: "None" },
      { id: "spec4", key: "material", value: "Polyester" },
      { id: "spec5", key: "type of sports", value: "Fitness" },
      { id: "spec6", key: "department name", value: "Unisex" },
      { id: "spec7", key: "suitable_for", value: "Men, Women" },
      { id: "spec8", key: "usage_scenarios", value: "Gym" },
    ],
  },
  {
    id: "2",
    title: "Fish Food Containers, Moisture-Proof Transparent, Quantitative Feeding, Shrimp Food Dispenser, Tank Supplies, 150Ml",
    destination: "ai store test 1 2",
    supplier: "Aliexpress US",
    variantCount: 2,
    sourceProductUrl: "https://www.aliexpress.com/item/example2.html",
    image: "https://ae01.alicdn.com/kf/Sf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5e.jpg",
    collections: [],
    tags: ["Pet Supplies", "Fish Accessories"],
    shippingMethod: "Cheapest With Tracking",
    brand: "",
    stockMonitoring: false,
    priceMonitoring: false,
    autoOrder: true,
    description: `Features:
- Moisture-proof design keeps food fresh
- Transparent container for easy monitoring
- Quantitative feeding mechanism
- Perfect for shrimp and fish food
- 150ml capacity

Specifications:
Material: High-quality plastic
Capacity: 150ml
Color: Transparent
Usage: Fish tank food dispenser

Package Includes:
1x Fish Food Container`,
    variants: [
      {
        id: "v1",
        color: "Transparent",
        colorCode: "100001",
        status: "In Stock",
        buyId: "$3256808204007291_100001",
        price: "$5.99",
        image: "https://ae01.alicdn.com/kf/Sf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5e.jpg",
      },
      {
        id: "v2",
        color: "Blue",
        colorCode: "100002",
        status: "In Stock",
        buyId: "$3256808204007291_100002",
        price: "$6.49",
        image: "https://ae01.alicdn.com/kf/Sf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5f.jpg",
      },
    ],
    images: [
      { id: "img1", url: "https://ae01.alicdn.com/kf/Sf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5e.jpg" },
      { id: "img2", url: "https://ae01.alicdn.com/kf/Sf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5f.jpg" },
    ],
    itemSpecifications: [
      { id: "spec1", key: "origin", value: "Mainland China" },
      { id: "spec2", key: "material", value: "Plastic" },
      { id: "spec3", key: "capacity", value: "150ml" },
      { id: "spec4", key: "type", value: "Food Dispenser" },
    ],
  },
  {
    id: "3",
    title: "3/4 Pc Dogs Calming Pheromone Collars Cats Relieve Anxiety Adjustable Comfortable Collar for Puppy Kitten Large Pets Accessories",
    destination: "ai store test 1 2",
    supplier: "Aliexpress US",
    variantCount: 9,
    sourceProductUrl: "https://www.aliexpress.com/item/example3.html",
    image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5e.jpg",
    collections: [],
    tags: ["Pet Supplies", "Dog Accessories", "Cat Accessories"],
    shippingMethod: "Cheapest With Tracking",
    brand: "",
    stockMonitoring: false,
    priceMonitoring: false,
    autoOrder: true,
    description: `Product Features:
- Calming pheromone technology
- Helps relieve anxiety in pets
- Adjustable and comfortable fit
- Suitable for puppies, kittens, and large pets
- Long-lasting effect

Available in packs of 3 or 4 collars

Perfect for:
- Stressful situations
- Travel and vet visits
- New environments
- Loud noises and fireworks

Specifications:
Material: Soft adjustable fabric
Length: Adjustable up to 25 inches
Duration: Up to 30 days per collar

Package Options:
- 3 Pack
- 4 Pack`,
    variants: [
      { id: "v1", color: "Blue - 3 Pack", colorCode: "300001", status: "In Stock", buyId: "$3256808204007292_300001", price: "$12.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5e.jpg" },
      { id: "v2", color: "Blue - 4 Pack", colorCode: "300002", status: "In Stock", buyId: "$3256808204007292_300002", price: "$15.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5f.jpg" },
      { id: "v3", color: "Pink - 3 Pack", colorCode: "300003", status: "In Stock", buyId: "$3256808204007292_300003", price: "$12.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5g.jpg" },
      { id: "v4", color: "Pink - 4 Pack", colorCode: "300004", status: "In Stock", buyId: "$3256808204007292_300004", price: "$15.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5h.jpg" },
      { id: "v5", color: "Gray - 3 Pack", colorCode: "300005", status: "Out of Stock", buyId: "$3256808204007292_300005", price: "$12.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5i.jpg" },
      { id: "v6", color: "Gray - 4 Pack", colorCode: "300006", status: "In Stock", buyId: "$3256808204007292_300006", price: "$15.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5j.jpg" },
      { id: "v7", color: "Brown - 3 Pack", colorCode: "300007", status: "In Stock", buyId: "$3256808204007292_300007", price: "$12.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5k.jpg" },
      { id: "v8", color: "Brown - 4 Pack", colorCode: "300008", status: "In Stock", buyId: "$3256808204007292_300008", price: "$15.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5l.jpg" },
      { id: "v9", color: "Black - 3 Pack", colorCode: "300009", status: "In Stock", buyId: "$3256808204007292_300009", price: "$12.99", image: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5m.jpg" },
    ],
    images: [
      { id: "img1", url: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5e.jpg" },
      { id: "img2", url: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5f.jpg" },
      { id: "img3", url: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5g.jpg" },
      { id: "img4", url: "https://ae01.alicdn.com/kf/Hf5e8f5e4f5e8f5e4f5e8f5e4f5e8f5h.jpg" },
    ],
    itemSpecifications: [
      { id: "spec1", key: "origin", value: "Mainland China" },
      { id: "spec2", key: "material", value: "Adjustable Fabric" },
      { id: "spec3", key: "suitable_for", value: "Dogs, Cats" },
      { id: "spec4", key: "size", value: "Adjustable up to 25 inches" },
      { id: "spec5", key: "duration", value: "30 days per collar" },
    ],
  },
];
