const kaling = require('kaling').Kakao();
const Kakao = new kaling();

const config = {
  url: 'my-beautiful-server-url',
  email: 'my-memorable-email-address',
  password: 'my-secret-account-password',
  key: 'my-own-javascript-key',
  prefix: 'my-only-special-prefix',
};

Kakao.init(config.key);
Kakao.login(config.email, config.password);

const response = (room, msg, sender, isGroupChat, replier, ImageDB, packageName) => {
  if (!msg.startsWith(config.prefix)) return;

  let hasCommand =
    org.jsoup.Jsoup.connect([config.url, '/has/', msg.slice(config.prefix.length)].join(''))
      .ignoreContentType(true)
      .get()
      .text() === 'true';

  if (hasCommand) {
    let data = org.jsoup.Jsoup.connect([config.url, '/message/', msg.slice(config.prefix.length)].join(''))
      .ignoreContentType(true)
      .ignoreHttpErrors(true)
      .data('sender', sender)
      .data('isGroupChat', isGroupChat)
      .data('profileImage', ImageDB.getProfileImage())
      .method(org.jsoup.Connection.Method.POST)
      .execute()
      .body();

    let { type, response } = JSON.parse(data);
    if (type === 'plain') {
      replier.reply(response);
    } else if (type === 'kakaolink') {
      Kakao.send(room, response, 'custom');
    }
  }
};
