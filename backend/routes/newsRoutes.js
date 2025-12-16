const express = require('express');
const router = express.Router();
const axios = require('axios');
const User = require('../schema/User');

// Middleware to verify JWT
const verifyToken = require('../middleware/verifyToken');

// Get all news (general)
router.get('/', verifyToken, async (req, res) => {
  try {
    const response = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: {
        country: 'in',
        apiKey: process.env.NEWS_API_KEY
      }
    });
    res.json(response.data.articles);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching news', error: error.message });
  }
});

// Get personalized news based on user preferences
router.get('/personalized', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || user.preferences.length === 0) {
      return res.status(400).json({ message: 'No preferences set' });
    }

    const query = user.preferences.join(' OR ');
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: query,
        language: 'en',
        sortBy: 'publishedAt',
        apiKey: process.env.NEWS_API_KEY
      }
    });

    res.json(response.data.articles);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching personalized news', error: error.message });
  }
});

module.exports = router;