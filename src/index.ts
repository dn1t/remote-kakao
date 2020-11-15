import express from 'express';
import { json } from 'body-parser';
import handler from './handler';
import * as fs from 'fs';
import { join } from 'path';
import { Exec, Kaling, MsgType } from './utils';

const app = express();
const port = process.env.PORT || 3000;

app.use(json());

class Kakao {
  cmd: string | null = null;
  setPath(path: string) {
    this.cmd = join(require.main?.path as string, path);
  }
  login() {
    if (this.cmd === null) throw new Error('No command directory set!');

    app.get('/', (req, res) => {
      res.send({
        '커맨드 실행': 'POST /command/:cmd HTTP/2',
      });
    });

    app.get('/check/:cmd', (req, res) => {
      if (fs.existsSync(join(this.cmd as string, `${req.params.cmd}.ts`))) res.send(true);
      else res.send(false);
    });

    app.post('/command/:cmd', (req, res) => {
      const replies = new Array();
      handler(req.params.cmd, req.body.args, req.body, replies, this.cmd as string);
      res.send(replies);
    });

    app.listen(port, () => console.log(`http://localhost:${port}`));
  }
}

export { Kakao, Exec, Kaling, MsgType };
