# remote-kakao
[Want English? || 영어를 원하시나요?](https://github.com/thoratica/remote-kakao/blob/dev/README.md)

## 이건 대체 뭔가요?

`remote-kakao`는 [카카오톡](https://www.kakaocorp.com/service/KakaoTalk) 비공식 봇들을 위한 서버입니다.

## 이건 대체 어떻게 쓰나요?

**_포트포워딩이 필요할 수 있습니다._**

1. 메신저봇 설정에 들어가서 끝까지 스크롤을 내린 후, 저작권 문구를 연타하여 개발자 모드를 활성화하세요.
2. "Use BabelJS" 를 클릭하여 활성화하세요.
3. 필수 || 선택 모듈들을 설치하세요
  - `kaling.js` && `crypto.js` (필수) ([카카오링크](https://developers.kakao.com/docs/latest/ko/message/common#kakaolink)를 전송하기 위해 사용됨) (저작권으로 인해 업로드 불가)
  - [shareKakao (선택)](https://github.com/EliF-ASeN/shareKakao) (이미지, 동영상, 파일 등을 사용하기 위해 사용됨) (이 모듈을 사용해 얻게 되는 피해는 책임지지 않음)
4. 자신의 카카오톡 봇 앱에서 새 앱을 만드세요. (BabelJS 옵션에 체크하세요)
5. [이 코드](https://github.com/thoratica/remote-kakao/blob/dev/src/client/default.js)를 자신의 봇 앱에 넣고, [server](https://github.com/thoratica/remote-kakao/blob/dev/src/client/default.js#L1) 변수를 수정하세요.
6. `npm init` 또는 `yarn init` 으로 새 Node.js 봇을 만드세요
7. `npm i` 또는 `yarn` 으로 의존성 모듈들을 설치하세요.
8. `npm i remote-kakao` 또는 `yarn add remote-kakao` 으로 remote-kakao를 설치하세요.
9. `commands` 폴더를 만들고 자신의 명령어들을 작성하세요. ([예시 레포](https://github.com/thoratica/remote-kakao-example)에 몇 가지 예시가 있음)
10. 서버의 메인 파일을 실행해 시작하세요.
11. 봇을 실행하세요.

## 실험된 봇 앱

- [메신저봇R](https://play.google.com/store/apps/details?id=com.xfl.msgbot) (com.xfl.msgbot)

## 라이선스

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
