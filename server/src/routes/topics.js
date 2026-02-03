import express from 'express';
import Topic from '../models/Topic.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all topics
router.get('/', async (req, res) => {
    try {
        const { difficulty, tag } = req.query;
        const filter = {};

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        if (tag) {
            filter.tags = tag;
        }

        const topics = await Topic.find(filter).sort({ createdAt: -1 });
        res.json({ topics });
    } catch (error) {
        console.error('Get topics error:', error);
        res.status(500).json({ error: 'Failed to get topics' });
    }
});

// Get topic by ID
router.get('/:id', async (req, res) => {
    try {
        const topic = await Topic.findById(req.params.id);
        if (!topic) {
            return res.status(404).json({ error: 'Topic not found' });
        }
        res.json({ topic });
    } catch (error) {
        console.error('Get topic error:', error);
        res.status(500).json({ error: 'Failed to get topic' });
    }
});

// Create topic (admin)
router.post('/', authenticate, async (req, res) => {
    try {
        const { title, description, whyInteresting, difficulty, tags, prerequisites, readTime } = req.body;

        if (!title || !description || !whyInteresting) {
            return res.status(400).json({ error: 'Title, description, and whyInteresting are required' });
        }

        const topic = new Topic({
            title,
            description,
            whyInteresting,
            difficulty: difficulty || 'medium',
            tags: tags || [],
            prerequisites: prerequisites || [],
            readTime: readTime || 10
        });

        await topic.save();
        res.status(201).json({ topic });
    } catch (error) {
        console.error('Create topic error:', error);
        res.status(500).json({ error: 'Failed to create topic' });
    }
});

// Update topic
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const updates = req.body;
        const topic = await Topic.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!topic) {
            return res.status(404).json({ error: 'Topic not found' });
        }

        res.json({ topic });
    } catch (error) {
        console.error('Update topic error:', error);
        res.status(500).json({ error: 'Failed to update topic' });
    }
});

// Delete topic
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const topic = await Topic.findByIdAndDelete(req.params.id);
        if (!topic) {
            return res.status(404).json({ error: 'Topic not found' });
        }
        res.json({ message: 'Topic deleted successfully' });
    } catch (error) {
        console.error('Delete topic error:', error);
        res.status(500).json({ error: 'Failed to delete topic' });
    }
});

export default router;
