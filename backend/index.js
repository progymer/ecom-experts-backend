import express from 'express';
import cors from 'cors';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

const app = express();
app.use(cors());

app.get('/api/products', async (req, res) => {
  try {
    const raw = await readFile(path.join(__dirname, 'data', 'products.json'), 'utf-8');
    res.json(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to read products.json', err);
    res.status(500).json({ error: 'Failed to load products' });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`bundle-builder-api listening on http://localhost:${PORT}`);
});
