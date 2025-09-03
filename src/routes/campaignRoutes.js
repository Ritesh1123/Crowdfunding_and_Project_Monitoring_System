import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createCampaign, listCampaigns, getCampaign } from '../controllers/campaignController.js';

const router = Router();

router.post('/', auth, createCampaign);
router.get('/', listCampaigns);
router.get('/:id', getCampaign);

export default router;
