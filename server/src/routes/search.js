import express from 'express';
import Chapter from '../models/Chapter.js';
import Topic from '../models/Topic.js';
import Note from '../models/Note.js';
import Tag from '../models/Tag.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Global search
router.get('/', optionalAuth, async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || q.trim().length === 0) {
            return res.status(400).json({ error: 'Search query is required' });
        }

        const searchTerm = q.trim();
        const regex = new RegExp(searchTerm, 'i');

        // Search chapters
        const chapters = await Chapter.find({
            $or: [
                { name: regex },
                { category: regex },
                { 'subtopics.name': regex }
            ]
        }).limit(10);

        // Search topics
        const topics = await Topic.find({
            $or: [
                { title: regex },
                { description: regex },
                { tags: regex }
            ]
        }).limit(10);

        // Search tags
        const tags = await Tag.find({ name: regex }).limit(10);

        // Search notes (only if authenticated)
        let notes = [];
        if (req.userId) {
            notes = await Note.find({
                userId: req.userId,
                $or: [
                    { title: regex },
                    { content: regex }
                ]
            }).limit(10);
        }

        // Format results
        const results = {
            chapters: chapters.map(c => ({
                type: 'chapter',
                id: c.chapterId,
                name: c.name,
                category: c.category
            })),
            topics: topics.map(t => ({
                type: 'topic',
                id: t._id,
                title: t.title,
                difficulty: t.difficulty
            })),
            tags: tags.map(t => ({
                type: 'tag',
                name: t.name
            })),
            notes: notes.map(n => ({
                type: 'note',
                id: n._id,
                title: n.title,
                noteType: n.type
            }))
        };

        const totalResults =
            results.chapters.length +
            results.topics.length +
            results.tags.length +
            results.notes.length;

        res.json({
            query: searchTerm,
            totalResults,
            results
        });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Search failed' });
    }
});

export default router;
