import Content from '../models/Content.js';

const CreateContent = async (req, res) => {
  try {
    const { title, text } = req.body;

    if (!title || !text) {
      return res.status(400).json({ error: 'Title and text are required' });
    }

    const content = new Content({
      title,
      text,
      userId: req.userId
    });

    await content.save();
    res.status(201).json({
      message: 'Content created successfully',
      content
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create content' });
  }
};


const GetAllContent = async (req, res) => {
  try {
    const content = await Content.find({ userId: req.userId })
      .sort({ createdAt: -1 });
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch content' });
  }
};


const GetContent = async (req, res) => {
  try {
    const content = await Content.findOne({ 
      _id: req.params.id, 
      userId: req.userId 
    });
    
    if (!content) {
      return res.status(404).json({ error: 'Content not found' });
    }
    
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch content' });
  }
};


const UpdateContent = async (req, res) => {
  try {
    const { title, text } = req.body;
    
    const content = await Content.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { title, text },
      { new: true, runValidators: true }
    );
    
    if (!content) {
      return res.status(404).json({ error: 'Content not found' });
    }
    
    res.json(content);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update content' });
  }
};


const DeleteContent = async (req, res) => {
  try {
    const content = await Content.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.userId 
    });
    
    if (!content) {
      return res.status(404).json({ error: 'Content not found' });
    }
    
    res.json({ message: 'Content deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete content' });
  }
};

export default {
  CreateContent,
  GetAllContent,
    GetContent,
    UpdateContent,
    DeleteContent   
};