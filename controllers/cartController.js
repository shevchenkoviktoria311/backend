import Cart from '../models/Cart.js';

export const getAllCarts = async (req, res) => {
  try {
    const carts = await Cart.find().populate('userId').populate('productId');
    res.json(carts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCartItem = async (req, res) => {
  try {
    const cartItem = new Cart(req.body);
    const saved = await cartItem.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCartItem = async (req, res) => {
  try {
    const item = await Cart.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};