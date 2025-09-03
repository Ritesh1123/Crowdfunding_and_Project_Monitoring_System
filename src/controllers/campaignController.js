import asyncHandler from '../utils/asynchandler.js';
import Campaign from '../models/Campaign.js';

export const createCampaign = asyncHandler(async (req, res) => {
  const { title, description, goalAmount, deadline, rewards } = req.body;
  const dl = new Date(deadline);
  if (isNaN(dl.getTime()) || dl <= new Date()) {
    return res.status(400).json({ message: 'Deadline must be a future date' });
  }
  const campaign = await Campaign.create({
    creator: req.user._id,
    title,
    description,
    goalAmount,
    deadline: dl,
    rewards: rewards || []
  });
  res.status(201).json(campaign);
});

export const listCampaigns = asyncHandler(async (req, res) => {
  const campaigns = await Campaign.find().sort({ createdAt: -1 }).select('-__v');
  res.json(campaigns);
});

export const getCampaign = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const campaign = await Campaign.findById(id).populate('creator', 'name email');
  if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
  res.json(campaign);
});
