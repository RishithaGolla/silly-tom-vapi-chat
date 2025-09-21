# The Dumbest App - Product Requirements Document

## 1. Product Overview

The Dumbest App is a fun, interactive web application where users compete against an AI system to see who can come up with the "dumbest" things. Users submit their own dumb acts, while the AI generates its own silly responses and scores the competition.

The app solves the problem of boredom and provides entertainment through humorous competition, targeting users who enjoy lighthearted, comedic interactions and social gaming experiences.

The product aims to create an engaging, shareable experience that encourages repeat visits and social interaction through competitive scoring.

## 2. Core Features

### 2.1 User Roles

| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Anonymous User | Automatic Firebase anonymous authentication | Can submit dumb acts, view scores, and access leaderboard |
| Authenticated User | Firebase authentication (future enhancement) | Same as anonymous + persistent user identity across sessions |

### 2.2 Feature Module

Our dumbest app consists of the following main pages:
1. **Main Game Page**: User input form, AI response display, scoring system, and real-time leaderboard.

### 2.3 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Main Game Page | Input Form | Accept user text input for dumb acts with submit button |
| Main Game Page | AI Response System | Generate AI's own dumb act using Gemini AI and display comparison |
| Main Game Page | Scoring Display | Show dumbness score (0-100), AI's remark, and competition result |
| Main Game Page | Real-time Leaderboard | Display top scorers with their dumb acts, sorted by score |
| Main Game Page | User Identity | Show anonymous user ID and track submissions |
| Main Game Page | Loading States | Display thinking indicator during AI processing |

## 3. Core Process

**Main User Flow:**
1. User opens the app and receives anonymous authentication
2. User enters their dumbest act in the input field
3. User clicks submit to start the competition
4. System shows loading indicator while processing
5. AI generates its own dumb act and scores the user's submission
6. Results display showing both acts, score, and AI's remark
7. Entry is automatically added to the real-time leaderboard
8. User can submit another entry to improve their score

```mermaid
graph TD
  A[App Load] --> B[Anonymous Auth]
  B --> C[Main Game Page]
  C --> D[User Input]
  D --> E[Submit Dumb Act]
  E --> F[Loading State]
  F --> G[AI Processing]
  G --> H[Score & Results Display]
  H --> I[Update Leaderboard]
  I --> C
```

## 4. User Interface Design

### 4.1 Design Style

- **Primary Colors**: Purple gradient (#6a1b9a to #4a148c) for branding and buttons
- **Secondary Colors**: Light backgrounds (#f0f4f8, #e0e7f1) with white containers
- **Button Style**: Rounded corners (8px), elevated with shadows, hover animations
- **Font**: Inter sans-serif, clean and modern typography
- **Layout Style**: Card-based design with centered content, responsive containers
- **Icons**: Emoji-based (🤪 for title, 🏆 for leaderboard) for playful feel

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Main Game Page | Header | Large purple title with emoji, gradient background |
| Main Game Page | Input Section | Flex container with text input and purple submit button |
| Main Game Page | Results Display | Dashed border card with light purple background, left-aligned text |
| Main Game Page | Leaderboard | Numbered list with hover effects, card-style entries |
| Main Game Page | Loading State | Italic text indicator, hidden by default |
| Main Game Page | User ID Display | Small gray text showing anonymous user identifier |

### 4.3 Responsiveness

The app is mobile-adaptive with responsive design using flexbox layout. Container width adjusts from 90% on mobile to max 600px on desktop, with appropriate padding and font scaling for touch interactions.