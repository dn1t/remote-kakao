import { Exec, Kaling, MsgType } from '../utils';

export const exec: Exec = (msg, api) => {
  msg.reply(
    {
      link_ver: '4.0',
      template_id: 40728,
      template_args: {
        title: '제목',
        desc: '내용',
      },
    } as Kaling,
    MsgType.Kaling
  );
};
