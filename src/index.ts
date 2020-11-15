import express from 'express';
import { json } from 'body-parser';
import handler from './handler';
import * as fs from 'fs';
import { join } from 'path';

const app = express();
const port = process.env.PORT || 3000;

app.use(json());

app.get('/', (req, res) => {
  res.send({
    '커맨드 실행': 'POST /command/:cmd HTTP/2',
  });
});

app.get('/check/:cmd', (req, res) => {
  if (fs.existsSync(join(__dirname, './commands', `${req.params.cmd}.ts`))) res.send(true);
  else res.send(false);
});

app.post('/command/:cmd', (req, res) => {
  const replies = new Array();
  handler(req.params.cmd, req.body.args, req.body, replies);
  res.send(replies);
});

app.listen(port, () => console.log(`http://localhost:${port}`));
