import { Response } from 'express';
import { PathLike } from 'fs';
import { send } from './utils';

const handler = (res: Response, command: string, args: Array<string>, path: PathLike) => {
  res.send(require(`${path}/${command}`).exec(send, args));
};

export default handler;
