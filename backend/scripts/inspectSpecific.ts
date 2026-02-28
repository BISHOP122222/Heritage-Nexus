import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('--- TARGETED INSPECTION ---');
    try {
        const hope = await prisma.relative.findFirst({
            where: {
                OR: [
                    { firstName: 'Hope', lastName: 'Carona' },
                    { id: 'ab0aceaa-c7e2-4b5d-bc48-6cbdad2d1154' }
                ]
            }
        });

        if (!hope) {
            console.log('Hope Carona not found.');
            return;
        }

        console.log('Child:', hope.firstName, hope.lastName, 'ID:', hope.id);
        console.log('  fatherId:', hope.fatherId);
        console.log('  motherId:', hope.motherId);

        if (hope.fatherId) {
            const father = await prisma.relative.findUnique({ where: { id: hope.fatherId } });
            console.log('Father:', father?.firstName, father?.lastName, 'ID:', father?.id);
        }

        if (hope.motherId) {
            const mother = await prisma.relative.findUnique({ where: { id: hope.motherId } });
            console.log('Mother:', mother?.firstName, mother?.lastName, 'ID:', mother?.id);
        }

        if (hope.fatherId && hope.motherId) {
            const partnership = await (prisma.partnership as any).findFirst({
                where: {
                    OR: [
                        { personAId: hope.fatherId, personBId: hope.motherId },
                        { personAId: hope.motherId, personBId: hope.fatherId }
                    ]
                }
            });
            console.log('Partnership exists:', !!partnership);
            if (partnership) {
                console.log('Partnership Details:', partnership);
            }
        }

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
