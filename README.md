# Mathology

A comprehensive full-stack web application for JEE Mathematics study tracking, featuring progress management, interesting topics exploration, and note management.

## Features

### Dashboard
- Overall JEE syllabus completion percentage
- Recently opened chapters
- Suggested interesting topics
- GitHub-style activity heatmap
- Today's recommended tasks
- Global search bar

### JEE Maths Progress Tracker
- Complete JEE Mathematics syllabus (25 chapters)
- Expandable chapters with subtopics
- Three-state progress toggle (Not Started / In Progress / Completed)
- Per-chapter and overall progress bars
- Activity heatmap for study streaks

### Interesting Topics
- 14 curated mathematical topics
- Difficulty levels (Easy / Medium / Advanced)
- Prerequisite tags
- Estimated reading time
- Expandable detail view

### Tag Explorer
- Filter chapters and topics by tags
- Multi-tag selection
- Combined results display

### Notes Manager
- PDF upload and viewing
- Rich text editor with TipTap
- Auto-save functionality
- Two-pane layout

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS
- Zustand (state management)
- React Router
- TipTap (rich text editor)
- react-pdf (PDF viewer)
- Lucide React (icons)

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT Authentication
- Multer (file uploads)
- bcrypt (password hashing)

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
```bash
cd Mathology
```

2. Install backend dependencies
```bash
cd server
npm install
```

3. Install frontend dependencies
```bash
cd ../client
npm install
```

4. Configure environment variables
Create a `.env` file in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mathology
JWT_SECRET=your_secret_key_here
```

5. Seed the database
```bash
cd server
npm run seed
```

6. Start the backend server
```bash
npm run dev
```

7. Start the frontend (in a new terminal)
```bash
cd client
npm run dev
```

8. Open http://localhost:3000 in your browser

## Project Structure

```
Mathology/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Page components
│   │   ├── store/             # Zustand state
│   │   ├── lib/               # Utilities, API client
│   │   └── styles/            # Global CSS
│   └── package.json
├── server/                    # Express Backend
│   ├── src/
│   │   ├── models/            # MongoDB schemas
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Auth, uploads
│   │   ├── data/              # Seed data
│   │   └── index.js           # Entry point
│   ├── uploads/               # PDF storage
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login
- `GET /auth/me` - Get current user

### JEE Chapters
- `GET /jee/chapters` - Get all chapters
- `GET /jee/chapters/:id` - Get chapter by ID
- `PATCH /jee/progress/update` - Update progress
- `GET /jee/progress/overall` - Get overall progress
- `GET /jee/progress/streak` - Get streak data

### Topics
- `GET /topics` - Get all topics
- `GET /topics/:id` - Get topic by ID
- `POST /topics` - Create topic
- `PATCH /topics/:id` - Update topic

### Tags
- `GET /tags` - Get all tags
- `GET /tags/:name` - Get tag by name
- `POST /tags/filter` - Filter by tags

### Notes
- `POST /notes/upload/pdf` - Upload PDF
- `POST /notes/richtext` - Create note
- `GET /notes` - Get all notes
- `PATCH /notes/:id` - Update note
- `DELETE /notes/:id` - Delete note

### Search
- `GET /search?q=query` - Global search

## Design

The application follows a Notion-like / Linear-like aesthetic:
- Clean, minimal typography (Inter font)
- Rich whitespace
- Subtle shadows
- Light theme only
- No emojis
- Smooth, subtle animations

## License

MIT
