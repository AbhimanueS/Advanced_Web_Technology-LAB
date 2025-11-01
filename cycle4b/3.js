const express = require('express');
const app = express();

app.use(express.json());


const router = express.Router();

router.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});


router.get('/info', (req, res) => {
  res.send('This is some information.');
});


app.use('/data', router);


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});


/*
http://localhost:3000/data/info


send GET request
*/