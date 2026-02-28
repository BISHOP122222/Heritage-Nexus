const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding Heritage System (JS)...');
    try {
        const admin = await prisma.user.create({
            data: {
                email: 'admin@heritage.com',
                name: 'Heritage Admin',
                password: 'admin_pass',
                role: 'ADMIN',
            },
        });
        console.log('Created admin:', admin.id);

        const tribe = await prisma.tribe.create({
            data: {
                name: 'Buganda',
                description: 'Test Tribe',
            },
        });
        console.log('Created tribe:', tribe.id);
        console.log('JS seeding completed.');
    } catch (err) {
        console.error('SEED ERROR:', err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
