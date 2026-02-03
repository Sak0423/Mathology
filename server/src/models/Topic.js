import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    whyInteresting: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'advanced'],
        default: 'medium'
    },
    tags: [{
        type: String
    }],
    prerequisites: [{
        type: String
    }],
    readTime: {
        type: Number,
        default: 10
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Text index for search
topicSchema.index({ title: 'text', description: 'text' });

const Topic = mongoose.model('Topic', topicSchema);

export default Topic;
