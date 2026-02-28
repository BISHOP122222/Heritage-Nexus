# Heritage Nexus: AI System Architecture & Deep Technical Guide
> A comprehensive reference for developers who want to understand, replicate, or extend the AI pipeline used in Heritage Nexus for use in other systems.

---

## Table of Contents
1. [System Overview](#1-system-overview)
2. [Full Technology Stack](#2-full-technology-stack)
3. [AI Architecture: How the Chatbot Works](#3-ai-architecture-how-the-chatbot-works)
4. [NLP Techniques: How the Bot Understands Language](#4-nlp-techniques-how-the-bot-understands-language)
5. [RAG: How the Bot Knows Your Data](#5-rag-retrieval-augmented-generation)
6. [Database Communication via Prisma ORM](#6-database-communication-via-prisma-orm)
7. [API Catalogue & Commands](#7-api-catalogue--commands)
8. [Templates Used in the System](#8-templates-used-in-the-system)
9. [Setting Up the AI for a Different System](#9-setting-up-the-ai-for-a-different-system)
10. [Backend Dependencies (Full List)](#10-backend-dependencies)
11. [Frontend Dependencies (Full List)](#11-frontend-dependencies)
12. [Security Architecture](#12-security-architecture)
13. [Database Schema & Portability](#13-database-schema--portability)
14. [Environment Configuration](#14-environment-configuration)

---

## 1. System Overview

**Heritage Nexus** is a full-stack lineage archival and cultural preservation platform. It features a premium UI, an interactive family tree, a cultural encyclopedia (Tribes & Clans), a Memory Vault for sensitive documents, and a highly intelligent AI assistant called **Heritage Assistant**.

The chat system is a **3-layer hybrid AI**:

```
User Message
     │
     ▼
┌─────────────────────────┐
│  Layer 1: Action Engine  │──► Creates events, performs actions directly
│  (Rule-Based Intent)     │
└─────────────────────────┘
     │ (if no action matched)
     ▼
┌─────────────────────────┐
│  Layer 2: Ollama (LLM)   │──► Uses Llama 3.2 with a rich system prompt
│  with RAG context        │    built from the user's real family data
└─────────────────────────┘
     │ (if Ollama offline/fails)
     ▼
┌─────────────────────────┐
│  Layer 3: Smart Fallback │──► Rule-based engine with full platform
│  + Platform FAQ Engine   │    knowledge, covers 20+ topic areas
└─────────────────────────┘
```

---

## 2. Full Technology Stack

### Backend
| Technology | Version | Role |
|---|---|---|
| Node.js | ≥18 | Runtime |
| Express | v5.2 | HTTP Server & API routing |
| TypeScript | v5.9 | Type-safe development |
| Prisma ORM | v5.22 | Database abstraction layer |
| SQLite | (via Prisma) | Default database (portable to PostgreSQL) |
| Compromise.js | v14.14 | NLP — Name/Entity extraction |
| Ollama (local) | Any | LLM inference (Llama 3.2 default) |
| JWT | v9.0 | Authentication tokens |
| BcryptJS | v3.0 | Password hashing |
| Zod | v4.2 | Schema validation |
| node-cache | v5.1 | In-memory caching for routes |
| node-cron | v4.2 | Scheduled background tasks |
| Multer | v2.0 | File upload handling |
| Nodemailer | v7.0 | Email delivery |
| Compression | v1.8 | Gzip response compression |
| Helmet | v8.1 | HTTP security headers |
| HPP | v0.2 | HTTP Parameter Pollution protection |
| express-rate-limit | v8.2 | API rate throttling |

### Frontend
| Technology | Version | Role |
|---|---|---|
| React | v18.3 | UI framework |
| Vite | v6.0 | Build tool & dev server |
| TypeScript | v5.6 | Type-safe components |
| Tailwind CSS | v3.4 | Utility-first styling |
| Framer Motion | v11.14 | Animations and transitions |
| Lucide React | v0.468 | Icon library |
| Radix UI | v1.1 | Accessible headless UI primitives |
| BalkansGraph FamilyTree.js | v1.9 | Interactive family tree visualization |
| Leaflet / React-Leaflet | v1.9 | Geographic map visualization |
| Recharts | v2.15 | Charts and statistics |
| Axios | v1.7 | HTTP client (API calls) |
| React Router | v7.0 | Client-side routing |
| date-fns | v4.1 | Date formatting |

---

## 3. AI Architecture: How the Chatbot Works

The chatbot lives in `backend/src/controllers/chatController.ts`. Here is the complete execution flow:

### Step 1 — Request arrives at `/api/chat`
```typescript
POST /api/chat
Body: { message: string, history: ChatMessage[] }
Auth: Bearer JWT token required
```

### Step 2 — Layer 1: Action Intent Detection
```typescript
const actionResult = await handleActionIntents(message, userId);
```
Uses **regex-based intent matching** to detect commands like "create an event" or "schedule a reunion". If matched, it directly executes the action against the database and returns immediately — **no LLM needed**.

```
Trigger words: create/schedule/add/set up + event/reunion/gathering/meeting
→ Creates a prisma.event.create(...) record
→ Returns: "I've scheduled [event title] for [date]"
```

### Step 3 — Layer 2: Ollama LLM with enriched context
```typescript
const systemPrompt = await buildSystemPrompt(userId, message);
const ollamaResponse = await tryOllama(message, history, systemPrompt);
```

**`buildSystemPrompt()`** — Builds a personalized, data-rich instruction prompt:
1. Fetches the user's profile + tribe + clan from PostgreSQL/SQLite
2. Fetches the user's full extended family (parents, siblings, partners, children, nieces/nephews) via `getExtendedFamilyIds()`
3. Performs RAG lookup via `getDeepContext()` — searches Tribes, Clans, Relatives, Memories for context relevant to the current message
4. Searches the `KnowledgeBase` table for curated golden answers
5. Performs named-entity relationship resolution (e.g., identifies "Rose" → fetches her record → calculates relationship title)
6. Assembles everything into a 200+ line system prompt sent to the LLM

**`tryOllama()`** — Sends the prompt to Ollama via HTTP:
```typescript
POST http://localhost:11434/api/chat
Body: {
  model: "llama3.2",
  messages: [
    { role: "system", content: systemPrompt },
    ...last6MessagesOfHistory,
    { role: "user", content: currentMessage }
  ],
  stream: false,
  options: { temperature: 0.7, num_predict: 400 }
}
```
Timeout: **15 seconds**. If no response or error, falls through to Layer 3.

### Step 4 — Layer 3: Smart Fallback Engine
```typescript
const fallbackReply = await getSmartFallback(message, userId);
```
A comprehensive rule-based engine with **20+ topic handlers** that work without Ollama:
- Platform FAQ (Memory Vault, Family Tree, Events, etc.)
- NLP name matching against the database
- Tribe/clan lookup
- Family listing
- Greetings, help, corrections

---

## 4. NLP Techniques: How the Bot Understands Language

### Library: Compromise.js (`compromise`)
A lightweight (~250KB) JavaScript NLP library for in-process natural language understanding.

### Named Entity Recognition (NER)
```typescript
function extractPotentialNames(text: string): string[] {
    const doc = nlp(text);
    const people = doc.people().out('array');          // Detects person names
    const properNouns = doc.match('#ProperNoun').out('array'); // All proper nouns
    const combined = Array.from(new Set([...people, ...properNouns]));

    return combined
        .map(name => name.trim().replace(/[^\w\s].*$/, '').trim()) // Strip punctuation
        .filter(name => name.replace(/[^\w\s]/g, '').length >= 3   // Min 3 characters
            && !platformTerms.has(name));                           // Exclude platform terms
}
```

This is used to identify **who** the user is talking about — e.g., in "Who is Rose?" the NER extracts "Rose" and the system queries the database for a matching relative.

### Keyword Extraction for RAG
```typescript
const keywords = lowerQuery
    .split(' ')
    .map(w => w.replace(/[^\w]/g, ''))       // Strip punctuation
    .filter(word =>
        word.length >= 3 &&                  // Min 3 characters (catches short names)
        !stopWords.includes(word)            // Remove common words
    );
```
Keywords drive the deep search across Tribes, Clans, Relatives, and Memories.

### Intent Classification (Regex-Based)
```typescript
// Action intent
/\b(create|schedule|add|set up)\b.*\b(event|reunion|gathering|meeting)\b/

// Relationship queries
/\b(who is|tell me about|how old is|related to)\b/

// Family listing
/\b(list|show|family|members|relatives|siblings)\b/

// Platform topics
/\b(memory vault|vault|wills?|voice note|oral history)\b/

// Tribe/culture
/\b(tribe|clan|totem|tradition|acholi|baganda)\b/
```

---

## 5. RAG (Retrieval Augmented Generation)

RAG is the technique that makes the LLM "know" the user's personal data without being retrained. At query time, relevant data is **retrieved** from the database and **injected** into the LLM's context window.

### How `getDeepContext()` works:
```
User query: "Tell me about Rose"
    │
    ▼
NLP extracts: ["Rose"]
Keywords extracted: ["tell", "rose"]
    │
    ▼
Prisma queries:
  • Tribe: WHERE name CONTAINS "rose" OR id = user's tribeId
  • Clan: WHERE name CONTAINS "rose"
  • Relative: WHERE firstName CONTAINS "rose" OR bio CONTAINS "rose"
  • Memory: WHERE title CONTAINS "rose" OR description CONTAINS "rose"
    │
    ▼
Results assembled into context block:
  "=== RELEVANT RELATIVES FOUND ===
  • Mahoro Rose: Age 65, Occupation: Farmer, Bio: N/A"
    │
    ▼
Injected into system prompt → sent to Ollama
```

### How `getExtendedFamilyIds()` works (family tree traversal):
```
Starting from user's relativeId:
  1. Get self's fatherId, motherId, partners
  2. Get all children (where fatherId or motherId = self)
  3. Get siblings (share at least one parent)
  4. Get nieces/nephews (children of siblings)
  → Returns array of IDs
  → All relatives fetched in one prisma.findMany()
```

### KnowledgeBase (Golden Answers):
```typescript
// The KnowledgeBase table stores curated question-answer pairs
// Only entries with accuracy > 0.8 are used
prisma.knowledgeBase.findMany({
    where: {
        OR: [{ question: { contains: query } }, { answer: { contains: query } }],
        accuracy: { gt: 0.8 }
    },
    take: 3
})
```
These are pre-written correct answers that are prioritized over LLM responses.

---

## 6. Database Communication via Prisma ORM

**Prisma** is the bridge between TypeScript and the database. It provides type-safe queries, migrations, and a schema-first approach.

### Setup
```bash
# Install
npm install @prisma/client
npm install -D prisma

# Initialize (creates prisma/ folder)
npx prisma init

# After editing schema.prisma:
npx prisma generate      # Generates the TypeScript client
npx prisma migrate dev   # Creates and applies migrations
npx prisma db seed       # Runs the seed script

# View data in browser
npx prisma studio
```

### Schema Location
`backend/prisma/schema.prisma`

### Key Models Used by the Chatbot

```prisma
model User {
  id              String    @id @default(uuid())
  name            String
  email           String    @unique
  relativeId      String?   @unique  // ← Link to their node in the family tree
  relative        Relative? @relation("UserRelative", fields: [relativeId], references: [id])
}

model Relative {
  id          String   @id @default(uuid())
  firstName   String
  lastName    String
  gender      String
  dateOfBirth DateTime?
  bio         String?
  occupation  String?
  tribeId     String?
  clanId      String?
  totem       String?
  fatherId    String?
  motherId    String?
  userId      String?   @unique  // ← Reverse link: which user this node belongs to
  tribe       Tribe?   @relation(fields: [tribeId], references: [id])
  clan        Clan?    @relation(fields: [clanId], references: [id])
  user        User?    @relation("UserOwnedRelative", fields: [userId], references: [id])
}

model Tribe {
  id      String @id
  name    String @unique
  history String?
}

model KnowledgeBase {
  id       String @id @default(uuid())
  question String
  answer   String
  accuracy Float  // 0.0 → 1.0
}

model Memory {
  id          String @id
  title       String
  description String?
  type        String  // WILL, DEED, VOICE_NOTE, PHOTO, LETTER
}
```

### Example Chatbot Queries
```typescript
// Fetch user with tribe and clan
const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
        name: true,
        relativeId: true,
        relative: {
            select: {
                id: true,
                tribe: { select: { name: true } },
                clan: { select: { name: true } },
                totem: true
            }
        }
    }
});

// Find a family member by name
const relative = await prisma.relative.findFirst({
    where: {
        OR: [
            { firstName: { contains: name } },
            { lastName: { contains: name } }
        ]
    }
});

// Search memories for keyword
const memory = await prisma.memory.findFirst({
    where: {
        OR: [
            { title: { contains: keyword } },
            { description: { contains: keyword } }
        ]
    }
});
```

---

## 7. API Catalogue & Commands

All routes require `Authorization: Bearer <JWT>` unless noted otherwise.

### Authentication
| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/api/auth/register` | `{ name, email, password }` | Register a new user |
| POST | `/api/auth/login` | `{ email, password }` | Login, returns JWT |
| POST | `/api/auth/logout` | — | Invalidates session |
| POST | `/api/auth/forgot-password` | `{ email }` | Sends reset email |
| POST | `/api/auth/reset-password` | `{ token, newPassword }` | Resets password |

### Chat (AI)
| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/api/chat` | `{ message: string, history: [] }` | Send a chat message to the AI |

### User / Profile
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/profile` | Get current user's full profile |
| PUT | `/api/user/profile` | Update name, tribe, clan, totem, password |

### Relatives (Family Tree)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/relatives` | Get all relatives |
| GET | `/api/relatives/:id` | Get one relative by ID |
| POST | `/api/relatives` | Add a new relative |
| PUT | `/api/relatives/:id` | Update a relative |
| DELETE | `/api/relatives/:id` | Delete a relative |

### Tribes & Clans
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tribes` | List all tribes |
| GET | `/api/tribes/:id` | Get tribe details + history |
| POST | `/api/tribes` | Create a new tribe |
| GET | `/api/clans?tribeId=...` | List clans for a tribe |
| POST | `/api/clans` | Create a clan |

### Events
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | List all events |
| POST | `/api/events` | Create an event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

### Memory Vault
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/memories` | List all memories |
| POST | `/api/memories` | Upload a memory (file + metadata) |
| DELETE | `/api/memories/:id` | Delete a memory |

### Onboarding
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/onboarding/status` | Check if user completed onboarding |
| POST | `/api/onboarding/complete` | Submit onboarding (creates family tree) |
| POST | `/api/onboarding/skip` | Skip onboarding |

### Notifications
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications` | Get all notifications |
| PUT | `/api/notifications/:id/read` | Mark as read |

### Relationships
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/relationships/title?fromId=&toId=` | Get relationship title between two relatives |

---

## 8. Templates Used in the System

### Email Templates (Nodemailer)
Located in `backend/src/utils/mailer.ts`.

#### Welcome Email (on registration)
```typescript
// Triggered on: POST /api/auth/register
// Template: HTML with branding, user's name, and call-to-action button
sendWelcomeEmail(user.email, user.name);
```

#### Password Reset Email
```typescript
// Triggered on: POST /api/auth/forgot-password
// Template: HTML with a secure reset link (JWT-based), 1-hour expiry
sendPasswordResetEmail(user.email, resetToken);
```

### UI Component Templates (Radix UI + Tailwind)
- **Modal**: `AddRelativeModal`, `EditRelativeModal` — standardized dialog pattern
- **Side Panel**: `RelativeSideView` — drawer pattern for detailed views
- **Form inputs**: Standardized with Radix + Tailwind for accessible, validated forms
- **Toast notifications**: Framer Motion animated banners

### System Prompt Template (AI)
The AI's personality and context are injected via a structured template:
```
[PERSONALITY DEFINITION]
[DEEP THINKING RULES]
[PLATFORM KNOWLEDGE BASE]
[CULTURAL ENCYCLOPEDIA MODE]
[CURATED KNOWLEDGE BASE - from DB]
[DEEP HERITAGE CONTEXT - from RAG]
[CURRENT USER DATA - from DB]
[HOW TO RESPOND RULES]
```

### Relationship Service (`relationshipService.ts`)
Computes relationship titles using **BFS (Breadth-First Search)** through the family graph:
```
getRelationshipTitle(fromId, toId)
→ "father" / "mother" / "sibling" / "grandfather" / "uncle" / etc.
```

---

## 9. Setting Up the AI for a Different System

This AI pattern works for **any domain-specific assistant** (hospital, law firm, school, etc.). Here's how to replicate it:

### Step 1 — Install Ollama (free, local LLM server)
```bash
# Download from https://ollama.com
# Pull a model:
ollama pull llama3.2       # Recommended (3GB, fast)
ollama pull mistral        # Alternative
ollama pull phi3           # Lightweight (800MB)

# Test it works:
curl http://localhost:11434/api/chat -d '{
  "model": "llama3.2",
  "messages": [{"role":"user","content":"Hello"}],
  "stream": false
}'
```

### Step 2 — Install NLP (Compromise.js)
```bash
npm install compromise
```
Use it to extract entities from user queries:
```typescript
const nlp = require('compromise');
const doc = nlp("Schedule a meeting with John next Friday");
const people = doc.people().out('array');   // ["John"]
const dates = doc.dates().out('array');     // ["next Friday"]
const topics = doc.topics().out('array');   // ["meeting"]
```

### Step 3 — Design your domain's database schema
Define your Prisma schema around your domain:
```prisma
// For a hospital:
model Patient { id, name, diagnosis, doctorId }
model Doctor  { id, name, specialization, patients Patient[] }
model Record  { id, patientId, description, date }
```

### Step 4 — Build your `buildSystemPrompt()` function
```typescript
async function buildSystemPrompt(userId: string, query: string) {
    // 1. Fetch user's relevant data from DB
    const user = await prisma.user.findUnique({ where: { id: userId }, include: { ... } });
    
    // 2. RAG: fetch domain-relevant context based on query keywords
    const context = await getRelevantContext(query);
    
    // 3. Return assembled prompt
    return `You are [SYSTEM NAME] Assistant...
    
    === USER DATA ===
    ${userContext}
    
    === RELEVANT DATA ===  
    ${context}
    
    === GUIDELINES ===
    [YOUR RULES]`;
}
```

### Step 5 — Wire up the three-layer response pipeline
```typescript
export const chat = async (req, res) => {
    const { message, history } = req.body;
    const userId = req.user.id;
    
    // Layer 1: Action engine (direct DB writes)
    const action = await handleActions(message, userId);
    if (action.executed) return res.json({ reply: action.reply });
    
    // Layer 2: LLM with enriched context
    const prompt = await buildSystemPrompt(userId, message);
    const llmReply = await tryOllama(message, history, prompt);
    if (llmReply) return res.json({ reply: llmReply });
    
    // Layer 3: Rule-based fallback
    const fallback = await getSmartFallback(message, userId);
    res.json({ reply: fallback });
};
```

### Step 6 — Add the KnowledgeBase table
```prisma
model KnowledgeBase {
  id       String @id @default(uuid())
  question String
  answer   String
  accuracy Float  // How confident you are this answer is correct (0.0-1.0)
  domain   String // e.g., "medical", "legal", "heritage"
}
```
Populate it with your domain's FAQ. These are the chatbot's "sure answers" used before and after the LLM.

### Step 7 — Environment Variables
```env
DATABASE_URL=file:./your-system.db   # or postgresql://...
OLLAMA_HOST=localhost
OLLAMA_PORT=11434
OLLAMA_MODEL=llama3.2
JWT_SECRET=your-strong-secret
PORT=5000
```

---

## 10. Backend Dependencies

### Production
```json
{
  "@prisma/client": "^5.22.0",      // ORM client
  "axios": "^1.13.2",               // HTTP requests (Ollama)
  "bcryptjs": "^3.0.3",             // Password hashing
  "compression": "^1.8.1",          // Gzip response compression
  "compromise": "^14.14.5",         // NLP library
  "cookie-parser": "^1.4.7",        // Cookie middleware
  "cors": "^2.8.5",                 // CORS headers
  "date-fns": "^4.1.0",             // Date utilities
  "dotenv": "^17.2.3",              // .env loading
  "express": "^5.2.1",              // HTTP framework
  "express-rate-limit": "^8.2.1",   // Rate throttling
  "helmet": "^8.1.0",               // Security headers
  "hpp": "^0.2.3",                  // HTTP Parameter Pollution
  "jsonwebtoken": "^9.0.3",         // JWT generation/verification
  "multer": "^2.0.2",               // File uploads
  "node-cache": "^5.1.2",           // In-memory caching
  "node-cron": "^4.2.1",            // Scheduled jobs
  "zod": "^4.2.0"                   // Input validation
}
```

### Development
```json
{
  "nodemailer": "^7.0.12",          // Email sending
  "prisma": "^5.22.0",              // ORM + migration CLI
  "ts-node": "^10.9.2",             // Run TS directly
  "typescript": "^5.9.3"            // TypeScript compiler
}
```

### Install all at once
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

---

## 11. Frontend Dependencies

### Production
```json
{
  "@balkangraph/familytree.js": "^1.9.47",  // Interactive family tree
  "@radix-ui/react-slot": "^1.1.0",         // Headless UI primitives
  "axios": "^1.7.9",                         // API calls
  "class-variance-authority": "^0.7.1",      // Tailwind variant management
  "clsx": "^2.1.1",                          // Conditional class names
  "date-fns": "^4.1.0",                      // Date formatting
  "framer-motion": "^11.14.4",               // Animations
  "leaflet": "^1.9.4",                       // Maps
  "lucide-react": "^0.468.0",                // Icons
  "react": "^18.3.1",                        // UI framework
  "react-dom": "^18.3.1",                    // DOM rendering
  "react-leaflet": "^4.2.1",                 // React wrapper for Leaflet
  "react-router-dom": "^7.0.2",              // Client-side routing
  "recharts": "^2.15.0",                     // Charts
  "tailwind-merge": "^2.5.5",                // Smart Tailwind class merging
  "tailwindcss-animate": "^1.0.7"            // Animation utilities for Tailwind
}
```

### Dev
```json
{
  "@vitejs/plugin-react": "^4.3.4",     // Vite React plugin
  "autoprefixer": "^10.4.20",           // CSS vendor prefixing
  "eslint": "^9.17.0",                  // Linting
  "postcss": "^8.4.49",                 // CSS processing
  "tailwindcss": "^3.4.16",             // Utility CSS framework
  "typescript": "~5.6.2",               // TypeScript compiler
  "vite": "^6.0.4"                      // Build tool
}
```

### Install and run frontend
```bash
cd frontend
npm install
npm run dev       # Dev server at http://localhost:5173
npm run build     # Production build
npm run preview   # Preview production build
```

---

## 12. Security Architecture

### Layer 1: Transport Security
- All API requests validated by custom `xssSanitizer` middleware (strips script tags, encoded attacks from all `req.body`, `req.params`, `req.query`)
- Helmet sets secure HTTP headers: `X-Frame-Options`, `Content-Security-Policy`, `HSTS`, etc.
- HPP prevents HTTP Parameter Pollution attacks

### Layer 2: Rate Limiting
```typescript
// Configured in app.ts
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,   // 15 minutes window
    max: 100                     // Max 100 requests per IP
});
```

### Layer 3: Authentication
```typescript
// JWT issued on login
jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Verified on every protected route via authMiddleware
jwt.verify(token, process.env.JWT_SECRET);
```

### Layer 4: Data Security
- Passwords: `bcrypt.hash(password, 12)` — 12 rounds
- Database: All user data stored per-account; no cross-user data exposure
- File uploads: Multer restricts file types and sizes

### Layer 5: Session Management
- **Idle Logout**: Frontend tracks user inactivity. After configurable duration, auto-logout is triggered.
- **Online/Offline detection**: Auto-logout when browser goes offline (closes tab/network drops)

---

## 13. Database Schema & Portability

### Switching from SQLite to PostgreSQL
```prisma
// backend/prisma/schema.prisma — change ONE line:
datasource db {
  provider = "postgresql"  // was "sqlite"
  url      = env("DATABASE_URL")
}
```

```env
# backend/.env — update the URL:
DATABASE_URL="postgresql://user:password@localhost:5432/heritage_nexus"
```

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

### Running Diagnostic Scripts
Scripts in `backend/scripts/` can inspect and repair data:
```bash
npx ts-node scripts/peekDB.ts          # View all counts
npx ts-node scripts/deepCheck.ts       # Check user-relative linkage
npx ts-node scripts/healLinkage.ts     # Repair broken user→relative links
npx ts-node scripts/repairTribe.ts     # Assign tribe to relatives missing it
```

---

## 14. Environment Configuration

`backend/.env`:
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=file:./prisma/heritage.db

# JWT
JWT_SECRET=your-strong-random-secret-here

# Email (SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Ollama (AI)
OLLAMA_HOST=localhost
OLLAMA_PORT=11434
OLLAMA_MODEL=llama3.2
```

---

## Quick Start Commands (Full System)

```bash
# 1. Clone and install
git clone <repo>
cd heritage

# 2. Install root dependencies
npm install

# 3. Install backend + setup DB
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
cd ..

# 4. Install frontend
cd frontend
npm install
cd ..

# 5. Run everything
npm run dev        # Runs both backend (port 5000) and frontend (port 5173)

# OR separately:
npm run backend    # Backend only
npm run frontend   # Frontend only
```

---

*Document generated from Heritage Nexus codebase analysis. For questions about extending the AI to other domains, refer to Section 9.*
