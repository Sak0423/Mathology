import express from 'express';
import Chapter from '../models/Chapter.js';
import UserProgress from '../models/UserProgress.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all chapters
router.get('/chapters', async (req, res) => {
    try {
        const chapters = await Chapter.find().sort({ order: 1 });
        res.json({ chapters });
    } catch (error) {
        console.error('Get chapters error:', error);
        res.status(500).json({ error: 'Failed to get chapters' });
    }
});

// Get chapter by ID
router.get('/chapters/:id', async (req, res) => {
    try {
        const chapter = await Chapter.findOne({ chapterId: req.params.id });
        if (!chapter) {
            return res.status(404).json({ error: 'Chapter not found' });
        }
        res.json({ chapter });
    } catch (error) {
        console.error('Get chapter error:', error);
        res.status(500).json({ error: 'Failed to get chapter' });
    }
});

// Update progress
router.patch('/progress/update', authenticate, async (req, res) => {
    try {
        const { chapterId, subtopicId, status } = req.body;

        if (!chapterId || !subtopicId || !status) {
            return res.status(400).json({ error: 'chapterId, subtopicId, and status are required' });
        }

        if (!['not_started', 'in_progress', 'completed'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const progress = await UserProgress.findOneAndUpdate(
            { userId: req.userId, chapterId, subtopicId },
            { status, timestamp: new Date() },
            { upsert: true, new: true }
        );

        res.json({ progress });
    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({ error: 'Failed to update progress' });
    }
});

// Get overall progress
router.get('/progress/overall', authenticate, async (req, res) => {
    try {
        const chapters = await Chapter.find();
        const userProgress = await UserProgress.find({ userId: req.userId });

        let totalSubtopics = 0;
        let completedSubtopics = 0;
        let inProgressSubtopics = 0;

        const chapterProgress = {};

        chapters.forEach(chapter => {
            const subtopicCount = chapter.subtopics.length;
            totalSubtopics += subtopicCount;

            const chapterUserProgress = userProgress.filter(p => p.chapterId === chapter.chapterId);
            const completed = chapterUserProgress.filter(p => p.status === 'completed').length;
            const inProgress = chapterUserProgress.filter(p => p.status === 'in_progress').length;

            completedSubtopics += completed;
            inProgressSubtopics += inProgress;

            chapterProgress[chapter.chapterId] = {
                chapterId: chapter.chapterId,
                name: chapter.name,
                total: subtopicCount,
                completed,
                inProgress,
                percentage: subtopicCount > 0 ? Math.round((completed / subtopicCount) * 100) : 0
            };
        });

        const overallPercentage = totalSubtopics > 0
            ? Math.round((completedSubtopics / totalSubtopics) * 100)
            : 0;

        res.json({
            overall: {
                total: totalSubtopics,
                completed: completedSubtopics,
                inProgress: inProgressSubtopics,
                percentage: overallPercentage
            },
            chapters: chapterProgress
        });
    } catch (error) {
        console.error('Get overall progress error:', error);
        res.status(500).json({ error: 'Failed to get progress' });
    }
});

// Get streak data
router.get('/progress/streak', authenticate, async (req, res) => {
    try {
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

        const progressEntries = await UserProgress.find({
            userId: req.userId,
            timestamp: { $gte: oneYearAgo }
        }).sort({ timestamp: -1 });

        // Group by date
        const activityByDate = {};
        progressEntries.forEach(entry => {
            const dateStr = entry.timestamp.toISOString().split('T')[0];
            activityByDate[dateStr] = (activityByDate[dateStr] || 0) + 1;
        });

        // Calculate current streak
        let currentStreak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 365; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            if (activityByDate[dateStr]) {
                currentStreak++;
            } else if (i > 0) {
                break;
            }
        }

        res.json({
            activityByDate,
            currentStreak,
            totalActiveDays: Object.keys(activityByDate).length
        });
    } catch (error) {
        console.error('Get streak error:', error);
        res.status(500).json({ error: 'Failed to get streak data' });
    }
});

// Get user progress for all chapters
router.get('/progress/all', authenticate, async (req, res) => {
    try {
        const progress = await UserProgress.find({ userId: req.userId });
        res.json({ progress });
    } catch (error) {
        console.error('Get all progress error:', error);
        res.status(500).json({ error: 'Failed to get progress' });
    }
});

export default router;
