require('dotenv').config();   // 👈 must be very first line

const authRouter = require('./routes/auth');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectToDatabase } = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Recommendations powered by Foursquare
const recommendationsRouter = require('./routes/recommendations');
app.use('/api/recommendations', recommendationsRouter);

// Auth routes
const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

// Bookmarks routes (protected inside the router)
const bookmarksRouter = require('./routes/bookmarks');
app.use('/api/bookmarks', bookmarksRouter);

const port = process.env.PORT || 5000;
connectToDatabase();
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
