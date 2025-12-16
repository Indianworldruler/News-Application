const express = require('express');
const router = express.Router();
const SavedArticle = require('../schema/SavedArticle');
const verifyToken = require('../middleware/verifyToken');

// Save an article
router.post('/save', verifyToken, async (req, res) => {
  try {
    const { title, description, url, urlToImage, publishedAt, source } = req.body;

    const savedArticle = new SavedArticle({
      userId: req.userId,
      title,
      description,
      url,
      urlToImage,
      publishedAt,
      source
    });

    await savedArticle.save();
    res.status(201).json({ message: 'Article saved successfully', article: savedArticle });
  } catch (error) {
    res.status(500).json({ message: 'Error saving article', error: error.message });
  }
});

// Get all saved articles for a user
router.get('/', verifyToken, async (req, res) => {
  try {
    const savedArticles = await SavedArticle.find({ userId: req.userId }).sort({ savedAt: -1 });
    res.json(savedArticles);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching saved articles', error: error.message });
  }
});

// Delete a saved article
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const article = await SavedArticle.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting article', error: error.message });
  }
});

module.exports = router;