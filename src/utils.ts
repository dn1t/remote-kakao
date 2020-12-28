interface RawApi {
  room: string;
  args: Array<string>;
  isDebugRoom: boolean;
  isGroupChat: boolean;
  chatId?: string;
}

export class Api implements RawApi {
  room: string;
  args: Array<string>;
  isDebugRoom: boolean;
  isGroupChat: boolean;
  chatId?: string;
  constructor(data: RawApi) {
    this.room = data.room;
    this.args = data.args;
    this.isDebugRoom = data.isDebugRoom;
    this.isGroupChat = data.isGroupChat;
    this.chatId = data.chatId;
  }
}

export enum MsgType {
  Kaling = 'kaling',
  Plain = 'plain',
  Share = 'share',
}

export enum ShareType {
  TEXT = 1,
  IMAGE = 2,
  VIDEO = 3,
  MAP = 16,
  FILE = 18,
}

export class Kaling {
  constructor(id: number, args: { [args: string]: string }, ver: string = '4.0') {
    this.link_ver = ver;
    this.template_id = id;
    this.template_args = args;
  }
  link_ver: string;
  template_id: number;
  template_args: {
    [args: string]: any;
  };
}

export class ShareKakao {
  constructor(id: string, type: ShareType, message: string, attachment: { [args: string]: string }) {
    this.id = id;
    this.type = type;
    this.message = message;
    this.attachment = attachment;
  }
  id: string;
  type: ShareType | number;
  message: string;
  attachment: { [args: string]: string };
}

let r: Array<{ type: MsgType; room: string; msg: string | Kaling | ShareKakao }> = [];

export class Message {
  constructor(
    cmd: string,
    args: Array<string>,
    replies: Array<{ type: MsgType; room: string; msg: string }>,
    api: any
  ) {
    this.command = cmd;
    this.args = args;
    r = replies;
    this.room = { name: api.room, isDebugRoom: api.isDebugRoom, isGroupChat: api.isGroupChat };
    this.author = {
      name: api.author.name,
      getAvatar: () => api.author.avatar,
    };
  }
  command: string;
  args: Array<string>;
  room: {
    name: string;
    isDebugRoom: boolean;
    isGroupChat: boolean;
  };
  author: {
    name: string;
    getAvatar: () => string;
  };
  /**
   * Send the message to the channel the message was sent.
   * @param {string | number | boolean | Kaling} data 메시지 내용
   */
  reply = (data: string | number | boolean | Kaling) => {
    if (data instanceof Kaling) {
      r.push({ type: MsgType.Kaling, room: this.room.name, msg: data });
    } else {
      r.push({ type: MsgType.Plain, room: this.room.name, msg: data.toString() });
    }
  };
  /**
   * Send the message to a channel.
   * @param {string} room 메시지 보낼 방 이름
   * @param {string | number | boolean | Kaling} data 메시지 내용
   */
  send = (room: string, data: string | number | boolean | Kaling) => {
    if (data instanceof Kaling) {
      r.push({ type: MsgType.Kaling, room, msg: data });
    } else {
      r.push({ type: MsgType.Plain, room, msg: data.toString() });
    }
  };
  sendShareKakao = (data: ShareKakao) => {
    r.push({ type: MsgType.Share, room: this.room.name, msg: data });
  };
}

export type Exec = (msg: Message, api: Api) => void;
