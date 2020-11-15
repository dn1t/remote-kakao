import { Message, Api, MsgType } from './utils';

export default (
  cmd: string,
  args: Array<string>,
  api: {
    room: string;
    args: Array<string>;
    author: {
      name: string;
      avatar: string;
    };
    isDebugRoom: boolean;
    isGroupChat: boolean;
  },
  replies: Array<{ type: MsgType; room: string; msg: string }>
) => {
  const msg = new Message(cmd, args, replies, api);
  return require(`./commands/${cmd}`).exec(msg, new Api(api));
};
