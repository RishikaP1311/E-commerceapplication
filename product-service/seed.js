const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/brushandbloom', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Product Schema (same as in server.js)
const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    image: String,
    category: String,
    stock: Number
});

const Product = mongoose.model('Product', productSchema);

// Sample product data
const products = [
    {
        name: "Abstract Canvas",
        description: "Original Abstract Painting",
        price: 15999,
        image: "Assets/abstract.jpg",
        category: "paintings",
        stock: 10
    },
    {
        name: "Landscape Scene",
        description: "Mountain Lake Painting",
        price: 19999,
        image: "Assets/landscape.jpg",
        category: "paintings",
        stock: 8
    },
    {
        name: "Sunset",
        description: "Sunset Painting",
        price: 14499,
        image: "Assets/sunset.jpg",
        category: "paintings",
        stock: 5
    },
    {
        name: "Buddha",
        description: "Buddha Painting",
        price: 22999,
        image: "Assets/buddha.jpg",
        category: "paintings",
        stock: 3
    },
    {
        name: "Flowers",
        description: "Flowers Painting",
        price: 25999,
        image: "Assets/flowers.jpg",
        category: "paintings",
        stock: 4
    },
    {
        name: "Nature Scene",
        description: "Forest Landscape",
        price: 18499,
        image: "Assets/nature.jpg",
        category: "paintings",
        stock: 6
    },
    // Art Supplies
    {
        name: "Paint Brush Set",
        description: "16 Professional Brushes",
        price: 1999,
        image: "Assets/brush1.jpg",
        category: "supplies",
        stock: 50
    },
    {
        name: "Acrylic Paint Set",
        description: "24 Colors Set",
        price: 2999,
        image: "Assets/acrylicpaints.jpg",
        category: "supplies",
        stock: 30
    },
    {
        name: "Canvas",
        description: "1 Pre-stretched Canvas",
        price: 3999,
        image: "Assets/canvas.jpg",
        category: "supplies",
        stock: 25
    },
    {
        name: "Colorpencils",
        description: "Set of colorpencils",
        price: 7499,
        image: "Assets/colorpencils.jpg",
        category: "supplies",
        stock: 40
    },
    {
        name: "Palette",
        description: "Wooden Paint Palette",
        price: 1299,
        image: "Assets/pallette.jpg",
        category: "supplies",
        stock: 15
    },
    {
        name: "Watercolor Set",
        description: "Watercolor tubes",
        price: 2499,
        image: "Assets/watercolor.jpg",
        category: "supplies",
        stock: 20
    },
    {
        name: "Crayons Set",
        description: "24 Colors Wax Crayons",
        price: 899,
        image: "Assets/crayons.jpg",
        category: "supplies",
        stock: 60
    }
];

// Function to seed the database
async function seedDatabase() {
    try {
        // Clear existing products
        await Product.deleteMany({});
        
        // Insert new products
        const insertedProducts = await Product.insertMany(products);
        
        console.log('Database seeded successfully');
        console.log(`${insertedProducts.length} products inserted`);
        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding database:', error);
        mongoose.connection.close();
    }
}

// Run the seeding function
seedDatabase(); 