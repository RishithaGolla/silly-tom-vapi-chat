# The Dumbest App - Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[HTML/CSS/JS Frontend]
    B --> C[Express.js Backend]
    B --> D[Firebase Firestore]
    C --> E[Gemini AI API]
    C --> F[Firebase Admin SDK]
    
    subgraph "Frontend Layer"
        B
    end
    
    subgraph "Backend Layer"
        C
    end
    
    subgraph "External Services"
        E
        D
        F
    end
```

## 2. Technology Description

- Frontend: Vanilla HTML/CSS/JavaScript + Firebase SDK v11.6.1
- Backend: Express.js + CORS + Google Generative AI SDK
- Database: Firebase Firestore (real-time NoSQL database)
- AI Service: Google Gemini 1.5 Pro API
- Authentication: Firebase Anonymous Authentication

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | Main game page with input form, results display, and leaderboard |
| /api/dumbness | Backend API endpoint for AI processing and scoring |

## 4. API Definitions

### 4.1 Core API

Dumbness competition endpoint
```
POST /api/dumbness
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| text | string | true | User's dumb act submission |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| dumbThing | string | AI's generated dumb act |
| score | integer | Dumbness score (0-100) |
| remark | string | AI's sarcastic comment |
| systemResponse | string | Combined response message |

Example Request:
```json
{
  "text": "I tried to push a pull door for 5 minutes"
}
```

Example Response:
```json
{
  "dumbThing": "I just tried to 'Ctrl+S' a screenshot on my phone",
  "score": 85,
  "remark": "You're a true pioneer of profound pointlessness",
  "systemResponse": "My latest dumb act was trying to Ctrl+S a screenshot on my phone. Your dumbness score is 85/100 Dumb Units."
}
```

## 5. Server Architecture Diagram

```mermaid
graph TD
    A[Client Request] --> B[Express.js Router]
    B --> C[CORS Middleware]
    C --> D[JSON Parser]
    D --> E[Dumbness Controller]
    E --> F[Gemini AI Service]
    F --> G[Response Formatter]
    G --> H[JSON Response]
    
    subgraph "Express.js Server"
        B
        C
        D
        E
        G
    end
    
    subgraph "External AI Service"
        F
    end
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    DUMBNESS_ENTRY {
        string id PK
        string user
        string dumbThing
        integer score
        string remark
        string userId
        timestamp timestamp
    }
    
    USER_SESSION {
        string uid PK
        boolean isAnonymous
        timestamp createdAt
    }
    
    USER_SESSION ||--o{ DUMBNESS_ENTRY : creates
```

### 6.2 Data Definition Language

**Firestore Collection Structure:**

Dumbness Leaderboard Collection (`artifacts/{appId}/public/data/dumbness_leaderboard`)
```javascript
// Document structure
{
  user: "I tried to push a pull door for 5 minutes",           // User's original input
  dumbThing: "I just tried to 'Ctrl+S' a screenshot",         // AI's generated dumb act
  score: 85,                                                   // Dumbness score (0-100)
  remark: "You're a true pioneer of profound pointlessness",  // AI's comment
  userId: "anonymous-user-uuid",                              // Firebase user ID
  timestamp: serverTimestamp()                                 // Auto-generated timestamp
}
```

**Firebase Security Rules:**
```javascript
// Basic read access for anonymous users
allow read: if request.auth != null;

// Write access for authenticated users only
allow write: if request.auth != null && 
  request.auth.uid == resource.data.userId;
```

**Environment Variables:**
```bash
# Required for backend functionality
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase configuration (injected via frontend globals)
__firebase_config='{"apiKey":"...","authDomain":"..."}'
__app_id=your_app_id
__initial_auth_token=optional_custom_token
```