// Importing express package
const express = require('express');

// Importing mongoose package
const mongoose = require('mongoose');

// Importing Routes
const workoutRoutes = require('./routes/workout');
const userRoutes = require('./routes/user')

// Importing dotenv 
const dotenv = require('dotenv');

// dotenv configration
dotenv.config();

// Express APP
const app = express();

// middleware
app.use(express.json());

// In backend
app.use(express.cors({
  origin: '*', // For development
  // origin: 'https://your-frontend.com', // For production
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
})

app.use('/api/workout', workoutRoutes);

app.use('/api/user', userRoutes);

// port  (http://localhost:4000)
const PORT = process.env.PORT;

// Connect to DATABASE
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    // listen for requrests
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT} & Connected to our DataBase`);
    })
})
.catch((error) => {console.log(error)})