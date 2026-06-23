import Characteristic from '../models/Characteristic.js';

export const getAllCharacteristics = async () => {
  return await Characteristic.find();
};

export const createCharacteristic = async (data) => {
  const characteristic = new Characteristic(data);
  return await characteristic.save();
};