const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.findUnique({ where: { email: 'milanjohnson09@gmail.com' } });
    if (!user) {
        console.log('User not found');
        return;
    }
    const isMatch = await bcrypt.compare('password123', user.password);
    console.log(`Password match for milanjohnson09@gmail.com: ${isMatch}`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
