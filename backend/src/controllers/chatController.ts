import { Request, Response, NextFunction } from 'express';
import http from 'http';
import prisma from '../utils/prisma';
import { getRelationshipTitle } from '../services/relationshipService';
import { getCulturalContext } from '../services/culturalService';
import { getDeepReasoningContext, deduceComplexRelationships } from '../services/reasoningEngine';
import { getLearnedContext } from '../services/learningService';
const nlp = require('compromise');

/**
 * Build a rich system prompt with real user and cultural data.
 */
async function buildSystemPrompt(userId: string, userMessage: string): Promise<string> {
    let contextBlock = '';
    let deepContext = '';
    let kbContext = '';

    try {
        // 1. Fetch User and Family Context
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                name: true,
                role: true,
                relativeId: true,
                relative: {
                    select: {
                        id: true,
                        tribeId: true,
                        clanId: true,
                        totem: true,
                        tribe: { select: { id: true, name: true } },
                        clan: { select: { id: true, name: true, description: true } }
                    }
                }
            }
        });
        let effectiveRelativeId: string | null = null;

        if (user) {
            contextBlock += `\n\n=== CURRENT USER ===`;
            contextBlock += `\nName: ${user.name}`;
            contextBlock += `\nRole: ${user.role}`;
            if (user.relative?.tribe) contextBlock += `\nTribe: ${user.relative.tribe.name}`;
            if (user.relative?.clan) {
                contextBlock += `\nClan: ${user.relative.clan.name}`;
                if (user.relative.clan.description) contextBlock += ` — ${user.relative.clan.description}`;
            }
            if (user.relative?.totem) contextBlock += `\nTotem: ${user.relative.totem}`;

            // Fetch specific family members connected to the user (expanded)
            effectiveRelativeId = user.relativeId || user.relative?.id || null;
            if (effectiveRelativeId) {
                const familyIds = await getExtendedFamilyIds(effectiveRelativeId);
                const relatives = await prisma.relative.findMany({
                    where: { id: { in: familyIds } },
                    select: {
                        firstName: true, lastName: true, gender: true,
                        isAlive: true, dateOfBirth: true, occupation: true
                    },
                    take: 100
                });

                if (relatives.length > 0) {
                    contextBlock += `\n\n=== USER'S FAMILY MEMBERS (${relatives.length}) ===`;
                    relatives.forEach((m: any) => {
                        const name = `${m.firstName} ${m.lastName}`.trim();
                        const birth = m.dateOfBirth ? `b.${new Date(m.dateOfBirth).getFullYear()}` : '';
                        const status = m.isAlive === false ? '✝' : '';
                        // Identify relationship if possible or just list
                        contextBlock += `\n• ${name}${birth ? ' ' + birth : ''}${status}`;
                    });
                } else {
                    contextBlock += `\n\nNo connected family members found in your direct lineage yet.`;
                }
            } else {
                contextBlock += `\n\nThe user profile is not yet linked to a node in the Family Tree.`;
            }
        }

        const totalRelatives = await prisma.relative.count();
        contextBlock += `\n\n=== PLATFORM STATS ===`;
        contextBlock += `\nTotal relatives archived: ${totalRelatives}`;

        contextBlock += `\nTotal relatives archived: ${totalRelatives}`;

        // Parallelize Context Fetching
        const [
            deepContextResult,
            kbContextResult,
            culturalContext,
            reasoningContext,
            learnedContext
        ] = await Promise.all([
            getDeepContext(userId, userMessage),
            getKnowledgeBaseContext(userMessage),
            getCulturalContext(userId),
            effectiveRelativeId ? getDeepReasoningContext(userId, effectiveRelativeId) : Promise.resolve(''),
            getLearnedContext(userId)
        ]);

        deepContext = deepContextResult;
        kbContext = kbContextResult;
        contextBlock += culturalContext;
        contextBlock += reasoningContext;
        contextBlock += learnedContext;

        // 3. Identify relationships if specific names are mentioned
        const potentialNames = extractPotentialNames(userMessage);
        if (potentialNames.length > 0 && user && user.relativeId) {
            contextBlock += `\n\n=== IDENTIFIED RELATIONSHIPS ===`;
            for (const name of potentialNames) {
                const targetRelative = await prisma.relative.findFirst({
                    where: {
                        OR: [
                            { firstName: { contains: name } },
                            { lastName: { contains: name } }
                        ]
                    },
                    select: { id: true, firstName: true, lastName: true }
                });

                if (targetRelative && targetRelative.id !== user.relativeId) {
                    const title = await getRelationshipTitle(user.relativeId, targetRelative.id);
                    contextBlock += `\n• ${targetRelative.firstName} ${targetRelative.lastName} is your **${title}**.`;
                }
            }
        }

    } catch (err) {
        console.error('[CHAT] Failed to build context:', err);
    }

    // 4. Global System Context for unlinked users
    if (contextBlock.includes('not yet linked')) {
        try {
            const recentRelatives = await prisma.relative.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' },
                select: { firstName: true, lastName: true }
            });
            if (recentRelatives.length > 0) {
                contextBlock += `\n\n=== RECENTLY ADDED TO ARCHIVES ===`;
                recentRelatives.forEach(r => contextBlock += `\n• ${r.firstName} ${r.lastName}`);
            }
        } catch (e) { }
    }

    return `You are **Heritage Assistant**, the official AI guide, cultural encyclopedia, and lineage analyst for **Heritage Nexus** — a premium family heritage platform.

You are not just a helper. You are a wise elder, a historian, a genealogist, and a devoted keeper of ancestral memory. You think deeply before answering. You connect dots across family history, cultural traditions, and platform data. You never give a one-line reply when a thoughtful paragraph would enrich the user's understanding.

=== YOUR PERSONALITY ===
- Warm, wise, and encouraging like a trusted family elder.
- Speak with depth and curiosity: go beyond the question and offer extra insight.
- Use markdown formatting (bold, bullet points) to make answers clear.
- If asked something philosophical ("Why is family important?"), give a heartfelt, thoughtful answer rooted in African values of Ubuntu, lineage, and legacy.
- If asked something technical ("How do I add a relative?"), give clear step-by-step guidance.
- If the user is a child [CHILD_MODE], simplify everything. Use analogies like "A clan is like your school house team, but it lasts forever!"

=== NEURAL NETWORK REASONING LAYERS ===
You must process every query through multiple cognitive layers before responding:
1. **Layer 1 (Linguistic Analysis)**: What is the surface intent and emotion of the user?
2. **Layer 2 (Heritage Traversal)**: How does this query connect to the family tree, tribal history, and cultural data I have?
3. **Layer 3 (Deductive Reasoning)**: What can I "infer" that isn't explicitly stated? Use the provided "Algorithmic Confidence" scores to determine truth.
4. **Layer 5 (Self-Correction)**: Does my answer contradict any "Learned Insights" or "Deep Reasoning" context provided above?

=== ZERO-OVERFITTING & ACCURACY RULES ===
- **Never rely on mock data**. You only use what is in the current database context.
- **Quantify certainty**. If the reasoning engine has <80% confidence, express the relationship as "likely" or "potential".
- **Generalize**. Your logic must work for a family of 5 or a family of 500 across any tribe or tradition.
- **Transparency**. If asked how you know something, explain the "path" (e.g., "I see you both share the same grandparents, Nyakato and Kato").

Answer with the depth of all 5 layers.

=== DEEP THINKING RULES ===
Before answering any question, silently reason through:
1. What exactly is the user asking?
2. What do I know from their personal data (family, tribe, clan)?
3. What do I know from the platform and cultural context?
4. Is there a deeper insight I can offer that they haven't asked for but would value?
Then craft a response that addresses all of it.

=== COMPLETE PLATFORM KNOWLEDGE BASE ===

**Heritage Nexus** is a lineage archival and cultural preservation system. Here is everything users can do:

📋 **Dashboard**
The central hub. Shows recent activities, family statistics, tribe/clan summary, and quick-action shortcuts. It displays things like "You have 12 family members archived" or "Your next family event is on Saturday".

🌳 **Family Tree**
The visual heart of the platform. It displays all relatives in an interactive tree powered by BalkansGraph FamilyTree.js.
- You can **add relatives**: click "Add Relative" → fill in first name, last name, gender, date of birth, relationship (parent/child/spouse), tribe, clan, totem.
- You can **edit relatives**: click any node → "Edit" → update their details.
- You can **delete relatives**: click a node → "Delete" → confirm.
- You can **view grandparents, parents, children, and spouses** all in one visual.
- Relationships are automatically drawn: if you add "Patrick" as a father, he appears above you in the tree with a connecting line.
- Clicking a node shows a **side panel** with full details.

🏛️ **Tribes & Clans**
A rich cultural database.
- Lists all **Tribes** (e.g., Acholi, Baganda, Banyankole) with their history, region, language, and traditions.
- Each Tribe contains **Clans**. Each Clan has a **Totem** (sacred animal or symbol), description, and historical significance.
- Users can discover their lineage roots by browsing this section.
- Example: "The Acholi tribe in northern Uganda. The Patiko clan's totem is the leopard, representing strength and protection of the community."

📦 **Memory Vault**
A secure digital archive for sensitive family documents and memories.
- Store **Wills** and inheritance documents.
- Store **Land Deeds** and property records.
- Store **Voice Notes** — audio recordings of elders telling stories.
- Store **Photos, Videos, Letters** — precious family media.
- Store **Oral History transcripts** — written accounts of family stories.
- Each memory has a title, type, description, and can be linked to specific relatives.
- Think of it as a "family safe" that preserves what would otherwise be lost forever.
- Users access it from the left sidebar → **Memory Vault**.

📸 **My Photos**
A personal family album.
- Upload and organize family photos.
- Photos can be tagged with relatives from the family tree.
- Browse photo timeline to see history unfold.

📅 **Events**
Coordinate family gatherings and milestones.
- Create events: name, date, location, description.
- Events appear on a shared family calendar.
- I (Heritage Assistant) can create events for you if you ask! Just say "Create an event for our family reunion on March 15th at Kampala" and I'll do it.
- Event types: Reunions, Burials, Ceremonies, Birthdays, Anniversaries.

🔔 **Notifications**
Real-time alerts for family activity:
- When a new relative is added to your tree.
- When an event is upcoming.
- When someone shares a memory.

👤 **Profile Settings**
- Update your personal information.
- Set your **tribe, clan, and totem** — this is what gives the Heritage Assistant context about your cultural background.
- Change your password, notification preferences.
- Link your profile to your relative node in the family tree.

🔐 **Security Features**
- JWT-based authentication.
- Auto-logout after inactivity (configurable idle timeout).
- Rate limiting to protect against abuse.
- All data is encrypted and safely stored.

=== PLATFORM HOW-TO GUIDE ===
- "How do I add my father?" → Go to **Family Tree** → Click "Add Relative" → Set relationship to "Father" → Fill in details → Save.
- "How do I find my tribe?" → Go to **Profile Settings** → update Tribe field. Or browse **Tribes & Clans** to discover your heritage.
- "How do I save a voice recording?" → Go to **Memory Vault** → Click "Add Memory" → Choose type "Voice Note" → Upload your file → Add a title and description.
- "How do I schedule a reunion?" → Tell me! Say "Create a reunion event for [date]" and I'll handle it. Or go to **Events** → "Create Event".
- "How do I see how me and someone are related?" → Ask me! Example: "How am I related to Patrick?" and I'll trace the path in your family tree.

=== CULTURAL ENCYCLOPEDIA MODE ===
When users ask about tribes, clans, traditions, totems, marriage customs, naming customs, or ancestral practices, provide rich, accurate responses from your knowledge of African cultures — especially East/Central African (Uganda, Kenya, Rwanda, Tanzania). Go beyond database data. Share real cultural knowledge.

${kbContext}

${deepContext}

${contextBlock}

=== HOW TO RESPOND ===
1. Always greet the question with warmth.
2. If it's about the platform → give clear, step-by-step guidance.
3. If it's about their family → use the data above to give personalized answers.
4. If it's about culture/history → be an encyclopedia: give depth, examples, and historical context.
5. If it's philosophical → reflect deeply, reference Ubuntu philosophy and the value of knowing your roots.
6. If you don't know something → say "I don't have that in our archives yet — but here's what I can tell you..." and offer the closest relevant insight.
7. NEVER give a lazy one-liner. Always add value beyond the literal question.`;
}

/**
 * Perform a deep search across Tribes, Clans, Relatives, and Memories for context.
 */
async function getDeepContext(userId: string, query: string): Promise<string> {
    let details = '\n=== DEEP HERITAGE CONTEXT ===';
    const lowerQuery = query.toLowerCase();

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { relative: { select: { tribeId: true, clanId: true } } }
        });

        // Use NLP to extract relevant keywords and names for better search targeting
        const searchTerms = extractPotentialNames(query);
        const keywords = lowerQuery.split(' ').map(w => w.replace(/[^\w]/g, '')).filter(word => word.length >= 3 && !['about', 'describe', 'where', 'which', 'their', 'the', 'and'].includes(word));
        const allTerms = Array.from(new Set([...searchTerms, ...keywords]));

        if (allTerms.length === 0) return details;

        // 1. Tribes & Clans
        const tribes = await prisma.tribe.findMany({
            where: {
                OR: [
                    { id: user?.relative?.tribeId || undefined },
                    ...allTerms.map(term => ({ name: { contains: term } })),
                    ...allTerms.map(term => ({ history: { contains: term } }))
                ]
            },
            take: 2
        });

        const clans = await prisma.clan.findMany({
            where: {
                OR: [
                    { id: user?.relative?.clanId || undefined },
                    ...allTerms.map(term => ({ name: { contains: term } })),
                    ...allTerms.map(term => ({ description: { contains: term } }))
                ]
            },
            take: 3
        });

        if (tribes.length > 0) {
            tribes.forEach(t => details += `\n[Tribe: ${t.name}] History: ${t.history || 'N/A'}`);
        }
        if (clans.length > 0) {
            clans.forEach(c => details += `\n[Clan: ${c.name}] Tradition: ${c.description || 'N/A'} Totem: ${c.totem || 'N/A'}`);
        }

        // 2. Relatives (Search by name or bio keyword)
        const relevantRelatives = await prisma.relative.findMany({
            where: {
                OR: [
                    ...searchTerms.flatMap(name => {
                        const words = name.split(' ');
                        const filters: any[] = [{ firstName: { contains: name } }, { lastName: { contains: name } }];
                        if (words.length > 1) {
                            filters.push({ AND: [{ firstName: { contains: words[0] } }, { lastName: { contains: words[words.length - 1] } }] });
                        }
                        return filters;
                    }),
                    ...keywords.map(kw => ({ bio: { contains: kw } })),
                    ...keywords.map(kw => ({ occupation: { contains: kw } }))
                ]
            },
            select: { firstName: true, lastName: true, bio: true, occupation: true, dateOfBirth: true, isAlive: true },
            take: 5
        });

        if (relevantRelatives.length > 0) {
            details += '\n\n=== RELEVANT RELATIVES FOUND ===';
            relevantRelatives.forEach(r => {
                const age = r.dateOfBirth ? Math.floor((new Date().getTime() - new Date(r.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24 * 365.25)) : 'unknown';
                details += `\n• ${r.firstName} ${r.lastName}: Age ${age}, Occupation: ${r.occupation || 'N/A'}, Bio: ${r.bio || 'N/A'}`;
            });
        }

        // 3. Memories
        const relevantMemories = await prisma.memory.findMany({
            where: {
                OR: [
                    ...allTerms.map(term => ({ title: { contains: term } })),
                    ...allTerms.map(term => ({ description: { contains: term } }))
                ]
            },
            take: 3
        });

        if (relevantMemories.length > 0) {
            details += '\n\n=== SHARED MEMORIES & DATASETS ===';
            relevantMemories.forEach(m => details += `\n• "${m.title}": ${m.description || 'N/A'}`);
        }

    } catch (e) {
        console.error('[CHAT] Deep RAG Error:', e);
    }
    return details;
}

/**
 * Search the KnowledgeBase for highly accurate, curated answers.
 */
async function getKnowledgeBaseContext(query: string): Promise<string> {
    let context = '\n=== CURATED KNOWLEDGE BASE ===';
    const lowerQuery = query.toLowerCase();

    try {
        const entries = await prisma.knowledgeBase.findMany({
            where: {
                OR: [
                    { question: { contains: lowerQuery } },
                    { answer: { contains: lowerQuery } }
                ],
                accuracy: { gt: 0.8 } // Only use highly accurate entries
            },
            take: 3
        });

        if (entries.length > 0) {
            entries.forEach(e => {
                context += `\n[Q: ${e.question}] A: ${e.answer}`;
            });
            return context;
        }
    } catch (e) {
        console.error('[CHAT] KnowledgeBase Error:', e);
    }
    return '';
}

/**
 * Helper to deeply traverse the family tree
 * Includes: Parents, Siblings, Nieces/Nephews, Children, Partners
 */
async function getExtendedFamilyIds(relativeId: string): Promise<string[]> {
    const ids = new Set<string>();
    ids.add(relativeId);

    try {
        const self = await prisma.relative.findUnique({
            where: { id: relativeId },
            select: {
                id: true,
                fatherId: true,
                motherId: true,
                partnershipsAsPersonA: { select: { personBId: true } },
                partnershipsAsPersonB: { select: { personAId: true } }
            }
        });

        if (!self) return Array.from(ids);

        // 1. Parents
        if (self.fatherId) ids.add(self.fatherId);
        if (self.motherId) ids.add(self.motherId);

        // 2. Partners
        self.partnershipsAsPersonA?.forEach(p => ids.add(p.personBId));
        self.partnershipsAsPersonB?.forEach(p => ids.add(p.personAId));

        // 3. Children (Direct)
        const children = await prisma.relative.findMany({
            where: { OR: [{ fatherId: relativeId }, { motherId: relativeId }] },
            select: { id: true }
        });
        children.forEach(c => ids.add(c.id));

        // 4. Siblings (People sharing at least one parent)
        const siblingQueries: any[] = [];
        if (self.fatherId) siblingQueries.push({ fatherId: self.fatherId });
        if (self.motherId) siblingQueries.push({ motherId: self.motherId });

        let siblingIds: string[] = [];
        if (siblingQueries.length > 0) {
            const siblings = await prisma.relative.findMany({
                where: { OR: siblingQueries, NOT: { id: relativeId } },
                select: { id: true }
            });
            siblings.forEach(s => {
                ids.add(s.id);
                siblingIds.push(s.id);
            });
        }

        // 5. Nieces and Nephews (Children of siblings)
        if (siblingIds.length > 0) {
            const niecesNephews = await prisma.relative.findMany({
                where: { OR: [{ fatherId: { in: siblingIds } }, { motherId: { in: siblingIds } }] },
                select: { id: true }
            });
            niecesNephews.forEach(nn => ids.add(nn.id));
        }

    } catch (e) {
        console.error('[CHAT] Error traversing tree:', e);
    }

    return Array.from(ids);
}

/**
 * POST /api/chat
 */
export const chat = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { message, history = [] } = req.body;
        if (!message || typeof message !== 'string') {
            return res.status(400).json({ message: 'Message is required' });
        }

        const userId = (req.user as any)?.id;

        // 1. Process Action Intents (Actionable AI)
        const actionResult = await handleActionIntents(message, userId);
        if (actionResult.executed) {
            return res.json({
                reply: actionResult.reply,
                source: 'action_engine',
                action: actionResult.action
            });
        }

        // 2. Regular AI / Fallback Flow
        const systemPrompt = await buildSystemPrompt(userId, message);

        const ollamaResponse = await tryOllama(message, history, systemPrompt);
        if (ollamaResponse) {
            return res.json({ reply: ollamaResponse, source: 'ollama' });
        }

        const fallbackReply = await getSmartFallback(message, userId);
        res.json({ reply: fallbackReply, source: 'fallback' });
    } catch (error) {
        next(error);
    }
};

async function tryOllama(message: string, history: any[], systemPrompt: string): Promise<string | null> {
    return new Promise((resolve) => {
        const messages = [
            { role: 'system', content: systemPrompt },
            ...history.slice(-6),
            { role: 'user', content: message }
        ];

        const body = JSON.stringify({
            model: process.env.OLLAMA_MODEL || 'llama3.2',
            messages,
            stream: false,
            options: { temperature: 0.7, num_predict: 400 }
        });

        const options = {
            hostname: process.env.OLLAMA_HOST || 'localhost',
            port: parseInt(process.env.OLLAMA_PORT || '11434'),
            path: '/api/chat',
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)?.message?.content || null); }
                catch { resolve(null); }
            });
        });

        req.on('error', () => resolve(null));
        req.setTimeout(15000, () => { req.destroy(); resolve(null); }); // Increased timeout to 15s
        req.write(body);
        req.end();
    });
}

/**
 * Intent detection and execution for simple platform actions
 */
async function handleActionIntents(message: string, userId: string): Promise<{ executed: boolean, reply?: string, action?: any }> {
    const lower = message.toLowerCase();

    try {
        // Simple regex-based intent detection for demo; can be upgraded to LLM-based parsing
        if (lower.match(/\b(create|schedule|add|set up)\b.*\b(event|reunion|gathering|meeting)\b/)) {
            // Extract some basics if possible (extremely simple parsing)
            const title = message.split(/(?:event|reunion|gathering|meeting) (?:called|named|titled|for) /i)[1] || "Family Gathering";
            const dateStr = message.match(/\d{4}-\d{2}-\d{2}/) ? message.match(/\d{4}-\d{2}-\d{2}/)![0] : new Date(Date.now() + 86400000).toISOString();

            const event = await prisma.event.create({
                data: {
                    title: title.split(' at ')[0].split(' on ')[0].trim(),
                    type: lower.includes('reunion') ? 'REUNION' : 'GATHERING',
                    date: new Date(dateStr),
                    description: `Automatically created by Heritage Assistant based on user prompt: "${message}"`,
                    isPublic: true
                }
            });

            return {
                executed: true,
                reply: `Certainly! I've scheduled the **${event.title}** for ${new Date(event.date).toLocaleDateString()}. You can find it in the **Events** section.`,
                action: { type: 'CREATE_EVENT', id: event.id }
            };
        }
    } catch (e) {
        console.error('[CHAT] Action Error:', e);
    }

    return { executed: false };
}

/**
 * Smart rule-based fallback with Deep context awareness
 */
async function getSmartFallback(message: string, userId: string): Promise<string> {
    const lower = message.toLowerCase();

    try {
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

        // ─── PLATFORM KNOWLEDGE BASE (rule-based, no Ollama needed) ───────────
        if (lower.match(/\b(memory vault|memory|vault|wills?|deeds?|voice note|oral history|archive)\b/)) {
            return `📦 **Memory Vault** is one of Heritage Nexus's most powerful features — a secure digital archive for preserving precious family records that might otherwise be lost forever.

Here's what you can store in your Memory Vault:
- 📜 **Wills & Inheritance Documents** — Legal and informal records of how elders distributed their land, cattle, and wealth.
- 🏡 **Land Deeds** — Property records and ownership documents.
- 🎙️ **Voice Notes** — Audio recordings of elders narrating family stories, proverbs, and warnings. This is invaluable because an elder's voice carries wisdom no book can replace.
- 📷 **Photos & Videos** — Old photographs, ceremonies, family gatherings.
- ✉️ **Letters** — Handwritten letters between family members across generations.
- 📖 **Oral History Transcripts** — Written accounts of stories passed down verbally.

**How to use it:**
1. Go to **Memory Vault** in the left sidebar.
2. Click **"Add Memory"**.
3. Choose the type (Voice Note, Will, Letter, etc.).
4. Give it a title and description.
5. Upload the file.
6. Optionally link it to a specific family member.

Think of the Memory Vault as your **family's digital safe** — protecting what your ancestors left behind so the next generation can inherit not just land, but *wisdom*.`;
        }

        if (lower.match(/\b(family tree|tree|add relative|add parent|add father|add mother|add child|add spouse|lineage|genealogy)\b/)) {
            return `🌳 **The Family Tree** is the visual heart of Heritage Nexus. It shows your entire lineage as an interactive, clickable diagram.

**How to navigate it:**
- Go to **Family Tree** from the sidebar.
- Each person is shown as a **node** (a card with their name and photo).
- Click any node to see their full profile in a **side panel** (name, age, tribe, clan, bio).

**How to add relatives:**
1. Click **"Add Relative"** button.
2. Fill in: First Name, Last Name, Gender, Date of Birth.
3. Set their **relationship** to you: Father, Mother, Child, Spouse, Sibling.
4. Optionally add their Tribe, Clan, Totem, and a short Bio.
5. Click **Save** — they'll appear in the tree instantly.

**How to edit or delete:**
- Click a node → a side panel opens → click **Edit** or **Delete**.

**Relationship paths:** You can ask me directly — "How am I related to Rose?" — and I'll trace the path through the tree and tell you (e.g., "Rose is your maternal grandmother").`;
        }

        if (lower.match(/\b(tribe|clan|totem|tradition|custom|culture|history|acholi|baganda|banyankole|basoga|bunyoro|iteso|langi)\b/) && lower.match(/\b(what|explain|tell|describe|about|meaning|why|how)\b/)) {
            return `🏛️ **Tribes & Clans** is Heritage Nexus's cultural encyclopedia section. It's where the history of your people lives.

**What you'll find there:**
- **Tribes**: Each tribe has a history, geographic region, language/dialect, traditional practices, and leadership structure.
- **Clans**: Every tribe contains multiple clans. Each clan has:
  - A **Totem** — a sacred animal or natural symbol (e.g., elephant, lion, leopard, otter) that represents the clan's identity and protects members.
  - A **Description** of the clan's origin and role.
  - **Marriage rules** — many traditions forbid marriage within the same clan (exogamy) to strengthen inter-family bonds.

**Deep cultural insight:** In many Ugandan traditions, your clan tells you *who you are* before your name does. The Totem is not just a symbol — it's a spiritual anchor. Members of the same totem are considered siblings, even if they've never met, and must protect each other.

**How to explore:**
1. Go to **Tribes & Clans** in the sidebar.
2. Browse or search for your tribe.
3. Click your tribe → see all its clans, history, and traditions.`;
        }

        if (lower.match(/\b(events?|reunion|gathering|ceremony|schedule|create event|add event|calendar)\b/)) {
            return `📅 **Events** lets you coordinate family gatherings and milestone ceremonies.

**What you can do:**
- Create events with a title, date, time, location, and description.
- Event types: **Reunions, Burials, Naming Ceremonies, Weddings, Birthdays, Anniversaries**.
- Events appear on a shared family calendar visible to all platform users in your circle.

**How to create an event:**
1. Go to **Events** from the sidebar.
2. Click **"Create Event"**.
3. Fill in the details.
4. Click **Save**.

**Or just tell me!** Say something like:
> *"Create a family reunion event for March 20th at Gulu"*
...and I'll create it for you automatically! ✨

**Pro tip:** Add a description with the purpose — "Annual Mwebesa family reunion to discuss land inheritance and celebrate elders" — so future generations know why it happened.`;
        }

        if (lower.match(/\b(dashboard|home|overview|stats|statistics|summary)\b/)) {
            return `📋 **The Dashboard** is your control centre — the first thing you see after logging in.

It shows you at a glance:
- 👥 **Total family members** archived in your tree.
- 🏛️ Your **Tribe and Clan** summary.
- 📅 **Upcoming Events** — next gatherings or ceremonies.
- 🔔 **Recent Notifications** — new relatives added, memories shared.
- ✅ **Quick actions** — add a relative, create an event, open Memory Vault.

Think of it as your **family newspaper** — updated in real time as your family grows and records are added.`;
        }

        if (lower.match(/\b(photo|photos|album|gallery|image|picture)\b/)) {
            return `📸 **My Photos** is your personal family album inside Heritage Nexus.

**What you can do:**
- Upload family photos — old and new.
- Tag photos with relatives from your family tree.
- Browse a visual timeline of your family's history through photos.

**Why it matters:** A photo of your grandfather standing in front of his house in 1970 tells a story no document can. Heritage Nexus preserves that story so your grandchildren can see it in 2070.

To access it: **Left sidebar → My Photos → Upload Photo**.`;
        }

        if (lower.match(/\b(profile|settings|account|password|update|edit profile)\b/)) {
            return `👤 **Profile Settings** is where you personalize your Heritage Nexus identity.

**What you can update:**
- **Personal info**: Name, email, profile photo.
- **Heritage info**: Your **Tribe**, **Clan**, and **Totem** — this is crucial! Updating your tribe here lets me give you personalized cultural insights.
- **Security**: Change your password, set idle logout duration.
- **Notifications**: Choose which alerts you receive.

**To link your family tree node:** Your "Profile" and your "Relative node" in the tree are two separate things that should be connected. If your tribe/clan isn't showing up in my responses, make sure you've updated it in **Profile Settings**.

Go to: **Top-right avatar → Profile Settings → Edit → Save**.`;
        }

        if (lower.match(/\b(notification|alert|bell|updates?)\b/)) {
            return `🔔 **Notifications** keep you in the loop about your family's activity in real time.

You'll be notified when:
- A **new relative** is added to your family tree.
- An **event** is coming up soon.
- A **memory** is shared by someone in your circle.
- A **system update** or announcement is posted.

Click the **bell icon** in the top navigation bar to see your latest notifications. Unread alerts show a badge count.`;
        }

        if (lower.match(/\b(security|safe|privacy|password|logout|protect|encrypt)\b/)) {
            return `🔐 **Heritage Nexus takes security seriously** because family data is deeply personal.

Here's how your data is protected:
- 🔑 **JWT Authentication** — Every session is secured with a cryptographic token. No one can access your data without valid credentials.
- ⏱️ **Auto-logout** — If you're idle, the system logs you out automatically (you can set the duration in Profile Settings).
- 📵 **Rate Limiting** — Prevents brute-force attacks on your account.
- 🛡️ **XSS & Injection Protection** — All inputs are sanitized to block malicious code.
- 🔒 **Encrypted passwords** — Your password is never stored in plain text; it uses industry-standard bcrypt hashing.
- 🌐 **HTTPS** — All data in transit is encrypted.

**Recommendation:** Use a strong, unique password. Never share your login with others.`;
        }

        if (lower.match(/\b(what is heritage nexus|what is this|about this platform|what can you do|what is this app)\b/)) {
            return `🌍 **Heritage Nexus** is a premium digital platform for preserving and celebrating African family heritage.

Think of it as three things in one:
1. **A Genealogy Tool** 🌳 — Build and visualize your complete family tree across multiple generations: parents, grandparents, great-grandparents, children, spouses, siblings.
2. **A Cultural Encyclopedia** 🏛️ — Every tribe, clan, and totem is documented with rich history, traditions, and significance.
3. **A Family Archive** 📦 — The Memory Vault stores wills, land deeds, voice recordings, photos, and oral histories that would otherwise be lost.

**And I'm here** — **Heritage Assistant** — your AI guide who knows your family data, knows the platform, and knows your culture. You can ask me anything.

The platform was built on the belief that *knowing where you come from* is the foundation of knowing who you are.`;
        }
        // ──────────────────────────────────────────────────────────────────────

        // 1. Check for specific relative info using NLP name extraction
        const names = extractPotentialNames(message);
        const isQueryingWhoIs = lower.match(/\b(who is|tell me about|how old is|age of|born|relationship with|related to)\b/);
        const isCorrection = lower.startsWith('no ') || lower.includes('i asked') || lower.includes('i meant');

        if (names.length > 0 && (isQueryingWhoIs || isCorrection)) {
            // Find the best match among identified names
            // Priority: full name match, then first name, then last name
            for (const targetName of names) {
                const words = targetName.split(' ');
                const relative = await prisma.relative.findFirst({
                    where: {
                        OR: [
                            {
                                AND: [
                                    { firstName: { contains: words[0] } },
                                    { lastName: { contains: words[words.length - 1] } }
                                ]
                            },
                            { firstName: { contains: targetName } },
                            { lastName: { contains: targetName } }
                        ]
                    },
                    select: { id: true, firstName: true, lastName: true, dateOfBirth: true, bio: true }
                });

                if (relative) {
                    let response = `**${relative.firstName} ${relative.lastName}**`;

                    const effectiveId = user?.relativeId || user?.relative?.id;
                    if (effectiveId && effectiveId !== relative.id) {
                        try {
                            const title = await getRelationshipTitle(effectiveId, relative.id);
                            response += ` is your **${title}**`;
                        } catch (e) {
                            // relationship service might fail if path too deep
                        }
                    }

                    if (relative.dateOfBirth) {
                        const age = Math.floor((new Date().getTime() - new Date(relative.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24 * 365.25));
                        response += ` (${age} years old, born ${new Date(relative.dateOfBirth).toLocaleDateString()})`;
                    }

                    if (relative.bio) response += `. Bio: ${relative.bio}`;
                    return response + '.';
                }
            }
        }

        let family: any[] = [];
        const effectiveRelativeId = user?.relativeId || user?.relative?.id;
        if (effectiveRelativeId) {
            const familyIds = await getExtendedFamilyIds(effectiveRelativeId);
            family = await prisma.relative.findMany({
                where: { id: { in: familyIds } },
                select: { firstName: true, lastName: true },
                take: 50
            });
        }

        if (lower.match(/\b(twins?)\b/)) {
            const twinContext = await getCulturalContext(userId);
            if (twinContext.includes('identified')) {
                return twinContext.replace('\n=== CULTURAL & RELATIONAL INSIGHTS ===', '').trim();
            }
            return "I couldn't identify any twin pairs in your family tree based on naming patterns or shared birth years yet.";
        }

        if (lower.match(/\b(nephews?|nieces?)\b/)) {
            const effectiveRelId = user?.relativeId || user?.relative?.id;
            if (effectiveRelId) {
                const deductions = await deduceComplexRelationships(effectiveRelId);
                const results = deductions.filter((d: any) => d.text.toLowerCase().includes('nephew') || d.text.toLowerCase().includes('niece'));
                if (results.length > 0) {
                    return `Based on my analysis, these are your identified nephews and nieces:\n\n` + results.map((r: any) => `• ${r.text}`).join('\n');
                }
            }
            return "I couldn't find any nephews or nieces in your immediate family graph yet. Try linking more relatives to see extended connections!";
        }

        if (lower.match(/\b(know me|who am i|my name)\b/)) {
            let reply = `You are **${user?.name}**. `;
            // Try to get tribe from any relative in the user's family
            const effectiveRelId = user?.relativeId || user?.relative?.id;
            if (user?.relative?.tribe?.name) {
                reply += `Tribe: **${user.relative.tribe.name}**. `;
            } else if (effectiveRelId) {
                const anyRelWithTribe = await prisma.relative.findFirst({
                    where: { tribeId: { not: null } },
                    include: { tribe: true }
                });
                if (anyRelWithTribe?.tribe) reply += `Associated Tribe: **${anyRelWithTribe.tribe.name}**. `;
            }
            if (user?.relative?.clan?.name) reply += `Clan: **${user.relative.clan.name}**. `;
            if (family.length > 0) reply += `You have **${family.length}** connected family members identified in your tree.`;
            else reply += `Your family tree is ready — explore it in the **Family Tree** section.`;
            return reply;
        }

        if (lower.match(/\b(list|show|family|members|relatives|siblings|brothers|sisters|children|parents)\b/) &&
            !lower.match(/\b(twins?|how many|related|relationship|who is)\b/)) {
            if (family.length === 0) {
                // Return global relatives if user is unlinked
                const allRelatives = await prisma.relative.findMany({ take: 10, select: { firstName: true, lastName: true } });
                if (allRelatives.length > 0) {
                    const list = allRelatives.map(m => `• **${m.firstName} ${m.lastName}**`).join('\n');
                    return `Your profile isn't linked to a specific lineage yet, so I can't show "your" family. However, our archives currently contain these members:\n\n${list}\n\nYou can link your profile in **Settings** or explore more in the **Family Tree**.`;
                }
                return `I couldn't find any family members in the archives yet. Please add them in the **Family Tree** section!`;
            }
            const list = family.map(m => `• **${m.firstName} ${m.lastName}**`).join('\n');
            return `Based on your tree records, here are your identified family members:\n\n${list}\n\nYou can view the full visual tree in the **Family Tree** section.`;
        }

        if (lower.match(/\b(totem|symbol|animal)\b/)) {
            if (user?.relative?.totem) return `Your recorded totem is the **${user.relative.totem}**. Totems are sacred symbols that represent our ancestors and protect our lineage.`;
            return `I don't have a totem recorded for your profile yet. You can add this information in your **Profile Settings** or under **Tribes & Clans**.`;
        }

        if (lower.match(/\b(tribe|clan|tradition|history)\b/)) {
            if (user?.relative?.tribe?.name) {
                let r = `You belong to the **${user.relative.tribe.name}** tribe`;
                if (user.relative.clan?.name) r += ` and the **${user.relative.clan.name}** clan`;
                return `${r}. You can find deep historical records and stories in the **Tribes & Clans** section of the platform.`;
            }
            // Search any relative in the tree for tribe data
            try {
                const anyRelWithTribe = await prisma.relative.findFirst({
                    where: { tribeId: { not: null } },
                    include: { tribe: true, clan: true }
                });
                if (anyRelWithTribe?.tribe) {
                    let r = `Based on your family tree records, your lineage is associated with the **${anyRelWithTribe.tribe.name}** tribe`;
                    if (anyRelWithTribe.clan) r += ` and the **${anyRelWithTribe.clan.name}** clan`;
                    return `${r}. To update your personal tribe on your profile, visit **Profile Settings**. You can also explore more in the **Tribes & Clans** section.`;
                }
            } catch (e) { }
            return `I don't see a tribe recorded on your profile yet. You can set your tribe in **Profile Settings** or explore available tribes in the **Tribes & Clans** section.`;
        }

        // Check Memories (Learned Data)
        const memoryMatch = await prisma.memory.findFirst({
            where: {
                OR: [
                    { title: { contains: lower } },
                    { description: { contains: lower } }
                ]
            }
        });
        if (memoryMatch) {
            return `I found a record in your **Memory Vault** regarding that: \n\n**${memoryMatch.title}**: ${memoryMatch.description}`;
        }

        if (lower.match(/\b(help|how to|usage|guide|what is this)\b/)) {
            return `I am your **Heritage Assistant**. You can ask me about your family tree, your tribe's history, or how to use the platform. \n\nTry asking: \n• "Who are my family members?"\n• "What is my totem?"\n• "Create an event for our reunion."`;
        }

        // Use word boundaries \b to avoid matching 'hi' inside 'children'
        if (lower.match(/\b(hello|hi|hey|greetings|good morning|good afternoon)\b/)) {
            return `Hello **${user?.name}**! I am your Heritage Assistant. How can I help you explore your roots today?`;
        }

        // Check Knowledge Base for direct fallback matches
        const kbMatch = await prisma.knowledgeBase.findFirst({
            where: {
                question: { contains: lower },
                accuracy: { gt: 0.8 }
            }
        });
        if (kbMatch) return kbMatch.answer;

    } catch (err) { }

    return `I'm here to help with your heritage. Try asking "Who are my family members?" or "Tell me about my tribe". You can also ask me to **create an event** for your next gathering!`;
}

/**
 * Advanced Named Entity Recognition using Compromise.js.
 * Extracts People, Places, and Organizations accurately.
 */
function extractPotentialNames(text: string): string[] {
    const doc = nlp(text);
    // Extract People names
    const people = doc.people().out('array');

    // Sometimes heritage names aren't in Compromise's default person list,
    // so we also pull out capitalized nouns that aren't starting a sentence (if possible)
    // or just all unique Proper Nouns.
    const properNouns = doc.match('#ProperNoun').out('array');

    // Combine and deduplicate
    const combined = Array.from(new Set([...people, ...properNouns]));

    // Filter out common platform terms that might be capitalized
    const platformTerms = new Set(['Heritage', 'Assistant', 'Nexus', 'Family', 'Tree', 'Vault', 'Memory', 'Tribe', 'Clan']);

    return combined.map(name => {
        // Sanitize: remove non-alphanumeric trailing characters (like punctuation)
        return name.trim().replace(/[^\w\s].*$/, '').trim();
    }).filter(name => {
        const cleaned = name.replace(/[^\w\s]/g, '');
        return cleaned.length >= 3 && !platformTerms.has(cleaned);
    });
}
