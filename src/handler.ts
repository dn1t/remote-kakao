import { Response } from 'express';
import { Api } from './index';
import { PathLike } from 'fs';
import { send } from './utils';

const handler = async (res: Response, command: string, args: Array<string>, api: Api, path: PathLike) => {
  res.send(await require(`${path}/${command}`).exec(send, args, api));
};

export default handler;
