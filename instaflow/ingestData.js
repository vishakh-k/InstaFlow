require('dotenv').config();
const { DataAPIClient } = require('@datastax/astra-db-ts');
const fs = require('fs');

async function ingest() {
  const client = new DataAPIClient(process.env.ASTRA_DB_APPLICATION_TOKEN);
  const db = client.db(process.env.ASTRA_DB_API_ENDPOINT);
  
  console.log('--- InstaFlow Data Ingester ---');
  console.log('Connecting to Astra DB...');
  
  const collection = await db.createCollection('instagram_engagement', {
    vector: {
      dimension: 1536,
      metric: 'cosine'
    },
    checkExists: false
  }).catch(() => db.collection('instagram_engagement'));

  console.log('Reading mock_data.csv...');
  const data = fs.readFileSync('mock_data.csv', 'utf8');
  const lines = data.split('\n').filter(line => line.trim() !== '');
  const headers = lines[0].split(',');
  
  const documents = lines.slice(1).map(line => {
    const values = line.split(',');
    const doc = {};
    headers.forEach((header, index) => {
      doc[header] = values[index];
    });
    // Add a simple vector placeholder for future search if needed
    doc.$vector = new Array(1536).fill(0).map(() => Math.random());
    return doc;
  });

  console.log(`Ingesting ${documents.length} records into Astra DB...`);
  
  // Insert in chunks of 20
  for (let i = 0; i < documents.length; i += 20) {
    const chunk = documents.slice(i, i + 20);
    await collection.insertMany(chunk);
    console.log(`Inserted ${i + chunk.length}/${documents.length} records...`);
  }

  console.log('✅ Ingestion Complete! Your AI can now see your data.');
}

ingest().catch(console.error);
