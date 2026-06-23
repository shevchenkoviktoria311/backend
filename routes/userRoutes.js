import express from 'express';
import * as userController from '../controllers/userController.js';

const router = express.Router();

// GET все пользователи
router.get('/', userController.getAllUsers);

// GET один пользователь по ID
router.get('/:id', userController.getUserById);

// POST создать пользователя
router.post('/', userController.createUser);

// PUT обновить пользователя
router.put('/:id', userController.updateUser);

// DELETE удалить пользователя
router.delete('/:id', userController.deleteUser);

export default router;