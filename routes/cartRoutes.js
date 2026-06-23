import express from 'express';
import * as cartController from '../controllers/cartController.js';

const router = express.Router();

router.get('/', cartController.getAllCarts);
router.post('/', cartController.createCartItem);
router.delete('/:id', cartController.deleteCartItem);

export default router;