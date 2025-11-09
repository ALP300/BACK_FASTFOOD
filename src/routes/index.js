import express from 'express';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const router = express.Router();
const __dirname = dirname(fileURLToPath(import.meta.url));
const viewsDir = join(__dirname, '..', 'views');

router.get('/', (req, res) => {
  // If a view named 'index.ejs' exists, render it. Otherwise send a simple text response
  if (fs.existsSync(join(viewsDir, 'index.ejs'))) {
    return res.render('index');
  }
  res.send('Hello from BACK_FASTFOOD');
});

export default router;
