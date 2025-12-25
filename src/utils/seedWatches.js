import dbConnect from '@/lib/db';
import Product from '@/models/Product';

const sampleWatches = [
  {
    name: "Rolex Submariner Date",
    description: "Iconic diving watch with date function, ceramic bezel, and 300m water resistance. A timeless classic for professionals and watch enthusiasts.",
    price: 9500,
    originalPrice: 10500,
    category: "Diving",
    brand: "Rolex",
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500",
      "https://images.unsplash.com/photo-1547996160-81dfa58739c8?w=500"
    ],
    features: [
      "300m Water Resistance",
      "Ceramic Bezel",
      "Date Function",
      "Self-Winding Movement",
      "Chronometer Certified"
    ],
    specifications: {
      movement: "Automatic COSC",
      caseMaterial: "Oystersteel",
      bandMaterial: "Oystersteel",
      waterResistance: "300m",
      diameter: "41mm",
      warranty: "5 years"
    },
    stockQuantity: 3,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Omega Speedmaster Moonwatch",
    description: "The legendary moonwatch with manual winding movement. Worn by NASA astronauts on the moon, this chronograph is a piece of history.",
    price: 7200,
    originalPrice: 7800,
    category: "Sports",
    brand: "Omega",
    images: [
      "https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500",
      "https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"
    ],
    features: [
      "Moonwatch Heritage",
      "Chronograph Function",
      "Manual Winding",
      "Sapphire Crystal",
      "Tachymeter Scale"
    ],
    specifications: {
      movement: "Manual Winding",
      caseMaterial: "Stainless Steel",
      bandMaterial: "Leather Strap",
      waterResistance: "50m",
      diameter: "42mm",
      warranty: "4 years"
    },
    stockQuantity: 5,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Tag Heuer Carrera",
    description: "Elegant sports chronograph with sophisticated design and precision timing. Perfect for both racing enthusiasts and business professionals.",
    price: 4500,
    originalPrice: 5200,
    category: "Sports",
    brand: "Tag Heuer",
    images: [
      "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=500"
    ],
    features: [
      "Chronograph",
      "Sapphire Crystal",
      "100m Water Resistance",
      "Luminous Hands",
      "Quick Release Strap"
    ],
    specifications: {
      movement: "Automatic",
      caseMaterial: "Stainless Steel",
      bandMaterial: "Steel Bracelet",
      waterResistance: "100m",
      diameter: "39mm",
      warranty: "3 years"
    },
    stockQuantity: 8,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Seiko Presage Cocktail Time",
    description: "Japanese craftsmanship meets elegant design. Inspired by cocktail drinks, this watch features a stunning dial and reliable movement.",
    price: 850,
    originalPrice: 950,
    category: "Dress",
    brand: "Seiko",
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
    ],
    features: [
      "Japanese Automatic Movement",
      "Exhibition Case Back",
      "Cocktail-inspired Dial",
      "Dress Watch Design",
      "50m Water Resistance"
    ],
    specifications: {
      movement: "Automatic 4R35",
      caseMaterial: "Stainless Steel",
      bandMaterial: "Leather Strap",
      waterResistance: "50m",
      diameter: "40.5mm",
      warranty: "3 years"
    },
    stockQuantity: 12,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Apple Watch Ultra 2",
    description: "The ultimate smartwatch for athletes and adventurers. Features advanced health monitoring, GPS, and extreme sports capabilities.",
    price: 799,
    originalPrice: 799,
    category: "Smartwatch",
    brand: "Apple",
    images: [
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500"
    ],
    features: [
      "GPS + Cellular",
      "Heart Rate Monitoring",
      "100m Water Resistance",
      "Titanium Case",
      "Advanced Workout Metrics"
    ],
    specifications: {
      movement: "Digital",
      caseMaterial: "Titanium",
      bandMaterial: "Silicone",
      waterResistance: "100m",
      diameter: "49mm",
      warranty: "1 year"
    },
    stockQuantity: 15,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Patek Philippe Calatrava",
    description: "The epitome of elegance and Swiss watchmaking excellence. A timeless dress watch for connoisseurs and collectors.",
    price: 25000,
    originalPrice: 28000,
    category: "Luxury",
    brand: "Patek Philippe",
    images: [
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500"
    ],
    features: [
      "Swiss Made",
      "Manual Winding",
      "18k White Gold Case",
      "Alligator Leather Strap",
      "Hobnail Pattern Bezel"
    ],
    specifications: {
      movement: "Manual Winding",
      caseMaterial: "18k White Gold",
      bandMaterial: "Alligator Leather",
      waterResistance: "30m",
      diameter: "39mm",
      warranty: "2 years"
    },
    stockQuantity: 1,
    isFeatured: true,
    inStock: true
  }
];

async function seedDatabase() {
  try {
    await dbConnect();
    
    // Clear existing products
    await Product.deleteMany({});
    
    // Insert sample watches
    await Product.insertMany(sampleWatches);
    
    console.log('✅ Database seeded successfully with luxury watches!');
    console.log(`📊 Added ${sampleWatches.length} luxury watches to your collection`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();