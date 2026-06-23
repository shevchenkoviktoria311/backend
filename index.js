import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import characteristicRoutes from './routes/characteristicRoutes.js';
import userRoutes from './routes/userRoutes.js';

const PORT = process.env.PORT || 5000;
const DB_URL = 'mongodb://localhost:27017/flower_shop';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/characteristics', characteristicRoutes);
app.use('/api/users', userRoutes);

async function startApp() {
    try {
        await mongoose.connect(DB_URL);
        console.log('Database connected');
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
    } catch (e) {
        console.error('Error:', e);
    }
}

startApp();