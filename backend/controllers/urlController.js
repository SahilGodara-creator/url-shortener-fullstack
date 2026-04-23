import { nanoid } from 'nanoid';
import Url from '../models/Url.js';

// @desc    Create short URL
// @route   POST /api/url/shorten
export const shortenUrl = async (req, res, next) => {
  try {
    const { originalUrl, customAlias, expiresAt } = req.body;

    // Validate URL format (simple regex, can use Joi for more robust)
    const urlPattern = new RegExp(
      '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$',
      'i'
    );
    
    if (!urlPattern.test(originalUrl)) {
      res.status(400);
      throw new Error('Invalid Original URL');
    }

    const baseUrl = process.env.BASE_URL;

    // Check if customAlias is provided and exists
    let urlCode = '';
    if (customAlias) {
      const existingAlias = await Url.findOne({ urlCode: customAlias });
      if (existingAlias) {
        res.status(400);
        throw new Error('Custom alias already in use');
      }
      urlCode = customAlias;
    } else {
      urlCode = nanoid(8); // Generates 8 character id
    }

    // Check if the original URL already exists in our DB (optional, but good for reducing duplicates unless custom alias used)
    // If they want a fresh short URL for the same long URL, we can skip this check if customAlias is not provided.
    // We'll just create a new one to keep it simple and tracking isolated if requested, but let's prevent duplicates if it's identical without custom alias or expiry
    
    if (!customAlias && !expiresAt) {
        const existingUrl = await Url.findOne({ originalUrl, customAlias: null, expiresAt: null });
        if (existingUrl) {
            return res.status(200).json(existingUrl);
        }
    }

    const shortUrl = `${baseUrl}/${urlCode}`;

    const newUrl = await Url.create({
      originalUrl,
      shortUrl,
      urlCode,
      customAlias: customAlias || undefined,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
    });

    res.status(201).json(newUrl);
  } catch (error) {
    next(error);
  }
};

// @desc    Get URLs history
// @route   GET /api/url/history
export const getUrlHistory = async (req, res, next) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 }).limit(50); // Get latest 50
    res.status(200).json(urls);
  } catch (error) {
    next(error);
  }
};

// @desc    Redirect to original URL
// @route   GET /:code
export const redirectUrl = async (req, res, next) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({ urlCode: code });

    if (url) {
      // Check for expiry
      if (url.expiresAt && new Date() > url.expiresAt) {
        return res.status(410).json({ message: 'URL has expired' });
      }

      // Increment click count
      url.clicks++;
      await url.save();

      return res.redirect(url.originalUrl);
    } else {
      return res.status(404).json({ message: 'URL not found' });
    }
  } catch (error) {
    next(error);
  }
};
