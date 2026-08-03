require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use('/api/', limiter);

// Routes
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/workers',       require('./routes/workers'));
app.use('/api/branches',      require('./routes/branches'));
app.use('/api/schedules',     require('./routes/schedules'));
app.use('/api/time',          require('./routes/timetracking'));
app.use('/api/reports',       require('./routes/reports'));
app.use('/api/requests',      require('./routes/requests'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/messages',      require('./routes/messages'));
app.use('/api/activity',      require('./routes/activity'));
app.use('/api/settings',      require('./routes/settings'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', ts: new Date() }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🔥 Kebab WMS API running on port ${PORT}`));
