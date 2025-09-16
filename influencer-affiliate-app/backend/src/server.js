require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const analyzeRouter = require('./routes/analyze');
const generateRouter = require('./routes/generateAssets');
const publishRouter = require('./routes/publish');
const webhookRouter = require('./routes/webhook');

const auth = require('./services/auth');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple middleware to demonstrate auth usage (optional)
app.use(async (req,res,next) => {
  // Example: read authorization header and attach user if valid
  const token = req.headers.authorization?.split('Bearer ')?.[1];
  if (token) {
    try {
      const user = await auth.verifyIdToken(token);
      req.user = user;
    } catch (e) {
      // ignore and proceed as anonymous
    }
  }
  next();
});

app.use('/api/analyze', analyzeRouter);
app.use('/api/generate-assets', generateRouter);
app.use('/api/publish', publishRouter);
app.use('/api/webhook', webhookRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Backend listening on ${PORT}`));
