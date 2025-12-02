import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 100
  },
  text: {
    type: String,
    required: [true, 'Content text is required'],
    maxlength: 5000
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

contentSchema.index({ userId: 1, createdAt: -1 });

const Content = mongoose.model('Content', contentSchema);
export default Content;