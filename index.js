const express = require('express');
const mongoose = require('mongoose');
const userRoute = require('./Routes/user-route');
const cors = require('cors'); 

require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors()); 
app.use('/api/users', userRoute);

const PORT = process.env.PORT || 5000; 
const mongoURI = process.env.MONGO_URI; 

mongoose.connect(mongoURI)
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Error connecting to MongoDB:', err));

app.use((err, req, res, next) => {
    res.json({
        status: err.statusText,
        message: err.message || "An error occurred",
        code: err.code || 500,
        data :null
    });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});