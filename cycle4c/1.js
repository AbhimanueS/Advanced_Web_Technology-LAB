const express = require('express');
const app = express();

app.use(express.json()); 

app.post('/register', (req, res, next) => {
  const { name, email, age } = req.body;

 
  if (!name || !email) {
    // Pass an error to the error-handling middleware
    const error = new Error("Name and Email are required fields.");
    error.status = 400; 
    return next(error);
  }

  if (age && typeof age !== 'number') {
    const error = new Error("Age must be a number.");
    error.status = 400;
    return next(error);
  }


  res.status(200).json({
    message: "Registration successful",
    data: { name, email, age }
  });
});

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.message); 
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Internal Server Error",
      status: err.status || 500
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


/*http://localhost:3000/register
POST
{
  "name": "Abhimanue",
  "email": "abhimanue@example.com",
  "age": 20
}
*/