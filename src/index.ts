import express from 'express';
import { json } from 'body-parser';
import { js } from 'js-beautify';
import handler from './handler';
import * as fs from 'fs';
import { join } from 'path';
import { Exec, Kaling } from './utils';

const app = express();

app.use(json());

class Kakao {
  constructor(key: string) {
    this.jsKey = key;
  }
  cmd: string | null = null;
  shareKakao: boolean = false;
  jsKey: string;
  prefix: string = '';
  package: string = 'com.kakao.talk';
  port: number = 3000;
  update: boolean = true;
  rooted: boolean = false;
  setPath(path: string) {
    this.cmd = join(require.main?.path as string, path);
  }
  setPrefix(prefix: string) {
    this.prefix = prefix;
  }
  setPort(port: number) {
    this.port = port;
  }
  useShareKakao(use: boolean = false, pkg: string = 'com.kakao.talk', rooted: boolean = false) {
    this.shareKakao = use;
    this.package = pkg;
    this.rooted = rooted;
  }
  login(email: string, password: string) {
    if (this.cmd === null) throw new Error('No command directory set!');

    app.get('/', (req, res) => {
      res.send({
        '커맨드 확인': 'GET /check/:cmd HTTP/2',
        '커맨드 실행': 'POST /command/:cmd HTTP/2',
      });
    });

    app.get('/checkUpdate', (req, res) => {
      res.send(this.update);
    });

    app.get('/update', (req, res) => {
      this.update = false;
      res.send({
        code: js(`
      const kaling = new (require('kaling.js').Kakao())();${
        this.shareKakao ? `\nconst shareKakao = new (require('share.js'))()\nshareKakao.package('${this.package}')` : ''
      }${
          this.rooted
            ? `
      
      java.lang.Runtime.getRuntime().exec('su').waitFor();
      java.lang.Runtime.getRuntime().exec('su -c ""chmod -R 777 /data/data/com.kakao.talk').waitFor();`
            : ''
        }

      const key = '${this.jsKey}';
      const email = '${email}';
      const password = '${password}';
      const prefix = '${this.prefix}';
      
      importClass(org.jsoup.Jsoup);
      
      const fs = FileStream;
      const bot = BotManager.getCurrentBot();

      const getLink = (...path) => [server, ...path].join('/');

      kaling.init(key);
      kaling.login(email, password);

      bot.setCommandPrefix(prefix);
      bot.addListener(Event.COMMAND, (msg) => {
        if (msg.command === 'update') {
          if (org.jsoup.Jsoup.connect(getLink('checkUpdate')).ignoreHttpErrors(true).ignoreContentType(true).get().text() === 'true') {
            try {
              bot.off();
              FileStream.write(bot.getRootPath() + '/remote-kakao.js', "const server = '" + server + "'\\n\\n" + JSON.parse(org.jsoup.Jsoup.connect(getLink('update')).ignoreHttpErrors(true).ignoreContentType(true).get().text()).code);
              bot.compile();
              Log.d(\`"\${bot.getName()}" 이(가) 컴파일 되었습니다!!\`);
              msg.reply(\`"\${bot.getName()}" 이(가) 컴파일 되었습니다!!\`);
            } catch (err) {
              Log.d(err);
              msg.reply(err);
            }
          } else {
            Log.d('업데이트가 없습니다!');
            msg.reply('업데이트가 없습니다!');
          }
        }

        const check = Jsoup.connect(getLink('check', msg.command)).ignoreHttpErrors(true).ignoreContentType(true).get().text() === 'true'
        if (!check) return;

        const response = Jsoup.connect(getLink('command', msg.command))
          .method(org.jsoup.Connection.Method.POST)
          .header('Content-Type', 'application/json; charset=UTF-8')
          .ignoreHttpErrors(true)
          .ignoreContentType(true)
          .requestBody(
            JSON.stringify({
              args: msg.args,
              room: msg.room,
              author: {
                name: msg.author.name,
                avatar: msg.author.avatar.getBase64(),
              },
              isDebugRoom: msg.isDebugRoom,
              isGroupChat: msg.isGroupChat,${
                this.shareKakao
                  ? `
              chatId: (() => {
                let db = android.database.sqlite.SQLiteDatabase.openDatabase('/data/data/${this.package}/databases/KakaoTalk.db', null, android.database.sqlite.SQLiteDatabase.CREATE_IF_NECESSARY);
                let cursor = db.rawQuery('SELECT * FROM chat_logs', null);
                cursor.moveToLast();
                return String(cursor.getString(3));
              })()`
                  : ''
              }
            })
          )
          .execute()
          .parse()
          .text();

        JSON.parse(response).forEach((el) => {
          if (el.type === 'kaling') {
            kaling.send(el.room, el.msg, 'custom');
          } else if (el.type === 'plain') {
            bot.send(el.room, el.msg);
          }${
            this.shareKakao
              ? ` else if (el.type === 'share') {
            const id = el.msg.id
            delete el.msg.id
            shareKakao.share(id, el.msg)
          }`
              : ''
          }
        })
      });
      `),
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

    app.listen(this.port, () => console.log(`http://localhost:${this.port}`));
  }
}

export { Kakao, Exec, Kaling };
