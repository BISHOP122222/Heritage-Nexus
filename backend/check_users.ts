import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function check() {
    const users = await prisma.user.findMany();
    console.log('--- USERS IN DATABASE ---');
    users.forEach(u => {
        console.log(`Email: [${u.email}] (ID: ${u.id}) Active: ${u.isActive}`);
        console.log(`Email Length: ${u.email.length}`);
    });
    console.log('--- END USERS ---');
}

check().finally(() => prisma.$disconnect());
