import mongoose from 'mongoose';

const fruitDataSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Ripe', 'Unripe', 'Overripe'],
    required: true
  },
  confidence: {
    type: Number,
    required: true
  }
});

const batchSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  data: [fruitDataSchema],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

const Batch = mongoose.model('Batch', batchSchema);

export default Batch;
