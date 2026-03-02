const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const connectionRoutes = require('./routes/connectionRoutes');

dotenv.config();

connectDB();

const app = express();

// Production CORS
const allowedOrigins = [
    'http://localhost:5173',
    'https://connect-com.vercel.app', // placeholder for user's future domain
    /\.vercel\.app$/ // allow any vercel preview deployment
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.some(o => typeof o === 'string' ? o === origin : o.test(origin))) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

app.use(express.json());

// Serve uploads as static files (Local dev fallback)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/connections', connectionRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
