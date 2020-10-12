# remote-kakao

## What is this?

`remote-kakao` is a server for [KakaoTalk](https://www.kakaocorp.com/service/KakaoTalk) unofficial bots.

## How can I use this?

**_IF YOU USE A WI-FI ROUTER, YOU HAVE TO DO PORT-FORWARDING FIRST._**

### Bot Instructions

1. Install module `kaling.js` and `crypto.js` in your KakaoTalk bot app to send [KakaoLinks](https://developers.kakao.com/docs/latest/ko/message/common#kakaolink). (This file cannot be uploaded due to copyright.)
2. Create a new bot in your KakaoTalk bot app.
3. Enter [this code](https://github.com/thoratica/remote-kakao/blob/dev/client/client.js) into your app, and edit the [config](https://github.com/thoratica/remote-kakao/blob/dev/client/client.js#L4~L10) variable.

### Server Instructions

1. Run `npm init` or `yarn init` to create a new Node.js app.
2. Install dependencies with `npm i` or `yarn`.
3. Install remote-kakao with `npm i remote-kakao` or `yarn add remote-kakao`.
4. Create a `commands` folder and write your commands. (There are some examples in the [example repository](https://github.com/thoratica/remote-kakao-example).)
5. Start the server with `npm start` or `yarn start`.
6. Run the bot.

## Apps Tested

- [채팅 자동응답 봇](https://play.google.com/store/apps/details?id=com.darktornado.chatbot) (com.darktornado.chatbot)
- [메신저봇R](https://play.google.com/store/apps/details?id=com.xfl.msgbot) (com.xfl.msgbot)

## LICENSE

```
MIT License

Copyright (c) 2020 tica

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
