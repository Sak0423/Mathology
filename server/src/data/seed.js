import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

import Chapter from '../models/Chapter.js';
import Topic from '../models/Topic.js';
import Tag from '../models/Tag.js';
import { jeeSyllabus } from './jeeSyllabus.js';
import { interestingTopics } from './interestingTopics.js';
import { tags } from './tags.js';

async function seed() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        console.log('Clearing existing data...');
        await Chapter.deleteMany({});
        await Topic.deleteMany({});
        await Tag.deleteMany({});

        // Seed chapters
        console.log('Seeding JEE chapters...');
        await Chapter.insertMany(jeeSyllabus);
        console.log(`Inserted ${jeeSyllabus.length} chapters`);

        // Seed topics
        console.log('Seeding interesting topics...');
        const insertedTopics = await Topic.insertMany(interestingTopics);
        console.log(`Inserted ${insertedTopics.length} topics`);

        // Create topic map for linking
        const topicMap = {};
        insertedTopics.forEach(topic => {
            topic.tags.forEach(tag => {
                if (!topicMap[tag]) topicMap[tag] = [];
                topicMap[tag].push(topic._id);
            });
        });

        // Seed tags with linked topics
        console.log('Seeding tags...');
        const tagsWithTopics = tags.map(tag => ({
            ...tag,
            linkedTopics: topicMap[tag.name] || []
        }));
        await Tag.insertMany(tagsWithTopics);
        console.log(`Inserted ${tags.length} tags`);

        console.log('Seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
}

seed();
