import express from 'express';
const router = express.Router();
import contentController from '../controllers/content.js';
import authMiddleware from '../middleware/auth.js';

router.use(authMiddleware);

router.post('/', contentController.CreateContent);
router.get('/', contentController.GetAllContent);
router.get('/:id', contentController.GetContent);
router.put('/:id',contentController.UpdateContent);
router.delete('/:id', contentController.DeleteContent);

export default router;