require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("./models/User");
const Product = require("./models/Product");
const { connectDB } = require("./config/db");

const PRODUCTS = [
  // WOMEN
  {
    id: 1,
    name: "Floral Midi Dress",
    category: "women",
    price: 4149,
    compareAtPrice: 5809,
    rating: 4.8,
    reviewCount: 124,
    badge: "Bestseller",
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85",
    description:
      "A beautiful floral midi dress for everyday wear and special occasions.",
    features: ["Floral print", "Comfortable fit", "Lightweight fabric"],
  },
  {
    id: 2,
    name: "Cotton Blouse",
    category: "women",
    price: 2489,
    compareAtPrice: 3319,
    rating: 4.5,
    reviewCount: 86,
    badge: "Sale",
    stock: 40,
    image:
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=700&q=85",
    description: "A versatile cotton blouse designed for everyday styling.",
    features: ["Soft cotton", "Breathable fabric", "Classic design"],
  },
  {
    id: 3,
    name: "High-Waist Jeans",
    category: "women",
    price: 3734,
    compareAtPrice: 4564,
    rating: 4.7,
    reviewCount: 103,
    badge: null,
    stock: 32,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85",
    description: "Modern high-waist jeans for casual and smart outfits.",
    features: ["High-waist fit", "Denim fabric", "Everyday style"],
  },
  {
    id: 4,
    name: "Knit Cardigan",
    category: "women",
    price: 3319,
    compareAtPrice: 4149,
    rating: 4.6,
    reviewCount: 71,
    badge: "Popular",
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=85",
    description: "A cozy knit cardigan perfect for layering.",
    features: ["Soft knit", "Easy layering", "Relaxed fit"],
  },
  {
    id: 5,
    name: "Everyday Handbag",
    category: "women",
    price: 4979,
    compareAtPrice: 6639,
    rating: 4.9,
    reviewCount: 142,
    badge: "Bestseller",
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
    description: "A stylish handbag with space for daily essentials.",
    features: ["Spacious interior", "Elegant design", "Everyday use"],
  },

  // MEN
  {
    id: 6,
    name: "Oxford Shirt",
    category: "men",
    price: 2904,
    compareAtPrice: 3734,
    rating: 4.7,
    reviewCount: 94,
    badge: "Popular",
    stock: 35,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85",
    description: "A classic Oxford shirt for work and casual outings.",
    features: ["Button-down collar", "Classic fit", "Versatile styling"],
  },
  {
    id: 7,
    name: "Slim-Fit Chinos",
    category: "men",
    price: 3319,
    compareAtPrice: 4149,
    rating: 4.5,
    reviewCount: 68,
    badge: null,
    stock: 28,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85",
    description: "Comfortable chinos for a clean everyday look.",
    features: ["Slim fit", "Comfortable fabric", "Smart-casual style"],
  },
  {
    id: 8,
    name: "Bomber Jacket",
    category: "men",
    price: 5809,
    compareAtPrice: 7469,
    rating: 4.8,
    reviewCount: 117,
    badge: "Sale",
    stock: 16,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85",
    description: "A modern bomber jacket designed for easy layering.",
    features: ["Zip closure", "Ribbed details", "Modern design"],
  },
  {
    id: 9,
    name: "Classic Polo Shirt",
    category: "men",
    price: 2074,
    compareAtPrice: 2738,
    rating: 4.4,
    reviewCount: 59,
    badge: null,
    stock: 42,
    image:
      "https://images.unsplash.com/photo-1625910513413-5fc9e6f8a3b1?auto=format&fit=crop&w=700&q=85",
    description: "A comfortable polo shirt for casual days.",
    features: ["Collared neckline", "Short sleeves", "Easy-care fabric"],
  },
  {
    id: 10,
    name: "Leather Loafers",
    category: "men",
    price: 6639,
    compareAtPrice: 8299,
    rating: 4.9,
    reviewCount: 88,
    badge: "Premium",
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=700&q=85",
    description: "Smart loafers for formal and semi-formal outfits.",
    features: ["Classic silhouette", "Slip-on design", "Versatile styling"],
  },

  // HOME & LIVING
  {
    id: 11,
    name: "Modern Green Sofa",
    category: "home-living",
    price: 41499,
    compareAtPrice: 49799,
    rating: 4.8,
    reviewCount: 76,
    badge: "Featured",
    stock: 5,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=85",
    description: "A contemporary sofa that adds comfort to your living room.",
    features: [
      "Modern design",
      "Comfortable seating",
      "Living-room centerpiece",
    ],
  },
  {
    id: 12,
    name: "Scandinavian Accent Chair",
    category: "home-living",
    price: 15769,
    compareAtPrice: 19089,
    rating: 4.6,
    reviewCount: 43,
    badge: "New",
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=85",
    description:
      "A minimalist accent chair inspired by Scandinavian interiors.",
    features: ["Minimalist design", "Wooden-style legs", "Versatile placement"],
  },
  {
    id: 13,
    name: "Bedside Table Lamp",
    category: "home-living",
    price: 3319,
    compareAtPrice: 4149,
    rating: 4.5,
    reviewCount: 91,
    badge: "Popular",
    stock: 22,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
    description: "A warm table lamp for bedrooms and cozy corners.",
    features: ["Compact design", "Ambient lighting", "Bedside-friendly size"],
  },
  {
    id: 14,
    name: "Ceramic Mug Set",
    category: "home-living",
    price: 2074,
    compareAtPrice: 2738,
    rating: 4.7,
    reviewCount: 112,
    badge: "Bestseller",
    stock: 30,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85",
    description: "A coordinated ceramic mug set for coffee and tea.",
    features: ["Ceramic finish", "Matching set", "Everyday drinkware"],
  },
  {
    id: 15,
    name: "Decorative Ceramic Vase",
    category: "home-living",
    price: 2489,
    compareAtPrice: 3319,
    rating: 4.4,
    reviewCount: 37,
    badge: null,
    stock: 17,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85",
    description: "A decorative vase for shelves and tables.",
    features: ["Decorative finish", "Shelf styling", "Floral display"],
  },
  // BEAUTY
  {
    id: 16,
    name: "Rose Eau de Parfum",
    category: "beauty",
    price: 4979,
    compareAtPrice: 6224,
    rating: 4.8,
    reviewCount: 156,
    badge: "Sale",
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85",
    description: "A floral fragrance inspired by the timeless scent of roses.",
    features: ["Floral fragrance", "Elegant bottle", "Gift-friendly"],
  },
  {
    id: 17,
    name: "Hydrating Face Serum",
    category: "beauty",
    price: 2074,
    compareAtPrice: 2904,
    rating: 4.6,
    reviewCount: 129,
    badge: "Sale",
    stock: 26,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
    description:
      "A lightweight facial serum for a refreshing skincare routine.",
    features: ["Lightweight texture", "Easy application", "Daily skincare"],
  },
  {
    id: 18,
    name: "Professional Makeup Brushes",
    category: "beauty",
    price: 1659,
    compareAtPrice: 2323,
    rating: 4.5,
    reviewCount: 83,
    badge: "New",
    stock: 31,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
    description:
      "A versatile brush collection for applying and blending makeup.",
    features: ["Multiple brushes", "Blending-friendly", "Makeup essentials"],
  },
  {
    id: 19,
    name: "Daily Skincare Set",
    category: "beauty",
    price: 3734,
    compareAtPrice: 4979,
    rating: 4.7,
    reviewCount: 97,
    badge: "Popular",
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85",
    description: "A coordinated skincare set for a simple daily routine.",
    features: ["Multi-product set", "Daily routine", "Gift-ready option"],
  },
  {
    id: 20,
    name: "Lipstick Collection",
    category: "beauty",
    price: 2738,
    compareAtPrice: 3568,
    rating: 4.6,
    reviewCount: 74,
    badge: null,
    stock: 19,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85",
    description: "A collection of lipstick shades for different occasions.",
    features: ["Multiple shades", "Easy application", "Makeup collection"],
  },

  // ELECTRONICS
  {
    id: 21,
    name: "Studio Wireless Headphones",
    category: "electronics",
    price: 10789,
    compareAtPrice: 13279,
    rating: 4.8,
    reviewCount: 203,
    badge: "Bestseller",
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    description: "Wireless headphones for music and everyday listening.",
    features: [
      "Wireless connectivity",
      "Over-ear design",
      "Portable listening",
    ],
  },
  {
    id: 22,
    name: "Black Smartwatch",
    category: "electronics",
    price: 7469,
    compareAtPrice: 9959,
    rating: 4.6,
    reviewCount: 167,
    badge: "New",
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
    description: "A modern smartwatch designed for an active daily routine.",
    features: [
      "Wrist-worn design",
      "Activity tracking",
      "Everyday convenience",
    ],
  },
  {
    id: 23,
    name: "Pro Smartphone",
    category: "electronics",
    price: 58099,
    compareAtPrice: 66399,
    rating: 4.9,
    reviewCount: 245,
    badge: "Premium",
    stock: 7,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
    description: "A modern smartphone for communication and entertainment.",
    features: ["Modern design", "Mobile connectivity", "Everyday productivity"],
  },
  {
    id: 24,
    name: "Wood-Finish Headphones",
    category: "electronics",
    price: 8299,
    compareAtPrice: 10789,
    rating: 4.5,
    reviewCount: 82,
    badge: null,
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=85",
    description: "Distinctive headphones featuring a wood-inspired finish.",
    features: ["Wood-inspired finish", "Over-ear style", "Music listening"],
  },
  {
    id: 25,
    name: "Portable Bluetooth Speaker",
    category: "electronics",
    price: 4149,
    compareAtPrice: 5394,
    rating: 4.7,
    reviewCount: 138,
    badge: "Popular",
    stock: 23,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
    description: "A compact speaker for enjoying music at home or on the go.",
    features: ["Bluetooth connectivity", "Portable design", "Wireless audio"],
  },

  // SPORTS
  {
    id: 26,
    name: "Running Shoes",
    category: "sports",
    price: 6224,
    compareAtPrice: 7884,
    rating: 4.8,
    reviewCount: 176,
    badge: "Sale",
    stock: 21,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",
    description:
      "Versatile running shoes for workouts and everyday active wear.",
    features: ["Sporty design", "Comfort-focused fit", "Training and running"],
  },
  {
    id: 27,
    name: "Non-Slip Yoga Mat",
    category: "sports",
    price: 2489,
    compareAtPrice: 3319,
    rating: 4.7,
    reviewCount: 115,
    badge: null,
    stock: 34,
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=85",
    description: "A supportive yoga mat for stretching and home workouts.",
    features: ["Exercise surface", "Easy to roll", "Yoga and stretching"],
  },
  {
    id: 28,
    name: "Dumbbell Set",
    category: "sports",
    price: 4149,
    compareAtPrice: 5394,
    rating: 4.6,
    reviewCount: 88,
    badge: "Popular",
    stock: 12,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85",
    description: "Home fitness equipment for strength and resistance training.",
    features: ["Strength training", "Home workout use", "Compact equipment"],
  },
  {
    id: 29,
    name: "Hiking Backpack",
    category: "sports",
    price: 6639,
    compareAtPrice: 6224,
    rating: 4.5,
    reviewCount: 63,
    badge: null,
    stock: 16,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
    description:
      "A practical backpack for hikes, outdoor activities, and day trips.",
    features: ["Storage compartments", "Outdoor design", "Day-trip friendly"],
  },
  {
    id: 30,
    name: "Reusable Sports Bottle",
    category: "sports",
    price: 1244,
    compareAtPrice: 1659,
    rating: 4.4,
    reviewCount: 101,
    badge: "Sale",
    stock: 45,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85",
    description: "A reusable water bottle for workouts and travel.",
    features: ["Reusable design", "Portable size", "Workout essential"],
  },
  // KIDS
  {
    id: 31,
    name: "Kids Adventure Backpack",
    category: "kids",
    price: 2074,
    compareAtPrice: 2738,
    rating: 4.7,
    reviewCount: 79,
    badge: "Popular",
    stock: 24,
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=700&q=85",
    description: "An everyday backpack for school and family outings.",
    features: ["Kid-friendly design", "Storage space", "School and travel"],
  },
  {
    id: 32,
    name: "Building Blocks Set",
    category: "kids",
    price: 4564,
    compareAtPrice: 3734,
    rating: 4.9,
    reviewCount: 148,
    badge: "Bestseller",
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=85",
    description: "A creative building set for imaginative construction play.",
    features: [
      "Creative play",
      "Build-and-create activity",
      "Indoor entertainment",
    ],
  },
  {
    id: 33,
    name: "Kids Casual Hoodie",
    category: "kids",
    price: 1908,
    compareAtPrice: 2489,
    rating: 4.5,
    reviewCount: 54,
    badge: null,
    stock: 29,
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=85",
    description: "A cozy hoodie for school days and casual outings.",
    features: ["Comfortable style", "Long sleeves", "Everyday wear"],
  },
  {
    id: 34,
    name: "Plush Teddy Bear",
    category: "kids",
    price: 1659,
    compareAtPrice: 2074,
    rating: 4.8,
    reviewCount: 122,
    badge: "Gift idea",
    stock: 33,
    image:
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=85",
    description: "A soft teddy bear for cuddles and thoughtful gifts.",
    features: ["Plush design", "Cuddly companion", "Gift-friendly"],
  },
  {
    id: 35,
    name: "Kids Art and Craft Kit",
    category: "kids",
    price: 2323,
    compareAtPrice: 3070,
    rating: 4.6,
    reviewCount: 91,
    badge: null,
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=85",
    description: "An activity kit for drawing, coloring, and creativity.",
    features: ["Creative activities", "Art supplies", "Indoor fun"],
  },

  // ACCESSORIES
  {
    id: 36,
    name: "Rose Gold Watch",
    category: "accessories",
    price: 7469,
    compareAtPrice: 9129,
    rating: 4.8,
    reviewCount: 136,
    badge: "Bestseller",
    stock: 13,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=85",
    description:
      "A refined rose-gold watch for everyday outfits and special occasions.",
    features: ["Rose-gold finish", "Classic styling", "Versatile accessory"],
  },
  {
    id: 37,
    name: "Navy Travel Backpack",
    category: "accessories",
    price: 4564,
    compareAtPrice: 5809,
    rating: 4.6,
    reviewCount: 84,
    badge: null,
    stock: 19,
    image:
      "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=700&q=85",
    description: "A practical navy backpack for commuting and travel.",
    features: ["Multiple storage areas", "Travel-friendly", "Minimal design"],
  },
  {
    id: 38,
    name: "Leather Strap Watch",
    category: "accessories",
    price: 6224,
    compareAtPrice: 7884,
    rating: 4.7,
    reviewCount: 102,
    badge: "Popular",
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85",
    description: "A timeless watch with a classic leather-style strap.",
    features: [
      "Leather-style strap",
      "Classic dial design",
      "Everyday accessory",
    ],
  },
  {
    id: 39,
    name: "Classic Sunglasses",
    category: "accessories",
    price: 2489,
    compareAtPrice: 3319,
    rating: 4.5,
    reviewCount: 93,
    badge: "New",
    stock: 27,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
    description: "Classic sunglasses for casual and vacation outfits.",
    features: ["Timeless styling", "Lightweight accessory", "Everyday wear"],
  },
  {
    id: 40,
    name: "Leather Wallet",
    category: "accessories",
    price: 2904,
    compareAtPrice: 3734,
    rating: 4.6,
    reviewCount: 72,
    badge: null,
    stock: 22,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85",
    description: "A compact wallet for organizing everyday essentials.",
    features: ["Compact design", "Card storage", "Classic finish"],
  },

  // GIFTS
  {
    id: 41,
    name: "Luxury Perfume Gift Box",
    category: "gifts",
    price: 5809,
    compareAtPrice: 7469,
    rating: 4.9,
    reviewCount: 114,
    badge: "Bestseller",
    stock: 10,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85",
    description:
      "A fragrance gift for birthdays, celebrations, and special moments.",
    features: [
      "Gift-box presentation",
      "Fragrance-themed gift",
      "Special occasions",
    ],
  },
  {
    id: 42,
    name: "Cozy Comfort Gift Set",
    category: "gifts",
    price: 3734,
    compareAtPrice: 4979,
    rating: 4.7,
    reviewCount: 67,
    badge: "Gift idea",
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=85",
    description:
      "A cozy-inspired gift for relaxing evenings and thoughtful gifting.",
    features: [
      "Comfort-themed gift",
      "Ready-to-give concept",
      "Celebration friendly",
    ],
  },
  {
    id: 43,
    name: "Ceramic Cups Gift Set",
    category: "gifts",
    price: 2738,
    compareAtPrice: 3568,
    rating: 4.6,
    reviewCount: 58,
    badge: null,
    stock: 17,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85",
    description: "A ceramic cup set for housewarmings and coffee lovers.",
    features: ["Matching cups", "Home gift idea", "Gift-friendly presentation"],
  },
  {
    id: 44,
    name: "Premium Journal",
    category: "gifts",
    price: 1659,
    compareAtPrice: 2240,
    rating: 4.5,
    reviewCount: 81,
    badge: null,
    stock: 28,
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
    description:
      "A stylish journal for notes, reflections, and daily planning.",
    features: ["Writing pages", "Portable design", "Thoughtful gift"],
  },
];

const seed = async () => {
  try {
    await connectDB();

    for (const [index, product] of PRODUCTS.entries()) {
      // The catalogue order is the order of this list; the legacy `id` field
      // only exists to keep that order readable.
      const { id, ...fields } = product;

      await Product.findOneAndUpdate(
        { name: fields.name },
        { ...fields, position: index + 1 },
        {
          upsert: true,
          returnDocument: "after",
          setDefaultsOnInsert: true,
        },
      );
    }
    console.log(`Seeded ${PRODUCTS.length} products`);

    const adminEmail = (
      process.env.SEED_ADMIN_EMAIL || "admin@example.com"
    ).toLowerCase();
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin@12345";

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      existingAdmin.role = "admin";
      await existingAdmin.save();
      console.log(`Admin already present: ${adminEmail}`);
    } else {
      const hashed = await bcrypt.hash(adminPassword, 10);
      await User.create({
        name: "ShopNest Admin",
        email: adminEmail,
        password: hashed,
        role: "admin",
      });
      console.log(`Created admin user: ${adminEmail}`);
    }

    console.log("Seed complete");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seed();
