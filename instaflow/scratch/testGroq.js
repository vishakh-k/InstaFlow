require('dotenv').config();
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function test() {
    console.log('Testing Groq API...');
    try {
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: 'Hello' }],
            model: 'llama-3.3-70b-versatile',
        });
        console.log('SUCCESS!');
        console.log('Response:', completion.choices[0]?.message?.content);
    } catch (error) {
        console.error('FAILED!');
        console.error('Error Status:', error.status);
        console.error('Error Message:', error.message);
        if (error.status === 401 || error.status === 403) {
            console.log('\n--- VERDICT: API key appears to be INVALID or EXPIRED ---');
        } else if (error.status === 429) {
            console.log('\n--- VERDICT: RATE LIMIT exceeded ---');
        }
    }
}

test();
