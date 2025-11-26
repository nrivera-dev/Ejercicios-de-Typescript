const express = require('express');
const fs = require('fs-extra');
const app = express();
const PORT = 3000;
const DATA_FILE = './data.json';

app.use(express.json());

async function readData() {
  const data = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/todos', async (req, res) => {
  const data = await readData();
  res.json(data);
});

app.post('/api/todos', async (req, res) => {
  const data = await readData();
  const newTodo = {
    id: Date.now(),
    text: req.body.text || '',
    done: false
  };
  data.push(newTodo);
  await writeData(data);
  res.json(newTodo);
});

app.put('/api/todos/:id', async (req, res) => {
  const data = await readData();
  const id = parseInt(req.params.id);
  const index = data.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Not found' });

  data[index] = { ...data[index], ...req.body };
  await writeData(data);
  res.json(data[index]);
});

app.delete('/api/todos/:id', async (req, res) => {
  const data = await readData();
  const id = parseInt(req.params.id);
  const filtered = data.filter(t => t.id !== id);
  await writeData(filtered);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
