import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkLinkage() {
    try {
        const users = await prisma.user.findMany({
            include: { relative: true }
        });

        console.log('--- USER DATA ---');
        users.forEach(u => {
            console.log(`- User: ${u.name} (${u.email})`);
            console.log(`  relativeId: ${u.relativeId}`);
            console.log(`  Link Status: ${u.relative ? 'LINKED to ' + u.relative.firstName + ' ' + u.relative.lastName : 'NOT LINKED'}`);
        });

        const relatives = await prisma.relative.findMany({
            select: { id: true, firstName: true, lastName: true, userId: true }
        });

        console.log('\n--- RELATIVE DATA ---');
        relatives.forEach(r => {
            console.log(`- Relative: ${r.firstName} ${r.lastName} (ID: ${r.id})`);
            console.log(`  userId: ${r.userId}`);
        });

        // Check for "Mwebesa" or "John" specifically
        const mwebesa = relatives.find(r =>
            r.firstName.toLowerCase().includes('mwebesa') ||
            r.lastName.toLowerCase().includes('mwebesa') ||
            r.firstName.toLowerCase().includes('john') ||
            r.lastName.toLowerCase().includes('john')
        );

        if (mwebesa) {
            console.log(`\nPotential Match Found: ${mwebesa.firstName} ${mwebesa.lastName} (ID: ${mwebesa.id})`);
        } else {
            console.log('\nNo relative found matching name "Mwebesa" or "John"');
        }

    } catch (err) {
        console.error(err);
    } finally {
        await prisma.$disconnect();
    }
}

checkLinkage();
