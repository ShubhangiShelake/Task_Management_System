const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes=require('./src/routes/authroute');
const taskroute=require('./src/routes/taskroute');

const connectDB = require('./src/config/db_Connection');

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/auth',authRoutes);

app.use('/api/task',taskroute);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is up and running on port ${PORT}`);
});