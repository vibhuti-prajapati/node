const {mongoClient, MongoClient} = require("mongodb");
require("dotenv").config();
const URI = process.env.MONGO_URI;
const client = new MongoClient(URI);

const dbName = "HelloWorld";

async function main(){
    await client.connect();
    console.log("connected sucessfully to the server");
    const db = client.db(dbName);
    const collection= db.collection("User");

    // more code here 
    const data =  await collection.insertOne({
        "firstName" : "vibhuti",
        "lastName" : "savaldekar"
    });
    collection.insertMany([
        {
            "firstName" : "sujal",
            "lastName" : "Gadaria"
        },
        {
            "firstName" : "suhani",
            "lastName" : "Vyas"
        }
    ]);
    const result = await collection.find({}).toArray();
    console.log(result);
    return "done.";
}

main().then(console.log).catch(console.err).finally(()=> client.close());
// 67eLsA9uwSmrBG1Q