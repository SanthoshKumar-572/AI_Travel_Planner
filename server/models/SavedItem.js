const mongoose = require('mongoose');

const savedItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    itemType: {
      type: String,
      enum: ['Hotel', 'Restaurant', 'Attraction', 'HiddenGem'],
      required: true
    },
    name: {
      type: String,
      required: true
    },
    location: {
      type: String
    },
    rating: {
      type: Number
    },
    price: {
      type: String
    },
    image: {
      type: String
    },
    notes: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

const SavedItem = mongoose.model('SavedItem', savedItemSchema);
module.exports = SavedItem;
