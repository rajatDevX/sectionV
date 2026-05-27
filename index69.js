const { MongoClient, ServerApiVersion } = require("mongodb");

const uri =
  "mongodb+srv://rajat_db_user:zKBD5W9L5Af0u4DV@cluster0.nvhovl1.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    // 👉 Database select
    const db = client.db("myDatabase");

    // 👉 Collection select
    const users = db.collection("users");

    // 👉 Insert Data
    const result = await users.insertOne({
      name: "Rajat",
      age: 25,
      role: "Developer",
    });

    console.log("Data Inserted:", result);

    // 👉 Fetch Data
    const data = await users.find().toArray();
    console.log("All Users:", data);
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
