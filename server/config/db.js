const { mongodb_url, appenv } = require('./config.js');
const { MongoClient, ServerApiVersion } = require('mongodb');

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(mongodb_url, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db;
async function connectDB() {
    await client.connect(); // Connect the client to the server
    db = client.db();
    if (appenv === 'dev') {
        console.log("MongoDB successfully connected.");
    }
    return db;
}

async function closeDB() {
  await client.close();
}

function getDB() {
    if (!db) {
        throw new Error('Database not connected.');
    }
    return db;
}

module.exports = {
  connectDB,
  getDB,
  closeDB,
};