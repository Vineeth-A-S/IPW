import Batch from '../models/batchModel.js';
import User from '../models/userModel.js';

// @desc    Get user batches
// @route   GET /api/batches
// @access  Private
const getBatches = async (req, res) => {
  try {
    const batches = await Batch.find({ user: req.user._id });
    res.status(200).json(batches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new batch
// @route   POST /api/batches
// @access  Private
const createBatch = async (req, res) => {
  try {
    const { batchId, type, date } = req.body;

    if (!batchId || !type || !date) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    const batchExists = await Batch.findOne({ batchId });

    if (batchExists) {
      return res.status(400).json({ message: 'Batch ID already exists' });
    }

    const batch = await Batch.create({
      batchId,
      type,
      date,
      data: [],
      user: req.user._id,
    });
    
    // Add batch reference to user
    const user = await User.findById(req.user._id);
    user.batches.push(batch._id);
    await user.save();

    res.status(201).json(batch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add fruit to batch
// @route   POST /api/batches/:batchId/fruits
// @access  Private
const addFruitToBatch = async (req, res) => {
  try {
    const { id, status, confidence } = req.body;

    if (!id || !status || confidence === undefined) {
      return res.status(400).json({ message: 'Please provide all fruit data' });
    }

    const batch = await Batch.findOne({ batchId: req.params.batchId });

    if (!batch) {
      return res.status(404).json({ message: 'Batch not found' });
    }

    // Check if user owns the batch
    if (batch.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const newFruit = {
      id,
      status,
      confidence
    };

    batch.data.push(newFruit);
    await batch.save();

    res.status(201).json(batch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getBatches,
  createBatch,
  addFruitToBatch,
};
