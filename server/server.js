require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const limiter = rateLimit({ windowMs: 1*60*1000, max: 100 });
app.use(limiter);

// routes
const authRoutes = require('./routes/auth');
const docRoutes = require('./routes/documents');
const borrowRoutes = require('./routes/borrows');

app.use('/api/auth', authRoutes);
app.use('/api/documents', docRoutes);
app.use('/api/borrows', borrowRoutes);

// serve file upload
app.use('/uploads', express.static('uploads'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
