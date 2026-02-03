import mongoose from 'mongoose';

const subtopicSchema = new mongoose.Schema({
    subtopicId: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    }
}, { _id: false });

const chapterSchema = new mongoose.Schema({
    chapterId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    subtopics: [subtopicSchema],
    order: {
        type: Number,
        default: 0
    }
});

const Chapter = mongoose.model('Chapter', chapterSchema);

export default Chapter;
