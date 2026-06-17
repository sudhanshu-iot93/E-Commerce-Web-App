const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

const { MongoMemoryServer } = require('mongodb-memory-server');

const PORT = process.env.PORT || 5000;
let MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

let mongoServer;

const connectDB = async () => {
  try {
    if (MONGO_URI.includes('localhost')) {
      mongoServer = await MongoMemoryServer.create();
      MONGO_URI = mongoServer.getUri();
      console.log('Using MongoDB Memory Server');
    }
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    
    // Seed logic if using memory server
    if (MONGO_URI.includes('127.0.0.1') || mongoServer) {
      const User = require('./models/userModel');
      const Product = require('./models/productModel');
      const usersData = require('./data/users');
      const productsData = require('./data/products');
      const bcrypt = require('bcryptjs');

      const count = await User.countDocuments();
      if (count === 0) {
        console.log('Seeding data...');
        const salt = await bcrypt.genSalt(10);
        const hashedUsers = usersData.map((user) => ({
          ...user,
          password: bcrypt.hashSync(user.password, salt),
        }));
        const createdUsers = await User.insertMany(hashedUsers);
        const adminUser = createdUsers[0]._id;
        const sampleProducts = productsData.map((product) => ({
          ...product,
          user: adminUser,
        }));
        await Product.insertMany(sampleProducts);
        console.log('Data Imported!');
      }
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1);
  }
};

connectDB();

// Routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Something went wrong!' });
});
