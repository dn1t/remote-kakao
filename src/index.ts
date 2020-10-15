import * as express from 'express';
import { PathLike, readdirSync } from 'fs';
import { join } from 'path';
import handler from './handler';
import { urlencoded } from 'body-parser';

const app = express();
const port = process.env.PORT || 3000;

app.use(
  urlencoded({
    extended: true,
  })
);

class Remote {
  constructor() {}
  cmd: PathLike | null = null;
  setPath(path: string) {
    this.cmd = join(require.main.path, path);
  }
  login() {
    if (this.cmd === null) throw new Error('No command directory set!');

    app.get('/has/:command', (req, res) => {
      const commands: Array<string> = readdirSync(this.cmd)
        .filter((file) => file.endsWith('.ts'))
        .map((file) => file.slice(0, -3));
      const command: Array<string> = (decodeURI(req.params.command) || '').split(' ');
      res.send(commands.includes(command.shift()?.toLowerCase()));
    });

    app.post('/message/:content', (req, res) => {
      const args: Array<string> = decodeURI(req.params.content).split(' ');
      const command: any = args.shift()?.toLowerCase();
      handler(res, command, args, req.body, this.cmd);
    });

    app.listen(port, () => console.log(`https://localhost:${port}`));
  }
}

interface KakaoLink {
  link_ver: string;
  template_id: string | number;
  template_args: any;
}

interface Api {
  sender: string;
  isGroupChat: boolean;
  profileImage: string;
}

export default Remote;
export { KakaoLink, Api };
