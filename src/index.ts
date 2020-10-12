import * as express from 'express';
import { PathLike, readdirSync } from 'fs';
import { join } from 'path';
import handler from './handler';

const app = express();
const port = process.env.PORT || 3000;

class Remote {
  constructor() {}
  cmd: PathLike | null = null;
  setPath(path: string) {
    this.cmd = join(require.main.path, path);
  }
  api = {
    ImageDB: {
      getImage() {
        return;
      },
    },
  };
  login() {
    if (this.cmd === null) throw new Error('No command directory set!');

    app.get('/has/:command', (req, res) => {
      const commands: Array<string> = readdirSync(this.cmd)
        .filter((file) => file.endsWith('.ts'))
        .map((file) => file.slice(0, -3));
      const command: Array<string> = (req.params.command || '').split(' ');
      console.log('wwa');
      res.send(commands.includes(command.shift()?.toLowerCase()));
    });

    app.get('/message/:content', (req, res) => {
      const args: Array<string> = req.params.content.split(' ');
      const command: any = args.shift()?.toLowerCase();
      console.log('wwa22');
      handler(res, command, args, this.cmd);
    });

    app.listen(port, () => console.log(`https://localhost:${port}`));
  }
}

export default Remote;
