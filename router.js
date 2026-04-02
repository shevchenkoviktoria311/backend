import Router from 'express'
import PosrController from './PosrController.js'
const router = new Router()

router.post('/posts', PosrController.create)
router.get('/posts', PosrController.getAll)
router.get('/posts/:id', PosrController.getOne)
router.put('/posts', PosrController.update)
router.delete('/posts/:id', PosrController.delete)

export default router;