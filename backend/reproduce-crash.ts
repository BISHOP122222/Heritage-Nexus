import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

async function reproduceCrash() {
    console.log('--- Heritage Crash Reproduction ---');
    const testEmail = `repro_${Date.now()}@example.com`;
    const testPassword = 'Password123!';

    try {
        console.log('Registering fresh user...');
        await axios.post(`${BASE_URL}/auth/register`, {
            name: 'Repro User',
            email: testEmail,
            password: testPassword
        });

        console.log('Logging in...');
        const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: testEmail,
            password: testPassword
        });
        const token = loginRes.data.token;
        console.log('Logged in successfully.');

        console.log('Hitting cached route /heritage/tribes multiple times...');
        for (let i = 1; i <= 3; i++) {
            console.log(`Attempt ${i}...`);
            const tribesRes = await axios.get(`${BASE_URL}/heritage/tribes`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log(`Attempt ${i} Status: ${tribesRes.status}`);
        }

        console.log('Hitting another cached route /heritage/clans...');
        const clansRes = await axios.get(`${BASE_URL}/heritage/clans`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`Clans Status: ${clansRes.status}`);

        console.log('Caching test complete. If the server is still up, we may have a different issue.');

    } catch (err: any) {
        if (err.code === 'ECONNREFUSED' || err.code === 'ECONNRESET') {
            console.error('[CRASH] Server terminated during request!');
        } else {
            console.error('Request failed:', err.response?.data || err.message);
        }
    }

    console.log('--- Reproduction Complete ---');
}

reproduceCrash();
