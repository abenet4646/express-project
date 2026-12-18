const express = require('express');
const app = express();
const PORT = 3000;
// Middleware to parse incoming JSON request bodies (Required for req.body)
app.use(express.json());

// Task 3: GET Request at '/'
app.get('/', (req, res) => {
  res.send('Welcome to WabiSkills 9th Round!');
});

// Task 4: POST Request at '/register'
app.post('/register', (req, res) => {
  const { fullName, email, course } = req.body;

  // Basic validation
  if (!fullName || !email || !course) {
    return res.status(400).json({
      message: 'Please provide fullName, email, and course.',
    });
  }

  // Send a successful response
  res.status(201).json({
    message: 'Student registered successfully!',
    student: {
      
  "fullName": "Abenet Demisu",
  "email": "abenetdemissu54@gmail.com",
  "course": "Fullstack Web Development"

    },
  });
});

// Task 2: Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});