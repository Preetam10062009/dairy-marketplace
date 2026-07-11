const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');

router.get('/', async (req, res) => {
  try {
    const certificates = await Certificate.find().populate('seller', 'name email');
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { certificateNumber, certificateType, issuanceDate, expiryDate } = req.body;
    const sellerId = req.headers['x-user-id'];

    if (!sellerId) return res.status(401).json({ message: 'Please login' });

    const certificate = await Certificate.create({
      seller: sellerId,
      certificateNumber,
      certificateType,
      issuanceDate,
      expiryDate,
    });

    res.status(201).json({ message: 'Certificate uploaded', certificate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id/approve', async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      { verificationStatus: 'approved', isActive: true },
      { new: true }
    );
    res.json({ message: 'Certificate approved', certificate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
