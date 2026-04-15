import { NextResponse } from 'next/server';
import { DataAPIClient } from '@datastax/astra-db-ts';

const client = new DataAPIClient(process.env.ASTRA_DB_APPLICATION_TOKEN!);
const db = client.db(process.env.ASTRA_DB_API_ENDPOINT!);

interface EngagementRecord {
    post_type: string;
    likes: string | number;
    shares: string | number;
}

export async function GET() {
    try {
        const collection = db.collection('instagram_engagement');
        const data = (await collection.find({}).toArray()) as unknown as EngagementRecord[];

        // Process data for the dashboard charts
        const metrics = {
            total_posts: data.length,
            average_likes: data.reduce((acc, curr) => acc + Number(curr.likes), 0) / data.length,
            average_shares: data.reduce((acc, curr) => acc + Number(curr.shares), 0) / data.length,
            content_type_distribution: data.reduce((acc: Record<string, number>, curr) => {
                acc[curr.post_type] = (acc[curr.post_type] || 0) + 1;
                return acc;
            }, {}),
            raw_data: data.slice(0, 50) // Limit for safety
        };

        return NextResponse.json(metrics);
    } catch (error) {
        console.error('Analytics API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch metrics' }, { status: 500 });
    }
}
