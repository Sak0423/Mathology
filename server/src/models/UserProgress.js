import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    chapterId: {
        type: String,
        required: true
    },
    subtopicId: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['not_started', 'in_progress', 'completed'],
        default: 'not_started'
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Compound index for efficient queries
userProgressSchema.index({ userId: 1, chapterId: 1, subtopicId: 1 }, { unique: true });
userProgressSchema.index({ userId: 1, timestamp: -1 });

const UserProgress = mongoose.model('UserProgress', userProgressSchema);

export default UserProgress;
