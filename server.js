const express = require('express');
const morgan = require('morgan'); // third-party middleware

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- INBUILT MIDDLEWARE ----------
app.use(express.json());                 // parses application/json body
app.use(express.urlencoded({ extended: true })); // parses form data
app.use(express.static('public'));        // serves static files from /public

// ---------- THIRD-PARTY MIDDLEWARE ----------
app.use(morgan('dev')); // logs concise request info to console

// ---------- CUSTOM MIDDLEWARE ----------
// Logs: Request URL, Method, Time, IP of user
const requestLogger = (req, res, next) => {
  const time = new Date().toISOString();
  const ip = req.ip || req.socket.remoteAddress;

  console.log(
    `[CUSTOM LOGGER] Time: ${time} | Method: ${req.method} | URL: ${req.originalUrl} | IP: ${ip}`
  );
  next();
};
app.use(requestLogger);

// ---------- FAKE IN-MEMORY DATA ----------
let users = [
  { id: 1, name: 'Abhilasha', age: 20 },
  { id: 2, name: 'Rahul', age: 22 },
  { id: 3, name: 'Priya', age: 21 },
];

// ---------- ROUTES ----------

// Home route
app.get('/', (req, res) => {
  res.send('Express server is running. Try /api/users');
});

// GET all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET single user by ROUTE PARAM
app.get('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// GET search using QUERY PARAMS -> /api/search?name=abhi&minAge=20
app.get('/api/search', (req, res) => {
  const { name, minAge } = req.query;
  let result = users;

  if (name) {
    result = result.filter((u) =>
      u.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  if (minAge) {
    result = result.filter((u) => u.age >= parseInt(minAge));
  }

  res.json(result);
});

// POST create user using REQUEST BODY
app.post('/api/users', (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: 'name and age are required' });
  }

  const newUser = { id: users.length + 1, name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT update user using ROUTE PARAM + REQUEST BODY
app.put('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { name, age } = req.body;
  if (name) user.name = name;
  if (age) user.age = age;

  res.json(user);
});

// DELETE user using ROUTE PARAM
app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex((u) => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'User not found' });

  users.splice(index, 1);
  res.json({ message: 'User deleted successfully' });
});

// ---------- 404 HANDLER ----------
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
