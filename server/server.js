// server.js or app.js
const express = require('express');
const loadRoutes = require('./routes'); // routes 
const logRoutes = require('./middlewares/routeLogger'); // Import the route logger
const { connectToDatabase } = require('./db/connection'); // Use require
require('dotenv').config(); // No need to import dotenv if you handle it in config
// const authRoutes = require('./routes/authRoute')

const app = express();
// app.use(cors());

// Middleware
app.use(express.json());

// Connect to the Database
//mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
connectToDatabase()
    .then(() => {
        console.log("Database connected successfully.");
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
        process.exit(1); // Exit if the database connection fails
    });

// Your routes here...
// app.use('/api', authRoutes);
loadRoutes(app);

// Log all available routes
logRoutes(app);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});



