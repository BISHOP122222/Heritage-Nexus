const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const users = await prisma.user.findMany();
    console.log('Current Users in DB:');
    users.forEach(u => {
        console.log(`- Email: ${u.email}, Name: ${u.name}, PasswordHash: ${u.password.substring(0, 10)}...`);
    });
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
