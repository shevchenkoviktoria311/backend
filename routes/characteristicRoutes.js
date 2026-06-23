import express from 'express';
import * as characteristicController from '../controllers/characteristicController.js';

const router = express.Router();

router.get('/', characteristicController.getAllCharacteristics);
router.post('/', characteristicController.createCharacteristic);
router.delete('/:id', characteristicController.deleteCharacteristic);

export default router;