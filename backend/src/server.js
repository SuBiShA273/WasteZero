const dotenv = require('dotenv')
const express = require('express');
const cors = require('cors');
const authRoute = require('../routes/auth.routes.js');
const ngoRoute = require('../routes/ngo.routes.js');
const volunteerRoute = require('../routes/volunteer.routes.js');
const connectDb = require('../lib/connectDb.js');
const cookieParser = require('cookie-parser');

dotenv.config();
const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // Allow both ports
  credentials: true 
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/auth', authRoute);
app.use('/api/ngo', ngoRoute);
app.use('/api/volunteer', volunteerRoute);

app.listen(process.env.PORT, () => {
  console.log('Server is running on http://localhost:4000');
  connectDb();
});