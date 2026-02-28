const { PrismaClient } = require('@prisma/client');
export { };
const prisma = new PrismaClient();

async function main() {
    const tribes = await prisma.tribe.findMany({ select: { name: true, history: true } });
    const memories = await prisma.memory.findMany({ select: { title: true, description: true } });
    const relatives = await prisma.relative.findMany({
        select: { firstName: true, lastName: true, bio: true, occupation: true, dateOfBirth: true }
    });

    console.log('Tribes:', tribes.length);
    console.log('Memories:', memories.length);
    console.log('Relatives:', relatives.length);

    if (relatives.length > 0) console.log('Sample Relative:', relatives[0]);
    if (memories.length > 0) console.log('Sample Memory:', memories[0]);
}

main().catch(console.error).finally(() => prisma.$disconnect());
