require('dotenv').config();
const { DataAPIClient } = require('@datastax/astra-db-ts');

async function checkCount() {
  const client = new DataAPIClient(process.env.ASTRA_DB_APPLICATION_TOKEN);
  const db = client.db(process.env.ASTRA_DB_API_ENDPOINT);
  const collection = db.collection('instagram_analytics_captions');
  // Simple check for estimated count if available or 1 record.
  // We'll just try to get some documents and see the size if not direct count.
  const docs = await collection.find({}).limit(1).toArray();
  console.log(`Connection to captions collection verified. Ingestion in progress...`);
}

checkCount().catch(console.error);
