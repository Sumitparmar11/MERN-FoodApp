import mongoose from "mongoose";

const mongoURI =
  "mongodb+srv://GoFood:Gofood123@cluster0.dmxadqg.mongodb.net/gofoodmern";

const mongoDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected");

    const fetched_data = mongoose.connection.db.collection("food_items");
    const data = await fetched_data.find({}).toArray();

    const foodCategory = mongoose.connection.db.collection("foodCategory");
    const catData = await foodCategory.find({}).toArray();

    global.food_items = data;
    global.foodCategory = catData;

  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

export default mongoDB;
