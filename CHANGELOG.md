# Changelog

All notable changes to `@remote-kakao/core` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Versions were reset twice:

1. The `remote-kakao` package went up to 5.0.4 in 2020 over HTTP. Those releases are tagged
   `legacy-v*` and listed under [Legacy releases](#legacy-releases).
2. The project then moved to WebSocket, TCP and finally UDP, and in 2022 the package was renamed to
   `@remote-kakao/core`, starting again at 1.0.0-alpha.0. The steps before the rename are numbered
   0.x retroactively.

## [Unreleased]

Rewrite from scratch as a pnpm monorepo, to be released as 3.0.0. The v2 code lives on the `v2`
branch.

### Added

- `RemoteKakao`, the new entry point: listens on a transport, starts device sessions, looks up
  rooms, keeps a registry of connected devices, emits events and supports plugins.
- Protocol types: wire payloads for users, rooms and messages, blobs and content, session, event,
  request and response frames, method and event maps, and a protocol version.
- Frame encryption: key derivation, `sealFrame`, `peekHeader` and `openFrame`.
- Hello checks with a salt cache, incoming frame checks, a replay window and message validation.
- Device and session state, room send ordering, event dedup, idle handling, session end callbacks
  and a hello timeout.
- Entities: app instances, users, rooms (with room refs) and messages with room message methods.
- A typed emitter with `wait`, `iterate` and `close`, and a frame queue.
- Option checks with defaults, `RKError` with error codes, an error reporter, and default and
  silent loggers.
- iOS tweak client (`clients/ios-tweak`), a Theos tweak that hooks KakaoTalk's Notification
  Service Extension and frames messages in Swift, and a script that sideloads the tweak into an
  IPA.

### Changed

- **Breaking:** Rewritten from scratch. The v2 code was removed.
- License changed from MIT to MPL-2.0.

### Fixed

- Timeouts that are not numbers are refused.
- Emitter listeners are fully removed on `once` and `close`.
- Device ids are read from frames exactly as written.
- The salt of every hello that opens a session is used up.

## [2.0.0-alpha.3] - 2023-05-04

### Added

- Plugin support: `RKPlugin` base class and `UDPServer.usePlugin`.
- `Message.markAsRead` and `UDPServer.markAsRead`.
- `UDPServer.sendEvent`.
- `RKError` with `UNKNOWN`, `TIMEOUT` and `NO_SESSION` types.
- `readyLog` and `rkPluginLog` logger exports.

### Fixed

- TypeScript types of plugins, messages and the server.

## [2.0.0-alpha.2] - 2023-03-19

### Fixed

- The package is built before publishing, and the build scripts run correctly with any package
  manager.

## [2.0.0-alpha.1] - 2023-03-19

### Changed

- `typed-emitter` is now a runtime dependency.
- Only the built files, README and license are published.

## [2.0.0-alpha.0] - 2023-03-19

### Added

- `UDPServer` with typed events, `start` and `sendText`.
- `Message.replyText`.

### Changed

- **Breaking:** Rewritten from scratch. The 1.x code was removed.
- **Breaking:** Switched from yarn to pnpm.
- The package is no longer `"type": "module"`.

## [1.0.7] - 2022-07-10

### Changed

- `RKPlugin.options` is now declared public.

## [1.0.6] - 2022-07-10

### Changed

- `usePlugin()` returns the plugin instance.

## [1.0.5] - 2022-07-09

No code changes.

## [1.0.4] - 2022-07-09

### Changed

- `RKPlugin.server` is now public.

## [1.0.3] - 2022-07-08

### Changed

- **Breaking:** The ready log helper is exported as `readyLog` instead of `logReady`.

### Removed

- Unused `node-kakaolink` imports.

## [1.0.2] - 2022-07-08

### Changed

- Ready log highlights the service name and port, and takes an optional line ending.

## [1.0.1] - 2022-07-08

### Added

- `usePlugin` option to turn off the plugin enabled log.
- `logReady` export so the ready log can be printed manually. It is no longer printed by `start`.

## [1.0.0] - 2022-07-03

### Added

- `RKPlugin` base class with `server`, `options` and `log`. `usePlugin` takes a plugin class and
  options.
- Colored logger.
- Plugins section in the README.

### Changed

- **Breaking:** `Message.replyText` renamed to `Message.reply`.

### Removed

- **Breaking:** KakaoLink support (`Message.replyKakaoLink` and the KakaoLink options of `start`).

## [1.0.0-alpha.6] - 2022-02-13

### Added

- The server emits `ready` once it is listening.

## [1.0.0-alpha.5] - 2022-01-23

### Changed

- **Breaking:** `usePlugin` takes a plugin instance instead of a class.

## [1.0.0-alpha.4] - 2022-01-23

### Added

- Plugins get a `server` property.

## [1.0.0-alpha.3] - 2022-01-23

### Added

- The `onReady` and `onMessage` handlers of plugins are called.

## [1.0.0-alpha.2] - 2022-01-23

No code changes.

## [1.0.0-alpha.1] - 2022-01-23

### Added

- `Plugin` type and `Server.usePlugin`.

### Changed

- **Breaking:** `Message.sender` is an object with `name` and `getProfileImage()`, replacing
  `Message.getProfileImage`.

## [1.0.0-alpha.0] - 2022-01-23

### Changed

- Package renamed from `remote-kakao` to `@remote-kakao/core`. The `remote-kakao` package was
  deprecated with a final `2.0.0-moved` release.

## [0.2.0-alpha.8] - 2022-01-23

Published as `remote-kakao` 2.0.0-alpha8. No code changes.

## [0.2.0-alpha.7] - 2022-01-23

Published as `remote-kakao` 2.0.0-alpha7.

### Removed

- The `prepublish` script.

## [0.2.0-alpha.6] - 2022-01-23

Published as `remote-kakao` 2.0.0-alpha6.

### Added

- A `prepublish` script that builds the package.

## [0.2.0-alpha.5] - 2022-01-23

Published as `remote-kakao` 2.0.0-alpha5.

### Fixed

- `Message.getProfileImage` returns the profile image.

## [0.2.0-alpha.4] - 2022-01-23

Published as `remote-kakao` 2.0.0-alpha4.

### Changed

- Switched from `events` and `typed-emitter` to `eventemitter3`.
- The README imports `Server` as a named export.

## [0.2.0-alpha.3] - 2022-01-21

Published as `remote-kakao` 2.0.0-alpha3.

### Added

- Type declarations are published.

## [0.2.0-alpha.2] - 2022-01-21

Published as `remote-kakao` 2.0.0-alpha2.

### Removed

- Commented-out code.

## [0.2.0-alpha.1] - 2022-01-21

Published as `remote-kakao` 2.0.0-alpha1.

### Added

- `Message` with `room`, `content`, `sender`, `isGroupChat`, `getProfileImage`, `replyText` and
  `replyKakaoLink`, which wait for the client to report the result.
- KakaoLink support through `node-kakaolink`, enabled with the `useKakaoLink` option.
- README and license.

### Removed

- `Server.__VERY_DANGEROUS__DO_NOT_CALL_THIS_METHOD`.

## [0.2.0-alpha.0] - 2021-09-13

Developed as `remote-kakao` 1.0.0 and never published. Numbered retroactively.

### Added

- UDP `Server` that emits `message` events.
- `Message` with `room`, `text`, `sender`, `isGroupChat`, `getProfileImage`, `reply` and
  `replyRoom`.

### Changed

- **Breaking:** Switched from TCP to UDP.

## [0.1.0] - 2021-02-24

Developed as `ws-remote-kakao` 1.0.0 and never published. Numbered retroactively.

### Added

- `RKClient` with `login`, `message`, `send` and `eval` events.
- `Message` with `reply` and `replyRoom` for plain text and KakaoLink messages.
- `RKUtils` with `eval` and profile image hashing.

### Changed

- **Breaking:** Switched from HTTP to Socket.IO, then to a custom TCP protocol.

## Legacy releases

Releases of the `remote-kakao` package, which talked to the client over HTTP. They were
unpublished from npm and restored from the [Software Heritage](https://www.softwareheritage.org/)
archive.

### [5.0.4][legacy-v5.0.4] - 2020-12-28

- Commands get the chat id as `Api.chatId`.

### [5.0.3][legacy-v5.0.3] - 2020-12-28

- On rooted devices the bot app waits for `su` and makes KakaoTalk's data folder readable.

### [5.0.2][legacy-v5.0.2] - 2020-12-28

- `useShareKakao` takes a `rooted` flag that makes the bot app run `su`.

### [5.0.1][legacy-v5.0.1] - 2020-12-28

- The chat id is read from KakaoTalk's database file.

### [5.0.0][legacy-v5.0.0] - 2020-12-28

No code changes.

### [4.1.0][legacy-v4.1.0] - 2020-12-28

No code changes.

### [4.0.5][legacy-v4.0.5] - 2020-12-28

No code changes.

### [4.0.4][legacy-v4.0.4] - 2020-12-28

No code changes.

### [4.0.3][legacy-v4.0.3] - 2020-12-28

- The bot app script is offered as an update only once per server start, and the `update` command
  replies with the result.

### [4.0.2][legacy-v4.0.2] - 2020-12-28

- With `useShareKakao`, the bot app sends the chat id of the latest message.

### [4.0.1][legacy-v4.0.1] - 2020-12-27

- Only `src` is compiled.

### [4.0.0][legacy-v4.0.0] - 2020-12-27

No code changes. The README explains how to turn on BabelJS in MessengerBot R.

### [3.2.0][legacy-v3.2.0] - 2020-12-08

- **Breaking:** `new Kakao(jsKey)` and `login(email, password)`. The server generates the bot app
  script with these settings, and a small loader in the bot app downloads and compiles it.
- `setPrefix`, `setPort` and `useShareKakao`.
- `Kaling` class, and `ShareKakao` with `Message.sendShareKakao`.
- **Breaking:** `reply` and `send` tell plain text from KakaoLinks by themselves and no longer take
  a type. `MsgType` is no longer exported.
- README in Korean.

### [3.1.1][legacy-v3.1.1] - 2020-11-20

- `Message.send` sends a message to another room.
- Removed the ES5 bot app script.

### [3.1.0][legacy-v3.1.0] - 2020-11-15

- `Kakao` class with `setPath` and `login`, so commands are loaded from your own folder again.
- `Exec`, `Kaling` and `MsgType` are exported, and the built files and type declarations are
  published.

### [3.0.0][legacy-v3.0.0] - 2020-11-15

- **Breaking:** Rewritten. Commands get a `Message` with `command`, `args`, `room`, `author` and
  `reply` for plain text or KakaoLinks, and an `Api` with the room details. The bot app asks
  `/check/:cmd` and `POST /command/:cmd`, and sends the replies the server returns.
- Bot app scripts for MessengerBot R, in ES5 and ES6.
- Commands are loaded from the package's own `commands` folder, and the server starts on import.

### [1.2.5][legacy-v1.2.5] - 2020-10-16

No code changes.

### [1.2.4][legacy-v1.2.4] - 2020-10-16

- Commands can be async.

### [1.2.3][legacy-v1.2.3] - 2020-10-15

No code changes.

### [1.2.2][legacy-v1.2.2] - 2020-10-15

- Request bodies are parsed as form data, which is what the bot app sends.

### [1.2.1][legacy-v1.2.1] - 2020-10-15

- Request bodies are parsed as JSON.

### [1.2.0][legacy-v1.2.0] - 2020-10-15

No code changes.

### [1.1.4][legacy-v1.1.4] - 2020-10-15

- The bot app sends the sender, the group chat flag and the profile image with each command.

### [1.1.3][legacy-v1.1.3] - 2020-10-15

No code changes.

### [1.1.2][legacy-v1.1.2] - 2020-10-15

- Commands get a third argument with `sender`, `isGroupChat` and `profileImage`.
- `KakaoLink` and `Api` types are exported.
- **Breaking:** `/message/:content` takes a POST request.

### [1.1.1][legacy-v1.1.1] - 2020-10-12

No code changes.

### [1.1.0][legacy-v1.1.0] - 2020-10-12

- Commands and arguments are URL-decoded, so non-ASCII commands work.

### [1.0.1][legacy-v1.0.1] - 2020-10-12

No code changes.

### [1.0.0][legacy-v1.0.0] - 2020-10-12

- README and MIT license.
- Removed the unused `api.ImageDB` placeholder.

### [0.0.1][legacy-v0.0.1] - 2020-10-12

- First release: an Express server that runs command files from a folder. The bot app asks
  `/has/:command` whether a command exists and `/message/:content` for its reply, plain text or a
  KakaoLink.

[Unreleased]: https://github.com/dn1t/remote-kakao/compare/v2.0.0-alpha.3...HEAD
[2.0.0-alpha.3]: https://github.com/dn1t/remote-kakao/compare/v2.0.0-alpha.2...v2.0.0-alpha.3
[2.0.0-alpha.2]: https://github.com/dn1t/remote-kakao/compare/v2.0.0-alpha.1...v2.0.0-alpha.2
[2.0.0-alpha.1]: https://github.com/dn1t/remote-kakao/compare/v2.0.0-alpha.0...v2.0.0-alpha.1
[2.0.0-alpha.0]: https://github.com/dn1t/remote-kakao/compare/v1.0.7...v2.0.0-alpha.0
[1.0.7]: https://github.com/dn1t/remote-kakao/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/dn1t/remote-kakao/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/dn1t/remote-kakao/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/dn1t/remote-kakao/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/dn1t/remote-kakao/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/dn1t/remote-kakao/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/dn1t/remote-kakao/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.6...v1.0.0
[1.0.0-alpha.6]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.5...v1.0.0-alpha.6
[1.0.0-alpha.5]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.4...v1.0.0-alpha.5
[1.0.0-alpha.4]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.3...v1.0.0-alpha.4
[1.0.0-alpha.3]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.2...v1.0.0-alpha.3
[1.0.0-alpha.2]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.1...v1.0.0-alpha.2
[1.0.0-alpha.1]: https://github.com/dn1t/remote-kakao/compare/v1.0.0-alpha.0...v1.0.0-alpha.1
[1.0.0-alpha.0]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.8...v1.0.0-alpha.0
[0.2.0-alpha.8]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.7...v0.2.0-alpha.8
[0.2.0-alpha.7]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.6...v0.2.0-alpha.7
[0.2.0-alpha.6]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.5...v0.2.0-alpha.6
[0.2.0-alpha.5]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.4...v0.2.0-alpha.5
[0.2.0-alpha.4]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.3...v0.2.0-alpha.4
[0.2.0-alpha.3]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.2...v0.2.0-alpha.3
[0.2.0-alpha.2]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.1...v0.2.0-alpha.2
[0.2.0-alpha.1]: https://github.com/dn1t/remote-kakao/compare/v0.2.0-alpha.0...v0.2.0-alpha.1
[0.2.0-alpha.0]: https://github.com/dn1t/remote-kakao/compare/v0.1.0...v0.2.0-alpha.0
[0.1.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v5.0.4...v0.1.0
[legacy-v5.0.4]: https://github.com/dn1t/remote-kakao/compare/legacy-v5.0.3...legacy-v5.0.4
[legacy-v5.0.3]: https://github.com/dn1t/remote-kakao/compare/legacy-v5.0.2...legacy-v5.0.3
[legacy-v5.0.2]: https://github.com/dn1t/remote-kakao/compare/legacy-v5.0.1...legacy-v5.0.2
[legacy-v5.0.1]: https://github.com/dn1t/remote-kakao/compare/legacy-v5.0.0...legacy-v5.0.1
[legacy-v5.0.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.1.0...legacy-v5.0.0
[legacy-v4.1.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.0.5...legacy-v4.1.0
[legacy-v4.0.5]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.0.4...legacy-v4.0.5
[legacy-v4.0.4]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.0.3...legacy-v4.0.4
[legacy-v4.0.3]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.0.2...legacy-v4.0.3
[legacy-v4.0.2]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.0.1...legacy-v4.0.2
[legacy-v4.0.1]: https://github.com/dn1t/remote-kakao/compare/legacy-v4.0.0...legacy-v4.0.1
[legacy-v4.0.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v3.2.0...legacy-v4.0.0
[legacy-v3.2.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v3.1.1...legacy-v3.2.0
[legacy-v3.1.1]: https://github.com/dn1t/remote-kakao/compare/legacy-v3.1.0...legacy-v3.1.1
[legacy-v3.1.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v3.0.0...legacy-v3.1.0
[legacy-v3.0.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.2.5...legacy-v3.0.0
[legacy-v1.2.5]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.2.4...legacy-v1.2.5
[legacy-v1.2.4]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.2.3...legacy-v1.2.4
[legacy-v1.2.3]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.2.2...legacy-v1.2.3
[legacy-v1.2.2]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.2.1...legacy-v1.2.2
[legacy-v1.2.1]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.2.0...legacy-v1.2.1
[legacy-v1.2.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.1.4...legacy-v1.2.0
[legacy-v1.1.4]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.1.3...legacy-v1.1.4
[legacy-v1.1.3]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.1.2...legacy-v1.1.3
[legacy-v1.1.2]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.1.1...legacy-v1.1.2
[legacy-v1.1.1]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.1.0...legacy-v1.1.1
[legacy-v1.1.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.0.1...legacy-v1.1.0
[legacy-v1.0.1]: https://github.com/dn1t/remote-kakao/compare/legacy-v1.0.0...legacy-v1.0.1
[legacy-v1.0.0]: https://github.com/dn1t/remote-kakao/compare/legacy-v0.0.1...legacy-v1.0.0
[legacy-v0.0.1]: https://github.com/dn1t/remote-kakao/releases/tag/legacy-v0.0.1
