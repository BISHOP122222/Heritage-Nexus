import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const kato = await prisma.relative.findFirst({
        where: {
            OR: [
                { firstName: { contains: 'kato' } },
                { lastName: { contains: 'kato' } }
            ]
        }
    });

    if (kato) {
        console.log('Kato Record:', JSON.stringify(kato, null, 2));
    } else {
        console.log('Kato not found');
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
