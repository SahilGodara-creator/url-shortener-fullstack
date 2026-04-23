import mongoose from 'mongoose';

const urlSchema = new mongoose.Schema({
  urlCode: {
    type: String,
    required: true,
    unique: true,
  },
  originalUrl: {
    type: String,
    required: true,
  },
  shortUrl: {
    type: String,
    required: true,
  },
  customAlias: {
    type: String,
    sparse: true, // Allows null/undefined values while keeping it unique
    unique: true,
  },
  clicks: {
    type: Number,
    required: true,
    default: 0,
  },
  expiresAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Url', urlSchema);
