// server/server.js
require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const plantRoutes = require('./routes/plantRoutes');
const authRoutes = require('./routes/authRoutes'); // <-- NEW
connectDB();
const app = express();

// Middleware
app.use(express.json()); 
app.use(cors({ origin: 'http://localhost:5173' })); // Allow React app to connect

// Routes
app.use('/api/plants', plantRoutes);
app.use('/api/users', authRoutes);

app.get('/', (req, res) => res.send('Plant Exchange API is running!'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));