const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const plantsRouter = require('./routes/plants');
const adviceRouter = require('./routes/advice');

app.use('/api/plants', plantsRouter);
app.use('/api/advice', adviceRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`GardenMate backend listening on ${PORT}`));