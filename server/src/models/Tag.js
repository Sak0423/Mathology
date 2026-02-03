import mongoose from 'mongoose';

const tagSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    linkedChapters: [{
        type: String
    }],
    linkedTopics: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Topic'
    }]
});

const Tag = mongoose.model('Tag', tagSchema);

export default Tag;
