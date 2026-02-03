import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Note from '../models/Note.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Upload PDF note
router.post('/upload/pdf', authenticate, upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'PDF file is required' });
        }

        const { title, chapterId } = req.body;

        const note = new Note({
            userId: req.userId,
            chapterId: chapterId || null,
            title: title || req.file.originalname,
            type: 'pdf',
            pdfUrl: `/uploads/${req.file.filename}`
        });

        await note.save();
        res.status(201).json({ note });
    } catch (error) {
        console.error('Upload PDF error:', error);
        res.status(500).json({ error: 'Failed to upload PDF' });
    }
});

// Create rich text note
router.post('/richtext', authenticate, async (req, res) => {
    try {
        const { title, content, chapterId } = req.body;

        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }

        const note = new Note({
            userId: req.userId,
            chapterId: chapterId || null,
            title,
            type: 'richtext',
            content: content || ''
        });

        await note.save();
        res.status(201).json({ note });
    } catch (error) {
        console.error('Create note error:', error);
        res.status(500).json({ error: 'Failed to create note' });
    }
});

// Get all user notes
router.get('/', authenticate, async (req, res) => {
    try {
        const { chapterId } = req.query;
        const filter = { userId: req.userId };

        if (chapterId) {
            filter.chapterId = chapterId;
        }

        const notes = await Note.find(filter).sort({ updatedAt: -1 });
        res.json({ notes });
    } catch (error) {
        console.error('Get notes error:', error);
        res.status(500).json({ error: 'Failed to get notes' });
    }
});

// Get note by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, userId: req.userId });
        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }
        res.json({ note });
    } catch (error) {
        console.error('Get note error:', error);
        res.status(500).json({ error: 'Failed to get note' });
    }
});

// Update note
router.patch('/:id', authenticate, async (req, res) => {
    try {
        const { title, content, chapterId } = req.body;
        const updates = {};

        if (title !== undefined) updates.title = title;
        if (content !== undefined) updates.content = content;
        if (chapterId !== undefined) updates.chapterId = chapterId;

        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId },
            updates,
            { new: true }
        );

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        res.json({ note });
    } catch (error) {
        console.error('Update note error:', error);
        res.status(500).json({ error: 'Failed to update note' });
    }
});

// Delete note
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.userId });

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        // Delete PDF file if exists
        if (note.pdfUrl) {
            const filePath = path.join(__dirname, '../..', note.pdfUrl);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        res.json({ message: 'Note deleted successfully' });
    } catch (error) {
        console.error('Delete note error:', error);
        res.status(500).json({ error: 'Failed to delete note' });
    }
});

export default router;
