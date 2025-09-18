const mongoose = require("mongoose");

let connectMongo = async () => {
  await mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log(" MongoDB connected"))
    .catch(() => console.log(" MongoDB connection failed"));
};

module.exports = connectMongo;
