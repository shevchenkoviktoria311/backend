import Cart from '../models/Cart.js';

class CartService {
    async addToCart(userId, productId, quantity = 1) {
        let cartItem = await Cart.findOne({ user: userId, product: productId });
        
        if (cartItem) {
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            cartItem = await Cart.create({ user: userId, product: productId, quantity });
        }
        
        return await Cart.findById(cartItem._id).populate('product');
    }

    async getCart(userId) {
        return await Cart.find({ user: userId }).populate('product');
    }

    async removeFromCart(userId, itemId) {
        const item = await Cart.findOneAndDelete({ _id: itemId, user: userId });
        if (!item) throw new Error('Элемент не найден');
        return item;
    }

    async clearCart(userId) {
        await Cart.deleteMany({ user: userId });
    }
}

export default new CartService();