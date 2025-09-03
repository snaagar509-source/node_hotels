import mongoose from "mongoose";
// Define the mongodb connection url
const mongoURL = "mongodb://localhost:27017/hotels";

// setup mongodb connection
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
// get the default connection
const db = mongoose.connection;

db.on("connected", () => {
  console.log("connected to mongoDb server");
});

db.on("error", (error) => {
  console.log("error mongoDb server", error);
});

db.on("disconnected", () => {
  console.log("disconnected from mongoDb server");
});

// export database connection
export default db;
