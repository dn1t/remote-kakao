'use strict';

var bot = BotManager.getCurrentBot();
var kaling = require('kaling.js').Kakao();
var Kakao = new kaling();

var config = {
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

var getLink = function getLink() {
  for (var _len = arguments.length, path = Array(_len), _key = 0; _key < _len; _key++) {
    path[_key] = arguments[_key];
  }

  return [config.server].concat(path).join('/');
};

importClass(org.jsoup.Jsoup);

var onCommand = function onCommand(msg) {
  if (
    Jsoup.connect(getLink('check', msg.command)).ignoreHttpErrors(true).ignoreContentType(true).get().text() === 'false'
  )
    return;

  var response = Jsoup.connect(getLink('command', msg.command))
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

  eval(response).forEach(function (el) {
    if (el.type === 'kaling') {
      Kakao.send(el.room, el.msg, 'custom');
    } else if (el.type === 'plain') {
      bot.send(el.room, el.msg);
    }
  });
};

bot.setCommandPrefix(config.prefix);
bot.addListener(Event.COMMAND, onCommand);
