const express = require('express')
const app = express();

app.use(express.json());
function logPostData(req, res, next) {
    console.log('Incoming POST data:', req.body);
    next();
}

app.post('/submit',logPostData, (req, res) => {
  res.send('POST data logged!');
});


app.listen(3000, () => {
  console.log('Server running on port 3000');
});

/*
http://localhost:3000/submit

POST
{
  "name": "Abhimanue",
  "age": 20
}

*/