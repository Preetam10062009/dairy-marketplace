const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = { isActive: true };

    if (category) query.category = category;

    let productQuery = Product.find(query).populate('seller', 'name email');

    if (sort === 'price_asc') productQuery = productQuery.sort({ price: 1 });
    if (sort === 'price_desc') productQuery = productQuery.sort({ price: -1 });
    if (sort === 'rating') productQuery = productQuery.sort({ rating: -1 });

    const products = await productQuery;
    res.json({ count: products.length, products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('seller').populate('certificate');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, category, description, price, quantity, unit, certificate, images } = req.body;
    const sellerId = req.headers['x-user-id'];

    if (!sellerId) return res.status(401).json({ message: 'Please login' });

    const product = await Product.create({
      name, category, description, price, quantity, unit, certificate,
      seller: sellerId, images,
    });

    res.status(201).json({ message: 'Product created', product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
