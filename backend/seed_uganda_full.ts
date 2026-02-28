import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

interface ClanData {
    name: string;
    totem?: string;
}

interface TribeData {
    name: string;
    totem: string;
    description: string;
    clans: (string | ClanData)[];
}

const tribesData: TribeData[] = [
    {
        name: 'Banyankole',
        totem: 'Cows (Long-horned)',
        description: 'Pastoralists (Bahima) and agriculturalists (Bairu) from south-western Uganda. Famous for their long-horned Ankole cattle and the Ekitaguriro dance.',
        clans: [
            { name: 'Abatsyaba', totem: 'Enkyende (Monkey)' },
            { name: 'Abahinda', totem: 'Nkima (Monkey)' },
            { name: 'Abashambo', totem: 'Epwa (Girl with no breasts)' },
            { name: 'Abagahe', totem: 'Ente Ngoobe (Striped Cow)' },
            { name: 'Abasinga', totem: 'Ente (Cow)' },
            { name: 'Abaiti', totem: 'Ente (Cow)' },
            { name: 'Abahweju', totem: 'Ente (Cow)' },
            { name: 'Abayangwe', totem: 'Enkyende (Monkey)' }
        ]
    },
    {
        name: 'Baganda',
        totem: 'Various',
        description: 'The largest tribe in Uganda, located in the central region along Lake Victoria. Known for their centralized kingdom (Buganda) and rich cultural heritage including the Kasubi Tombs.',
        clans: [
            { name: 'Mmamba', totem: 'Lungfish' },
            { name: 'Lugave', totem: 'Pangolin' },
            { name: 'Ngeye', totem: 'Colobus Monkey' },
            { name: 'Njovu', totem: 'Elephant' },
            { name: 'Mpologoma', totem: 'Lion' },
            { name: 'Nkima', totem: 'Monkey' },
            { name: 'Ngonge', totem: 'Otter' },
            { name: 'Ffumbe', totem: 'Civet Cat' },
            { name: 'Mpeewo', totem: 'Oribi' },
            { name: 'Ngabi', totem: 'Bushbuck' },
            { name: 'Nnyonyi', totem: 'Bird' },
            { name: 'Nseenene', totem: 'Grasshopper' },
            { name: 'Mutima', totem: 'Heart' },
            { name: 'Mbogo', totem: 'Buffalo' },
            { name: 'Nswaswa', totem: 'Monitor Lizard' },
            { name: 'Ntalaganya', totem: 'Duiker' },
            { name: 'Nvubu', totem: 'Hippo' }
        ]
    },
    {
        name: 'Basoga',
        totem: 'Various',
        description: 'Located in eastern Uganda across the Nile. They are united under the Kyabazinga and share a lineage closely related to the Baganda.',
        clans: [
            { name: 'Baise-Ngobi', totem: 'Ngobi (Bushbuck)' },
            { name: 'Baise-Igaga', totem: 'Igaga' },
            { name: 'Baise-Musu', totem: 'Musu (Cane Rat)' },
            { name: 'Balwa', totem: 'Ndu Ntono (Lungfish)' },
            { name: 'Basikwe', totem: 'Butiko (Mushroom)' },
            { name: 'Butanda', totem: 'Ndhaza (Reedbuck)' },
            { name: 'Bwire', totem: 'Ndu Entono (Lungfish)' }
        ]
    },
    {
        name: 'Bakiga',
        totem: 'Various',
        description: '"People of the mountains" from the Kigezi region. Known for their physical strength, terraced farming, and the energetic Ekizino dance.',
        clans: [
            { name: 'Abasigi', totem: 'Birds' },
            { name: 'Abagyesera', totem: 'Enjojo (Elephant)' },
            { name: 'Abasahi', totem: 'Partridge' },
            { name: 'Abungura', totem: 'Heart' },
            { name: 'Abasonga', totem: 'Cow' },
            { name: 'Ba Mungwe', totem: 'Engabi (Antelope)' },
            { name: 'Ba Kinyagiro', totem: 'Ente Engoobe (Striped Cow)' },
            { name: 'Ba Mugara', totem: 'Oburunga' }
        ]
    },
    {
        name: 'Batooro',
        totem: 'Lion',
        description: 'Split from Bunyoro in the 19th century. They inhabit the amazingly beautiful region near the Rwenzori mountains and are ruled by the Omukama of Tooro.',
        clans: [
            { name: 'Ababiito', totem: 'Engabi (Bushbuck)' },
            { name: 'Abasiita', totem: 'Obusito (Milk)' },
            { name: 'Abagweri', totem: 'Millet' },
            { name: 'Abagimu', totem: 'Engabi (Bushbuck)' },
            { name: 'Abakurungo', totem: 'Ente Y\'entimba (Spotted Cow)' },
            { name: 'Abasingo', totem: 'Engo (Leopard)' }
        ]
    },
    {
        name: 'Banyoro',
        totem: 'Various',
        description: 'From the Bunyoro-Kitara Kingdom, one of the most powerful ancient kingdoms in East Africa. Keepers of the Omukama\'s traditions.',
        clans: [
            { name: 'Ababiito', totem: 'Engabi (Bushbuck)' },
            { name: 'Abahinda', totem: 'Nkima (Monkey)' },
            { name: 'Abasiita', totem: 'Obusito (Milk)' },
            { name: 'Abachwezi', totem: 'Ente (Cow)' }
        ]
    },
    {
        name: 'Langi',
        totem: 'Rhino',
        description: 'Nilotic speakers from northern Central Uganda. They have a unique political system and were historically fierce warriors.',
        clans: ['Arak', 'Okarowok', 'Atek', 'Lira', 'Bako']
    },
    {
        name: 'Acholi',
        totem: 'Elephant',
        description: ' Luo people from Northern Uganda, known for their complex chiefdoms and the Bwola dance, traditionally performed for royalty.',
        clans: ['Payira', 'Koc', 'Patiko', 'Lamogi', 'Atyak']
    },
    {
        name: 'Iteso',
        totem: 'Various',
        description: 'Nilo-Hamitic people from Eastern Uganda. Traditionally pastoralists and agriculturalists, known for their music and usage of the Akogo thumb piano.',
        clans: ['Irarak', 'Ikomolo', 'Ingariama', 'Ikaribwok']
    },
    {
        name: 'Bagisu (Bamasaba)',
        totem: 'Various',
        description: 'Living on the slopes of Mt. Elgon. Famous for the Imbalu circumcision ceremony which initiates boys into manhood.',
        clans: ['Wanale', 'Mubuya', 'Tikau', 'Lutseshe']
    }
];

async function seedUganda() {
    console.log('Seeding Comprehensive Ugandan Data...');

    for (const tribe of tribesData) {
        console.log(`Processing Tribe: ${tribe.name}...`);

        const t = await prisma.tribe.upsert({
            where: { name: tribe.name },
            update: {
                description: tribe.description,
                totem: tribe.totem
            },
            create: {
                name: tribe.name,
                totem: tribe.totem,
                description: tribe.description
            }
        });

        for (const clanData of tribe.clans) {
            const clanName = typeof clanData === 'string' ? clanData : clanData.name;
            const clanTotem = typeof clanData === 'string' ? undefined : clanData.totem;

            // Handle legacy "Name (Totem)" format if string
            let finalName = clanName;
            let finalTotem = clanTotem;

            if (typeof clanData === 'string' && clanName.includes('(')) {
                const match = clanName.match(/(.*?) \((.*?)\)/);
                if (match) {
                    finalName = match[1];
                    finalTotem = match[2];
                }
            }

            await prisma.clan.upsert({
                where: {
                    name_tribeId: {
                        name: finalName,
                        tribeId: t.id
                    }
                },
                update: {
                    totem: finalTotem,
                    description: `The ${finalName} clan of the ${tribe.name} people.` // Default description
                },
                create: {
                    name: finalName,
                    tribeId: t.id,
                    totem: finalTotem,
                    description: `The ${finalName} clan of the ${tribe.name} people.`
                }
            });
        }
    }

    console.log('--- SEEDING COMPLETE ---');
}

seedUganda().finally(() => prisma.$disconnect());
