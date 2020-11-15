interface RawApi {
  room: string;
  args: Array<string>;
  isDebugRoom: boolean;
  isGroupChat: boolean;
}

export class Api implements RawApi {
  room: string;
  args: Array<string>;
  isDebugRoom: boolean;
  isGroupChat: boolean;
  constructor(data: RawApi) {
    this.room = data.room;
    this.args = data.args;
    this.isDebugRoom = data.isDebugRoom;
    this.isGroupChat = data.isGroupChat;
  }
}

export enum MsgType {
  Kaling = 'kaling',
  Plain = 'plain',
}

export interface Kaling {
  link_ver: '4.0';
  template_id: number;
  template_args: {
    [args: string]: any;
  };
}

let r: Array<{ type: MsgType; room: string; msg: string | Kaling }> = [];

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
   * @param {string} text 메시지 내용
   */
  reply = (data: string | number | boolean | Kaling, type: MsgType = MsgType.Plain) => {
    const allowedTypes = ['string', 'number', 'boolean'];
    if (allowedTypes.includes(typeof data)) {
      if (type === MsgType.Plain) {
        r.push({ type: MsgType.Plain, room: this.room.name, msg: data.toString() });
      } else {
        throw new TypeError('Only type "string | number | boolean" is allowed.');
      }
    } else {
      if (type === MsgType.Plain) {
        throw new TypeError('Only type "Kaling" is allowed.');
      } else if (typeof data === 'object') {
        r.push({ type: MsgType.Kaling, room: this.room.name, msg: data as Kaling });
      }
    }
  };
  /**
   * Send the message to a channel.
   * @param {string} room 메시지 보낼 방 이름
   * @param {string} text 메시지 내용
   */
  //send = (room: string, text: Array<string | number | boolean>) =>
  //  r.push({ room, msg: text.map((t) => t.toString()).join(' ') });
}

export type Exec = (msg: Message, api: Api) => void;
