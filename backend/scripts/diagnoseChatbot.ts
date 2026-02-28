import { PrismaClient } from '@prisma/client';
import http from 'http';

const prisma = new PrismaClient();

async function diagnose() {
    console.log('--- CHATBOT DIAGNOSTICS ---');

    // 1. Check Users and Relatives
    try {
        const userCount = await prisma.user.count();
        const relativeCount = await prisma.relative.count();
        console.log(`Users: ${userCount}`);
        console.log(`Relatives: ${relativeCount}`);

        const users = await prisma.user.findMany({
            include: { relative: true }
        });

        console.log('\nUsers vs Relatives:');
        users.forEach(u => {
            console.log(`- User: ${u.name} (${u.email}) | Link: ${u.relativeId ? 'YES (' + u.relative?.firstName + ' ' + u.relative?.lastName + ')' : 'NO'}`);
        });

        const rose = await prisma.relative.findFirst({
            where: {
                OR: [
                    { firstName: { contains: 'Rose' } },
                    { lastName: { contains: 'Rose' } }
                ]
            }
        });
        console.log(`\nRose Search: ${rose ? 'FOUND (' + rose.firstName + ' ' + rose.lastName + ')' : 'NOT FOUND'}`);

    } catch (err) {
        console.error('DB Error:', err);
    }

    // 2. Check Ollama
    console.log('\nChecking Ollama...');
    const body = JSON.stringify({
        model: 'llama3.2',
        messages: [{ role: 'user', content: 'hello' }],
        stream: false
    });

    const options = {
        hostname: 'localhost',
        port: 11434,
        path: '/api/chat',
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
    };

    const req = http.request(options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            console.log(`Ollama Status: ${res.statusCode}`);
            try {
                const json = JSON.parse(data);
                console.log('Ollama Response Received');
            } catch (e) {
                console.log('Ollama response not JSON');
            }
        });
    });

    req.on('error', (e) => console.log(`Ollama connection failed: ${e.message}`));
    req.write(body);
    req.end();

    await prisma.$disconnect();
}

diagnose();
