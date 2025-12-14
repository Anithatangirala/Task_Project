require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/profile', profileRoutes);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    // Only listen on PORT if not in Vercel (Vercel handles this automatically)
    if (process.env.VERCEL !== '1') {
      app.listen(PORT, () => console.log(`Server running on ${PORT}`));
    }
  })
  .catch(err => {
    console.error('DB connection error:', err);
    if (process.env.VERCEL !== '1') {
      process.exit(1);
    }
  });

// Export for Vercel
module.exports = app;