import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true,
        trim: true
    },
    description: { 
        type: String,
        required: true
    },
    price: { 
        type: Number, 
        required: true,
        min: 0
    },
    category: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Category',
        required: true 
    },
    images: [{ 
        type: String 
    }],
    composition: [{
        flowerName: { type: String },
        quantity: { type: Number, default: 1 }
    }],
    inStock: { 
        type: Boolean, 
        default: true 
    }
}, { 
    timestamps: true 
});

export default mongoose.model('Product', ProductSchema);