import mongoose from 'mongoose';

const characteristicSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  value: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Characteristic', characteristicSchema);