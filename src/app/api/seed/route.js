import { NextResponse } from 'next/server'
import mongoose from 'mongoose'

// Curated collection of 25 premium luxury watches
const luxuryWatches = [
  // Rolex (6 watches)
  {
    name: "Rolex Submariner Date",
    description: "Iconic diving watch with date function, ceramic bezel, and 300m water resistance. A timeless classic.",
    price: 9500,
    originalPrice: 10500,
    category: "Diving",
    brand: "Rolex",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["300m Water Resistance", "Ceramic Bezel", "Date Function", "Self-Winding Movement", "Chronometer Certified"],
    specifications: {
      movement: "Automatic COSC",
      caseMaterial: "Oystersteel",
      bandMaterial: "Oystersteel",
      waterResistance: "300m",
      diameter: "41mm"
    },
    stockQuantity: 3,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Rolex Daytona",
    description: "Legendary chronograph watch known for its precision and racing heritage.",
    price: 13500,
    originalPrice: 14500,
    category: "Chronograph",
    brand: "Rolex",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["Chronograph", "Tachymeter", "Ceramic Bezel", "COSC Certified", "Racing Heritage"],
    stockQuantity: 2,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Rolex Datejust",
    description: "Classic dress watch with date function and timeless elegance.",
    price: 7500,
    originalPrice: 8200,
    category: "Dress",
    brand: "Rolex",
    images: ["https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500"],
    features: ["Date Function", "Jubilee Bracelet", "Fluted Bezel", "100m Water Resistant"],
    stockQuantity: 5,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Rolex GMT-Master II",
    description: "Professional watch with dual time zone function for global travelers.",
    price: 10500,
    originalPrice: 11500,
    category: "Sports",
    brand: "Rolex",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["Dual Time Zone", "24-hour Bezel", "100m Water Resistance", "Ceramic Insert"],
    stockQuantity: 4,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Rolex Yacht-Master",
    description: "Luxurious sailing watch with premium materials and elegant design.",
    price: 11500,
    originalPrice: 12500,
    category: "Sports",
    brand: "Rolex",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["Sailing Timer", "Platinum Bezel", "Oysterflex Strap", "Superlative Chronometer"],
    stockQuantity: 2,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Rolex Day-Date",
    description: "Prestigious watch displaying day and date, known as the President's watch.",
    price: 36500,
    originalPrice: 38500,
    category: "Luxury",
    brand: "Rolex",
    images: ["https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500"],
    features: ["Day Display", "Date Display", "President Bracelet", "18k Gold"],
    stockQuantity: 1,
    isFeatured: true,
    inStock: true
  },

  // Omega (5 watches)
  {
    name: "Omega Speedmaster Professional Moonwatch",
    description: "The legendary Moonwatch worn by NASA astronauts on the moon. Manual winding chronograph.",
    price: 6250,
    originalPrice: 6800,
    category: "Chronograph",
    brand: "Omega",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["Moonwatch Heritage", "Manual Winding", "Chronograph", "Hesalite Crystal", "Professional Chronometer"],
    stockQuantity: 8,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Omega Seamaster Diver 300M",
    description: "Professional diving watch with wave pattern dial and helium escape valve.",
    price: 5200,
    originalPrice: 5700,
    category: "Diving",
    brand: "Omega",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["300m Water Resistance", "Helium Escape Valve", "Wave Dial", "Master Chronometer"],
    stockQuantity: 10,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Omega Seamaster Aqua Terra",
    description: "Versatile watch with teak pattern dial inspired by luxury yachts.",
    price: 5600,
    originalPrice: 6100,
    category: "Sports",
    brand: "Omega",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["Teak Pattern Dial", "150m Water Resistance", "Master Chronometer", "Anti-Magnetic"],
    stockQuantity: 6,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Omega Constellation",
    description: "Elegant watch with iconic claws and star symbol on the dial.",
    price: 4800,
    originalPrice: 5200,
    category: "Dress",
    brand: "Omega",
    images: ["https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500"],
    features: ["Iconic Claws", "Star Symbol", "Roman Numerals", "Master Chronometer"],
    stockQuantity: 7,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Omega Seamaster Planet Ocean",
    description: "Professional diving watch with exceptional water resistance and robust construction.",
    price: 6800,
    originalPrice: 7300,
    category: "Diving",
    brand: "Omega",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["600m Water Resistance", "Liquidmetal Scale", "Helium Valve", "Master Chronometer"],
    stockQuantity: 5,
    isFeatured: true,
    inStock: true
  },

  // Tag Heuer (4 watches)
  {
    name: "Tag Heuer Carrera",
    description: "Elegant sports chronograph with sophisticated design and precision timing.",
    price: 4500,
    originalPrice: 5200,
    category: "Chronograph",
    brand: "Tag Heuer",
    images: ["https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=500"],
    features: ["Chronograph", "Sapphire Crystal", "100m Water Resistance", "Luminous Hands"],
    stockQuantity: 8,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Tag Heuer Monaco",
    description: "Iconic square-shaped chronograph with racing heritage and unique design.",
    price: 6200,
    originalPrice: 6900,
    category: "Chronograph",
    brand: "Tag Heuer",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["Square Case", "Chronograph", "Racing Heritage", "Sapphire Crystal"],
    stockQuantity: 6,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Tag Heuer Aquaracer",
    description: "Professional diving watch with robust construction and elegant design.",
    price: 2800,
    originalPrice: 3200,
    category: "Diving",
    brand: "Tag Heuer",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["300m Water Resistance", "Unidirectional Bezel", "Luminous Markers", "Steel Bracelet"],
    stockQuantity: 12,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Tag Heuer Connected",
    description: "Premium smartwatch with luxury materials and advanced features.",
    price: 1800,
    originalPrice: 2200,
    category: "Smartwatch",
    brand: "Tag Heuer",
    images: ["https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500"],
    features: ["Wear OS", "Premium Materials", "Sports Features", "Interchangeable Straps"],
    stockQuantity: 10,
    isFeatured: false,
    inStock: true
  },

  // Seiko (3 watches)
  {
    name: "Seiko Presage Cocktail Time",
    description: "Japanese craftsmanship meets elegant design. Inspired by cocktail drinks with stunning dial.",
    price: 450,
    originalPrice: 550,
    category: "Dress",
    brand: "Seiko",
    images: ["https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"],
    features: ["Japanese Automatic", "Cocktail-inspired Dial", "Exhibition Caseback", "50m Water Resistant"],
    stockQuantity: 20,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Seiko Prospex Diver",
    description: "Professional diving watch with exceptional water resistance and reliability.",
    price: 650,
    originalPrice: 750,
    category: "Diving",
    brand: "Seiko",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["200m Water Resistant", "Automatic Movement", "Luminous Markers", "Unidirectional Bezel"],
    stockQuantity: 15,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Seiko 5 Sports",
    description: "Affordable automatic watch with robust construction and versatile design.",
    price: 280,
    originalPrice: 350,
    category: "Sports",
    brand: "Seiko",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["Automatic Movement", "Day-Date Function", "100m Water Resistant", "Hardlex Crystal"],
    stockQuantity: 25,
    isFeatured: false,
    inStock: true
  },

  // Apple (2 watches)
  {
    name: "Apple Watch Ultra 2",
    description: "The ultimate smartwatch for athletes and adventurers with advanced health monitoring.",
    price: 799,
    originalPrice: 799,
    category: "Smartwatch",
    brand: "Apple",
    images: ["https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500"],
    features: ["GPS + Cellular", "Heart Rate Monitoring", "100m Water Resistance", "Titanium Case"],
    stockQuantity: 15,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced smartwatch with health features, fitness tracking, and seamless connectivity.",
    price: 399,
    originalPrice: 429,
    category: "Smartwatch",
    brand: "Apple",
    images: ["https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500"],
    features: ["Health Monitoring", "Fitness Tracking", "Water Resistant", "Retina Display"],
    stockQuantity: 18,
    isFeatured: false,
    inStock: true
  },

  // Luxury Brands (5 watches)
  {
    name: "Patek Philippe Nautilus",
    description: "Iconic luxury sports watch with porthole design and exceptional craftsmanship.",
    price: 45000,
    originalPrice: 48000,
    category: "Luxury",
    brand: "Patek Philippe",
    images: ["https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500"],
    features: ["Porthole Design", "Luxury Sports", "Exceptional Craftsmanship", "Stainless Steel"],
    stockQuantity: 1,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Audemars Piguet Royal Oak",
    description: "Legendary luxury sports watch with octagonal bezel and tapisserie dial.",
    price: 32000,
    originalPrice: 35000,
    category: "Luxury",
    brand: "Audemars Piguet",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["Octagonal Bezel", "Tapisserie Dial", "Luxury Sports", "Integrated Bracelet"],
    stockQuantity: 1,
    isFeatured: true,
    inStock: true
  },
  {
    name: "Breitling Navitimer",
    description: "Iconic pilot's watch with slide rule bezel for aviation calculations.",
    price: 8500,
    originalPrice: 9200,
    category: "Chronograph",
    brand: "Breitling",
    images: ["https://images.unsplash.com/photo-1547996160-81dfd58739c8?w=500"],
    features: ["Slide Rule Bezel", "Pilot's Watch", "Chronograph", "COSC Certified"],
    stockQuantity: 4,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Tudor Black Bay",
    description: "Vintage-inspired diving watch with modern reliability and classic design.",
    price: 3500,
    originalPrice: 3800,
    category: "Diving",
    brand: "Tudor",
    images: ["https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500"],
    features: ["Vintage Design", "200m Water Resistant", "Snowflake Hands", "Automatic Movement"],
    stockQuantity: 7,
    isFeatured: false,
    inStock: true
  },
  {
    name: "Cartier Tank",
    description: "Timeless rectangular dress watch with elegant design and horological heritage.",
    price: 3200,
    originalPrice: 3500,
    category: "Dress",
    brand: "Cartier",
    images: ["https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500"],
    features: ["Rectangular Case", "Roman Numerals", "Blue Sapphire Cabochon", "Quartz Movement"],
    stockQuantity: 6,
    isFeatured: true,
    inStock: true
  }
]

export async function GET() {
  try {
    // Check if MONGODB_URI exists
    if (!process.env.MONGODB_URI) {
      return NextResponse.json({ 
        success: false, 
        error: 'MONGODB_URI not found in environment variables' 
      }, { status: 500 })
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI)

    // Define product schema
    const productSchema = new mongoose.Schema({
      name: String,
      description: String,
      price: Number,
      originalPrice: Number,
      category: String,
      brand: String,
      images: [String],
      features: [String],
      specifications: Object,
      stockQuantity: Number,
      inStock: Boolean,
      isFeatured: Boolean,
      isActive: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now },
      updatedAt: { type: Date, default: Date.now }
    })

    const Product = mongoose.models.Product || mongoose.model('Product', productSchema)

    // Clear existing products
    await Product.deleteMany({})
    console.log('🗑️ Cleared existing products')

    // Insert 25 premium watches
    await Product.insertMany(luxuryWatches)
    console.log(`📦 Added ${luxuryWatches.length} premium luxury watches`)

    // Count by brand for summary
    const brandCounts = luxuryWatches.reduce((acc, watch) => {
      acc[watch.brand] = (acc[watch.brand] || 0) + 1
      return acc
    }, {})

    return NextResponse.json({ 
      success: true, 
      message: `Database seeded with ${luxuryWatches.length} premium luxury watches!`,
      totalWatches: luxuryWatches.length,
      brands: brandCounts,
      categories: [...new Set(luxuryWatches.map(w => w.category))],
      priceRange: {
        min: Math.min(...luxuryWatches.map(w => w.price)),
        max: Math.max(...luxuryWatches.map(w => w.price)),
        average: Math.round(luxuryWatches.reduce((sum, w) => sum + w.price, 0) / luxuryWatches.length)
      }
    })
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 })
  }
}