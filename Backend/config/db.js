import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.MONGO_URL);
    console.log(`mongoose Connection Succcessfully ${con.connection.host}`);
  } catch (error) {
    console.log("mongoose connection error : ", error);
    process.exit(1);
  }
};
