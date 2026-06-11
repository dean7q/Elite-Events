const mongoose = require('mongoose');
require('dotenv').config();  // Load environment variables from .env file
console.log(process.env.DB_URI)
const connectDB =async () => {
    await mongoose.connect(process.env.DB_URI);
}
connectDB()
    .then(() => {
        console.log("DB successfully connected")
    })
    .catch(() => {
        console.log("DB can not be connected")
    })


module.exports = connectDB