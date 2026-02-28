import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const TRIBES = [
    { name: 'Baganda', traditions: ['Kanzu', 'Matooke', 'Kwanjula', 'Busuti'], totem: 'Lungfish', clans: ['Mamba', 'Nkima', 'Lugave', 'Ngeye', 'Njovu'] },
    { name: 'Banyankole', traditions: ['Eshabwe', 'Ekyeyere', 'Okuhingira', 'Kitagururo'], totem: 'Long-horned Cattle', clans: ['Bahinda', 'Bashambo', 'Baitira'] },
    { name: 'Basoga', traditions: ['Emwanyi', 'Malwa', 'Imbalu'], totem: 'Bushbuck', clans: ['BaiseIgaga', 'BaiseNgobi'] },
    { name: 'Acholi', traditions: ['Bwola', 'Orak', 'Mato Oput'], totem: 'Elephant', clans: ['Payira', 'Patiko'] },
    { name: 'Langi', traditions: ['Moko', 'Awitong'], totem: 'Lion', clans: ['Arak', 'Okarowok'] },
    { name: 'Banyoro', traditions: ['Empaako', 'Runyege'], totem: 'Baboon', clans: ['Babito', 'Basita'] },
    { name: 'Batoro', traditions: ['Empaako', 'Amakondere'], totem: 'Monkey', clans: ['Babito', 'Bapiina'] },
    { name: 'Bakiga', traditions: ['Ekizino', 'Mubisi'], totem: 'Crested Crane', clans: ['Ba-Mungwe', 'Ba-Musigi'] },
    { name: 'Bagisu', traditions: ['Imbalu', 'Kamalewa'], totem: 'Fox', clans: ['Bhalasi', 'Mukasu'] },
    { name: 'Iteso', traditions: ['Ajosi', 'Malwa'], totem: 'Ostrich', clans: ['Irarak', 'Ipagat'] }
];

const PLATFORM_FAQS = [
    { q: 'How do I add a family member?', a: 'Go to the **Family Tree** section and click the **Plus (+)** icon on an existing node or use the "Add Relative" button.' },
    { q: 'Where are my photos?', a: 'Your family photos are stored in the **My Photos** gallery accessible from the main navigation.' },
    { q: 'Can I store voice notes?', a: 'Yes! Use the **Memory Vault** to upload voice notes and secure audio recordings of your elders.' },
    { q: 'How do I create an event?', a: 'Navigate to the **Events** tab and click "Create Event" to schedule reunions or gatherings.' },
    { q: 'What is a totem?', a: 'A totem is a sacred symbol (often an animal or plant) that represents a clan. It is a key part of your heritage.' },
    { q: 'What is the Memory Vault?', a: 'The Memory Vault is a secure digital safe for Wills, Land Deeds, Voice Notes, and sensitive family documents.' },
    { q: 'How do I change my profile?', a: 'Visit **Settings** to update your name, tribe, clan, and account preferences.' },
    { q: 'Who can see my data?', a: 'By default, your family data is private. You can choose to share events or memories with specific family members.' }
];

async function train() {
    console.log('--- Starting MASSIVE AI Training Segment ---');
    let count = 0;

    // 1. Generate Platform Training (Approx 300 variations)
    for (const faq of PLATFORM_FAQS) {
        const phrases = [
            `How do I ${faq.q.toLowerCase()}`,
            `Tell me how to ${faq.q.toLowerCase()}`,
            `Where is the option for ${faq.q.toLowerCase()}`,
            `Help me with ${faq.q.toLowerCase()}`,
            `I want to ${faq.q.toLowerCase()}`,
            `Can you show me where to ${faq.q.toLowerCase()}`,
            `Guide for ${faq.q.toLowerCase()}`,
            `Information on ${faq.q.toLowerCase()}`,
            `I am lost, how to ${faq.q.toLowerCase()}`,
            `System guide for ${faq.q.toLowerCase()}`
        ];
        for (const v of phrases) {
            await upsertKB(v.replace(/\?|\./g, '').trim() + '?', faq.a, 'PLATFORM');
            count++;
        }
    }

    // 2. Generate Tribe & Tradition Training (Approx 800+ variations)
    for (const tribe of TRIBES) {
        const categories = [
            { q: `What are the traditions of the ${tribe.name}?`, a: `The ${tribe.name} are known for their rich traditions including ${tribe.traditions.join(', ')}.` },
            { q: `Tell me about ${tribe.name} history.`, a: `The ${tribe.name} have a deep history rooted in East Africa, known for their unique culture and ${tribe.traditions[0]}.` },
            { q: `What is the totem for ${tribe.name}?`, a: `Many families within the ${tribe.name} tribe identify with the **${tribe.totem}** as their primary or significant totem.` },
            { q: `How do ${tribe.name} celebrate weddings?`, a: `Wedding celebrations among the ${tribe.name} often involve ceremonies like **${tribe.traditions[tribe.traditions.length - 1]}**.` },
            { q: `What clans does the ${tribe.name} have?`, a: `The ${tribe.name} tribe consists of several clans, including: ${tribe.clans.join(', ')}.` },
            { q: `Tell me about ${tribe.name} culture.`, a: `Culture in ${tribe.name} is centered around ${tribe.traditions[1]} and a strong sense of community via their ${tribe.clans.length} main clans.` }
        ];

        for (const cat of categories) {
            const prefixes = [
                'Explain ', 'Tell me about ', 'Details on ', 'I want to know ', 'What is ',
                'Can you describe ', 'History of ', 'Customs of ', 'Traditions regarding ',
                'Scholar insight on ', 'Information about ', 'Why do ', 'How do ',
                'Who are ', 'Where do ', 'Heritage of '
            ];
            for (const p of prefixes) {
                const question = (p + cat.q.replace(/What are the |Tell me about |How do |What is /i, '')).trim();
                await upsertKB(question, cat.a, 'TRIBE');
                count++;
            }
        }
    }

    console.log(`✅ Training complete. ${count} Golden entries added to KnowledgeBase.`);
}

async function upsertKB(question: string, answer: string, category: string) {
    try {
        await prisma.knowledgeBase.upsert({
            where: { question },
            update: { answer, category, isSystem: true, accuracy: 1.0 },
            create: { question, answer, category, isSystem: true, accuracy: 1.0 }
        });
    } catch (e) {
        // Ignore unique constraint errors during massive insert if any
    }
}

train().catch(console.error).finally(() => prisma.$disconnect());
