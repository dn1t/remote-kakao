# remote-kakao
[Want Korean? || 한국어를 원하시나요?](https://github.com/thoratica/remote-kakao/blob/dev/README_KO.md)

## What is this?

`remote-kakao` is a server for [KakaoTalk](https://www.kakaocorp.com/service/KakaoTalk) unofficial bots.

## How can I use this?

**_YOU MAY HAVE TO DO PORT-FORWARDING FIRST._**

1. Go to MessengerBot Settings, scroll to the bottom, and repeat clicking the copyright text to enable developer mode.
2. Click "Use BabelJS" to enable it.
3. Install Required || Optional modules
  - `kaling.js` && `crypto.js` (required) (used to send [KakaoLinks](https://developers.kakao.com/docs/latest/ko/message/common#kakaolink)) (cannot be uploaded due to copyright)
  - [shareKakao (optional)](https://github.com/EliF-ASeN/shareKakao) (used to send Images, Videos, Files, etc..) (not responsible for any damage caused by using this module)
4. Create a new bot in your KakaoTalk bot app. (Check on the BabelJS option)
5. Enter [this code](https://github.com/thoratica/remote-kakao/blob/dev/src/client/default.js) into your app, and edit the [server](https://github.com/thoratica/remote-kakao/blob/dev/src/client/default.js#L1) variable.
6. Run `npm init` or `yarn init` to create a new Node.js app.
7. Install dependencies with `npm i` or `yarn`.
8. Install remote-kakao with `npm i remote-kakao` or `yarn add remote-kakao`.
9. Create a `commands` folder and write your commands. (There are some examples in the [example repository](https://github.com/thoratica/remote-kakao-example))
10. Start by running the server's main file.
11. Run the bot.

## Apps Tested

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
