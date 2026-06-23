import User from '../models/User.js';

// Получить всех пользователей
export const getAllUsers = async () => {
  return await User.find();
};

// Получить пользователя по ID
export const getUserById = async (id) => {
  return await User.findById(id);
};

// Создать пользователя
export const createUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

// Обновить пользователя
export const updateUser = async (id, userData) => {
  return await User.findByIdAndUpdate(id, userData, { new: true });
};

// Удалить пользователя
export const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};