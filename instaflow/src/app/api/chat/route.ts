import { NextRequest, NextResponse } from 'next/server';
import { DataAPIClient } from '@datastax/astra-db-ts';
import Groq from 'groq-sdk';

// Initialize Clients
const client = new DataAPIClient(process.env.ASTRA_DB_APPLICATION_TOKEN!);
const db = client.db(process.env.ASTRA_DB_API_ENDPOINT!);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function POST(req: NextRequest) {
    try {
        const { message } = await req.json();

        // 1. Fetch relevant Instagram context from multiple collections
        const engagementCollection = db.collection('instagram_engagement');
        const captionsCollection = db.collection('instagram_analytics_captions');

        // Parallel fetching
        const [engagementResults, captionsResults] = await Promise.all([
            engagementCollection.find({}, { limit: 8 }).toArray(),
            captionsCollection.find({}, { limit: 12 }).toArray()
        ]);
        
        const context = `
        CORE PERFORMANCE:
        ${engagementResults.map(r => `Type: ${r.post_type}, Likes: ${r.likes}, Comments: ${r.comments}, Shares: ${r.shares}`).join('\n')}
        
        CAPTION & SENTIMENT ANALYSIS (30k Sample):
        ${captionsResults.map(r => `Category: ${r.content_category}, Caption: "${r.caption?.substring(0, 50)}...", Sentiment Rate: ${r.engagement_rate}, Reach: ${r.reach}`).join('\n')}
        `;

        // 2. Ask Groq to analyze the cross-collection data
        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: `You are InstaFlow AI, an expert Instagram Sentiment & Engagement Strategist. 
                    Analyze the following real-time data from the user's Astra DB to provide high-level content advice.
                    
                    USER DATA CONTEXT:
                    ${context}
                    
                    STRICT GUIDELINES:
                    1. Focus on SENTIMENT: Connect text tone to engagement rates.
                    2. Contrast MEDIA TYPES: Reels vs Static vs Carousels.
                    3. DATA-BACKED: Mention specific metrics from the provided context.
                    4. Be concise, professional, and strategic for 2026 growth.`
                },
                { role: 'user', content: message }
            ],
            model: 'llama-3.3-70b-versatile',
        });

        const output = completion.choices[0]?.message?.content || "AI was unable to generate a strategy snapshot.";
        return NextResponse.json({ message: output });


    } catch (error) {
        console.error('Chat API Error:', error);
        return NextResponse.json(
            { error: 'Direct Chat API Error: Check your Token and Endpoint in .env' },
            { status: 500 }
        );
    }
}
