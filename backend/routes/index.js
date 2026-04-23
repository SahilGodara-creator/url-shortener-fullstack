import express from 'express';
import { shortenUrl, getUrlHistory, redirectUrl } from '../controllers/urlController.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

// Basic rate limiter for URL creation
const shortenLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 URL creation requests per window
  message: 'Too many URLs created from this IP, please try again after 15 minutes',
});

// API Routes
router.post('/api/url/shorten', shortenLimiter, shortenUrl);
router.get('/api/url/history', getUrlHistory);

// Redirect Route
router.get('/:code', redirectUrl);

export default router;
