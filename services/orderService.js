import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

class OrderService {
    async create(userId, items, totalAmount, address, phone) {
        const order = await Order.create({
            user: userId,
            items,
            totalAmount,
            address,
            phone
        });
        
        await Cart.deleteMany({ user: userId });
        
        return await Order.findById(order._id).populate('items.product');
    }

    async getAll() {
        return await Order.find().populate('user items.product');
    }

    async getByUser(userId) {
        return await Order.find({ user: userId }).populate('items.product');
    }

    async getById(id) {
        const order = await Order.findById(id).populate('user items.product');
        if (!order) throw new Error('Заказ не найден');
        return order;
    }

    async updateStatus(id, status) {
        const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
        if (!order) throw new Error('Заказ не найден');
        return order;
    }
}

export default new OrderService();