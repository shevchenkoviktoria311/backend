import Category from '../models/Category.js';

class CategoryService {
    async create(data) {
        return await Category.create(data);
    }

    async getAll() {
        return await Category.find();
    }

    async getById(id) {
        const category = await Category.findById(id);
        if (!category) throw new Error('Категория не найдена');
        return category;
    }

    async update(id, data) {
        const category = await Category.findByIdAndUpdate(id, data, { new: true });
        if (!category) throw new Error('Категория не найдена');
        return category;
    }

    async delete(id) {
        const category = await Category.findByIdAndDelete(id);
        if (!category) throw new Error('Категория не найдена');
        return category;
    }
}

export default new CategoryService();