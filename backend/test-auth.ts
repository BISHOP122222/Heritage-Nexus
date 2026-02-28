import axios from 'axios';

const BASE_URL = 'http://localhost:5001/api';

async function testAuth() {
    console.log('--- Heritage Auth Diagnostic ---');
    const testEmail = `test_${Date.now()}@example.com`;
    const testPassword = 'Password123!';

    // 1. Test Registration
    try {
        console.log(`Testing Registration with: ${testEmail}`);
        const regRes = await axios.post(`${BASE_URL}/auth/register`, {
            name: 'Test User',
            email: testEmail,
            password: testPassword
        });
        console.log('[PASS] Registration successful');
    } catch (err: any) {
        console.error('[FAIL] Registration failed:', err.response?.data || err.message);
        return;
    }

    // 2. Test Login
    try {
        console.log(`Testing Login with: ${testEmail}`);
        const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: testEmail,
            password: testPassword
        });
        console.log('[PASS] Login successful. Token received.');
    } catch (err: any) {
        console.error('[FAIL] Login failed:', err.response?.data || err.message);
    }

    console.log('--- Diagnostic Complete ---');
}

testAuth();
