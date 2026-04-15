import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function POST(req: NextRequest) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: 'Text is required' }, { status: 400 });
        }

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: `You are a high-performance Sentiment Analysis AI. 
                    Analyze the user's Instagram caption or comment and return a JSON response.
                    
                    OUTPUT FORMAT (JSON only):
                    {
                        "sentiment": "Positive" | "Negative" | "Neutral",
                        "score": [number 0-100 indicating certainty],
                        "reasoning": [one short sentence explaining why]
                    }`
                },
                { role: 'user', content: text }
            ],
            model: 'llama-3.3-70b-versatile',
            response_format: { type: "json_object" }
        });

        const output = JSON.parse(completion.choices[0]?.message?.content || "{}");
        return NextResponse.json(output);

    } catch (error) {
        console.error('Sentiment Analysis API Error:', error);
        return NextResponse.json(
            { error: 'Failed to analyze sentiment' },
            { status: 500 }
        );
    }
}
