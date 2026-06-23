import Characteristic from '../models/Characteristic.js';

export const getAllCharacteristics = async (req, res) => {
  try {
    const characteristics = await Characteristic.find().populate('productId');
    res.json(characteristics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCharacteristic = async (req, res) => {
  try {
    const characteristic = new Characteristic(req.body);
    const saved = await characteristic.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCharacteristic = async (req, res) => {
  try {
    const characteristic = await Characteristic.findByIdAndDelete(req.params.id);
    if (!characteristic) {
      return res.status(404).json({ message: 'Characteristic not found' });
    }
    res.json({ message: 'Characteristic deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};