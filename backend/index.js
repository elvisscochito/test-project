import cors from 'cors';
import express from 'express';

const app = express();
app.use(cors());
app.use(express.json());

app.set("port", process.env.PORT || 3000);
const PORT = app.get("port");

app.post('/user', (req, res) => {
  if (req.body.username === 'admin' && req.body.password === 'root') {
    res.status(200).json({ message: 'Login successful' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
})

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})
