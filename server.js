const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoute = require('./routes/auth');
const expenseRoute = require('./routes/expenses');
dotenv.config();
const app = express();
app.use(express.static(__dirname + '/../public'));
app.use(express.json()); 

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch((err) => console.log("Database connection error:", err));

// Routes
app.use('/api/auth', authRoute);
app.use('/api/expenses', expenseRoute);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
