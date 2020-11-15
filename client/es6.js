const bot = BotManager.getCurrentBot();
const kaling = require('kaling.js').Kakao();
const Kakao = new kaling();

const config = {
  server: 'https://k.tica.fun',
  prefix: '>',
  kaling: {
    key: '니 자바스크립트 키',
    email: '니 아이디',
    password: 'ㅋㅋ',
  },
};

Kakao.init(config.kaling.key);
Kakao.login(config.kaling.email, config.kaling.password);

const getLink = (...path) => [config.server, ...path].join('/');

importClass(org.jsoup.Jsoup);

const onCommand = (msg) => {
  Kakao.send(
    msg.room,
    {
      link_ver: '4.0',
      template_id: 40728,
      template_args: {
        title: '제목',
        desc: '내용',
      },
    },
    'custom'
  );

  if (
    Jsoup.connect(getLink('check', msg.command)).ignoreHttpErrors(true).ignoreContentType(true).get().text() === 'false'
  )
    return;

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
        isGroupChat: msg.isGroupChat,
      })
    )
    .execute()
    .parse()
    .text();

  eval(response).forEach((el) => {
    if (el.type === 'kaling') {
      Kakao.send(el.room, el.msg, 'custom');
    } else if (el.type === 'plain') {
      bot.send(el.room, el.msg);
    }
  });
};

bot.setCommandPrefix(config.prefix);
bot.addListener(Event.COMMAND, onCommand);
