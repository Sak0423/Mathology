import express from 'express';
import Tag from '../models/Tag.js';
import Topic from '../models/Topic.js';
import Chapter from '../models/Chapter.js';

const router = express.Router();

// Get all tags
router.get('/', async (req, res) => {
    try {
        const tags = await Tag.find().sort({ name: 1 });
        res.json({ tags });
    } catch (error) {
        console.error('Get tags error:', error);
        res.status(500).json({ error: 'Failed to get tags' });
    }
});

// Get tag by name
router.get('/:name', async (req, res) => {
    try {
        const tag = await Tag.findOne({ name: req.params.name.toLowerCase() })
            .populate('linkedTopics');

        if (!tag) {
            return res.status(404).json({ error: 'Tag not found' });
        }

        // Get linked chapters
        const chapters = await Chapter.find({ chapterId: { $in: tag.linkedChapters } });

        res.json({
            tag,
            chapters,
            topics: tag.linkedTopics
        });
    } catch (error) {
        console.error('Get tag error:', error);
        res.status(500).json({ error: 'Failed to get tag' });
    }
});

// Filter by multiple tags
router.post('/filter', async (req, res) => {
    try {
        const { tags } = req.body;

        if (!tags || !Array.isArray(tags) || tags.length === 0) {
            return res.status(400).json({ error: 'Tags array is required' });
        }

        const normalizedTags = tags.map(t => t.toLowerCase());

        // Find topics with any of the tags
        const topics = await Topic.find({
            tags: { $in: normalizedTags }
        });

        // Find chapters - check if any tag mentions algebra, calculus, etc
        const chapters = await Chapter.find();
        const matchedChapters = chapters.filter(chapter => {
            const chapterNameLower = chapter.name.toLowerCase();
            const categoryLower = chapter.category.toLowerCase();
            return normalizedTags.some(tag =>
                chapterNameLower.includes(tag) ||
                categoryLower.includes(tag) ||
                tag.includes(categoryLower)
            );
        });

        res.json({
            topics,
            chapters: matchedChapters,
            appliedTags: normalizedTags
        });
    } catch (error) {
        console.error('Filter error:', error);
        res.status(500).json({ error: 'Failed to filter' });
    }
});

export default router;
