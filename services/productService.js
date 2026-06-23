import Product from '../models/Product.js';

class ProductService {
    async create(data) {
        return await Product.create(data);
    }

    async getAll() {
        return await Product.find().populate('category');
    }

    async getById(id) {
        const product = await Product.findById(id).populate('category');
        if (!product) throw new Error('Товар не найден');
        return product;
    }

    async update(id, data) {
        const product = await Product.findByIdAndUpdate(id, data, { new: true });
        if (!product) throw new Error('Товар не найден');
        return product;
    }

    async delete(id) {
        const product = await Product.findByIdAndDelete(id);
        if (!product) throw new Error('Товар не найден');
        return product;
    }
}

export default new ProductService();