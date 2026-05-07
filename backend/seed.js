const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Food = require('./models/Food');

(async () => {
    await connectDB();
    
    // Clear existing data
    await User.deleteMany();
    await Food.deleteMany();

    // Create Admin and User
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);

    await User.insertMany([
        { name: 'Admin User', email: 'admin@food.com', password: adminPassword, role: 'admin' },
        { name: 'Regular User', email: 'user@food.com', password: userPassword, role: 'user' }
    ]);

    // Create Initial Foods
    await Food.insertMany([
        { name: 'Pizza Margherita', price: 250, image: 'https://cdn-icons-png.flaticon.com/512/1404/1404945.png', category: 'Fast Food' },
        { name: 'Classic Burger', price: 150, image: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png', category: 'Fast Food' },
        { name: 'Penne Pasta', price: 200, image: 'https://cdn-icons-png.flaticon.com/512/2921/2921822.png', category: 'Italian' }
    ]);

    console.log('Seed data inserted successfully');
    process.exit();
})();