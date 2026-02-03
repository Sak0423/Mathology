import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    chapterId: {
        type: String,
        default: null
    },
    title: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['pdf', 'richtext'],
        required: true
    },
    content: {
        type: String,
        default: ''
    },
    pdfUrl: {
        type: String,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp on save
noteSchema.pre('save', function (next) {
    this.updatedAt = new Date();
    next();
});

// Text index for search
noteSchema.index({ title: 'text', content: 'text' });

const Note = mongoose.model('Note', noteSchema);

export default Note;
