import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.js';
import { handleUpload, getUploads } from '../controllers/uploadController.js';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', protect, upload.single('file'), handleUpload);
router.get('/', protect, getUploads);

export default router;
