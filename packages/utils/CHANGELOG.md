## [3.0.12](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.11...v3.0.12) (2023-06-15)


### Trivial Changes

* Update .github/workflows/semantic-pull-request.yml [skip ci] ([2c91adc](https://github.com/libp2p/js-libp2p-utils/commit/2c91adc7e17fadd9f96c0fc222fb5557df037459))
* Update .github/workflows/stale.yml [skip ci] ([e5fbee9](https://github.com/libp2p/js-libp2p-utils/commit/e5fbee99f549ad708dd375516356c5b20915cf87))


### Dependencies

* **dev:** bump aegir from 38.1.8 to 39.0.10 ([#100](https://github.com/libp2p/js-libp2p-utils/issues/100)) ([da6547c](https://github.com/libp2p/js-libp2p-utils/commit/da6547cdd073ba1a4225be5a419c6776c4ebe6f1))

### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^3.0.10 to ^4.0.0

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.0.1 to ^1.0.2
  * devDependencies
    * @libp2p/logger bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-id-factory bumped from ^4.0.0 to ^4.0.1

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.0.2 to ^1.1.0
    * @libp2p/peer-collections bumped from ^5.1.1 to ^5.1.2
  * devDependencies
    * @libp2p/logger bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-id-factory bumped from ^4.0.1 to ^4.0.2

## [7.4.9](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.8...utils-v7.4.9) (2026-12-22)


### Bug Fixes

* **utils:** check the length prefix in LengthPrefixedDecoder ([#3797](https://github.com/libp2p/js-libp2p/issues/3797)) ([0226b87](https://github.com/libp2p/js-libp2p/commit/0226b87650be1fc1a88541c34ddf71e7f32c1f0b))
* **utils:** check the lpStream length prefix limit before decoding ([#3796](https://github.com/libp2p/js-libp2p/issues/3796)) ([00becc8](https://github.com/libp2p/js-libp2p/commit/00becc87891fc1b6570c6a60b892265dc49d9f41))
* **utils:** do not resume the muxer when a handler pauses the stream ([#3785](https://github.com/libp2p/js-libp2p/issues/3785)) ([47d7e64](https://github.com/libp2p/js-libp2p/commit/47d7e64737106fe4c3fc1777ed48ea21dc94c593))

## [7.4.8](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.7...utils-v7.4.8) (2026-12-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^3.4.0 to ^3.5.0
    * @libp2p/logger bumped from ^6.2.17 to ^6.2.18
  * devDependencies
    * @libp2p/crypto bumped from ^5.2.1 to ^5.2.2
    * @libp2p/peer-id bumped from ^6.0.19 to ^6.0.20

## [7.4.7](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.6...utils-v7.4.7) (2026-11-29)


### Bug Fixes

* **utils:** wait for every drain in onDrain ([#3738](https://github.com/libp2p/js-libp2p/issues/3738)) ([15cea79](https://github.com/libp2p/js-libp2p/commit/15cea799590b2ecfe9792fd65d7a419589439e1b))


### Dependencies

* bump major versions from dependabot ([#3737](https://github.com/libp2p/js-libp2p/issues/3737)) ([848e264](https://github.com/libp2p/js-libp2p/commit/848e2648868514e54d7477b6b6a9d4cdcb5b44e8))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.2.16 to ^6.2.17
  * devDependencies
    * @libp2p/crypto bumped from ^5.2.0 to ^5.2.1
    * @libp2p/peer-id bumped from ^6.0.18 to ^6.0.19

## [7.4.6](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.5...utils-v7.4.6) (2026-11-20)


### Bug Fixes

* **utils:** abort the connection when aborting the muxer throws ([#3719](https://github.com/libp2p/js-libp2p/issues/3719)) ([1cb1b8e](https://github.com/libp2p/js-libp2p/commit/1cb1b8eb6d0f287b9fc819563799f98e310d5e04))
* **utils:** classify IPv6 private ranges by parsed bytes ([#3707](https://github.com/libp2p/js-libp2p/issues/3707)) ([42064ed](https://github.com/libp2p/js-libp2p/commit/42064ed689115921b4a11df81989c360d17fb6d9))

## [7.4.5](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.4...utils-v7.4.5) (2026-10-19)


### Documentation

* correct queue capacity and dial overflow semantics ([#3674](https://github.com/libp2p/js-libp2p/issues/3674)) ([c57bf62](https://github.com/libp2p/js-libp2p/commit/c57bf62281c333d44dd3da74711bd15f602bdd1c))

## [7.4.4](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.3...utils-v7.4.4) (2026-10-17)


### Dependencies

* bump p-event from 7.1.1 to 8.0.1 ([#3662](https://github.com/libp2p/js-libp2p/issues/3662)) ([57c4b44](https://github.com/libp2p/js-libp2p/commit/57c4b445656964fc55dffb28ebfb99d52e150a0a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.2.15 to ^6.2.16
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.25 to ^5.2.0
    * @libp2p/peer-id bumped from ^6.0.17 to ^6.0.18

## [7.4.3](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.2...utils-v7.4.3) (2026-10-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^3.3.1 to ^3.4.0
    * @libp2p/logger bumped from ^6.2.14 to ^6.2.15
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.24 to ^5.1.25
    * @libp2p/peer-id bumped from ^6.0.16 to ^6.0.17

## [7.4.2](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.1...utils-v7.4.2) (2026-10-10)


### Bug Fixes

* **utils:** ignore byteStream messages after unwrap ([#3642](https://github.com/libp2p/js-libp2p/issues/3642)) ([776cded](https://github.com/libp2p/js-libp2p/commit/776cdedf6c943c382cab3054bfc41297bf2f5886))
* **utils:** yield all buffered data before stream iterators end ([#3648](https://github.com/libp2p/js-libp2p/issues/3648)) ([2357117](https://github.com/libp2p/js-libp2p/commit/2357117237ff5df354c85447455f5837239a3735))


### Dependencies

* require main-event ^1.0.5 ([#3641](https://github.com/libp2p/js-libp2p/issues/3641)) ([e7359e5](https://github.com/libp2p/js-libp2p/commit/e7359e5f6291c56e2704d812ab1975c33c91ff3d))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^3.3.0 to ^3.3.1
    * @libp2p/logger bumped from ^6.2.13 to ^6.2.14
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.23 to ^5.1.24
    * @libp2p/peer-id bumped from ^6.0.15 to ^6.0.16

## [7.4.1](https://github.com/libp2p/js-libp2p/compare/utils-v7.4.0...utils-v7.4.1) (2026-08-31)


### Bug Fixes

* **utils:** abort the stream on byteStream read buffer overflow ([#3612](https://github.com/libp2p/js-libp2p/issues/3612)) ([cef4d32](https://github.com/libp2p/js-libp2p/commit/cef4d32cfc55333fc48c27ca30e04653d2ba5203))
* **utils:** dispatch progress events at most once per job ([#3614](https://github.com/libp2p/js-libp2p/issues/3614)) ([ac7305c](https://github.com/libp2p/js-libp2p/commit/ac7305ccf8fbaf21386279acee1712835b5e992f)), closes [#3613](https://github.com/libp2p/js-libp2p/issues/3613)

## [7.4.0](https://github.com/libp2p/js-libp2p/compare/utils-v7.3.2...utils-v7.4.0) (2026-08-22)


### Features

* emit an end event when the readable end closes ([#3608](https://github.com/libp2p/js-libp2p/issues/3608)) ([0967e75](https://github.com/libp2p/js-libp2p/commit/0967e75f56efcdc661ed9c8adcdae8f74ad781fc))


### Bug Fixes

* destroy sockets that resetAndDestroy() cannot reset ([#3607](https://github.com/libp2p/js-libp2p/issues/3607)) ([8786aa8](https://github.com/libp2p/js-libp2p/commit/8786aa8d011b1b2c0bfbb46db45a777d5e0e3172))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^3.2.5 to ^3.3.0
    * @libp2p/logger bumped from ^6.2.12 to ^6.2.13
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.22 to ^5.1.23
    * @libp2p/peer-id bumped from ^6.0.14 to ^6.0.15

## [7.3.2](https://github.com/libp2p/js-libp2p/compare/utils-v7.3.1...utils-v7.3.2) (2026-07-30)


### Dependencies

* bump cborg from 5.1.11 to 6.0.0 ([#3586](https://github.com/libp2p/js-libp2p/issues/3586)) ([423335b](https://github.com/libp2p/js-libp2p/commit/423335b45798368f33260c6bd4b4112408991023))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.2.11 to ^6.2.12
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.21 to ^5.1.22
    * @libp2p/peer-id bumped from ^6.0.13 to ^6.0.14

## [7.3.1](https://github.com/libp2p/js-libp2p/compare/utils-v7.3.0...utils-v7.3.1) (2026-07-26)


### Dependencies

* bump sinon from 21.1.2 to 22.0.0 ([#3562](https://github.com/libp2p/js-libp2p/issues/3562)) ([382fbb4](https://github.com/libp2p/js-libp2p/commit/382fbb4cacc7abc0f29c0b3f2d95c1d46baf8e74))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.2.10 to ^6.2.11
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.12 to ^6.0.13

## [7.3.0](https://github.com/libp2p/js-libp2p/compare/utils-v7.2.4...utils-v7.3.0) (2026-07-19)


### Features

* **utils:** forward decode options through pbStream ([#3563](https://github.com/libp2p/js-libp2p/issues/3563)) ([a04f5e0](https://github.com/libp2p/js-libp2p/commit/a04f5e0bf392ef1cc018c0e5d58f802de7dd09c5))

## [7.2.4](https://github.com/libp2p/js-libp2p/compare/utils-v7.2.3...utils-v7.2.4) (2026-07-07)


### Dependencies

* upgrade aegir to 48.1.1 ([#3549](https://github.com/libp2p/js-libp2p/issues/3549)) ([08898d7](https://github.com/libp2p/js-libp2p/commit/08898d7df679f45b543f188232883decd4535691))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^3.2.4 to ^3.2.5
    * @libp2p/logger bumped from ^6.2.9 to ^6.2.10
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.20 to ^5.1.21
    * @libp2p/peer-id bumped from ^6.0.11 to ^6.0.12

## [7.2.3](https://github.com/libp2p/js-libp2p/compare/utils-v7.2.2...utils-v7.2.3) (2026-06-13)


### Bug Fixes

* use getRandomValues from WebCrypto ([#3540](https://github.com/libp2p/js-libp2p/issues/3540)) ([404c782](https://github.com/libp2p/js-libp2p/commit/404c7824a85e83082297fd968de32e00234c12ba))


### Dependencies

* update uint8array related deps ([#3542](https://github.com/libp2p/js-libp2p/issues/3542)) ([54ec417](https://github.com/libp2p/js-libp2p/commit/54ec417ec40d62cacd75a4789384344bdb4777d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^3.2.3 to ^3.2.4
    * @libp2p/logger bumped from ^6.2.8 to ^6.2.9
  * devDependencies
    * @libp2p/crypto bumped from ^5.1.19 to ^5.1.20
    * @libp2p/peer-id bumped from ^6.0.10 to ^6.0.11

## [7.2.2](https://github.com/libp2p/js-libp2p/compare/utils-v7.2.1...utils-v7.2.2) (2026-05-30)


### Bug Fixes

* **utils:** abort message stream when sendData throws during drain flush ([#3527](https://github.com/libp2p/js-libp2p/issues/3527)) ([160a245](https://github.com/libp2p/js-libp2p/commit/160a245858b6ddc052213f10de463e8ddb9a1b76))


### Dependencies

* upgrade multiformats to 14 and multiaddr to 13.0.3 ([#3526](https://github.com/libp2p/js-libp2p/issues/3526)) ([5b8813a](https://github.com/libp2p/js-libp2p/commit/5b8813abcbca3fd59e6d137f2a42ff53e115cf99))
* upgrade to aegir v48 ([#3495](https://github.com/libp2p/js-libp2p/issues/3495)) ([29797a5](https://github.com/libp2p/js-libp2p/commit/29797a5bbbfc5b93d91fcdc244d7f65e2ce5e76c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.18 to ^5.1.19
    * @libp2p/interface bumped from ^3.2.2 to ^3.2.3
    * @libp2p/logger bumped from ^6.2.7 to ^6.2.8
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.9 to ^6.0.10

## [7.2.1](https://github.com/libp2p/js-libp2p/compare/utils-v7.2.0...utils-v7.2.1) (2026-05-16)


### Bug Fixes

* guard processSendQueue against non-writable stream status ([#3416](https://github.com/libp2p/js-libp2p/issues/3416)) ([8230eb5](https://github.com/libp2p/js-libp2p/commit/8230eb5b1d5bcc19f1542532b146158e1d0458af))
* **utils:** use unshift in byteStream unwrap ([#3507](https://github.com/libp2p/js-libp2p/issues/3507)) ([9eb27be](https://github.com/libp2p/js-libp2p/commit/9eb27be790afc64c436422a9f7fa53cf0c95d9b6))

## [7.2.0](https://github.com/libp2p/js-libp2p/compare/utils-v7.1.0...utils-v7.2.0) (2026-05-09)


### Features

* **utils:** add multiaddr sort comparators ([#3488](https://github.com/libp2p/js-libp2p/issues/3488)) ([7a35523](https://github.com/libp2p/js-libp2p/commit/7a355238dc10eb5c23a439bab251bbc90473c965))


### Bug Fixes

* **utils:** guard onProgress cycles in Job dispatch ([#3485](https://github.com/libp2p/js-libp2p/issues/3485)) ([40a6220](https://github.com/libp2p/js-libp2p/commit/40a622093e4cea9863692ce9bd854227dd183eb8)), closes [#3484](https://github.com/libp2p/js-libp2p/issues/3484)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.17 to ^5.1.18
    * @libp2p/logger bumped from ^6.2.6 to ^6.2.7
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.8 to ^6.0.9

## [7.1.0](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.17...utils-v7.1.0) (2026-04-25)


### Features

* **utils:** add tryGetNetConfig helper ([#3471](https://github.com/libp2p/js-libp2p/issues/3471)) ([d57fe74](https://github.com/libp2p/js-libp2p/commit/d57fe74c032627c4440a400592c2b1273e15ed40))

## [7.0.17](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.16...utils-v7.0.17) (2026-04-16)


### Bug Fixes

* support Node.js type stripping by importing from .ts files ([#3448](https://github.com/libp2p/js-libp2p/issues/3448)) ([8623584](https://github.com/libp2p/js-libp2p/commit/86235842b7aaae7fe1a5fb33f19e1fe5e9c34e3b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.16 to ^5.1.17
    * @libp2p/interface bumped from ^3.2.1 to ^3.2.2
    * @libp2p/logger bumped from ^6.2.5 to ^6.2.6
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.7 to ^6.0.8

## [7.0.16](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.15...utils-v7.0.16) (2026-04-14)


### Bug Fixes

* propagate progress events and events before async work ([#3445](https://github.com/libp2p/js-libp2p/issues/3445)) ([b30baa9](https://github.com/libp2p/js-libp2p/commit/b30baa93ae6a8099a06966fa85083aff3052efc1))
* propagte job progress events and support synchronous events ([b30baa9](https://github.com/libp2p/js-libp2p/commit/b30baa93ae6a8099a06966fa85083aff3052efc1))
* support require ([#3449](https://github.com/libp2p/js-libp2p/issues/3449)) ([f21efd1](https://github.com/libp2p/js-libp2p/commit/f21efd121a9d3755f28049541c1b0758e3498683))


### Dependencies

* update cborg to 5.x.x ([#3441](https://github.com/libp2p/js-libp2p/issues/3441)) ([edc2f3c](https://github.com/libp2p/js-libp2p/commit/edc2f3c08da329df0a7d36177ab512b2c2e1a54a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.15 to ^5.1.16
    * @libp2p/interface bumped from ^3.2.0 to ^3.2.1
    * @libp2p/logger bumped from ^6.2.4 to ^6.2.5
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.6 to ^6.0.7

## [7.0.15](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.14...utils-v7.0.15) (2026-04-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.14 to ^5.1.15
    * @libp2p/interface bumped from ^3.1.1 to ^3.2.0
    * @libp2p/logger bumped from ^6.2.3 to ^6.2.4
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.5 to ^6.0.6

## [7.0.14](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.13...utils-v7.0.14) (2026-03-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.13 to ^5.1.14
    * @libp2p/interface bumped from ^3.1.0 to ^3.1.1
    * @libp2p/logger bumped from ^6.2.2 to ^6.2.3
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.4 to ^6.0.5

## [7.0.13](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.12...utils-v7.0.13) (2026-03-12)


### Bug Fixes

* **utils:** clear repeatingTask anySignal per run ([#3401](https://github.com/libp2p/js-libp2p/issues/3401)) ([e19d110](https://github.com/libp2p/js-libp2p/commit/e19d1109390aed39d5020200a2dd4c1fe6f35217))

## [7.0.12](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.11...utils-v7.0.12) (2026-03-03)


### Bug Fixes

* clean up adaptive timeout signals in connection monitor ([#3392](https://github.com/libp2p/js-libp2p/issues/3392)) ([f4b950d](https://github.com/libp2p/js-libp2p/commit/f4b950dc937a6cbd1a155b01995656991770a5f9))

## [7.0.11](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.10...utils-v7.0.11) (2026-02-25)


### Bug Fixes

* bytestream reads buffered data ([#3378](https://github.com/libp2p/js-libp2p/issues/3378)) ([30b53a9](https://github.com/libp2p/js-libp2p/commit/30b53a9994006c925c8f2e1326a1bff1bc7b50ef))

## [7.0.10](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.9...utils-v7.0.10) (2026-01-16)


### Bug Fixes

* use unknown promise type ([#3369](https://github.com/libp2p/js-libp2p/issues/3369)) ([d3291de](https://github.com/libp2p/js-libp2p/commit/d3291de10073c32073a80724b28fafe08751a31a))

## [7.0.9](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.8...utils-v7.0.9) (2025-11-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.2.1 to ^6.2.2

## [7.0.8](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.7...utils-v7.0.8) (2025-11-13)


### Dependencies

* bump delay from 6.0.0 to 7.0.0 ([#3345](https://github.com/libp2p/js-libp2p/issues/3345)) ([ea43a57](https://github.com/libp2p/js-libp2p/commit/ea43a57180dc63178602782e7589fca48b40e3a3))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.2.0 to ^6.2.1

## [7.0.7](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.6...utils-v7.0.7) (2025-10-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.12 to ^5.1.13
    * @libp2p/interface bumped from ^3.0.2 to ^3.1.0
    * @libp2p/logger bumped from ^6.1.0 to ^6.2.0
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.3 to ^6.0.4

## [7.0.6](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.5...utils-v7.0.6) (2025-10-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.0.5 to ^6.1.0

## [7.0.5](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.4...utils-v7.0.5) (2025-10-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.0.4 to ^6.0.5

## [7.0.4](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.3...utils-v7.0.4) (2025-10-02)


### Bug Fixes

* allow aborting drain waiting ([72a7ea1](https://github.com/libp2p/js-libp2p/commit/72a7ea10a622221c4d850e8eaaf17da8b73e318d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.11 to ^5.1.12
    * @libp2p/interface bumped from ^3.0.1 to ^3.0.2
    * @libp2p/logger bumped from ^6.0.3 to ^6.0.4
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.2 to ^6.0.3

## [7.0.3](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.2...utils-v7.0.3) (2025-10-01)


### Bug Fixes

* allow stream unshift ([#3320](https://github.com/libp2p/js-libp2p/issues/3320)) ([14e87cd](https://github.com/libp2p/js-libp2p/commit/14e87cd152a6f8bf38966071b9e7aa30d56d8978))
* byte stream should return null when remote closes ([#3319](https://github.com/libp2p/js-libp2p/issues/3319)) ([7e1c0ba](https://github.com/libp2p/js-libp2p/commit/7e1c0badab2098addab964ea97e2ee9d9236267c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.10 to ^5.1.11
    * @libp2p/interface bumped from ^3.0.0 to ^3.0.1
    * @libp2p/logger bumped from ^6.0.2 to ^6.0.3
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.1 to ^6.0.2

## [7.0.2](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.1...utils-v7.0.2) (2025-09-27)


### Bug Fixes

* update error logs to use %e token ([#3261](https://github.com/libp2p/js-libp2p/issues/3261)) ([e10c5c0](https://github.com/libp2p/js-libp2p/commit/e10c5c0c51876ab83da51d558ee4789fc3c38a49))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^6.0.1 to ^6.0.2

## [7.0.1](https://github.com/libp2p/js-libp2p/compare/utils-v7.0.0...utils-v7.0.1) (2025-09-24)


### Bug Fixes

* create hasBytes promise before await ([#3304](https://github.com/libp2p/js-libp2p/issues/3304)) ([55b7e5f](https://github.com/libp2p/js-libp2p/commit/55b7e5feadfc3cf7bccb674dae65b1c2827334d7))


### Dependencies

* update p-event, p-wait-for and noble deps ([#3302](https://github.com/libp2p/js-libp2p/issues/3302)) ([55bbd8c](https://github.com/libp2p/js-libp2p/commit/55bbd8cde12fe1c05e8d264e6e2406ca9fe2f044))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.9 to ^5.1.10
    * @libp2p/logger bumped from ^6.0.0 to ^6.0.1
  * devDependencies
    * @libp2p/peer-id bumped from ^6.0.0 to ^6.0.1

## [7.0.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.7.2...utils-v7.0.0) (2025-09-23)


### ⚠ BREAKING CHANGES

* merge-options has been removed from `@libp2p/utils`
* All props and methods flagged as deprecated and for removal have been removed
* requires @mulitformats/multiaddr 13.x.x or later
* - Stream handlers accept `stream, connection`, not `{ stream, connection }`

### Features

* streams as EventTargets ([#3218](https://github.com/libp2p/js-libp2p/issues/3218)) ([0f68898](https://github.com/libp2p/js-libp2p/commit/0f68898e6503975aae6f2bb6ba36aff65dabdfe8)), closes [#3226](https://github.com/libp2p/js-libp2p/issues/3226)


### Bug Fixes

* remove deprecated code ([#3271](https://github.com/libp2p/js-libp2p/issues/3271)) ([6332556](https://github.com/libp2p/js-libp2p/commit/633255644eefb6bf9f739123b9cbd002c3d5a351))
* remove merge-options ([#3294](https://github.com/libp2p/js-libp2p/issues/3294)) ([dc01b32](https://github.com/libp2p/js-libp2p/commit/dc01b3278f021c944594644629fbd449514aee35))
* update project ([db9f40c](https://github.com/libp2p/js-libp2p/commit/db9f40c4fc4c230444d0f3ca79b65a0053bc35f7))


### Dependencies

* update @multiformats/multiaddr to 13.x.x ([#3268](https://github.com/libp2p/js-libp2p/issues/3268)) ([b8ecade](https://github.com/libp2p/js-libp2p/commit/b8ecade2a725d38d11dd8df888c5abb22e14f26b))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.8 to ^5.1.9
    * @libp2p/interface bumped from ^2.11.0 to ^3.0.0
    * @libp2p/logger bumped from ^5.2.0 to ^6.0.0
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.9 to ^6.0.0

## [6.7.2](https://github.com/libp2p/js-libp2p/compare/utils-v6.7.1...utils-v6.7.2) (2025-08-19)


### Bug Fixes

* scope logging to connection and stream ([#3215](https://github.com/libp2p/js-libp2p/issues/3215)) ([ce6b542](https://github.com/libp2p/js-libp2p/commit/ce6b542a8ea3d42e2238f910cf2a113370515058))
* use failure event instead of error ([#3219](https://github.com/libp2p/js-libp2p/issues/3219)) ([4420fad](https://github.com/libp2p/js-libp2p/commit/4420fad686921f887854e1b37ecd01f65b276e0d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.7 to ^5.1.8
    * @libp2p/interface bumped from ^2.10.5 to ^2.11.0
    * @libp2p/logger bumped from ^5.1.21 to ^5.2.0
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.8 to ^5.1.9

## [6.7.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.7.0...utils-v6.7.1) (2025-06-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.6 to ^5.1.7
    * @libp2p/interface bumped from ^2.10.4 to ^2.10.5
    * @libp2p/logger bumped from ^5.1.20 to ^5.1.21
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.7 to ^5.1.8

## [6.7.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.7...utils-v6.7.0) (2025-06-17)


### Features

* allow interrupting repeating task ([#3186](https://github.com/libp2p/js-libp2p/issues/3186)) ([7eed3b4](https://github.com/libp2p/js-libp2p/commit/7eed3b40d7e538a8547781078ec31b010d07d545))

## [6.6.7](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.6...utils-v6.6.7) (2025-06-16)


### Bug Fixes

* update multiaddr ([#3184](https://github.com/libp2p/js-libp2p/issues/3184)) ([6c42ea6](https://github.com/libp2p/js-libp2p/commit/6c42ea64a6e22028a87ecb3422e418e99ff09279))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.5 to ^5.1.6
    * @libp2p/interface bumped from ^2.10.3 to ^2.10.4
    * @libp2p/logger bumped from ^5.1.19 to ^5.1.20
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.6 to ^5.1.7

## [6.6.6](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.5...utils-v6.6.6) (2025-06-03)


### Bug Fixes

* constrain maximum timeout value ([#3163](https://github.com/libp2p/js-libp2p/issues/3163)) ([dbbc6ef](https://github.com/libp2p/js-libp2p/commit/dbbc6ef1d7632c0fa06c08f1b498bb20e5e5fb6e))
* constrain maxiumum timeout value ([dbbc6ef](https://github.com/libp2p/js-libp2p/commit/dbbc6ef1d7632c0fa06c08f1b498bb20e5e5fb6e))
* deduplicate typed event target ([#3170](https://github.com/libp2p/js-libp2p/issues/3170)) ([cc7b34c](https://github.com/libp2p/js-libp2p/commit/cc7b34c0fe3ac5745fd082ae0198b8742371a412))


### Documentation

* update typedoc config ([#3146](https://github.com/libp2p/js-libp2p/issues/3146)) ([14dbebe](https://github.com/libp2p/js-libp2p/commit/14dbebea8bd17addadac730afec0fa3b1cc6334a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.4 to ^5.1.5
    * @libp2p/interface bumped from ^2.10.2 to ^2.10.3
    * @libp2p/logger bumped from ^5.1.18 to ^5.1.19
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.5 to ^5.1.6

## [6.6.5](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.4...utils-v6.6.5) (2025-05-22)


### Bug Fixes

* allow setting interval repeatedly ([#3141](https://github.com/libp2p/js-libp2p/issues/3141)) ([7788b40](https://github.com/libp2p/js-libp2p/commit/7788b402592aeb4580d90798317826ff997a89ce))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.3 to ^5.1.4
    * @libp2p/interface bumped from ^2.10.1 to ^2.10.2
    * @libp2p/logger bumped from ^5.1.17 to ^5.1.18
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.4 to ^5.1.5

## [6.6.4](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.3...utils-v6.6.4) (2025-05-20)


### Dependencies

* bump sinon from 19.0.5 to 20.0.0 ([#3112](https://github.com/libp2p/js-libp2p/issues/3112)) ([d1ce677](https://github.com/libp2p/js-libp2p/commit/d1ce6774d8f7c338f15a05f80d09e361d21e7586))
* update aegir, fix all linting issues ([#3110](https://github.com/libp2p/js-libp2p/issues/3110)) ([510b033](https://github.com/libp2p/js-libp2p/commit/510b033f6b15358c7fae21486c3b09e730aa26cd))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.2 to ^5.1.3
    * @libp2p/interface bumped from ^2.10.0 to ^2.10.1
    * @libp2p/logger bumped from ^5.1.16 to ^5.1.17
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.3 to ^5.1.4

## [6.6.3](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.2...utils-v6.6.3) (2025-05-19)


### Bug Fixes

* debounce queue idle/empty events ([#3103](https://github.com/libp2p/js-libp2p/issues/3103)) ([5c1de24](https://github.com/libp2p/js-libp2p/commit/5c1de2430c346b248b61acb1772c819769c59f80))
* increase default adaptive timeout ([#3104](https://github.com/libp2p/js-libp2p/issues/3104)) ([a01606e](https://github.com/libp2p/js-libp2p/commit/a01606e1a370843f5bc3cf0b1a45d6f5eac96194))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.1 to ^5.1.2
    * @libp2p/interface bumped from ^2.9.0 to ^2.10.0
    * @libp2p/logger bumped from ^5.1.15 to ^5.1.16
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.2 to ^5.1.3

## [6.6.2](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.1...utils-v6.6.2) (2025-04-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.0 to ^5.1.1
    * @libp2p/interface bumped from ^2.8.0 to ^2.9.0
    * @libp2p/logger bumped from ^5.1.14 to ^5.1.15
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.1 to ^5.1.2

## [6.6.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.6.0...utils-v6.6.1) (2025-04-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.15 to ^5.1.0
    * @libp2p/interface bumped from ^2.7.0 to ^2.8.0
    * @libp2p/logger bumped from ^5.1.13 to ^5.1.14
  * devDependencies
    * @libp2p/peer-id bumped from ^5.1.0 to ^5.1.1

## [6.6.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.8...utils-v6.6.0) (2025-03-18)


### Features

* add util to get thin waist addresses ([#3043](https://github.com/libp2p/js-libp2p/issues/3043)) ([757577d](https://github.com/libp2p/js-libp2p/commit/757577dd2802935616933553a800e5e0050b09a1))


### Bug Fixes

* use getThinWaistAddresss function ([#3047](https://github.com/libp2p/js-libp2p/issues/3047)) ([a7ab9a4](https://github.com/libp2p/js-libp2p/commit/a7ab9a41b97504695d10045c1d50b2a610d69c24))

## [6.5.8](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.7...utils-v6.5.8) (2025-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^5.1.12 to ^5.1.13
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.16 to ^5.1.0

## [6.5.7](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.6...utils-v6.5.7) (2025-03-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.14 to ^5.0.15
    * @libp2p/interface bumped from ^2.6.1 to ^2.7.0
    * @libp2p/logger bumped from ^5.1.11 to ^5.1.12
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.15 to ^5.0.16

## [6.5.6](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.5...utils-v6.5.6) (2025-03-03)


### Bug Fixes

* .d.ts is in ./dist folder ([#3018](https://github.com/libp2p/js-libp2p/issues/3018)) ([52a46ec](https://github.com/libp2p/js-libp2p/commit/52a46ecad0d2ccd88eaf6190a1d6d67d388fd11b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.13 to ^5.0.14
    * @libp2p/logger bumped from ^5.1.10 to ^5.1.11
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.14 to ^5.0.15

## [6.5.5](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.4...utils-v6.5.5) (2025-02-25)


### Documentation

* add spellcheck to gh actions ([#2994](https://github.com/libp2p/js-libp2p/issues/2994)) ([5b084e9](https://github.com/libp2p/js-libp2p/commit/5b084e9682a572e82f7907714d7807b3b9856326))
* update spell check ([#2999](https://github.com/libp2p/js-libp2p/issues/2999)) ([6f8cfea](https://github.com/libp2p/js-libp2p/commit/6f8cfeafb2f6ddc231a85ca369fb33cf759940f7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.12 to ^5.0.13
    * @libp2p/interface bumped from ^2.6.0 to ^2.6.1
    * @libp2p/logger bumped from ^5.1.9 to ^5.1.10
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.13 to ^5.0.14

## [6.5.4](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.3...utils-v6.5.4) (2025-02-21)


### Bug Fixes

* update race-signal ([#2986](https://github.com/libp2p/js-libp2p/issues/2986)) ([2a3cec9](https://github.com/libp2p/js-libp2p/commit/2a3cec9220f1250b7558635c4cb37d61f745645d)), closes [#2702](https://github.com/libp2p/js-libp2p/issues/2702)

## [6.5.3](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.2...utils-v6.5.3) (2025-02-21)


### Bug Fixes

* dial loopback addresses last ([#2982](https://github.com/libp2p/js-libp2p/issues/2982)) ([1ab50cc](https://github.com/libp2p/js-libp2p/commit/1ab50cc0d1ce19f629105b9e154be9f8571dba8d))

## [6.5.2](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.1...utils-v6.5.2) (2025-02-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.11 to ^5.0.12
    * @libp2p/interface bumped from ^2.5.0 to ^2.6.0
    * @libp2p/logger bumped from ^5.1.8 to ^5.1.9
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.12 to ^5.0.13

## [6.5.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.5.0...utils-v6.5.1) (2025-02-10)


### Bug Fixes

* switch bloom filter hash from murmur to fnv1a ([#2943](https://github.com/libp2p/js-libp2p/issues/2943)) ([34b3c14](https://github.com/libp2p/js-libp2p/commit/34b3c14b87e57cdec90861830f4c26edad5b8dcc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.10 to ^5.0.11
    * @libp2p/interface bumped from ^2.4.1 to ^2.5.0
    * @libp2p/logger bumped from ^5.1.7 to ^5.1.8
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.11 to ^5.0.12

## [6.5.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.4.0...utils-v6.5.0) (2025-02-04)


### Features

* allow changing repeating task interval and timeout ([#2934](https://github.com/libp2p/js-libp2p/issues/2934)) ([d708bb6](https://github.com/libp2p/js-libp2p/commit/d708bb6c848a548d7e5e88bdd623b00e08fa31c8))

## [6.4.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.3.1...utils-v6.4.0) (2025-02-03)


### Features

* add generator detection functions to utils ([#2923](https://github.com/libp2p/js-libp2p/issues/2923)) ([31a15a1](https://github.com/libp2p/js-libp2p/commit/31a15a1483e0af0f9ede24de0a7f1d24bf9d408d))


### Bug Fixes

* use isPromise/etc function from utils ([#2925](https://github.com/libp2p/js-libp2p/issues/2925)) ([a32fbeb](https://github.com/libp2p/js-libp2p/commit/a32fbeb1dbf1ffbb59445f56ba011af4123ab085))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.9 to ^5.0.10
    * @libp2p/interface bumped from ^2.4.0 to ^2.4.1
    * @libp2p/logger bumped from ^5.1.6 to ^5.1.7
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.10 to ^5.0.11

## [6.3.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.3.0...utils-v6.3.1) (2025-01-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.8 to ^5.0.9
    * @libp2p/interface bumped from ^2.3.0 to ^2.4.0
    * @libp2p/logger bumped from ^5.1.5 to ^5.1.6
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.9 to ^5.0.10

## [6.3.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.2.1...utils-v6.3.0) (2024-12-09)


### Features

* add isGlobalUnicast function ([#2872](https://github.com/libp2p/js-libp2p/issues/2872)) ([b5a2d3e](https://github.com/libp2p/js-libp2p/commit/b5a2d3e29a82dd075d68928120d4bb1403caf50f))
* add isLinkLocal function ([#2856](https://github.com/libp2p/js-libp2p/issues/2856)) ([5ac8c8b](https://github.com/libp2p/js-libp2p/commit/5ac8c8b5e06be915080f0798a1c0a3abad939a08))
* add isLinkLocalIp function ([#2863](https://github.com/libp2p/js-libp2p/issues/2863)) ([97978b9](https://github.com/libp2p/js-libp2p/commit/97978b93e5f014d26d127136d7025aa4e76bec3c))


### Bug Fixes

* isPrivate should handle more types of addresses ([#2846](https://github.com/libp2p/js-libp2p/issues/2846)) ([671bc47](https://github.com/libp2p/js-libp2p/commit/671bc47656199d90410719824f1af5cdf989fdf1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.7 to ^5.0.8
    * @libp2p/interface bumped from ^2.2.1 to ^2.3.0
    * @libp2p/logger bumped from ^5.1.4 to ^5.1.5
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.8 to ^5.0.9

## [6.2.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.2.0...utils-v6.2.1) (2024-11-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.6 to ^5.0.7
    * @libp2p/interface bumped from ^2.2.0 to ^2.2.1
    * @libp2p/logger bumped from ^5.1.3 to ^5.1.4
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.7 to ^5.0.8

## [6.2.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.1.3...utils-v6.2.0) (2024-11-16)


### Features

* add debounce and repeating task to utils ([#2795](https://github.com/libp2p/js-libp2p/issues/2795)) ([0a3406a](https://github.com/libp2p/js-libp2p/commit/0a3406a0536f8e7390e67eec88ccc518bd90e9a6))


### Bug Fixes

* only close stream if it is open ([#2823](https://github.com/libp2p/js-libp2p/issues/2823)) ([3098232](https://github.com/libp2p/js-libp2p/commit/30982327b3924614d1fb552fd42b7b8f5a7419cd))

## [6.1.3](https://github.com/libp2p/js-libp2p/compare/utils-v6.1.2...utils-v6.1.3) (2024-10-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.5 to ^5.0.6
    * @libp2p/interface bumped from ^2.1.3 to ^2.2.0
    * @libp2p/logger bumped from ^5.1.2 to ^5.1.3
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.6 to ^5.0.7

## [6.1.2](https://github.com/libp2p/js-libp2p/compare/utils-v6.1.1...utils-v6.1.2) (2024-10-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^5.1.1 to ^5.1.2
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.5 to ^5.0.6

## [6.1.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.1.0...utils-v6.1.1) (2024-10-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.4 to ^5.0.5
    * @libp2p/interface bumped from ^2.1.2 to ^2.1.3
    * @libp2p/logger bumped from ^5.1.0 to ^5.1.1
  * devDependencies
    * @libp2p/peer-id bumped from ^5.0.4 to ^5.0.5

## [6.1.0](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.6...utils-v6.1.0) (2024-10-05)


### Features

* add maxSize to queues ([#2742](https://github.com/libp2p/js-libp2p/issues/2742)) ([116a887](https://github.com/libp2p/js-libp2p/commit/116a88743bc004aee3f73440437e8c23f49c7e78))


### Bug Fixes

* make queue job args non-optional ([#2743](https://github.com/libp2p/js-libp2p/issues/2743)) ([80e798c](https://github.com/libp2p/js-libp2p/commit/80e798cdccc8ef579634dc140f35d5327e2e5cf2))

## [6.0.6](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.5...utils-v6.0.6) (2024-09-27)


### Bug Fixes

* sort addresses by transport before dial ([#2731](https://github.com/libp2p/js-libp2p/issues/2731)) ([dad979f](https://github.com/libp2p/js-libp2p/commit/dad979f9bf1181defb1a72de69b21f5b8d7fce5b))

## [6.0.5](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.4...utils-v6.0.5) (2024-09-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/logger bumped from ^5.0.4 to ^5.1.0

## [6.0.4](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.3...utils-v6.0.4) (2024-09-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.3 to ^5.0.4
    * @libp2p/interface bumped from ^2.1.1 to ^2.1.2
    * @libp2p/logger bumped from ^5.0.3 to ^5.0.4

## [6.0.3](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.2...utils-v6.0.3) (2024-09-24)


### Bug Fixes

* export transiently referenced types ([#2717](https://github.com/libp2p/js-libp2p/issues/2717)) ([7f7ec82](https://github.com/libp2p/js-libp2p/commit/7f7ec82ae4ee7761360bdfdd294de271feaf1841))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.2 to ^5.0.3
    * @libp2p/interface bumped from ^2.1.0 to ^2.1.1
    * @libp2p/logger bumped from ^5.0.2 to ^5.0.3

## [6.0.2](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.1...utils-v6.0.2) (2024-09-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.1 to ^5.0.2
    * @libp2p/interface bumped from ^2.0.1 to ^2.1.0
    * @libp2p/logger bumped from ^5.0.1 to ^5.0.2

## [6.0.1](https://github.com/libp2p/js-libp2p/compare/utils-v6.0.0...utils-v6.0.1) (2024-09-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.0 to ^5.0.1
    * @libp2p/interface bumped from ^2.0.0 to ^2.0.1
    * @libp2p/logger bumped from ^5.0.0 to ^5.0.1

## [6.0.0](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.9...utils-v6.0.0) (2024-09-11)


### ⚠ BREAKING CHANGES

* - `@libp2p/peer-id-factory` has been removed, use `generateKeyPair` and `peerIdFromPrivateKey` instead
* The `.code` property has been removed from most errors, use `.name` instead
* * The `notifyOnTransient` property of `libp2p.register` has been renamed `notifyOnLimitedConnection`

### Features

* use `.name` property instead of `.code` for errors ([#2655](https://github.com/libp2p/js-libp2p/issues/2655)) ([0d20426](https://github.com/libp2p/js-libp2p/commit/0d20426fd5ea19b03345c70289bbd692e4348e1f))


### Bug Fixes

* remove private key field from peer id ([#2660](https://github.com/libp2p/js-libp2p/issues/2660)) ([3eeb0c7](https://github.com/libp2p/js-libp2p/commit/3eeb0c705bd58285a6e1ec9fcbb6987c5959d504)), closes [#2659](https://github.com/libp2p/js-libp2p/issues/2659)
* remove while loop for setbit & getbit ([#2687](https://github.com/libp2p/js-libp2p/issues/2687)) ([a142bb6](https://github.com/libp2p/js-libp2p/commit/a142bb642b3a232479c79a7da235508f0022dd94))
* rename "transient" connections to "limited" ([#2645](https://github.com/libp2p/js-libp2p/issues/2645)) ([2988602](https://github.com/libp2p/js-libp2p/commit/29886022eddc8a793217b2c888beac8aef63f1be)), closes [#2622](https://github.com/libp2p/js-libp2p/issues/2622)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.9 to ^5.0.0
    * @libp2p/interface bumped from ^1.7.0 to ^2.0.0
    * @libp2p/logger bumped from ^4.0.20 to ^5.0.0

## [5.4.9](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.8...utils-v5.4.9) (2024-08-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.8 to ^4.1.9
    * @libp2p/interface bumped from ^1.6.3 to ^1.7.0
    * @libp2p/logger bumped from ^4.0.19 to ^4.0.20
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.2.3 to ^4.2.4

## [5.4.8](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.7...utils-v5.4.8) (2024-08-02)


### Dependencies

* bump aegir from 43.0.3 to 44.0.1 ([#2603](https://github.com/libp2p/js-libp2p/issues/2603)) ([944935f](https://github.com/libp2p/js-libp2p/commit/944935f8dbcc1083e4cb4a02b49a0aab3083d3d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.7 to ^4.1.8
    * @libp2p/interface bumped from ^1.6.2 to ^1.6.3
    * @libp2p/logger bumped from ^4.0.18 to ^4.0.19
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.2.2 to ^4.2.3

## [5.4.7](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.6...utils-v5.4.7) (2024-07-29)


### Bug Fixes

* add ipv6Check regex for private address ([#2624](https://github.com/libp2p/js-libp2p/issues/2624)) ([a82ff82](https://github.com/libp2p/js-libp2p/commit/a82ff82211f187e6ad6eef2f73e3221f6fc7b444))
* increase default cuckoo filter fingerprint size ([#2636](https://github.com/libp2p/js-libp2p/issues/2636)) ([34cf1f7](https://github.com/libp2p/js-libp2p/commit/34cf1f7cd178799a9f153dacf6734a3b83f11c3e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.6 to ^4.1.7
    * @libp2p/interface bumped from ^1.6.1 to ^1.6.2
    * @libp2p/logger bumped from ^4.0.17 to ^4.0.18
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.2.1 to ^4.2.2

## [5.4.6](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.5...utils-v5.4.6) (2024-07-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.5 to ^4.1.6
    * @libp2p/interface bumped from ^1.6.0 to ^1.6.1
    * @libp2p/logger bumped from ^4.0.16 to ^4.0.17
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.2.0 to ^4.2.1

## [5.4.5](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.4...utils-v5.4.5) (2024-07-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.4 to ^4.1.5
    * @libp2p/interface bumped from ^1.5.0 to ^1.6.0
    * @libp2p/logger bumped from ^4.0.15 to ^4.0.16
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.1.4 to ^4.2.0

## [5.4.4](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.3...utils-v5.4.4) (2024-06-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.3 to ^4.1.4
    * @libp2p/interface bumped from ^1.4.1 to ^1.5.0
    * @libp2p/logger bumped from ^4.0.14 to ^4.0.15
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.1.3 to ^4.1.4

## [5.4.3](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.2...utils-v5.4.3) (2024-06-07)


### Bug Fixes

* use randomwalk to find circuit relay servers ([#2563](https://github.com/libp2p/js-libp2p/issues/2563)) ([440c9b3](https://github.com/libp2p/js-libp2p/commit/440c9b360b8413149f4a1404c3368f124b0f8a5e)), closes [#2545](https://github.com/libp2p/js-libp2p/issues/2545)


### Dependencies

* bump aegir from 42.2.11 to 43.0.1 ([#2571](https://github.com/libp2p/js-libp2p/issues/2571)) ([757fb26](https://github.com/libp2p/js-libp2p/commit/757fb2674f0a3e06fd46d3ff63f7f461c32d47d2))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.2 to ^4.1.3
    * @libp2p/interface bumped from ^1.4.0 to ^1.4.1
    * @libp2p/logger bumped from ^4.0.13 to ^4.0.14
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.1.2 to ^4.1.3

## [5.4.2](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.1...utils-v5.4.2) (2024-05-17)


### Bug Fixes

* update project config ([48444f7](https://github.com/libp2p/js-libp2p/commit/48444f750ebe3f03290bf70e84d7590edc030ea4))


### Dependencies

* bump sinon from 17.0.2 to 18.0.0 ([#2548](https://github.com/libp2p/js-libp2p/issues/2548)) ([1eb5b27](https://github.com/libp2p/js-libp2p/commit/1eb5b2713585e0d4dde927ecd307ada0b774d824))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.1 to ^4.1.2
    * @libp2p/interface bumped from ^1.3.1 to ^1.4.0
    * @libp2p/logger bumped from ^4.0.12 to ^4.0.13
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.1.1 to ^4.1.2

## [5.4.1](https://github.com/libp2p/js-libp2p/compare/utils-v5.4.0...utils-v5.4.1) (2024-05-14)


### Bug Fixes

* prune connections based on stream counts and direction ([#2521](https://github.com/libp2p/js-libp2p/issues/2521)) ([8e36fc5](https://github.com/libp2p/js-libp2p/commit/8e36fc5094c69083989650ccf3dfff001e5b0034))
* time out DHT network requests separately from query ([#2524](https://github.com/libp2p/js-libp2p/issues/2524)) ([bfa7660](https://github.com/libp2p/js-libp2p/commit/bfa7660d5f91d1b9bf4a6859d4567d3613404de2))
* use xor-compare for finding closer peers ([#2538](https://github.com/libp2p/js-libp2p/issues/2538)) ([83c14d0](https://github.com/libp2p/js-libp2p/commit/83c14d08f4f10a207f142f0d7d383e0fbff7858a))

## [5.4.0](https://github.com/libp2p/js-libp2p/compare/utils-v5.3.2...utils-v5.4.0) (2024-05-01)


### Features

* add bloom filter ([#2507](https://github.com/libp2p/js-libp2p/issues/2507)) ([e1923b0](https://github.com/libp2p/js-libp2p/commit/e1923b0a70c9b31b70e3f3f10cd1984daafe592a))
* add cuckoo filter ([#2510](https://github.com/libp2p/js-libp2p/issues/2510)) ([3d7a9da](https://github.com/libp2p/js-libp2p/commit/3d7a9da1700a584ff2d1a3b252f084e0de7d0c82))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.0 to ^4.1.1
    * @libp2p/interface bumped from ^1.3.0 to ^1.3.1
    * @libp2p/logger bumped from ^4.0.11 to ^4.0.12
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.1.0 to ^4.1.1

## [5.3.2](https://github.com/libp2p/js-libp2p/compare/utils-v5.3.1...utils-v5.3.2) (2024-04-24)


### Documentation

* fix broken links in docs site ([#2497](https://github.com/libp2p/js-libp2p/issues/2497)) ([fd1f834](https://github.com/libp2p/js-libp2p/commit/fd1f8343db030d74cd08bca6a0cffda93532765f)), closes [#2423](https://github.com/libp2p/js-libp2p/issues/2423)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.2.0 to ^1.3.0
    * @libp2p/logger bumped from ^4.0.10 to ^4.0.11
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.10 to ^4.1.0

## [5.3.1](https://github.com/libp2p/js-libp2p/compare/utils-v5.3.0...utils-v5.3.1) (2024-04-15)


### Bug Fixes

* ensure abort listeners are removed from queue jobs ([#2482](https://github.com/libp2p/js-libp2p/issues/2482)) ([f45dc5d](https://github.com/libp2p/js-libp2p/commit/f45dc5dc6f297c0df21262b644160653e83137a3))

## [5.3.0](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.8...utils-v5.3.0) (2024-04-12)


### Features

* add queue success and failure events ([#2481](https://github.com/libp2p/js-libp2p/issues/2481)) ([b17824a](https://github.com/libp2p/js-libp2p/commit/b17824a1d54ef83f32fc658cd7b7a623f809874c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.6 to ^1.2.0
    * @libp2p/logger bumped from ^4.0.9 to ^4.0.10
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.9 to ^4.0.10

## [5.2.8](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.7...utils-v5.2.8) (2024-04-05)


### Bug Fixes

* add @libp2p/record module to monorepo ([#2466](https://github.com/libp2p/js-libp2p/issues/2466)) ([3ffecc5](https://github.com/libp2p/js-libp2p/commit/3ffecc5bfe806a678c1b0228ff830f1811630718))


### Documentation

* update typos in Address Manager and comments ([#2468](https://github.com/libp2p/js-libp2p/issues/2468)) ([a2b41f7](https://github.com/libp2p/js-libp2p/commit/a2b41f7939806dfb9583a6d43ddd8764fc861baf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.5 to ^1.1.6
    * @libp2p/logger bumped from ^4.0.8 to ^4.0.9
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.8 to ^4.0.9

## [5.2.7](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.6...utils-v5.2.7) (2024-03-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.4 to ^1.1.5
    * @libp2p/logger bumped from ^4.0.7 to ^4.0.8
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.7 to ^4.0.8

## [5.2.6](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.5...utils-v5.2.6) (2024-02-27)


### Documentation

* add doc-check to all modules ([#2419](https://github.com/libp2p/js-libp2p/issues/2419)) ([6cdb243](https://github.com/libp2p/js-libp2p/commit/6cdb24362de9991e749f76b16fcd4c130e8106a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.3 to ^1.1.4
    * @libp2p/logger bumped from ^4.0.6 to ^4.0.7
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.6 to ^4.0.7

## [5.2.5](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.4...utils-v5.2.5) (2024-02-07)


### Bug Fixes

* give send data a chance to complete before closing stream ([#2399](https://github.com/libp2p/js-libp2p/issues/2399)) ([0c7bbbb](https://github.com/libp2p/js-libp2p/commit/0c7bbbb077d7961570d3cfb42fe431da6de57ede))

## [5.2.4](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.3...utils-v5.2.4) (2024-02-07)


### Bug Fixes

* abort slow sending streams ([#2395](https://github.com/libp2p/js-libp2p/issues/2395)) ([2370d1c](https://github.com/libp2p/js-libp2p/commit/2370d1c3940fe3b0f2b6021800a2398f708f31d1))
* update patch versions of deps ([#2397](https://github.com/libp2p/js-libp2p/issues/2397)) ([0321812](https://github.com/libp2p/js-libp2p/commit/0321812e731515558f35ae2d53242035a343a21a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.2 to ^1.1.3
    * @libp2p/logger bumped from ^4.0.5 to ^4.0.6
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.5 to ^4.0.6

## [5.2.3](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.2...utils-v5.2.3) (2024-01-24)


### Bug Fixes

* add local definition of isPrivateIp ([#2362](https://github.com/libp2p/js-libp2p/issues/2362)) ([f27138c](https://github.com/libp2p/js-libp2p/commit/f27138ca1f552c4ad3e5d325fef626ba6783f0fd))
* allow typing job options in peer queue ([#2372](https://github.com/libp2p/js-libp2p/issues/2372)) ([74fb567](https://github.com/libp2p/js-libp2p/commit/74fb5671dc5184182a2d6c9c4e7d33f43e43d7b6))

## [5.2.2](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.1...utils-v5.2.2) (2024-01-16)


### Bug Fixes

* align dependency versions and update project config ([#2357](https://github.com/libp2p/js-libp2p/issues/2357)) ([8bbd436](https://github.com/libp2p/js-libp2p/commit/8bbd43628343f995804eea3102d0571ddcebc5c4))
* mark all packages side-effect free ([#2360](https://github.com/libp2p/js-libp2p/issues/2360)) ([3c96210](https://github.com/libp2p/js-libp2p/commit/3c96210cf6343b21199996918bae3a0f60220046))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.1 to ^1.1.2
    * @libp2p/logger bumped from ^4.0.4 to ^4.0.5
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.4 to ^4.0.5

## [5.2.1](https://github.com/libp2p/js-libp2p/compare/utils-v5.2.0...utils-v5.2.1) (2024-01-12)


### Bug Fixes

* replace rate-limiter ([#2356](https://github.com/libp2p/js-libp2p/issues/2356)) ([ddaa59a](https://github.com/libp2p/js-libp2p/commit/ddaa59a600c031fe1f41ba2097ebfcfd74eff598))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.3 to ^4.0.4

## [5.2.0](https://github.com/libp2p/js-libp2p/compare/utils-v5.1.1...utils-v5.2.0) (2024-01-06)


### Features

* add tracked list to utils ([#2338](https://github.com/libp2p/js-libp2p/issues/2338)) ([581574d](https://github.com/libp2p/js-libp2p/commit/581574d6d6d94e2d44530f1c959fd1fcededf095))


### Bug Fixes

* remove extra deps ([#2340](https://github.com/libp2p/js-libp2p/issues/2340)) ([53e83ee](https://github.com/libp2p/js-libp2p/commit/53e83eea50410391ec9cff4cd8097210b93894ff))
* replace p-queue with less restrictive queue ([#2339](https://github.com/libp2p/js-libp2p/issues/2339)) ([528d737](https://github.com/libp2p/js-libp2p/commit/528d73781f416ea97af044bb49d9701f97c9eeec))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.0 to ^1.1.1
    * @libp2p/logger bumped from ^4.0.3 to ^4.0.4
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.2 to ^4.0.3

## [5.1.0](https://github.com/libp2p/js-libp2p/compare/utils-v5.0.3...utils-v5.1.0) (2023-12-19)


### Features

* allow joining jobs in peer queues ([#2316](https://github.com/libp2p/js-libp2p/issues/2316)) ([9eff7ef](https://github.com/libp2p/js-libp2p/commit/9eff7eff0ea6f54bc6c24a8bc4736ba0e2807c8b))


### Bug Fixes

* remove results map on job queue clear ([#2320](https://github.com/libp2p/js-libp2p/issues/2320)) ([230afea](https://github.com/libp2p/js-libp2p/commit/230afea4b2919486bd8d61d9f0923a7761a6d2a0))

## [5.0.1](https://github.com/libp2p/js-libp2p/compare/utils-v5.0.0...utils-v5.0.1) (2023-11-30)


### Bug Fixes

* restore lost commits ([#2268](https://github.com/libp2p/js-libp2p/issues/2268)) ([5775f1d](https://github.com/libp2p/js-libp2p/commit/5775f1df4f5561500e622dc0788fdacbc74e2755))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.0.0 to ^1.0.1
  * devDependencies
    * @libp2p/logger bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-id-factory bumped from ^3.0.9 to ^3.0.10

## [5.0.0](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.7...utils-v5.0.0) (2023-11-28)


### ⚠ BREAKING CHANGES

* the `minSendBytes` option has been removed from Mplex since the transport can now decide how to optimise sending data
* imports from `libp2p/circuit-relay` should be updated to `@libp2p/circuit-relay-v2`

### Features

* allow stream muxers and connection encrypters to yield lists ([#2256](https://www.github.com/libp2p/js-libp2p/issues/2256)) ([4a474d5](https://www.github.com/libp2p/js-libp2p/commit/4a474d54d3299e0ac30fa143b57436b3cf45e426))


### Bug Fixes

* close maconn stream after reading/writing ([#2236](https://www.github.com/libp2p/js-libp2p/issues/2236)) ([9c67c5b](https://www.github.com/libp2p/js-libp2p/commit/9c67c5b3d0ab63c7a1a62f363ae732b300ef6b87))
* use logging component everywhere ([#2228](https://www.github.com/libp2p/js-libp2p/issues/2228)) ([e5dfde0](https://www.github.com/libp2p/js-libp2p/commit/e5dfde0883191c93903ca552433f177d48adf0b3))
* use optimistic protocol negotation ([#2253](https://www.github.com/libp2p/js-libp2p/issues/2253)) ([0b4a2ee](https://www.github.com/libp2p/js-libp2p/commit/0b4a2ee7983b4dc9dc0a7b705a202a4c550e7017))


### Code Refactoring

* extract circuit relay v2 to separate module ([#2222](https://www.github.com/libp2p/js-libp2p/issues/2222)) ([24afba3](https://www.github.com/libp2p/js-libp2p/commit/24afba30004fb7f24af1f0180229bb164340f00b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.6 to ^1.0.0
  * devDependencies
    * @libp2p/logger bumped from ^3.1.0 to ^4.0.0
    * @libp2p/peer-id-factory bumped from ^3.0.8 to ^3.0.9

### [4.0.7](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.6...utils-v4.0.7) (2023-11-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.5 to ^0.1.6
    * @libp2p/logger bumped from ^3.0.5 to ^3.1.0

### [4.0.6](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.5...utils-v4.0.6) (2023-11-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.4 to ^0.1.5
    * @libp2p/logger bumped from ^3.0.4 to ^3.0.5

### [4.0.5](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.4...utils-v4.0.5) (2023-10-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.3 to ^0.1.4
    * @libp2p/logger bumped from ^3.0.3 to ^3.0.4

### [4.0.4](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.3...utils-v4.0.4) (2023-10-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.2 to ^0.1.3
    * @libp2p/logger bumped from ^3.0.2 to ^3.0.3

### [4.0.3](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.2...utils-v4.0.3) (2023-09-10)


### Bug Fixes

* **libp2p:** sort addresses to dial as public, then relay ([#2031](https://www.github.com/libp2p/js-libp2p/issues/2031)) ([5294f14](https://www.github.com/libp2p/js-libp2p/commit/5294f14caa314bb150554afff3a7ff45d2bf17ba))

### [4.0.2](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.1...utils-v4.0.2) (2023-08-14)


### Bug Fixes

* **@libp2p/utils:** switch to @chainsafe/is-ip ([#1957](https://www.github.com/libp2p/js-libp2p/issues/1957)) ([18567b7](https://www.github.com/libp2p/js-libp2p/commit/18567b7cfcca605b2d586cef9275554099959bc8)), closes [#1926](https://www.github.com/libp2p/js-libp2p/issues/1926)
* update project config ([9c0353c](https://www.github.com/libp2p/js-libp2p/commit/9c0353cf5a1e13196ca0e7764f87e36478518f69))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.1 to ^0.1.2
    * @libp2p/logger bumped from ^3.0.1 to ^3.0.2

### [4.0.1](https://www.github.com/libp2p/js-libp2p/compare/utils-v4.0.0...utils-v4.0.1) (2023-08-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.0 to ^0.1.1
    * @libp2p/logger bumped from ^3.0.0 to ^3.0.1

## [4.0.0](https://www.github.com/libp2p/js-libp2p/compare/utils-v3.0.12...utils-v4.0.0) (2023-07-31)


### ⚠ BREAKING CHANGES

* the `.close`, `closeRead` and `closeWrite` methods on the `Stream` interface are now asynchronous
* `stream.stat.*` and `conn.stat.*` properties are now accessed via `stream.*` and `conn.*`
* consolidate interface modules (#1833)

### Features

* merge stat properties into stream/connection objects ([#1856](https://www.github.com/libp2p/js-libp2p/issues/1856)) ([e9cafd3](https://www.github.com/libp2p/js-libp2p/commit/e9cafd3d8ab0f8e0655ff44e04aa41fccc912b51)), closes [#1849](https://www.github.com/libp2p/js-libp2p/issues/1849)


### Bug Fixes

* close streams gracefully ([#1864](https://www.github.com/libp2p/js-libp2p/issues/1864)) ([b36ec7f](https://www.github.com/libp2p/js-libp2p/commit/b36ec7f24e477af21cec31effc086a6c611bf271)), closes [#1793](https://www.github.com/libp2p/js-libp2p/issues/1793) [#656](https://www.github.com/libp2p/js-libp2p/issues/656)
* consolidate interface modules ([#1833](https://www.github.com/libp2p/js-libp2p/issues/1833)) ([4255b1e](https://www.github.com/libp2p/js-libp2p/commit/4255b1e2485d31e00c33efa029b6426246ea23e3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ~0.0.1 to ^0.1.0
    * @libp2p/logger bumped from ^2.0.0 to ^3.0.0

## [3.0.11](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.10...v3.0.11) (2023-04-24)


### Dependencies

* bump @libp2p/interface-peer-store from 1.2.9 to 2.0.0 ([#91](https://github.com/libp2p/js-libp2p-utils/issues/91)) ([c7569d7](https://github.com/libp2p/js-libp2p-utils/commit/c7569d77a56d5fc3a5323c89ba93230206c35d2b))

## [3.0.10](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.9...v3.0.10) (2023-04-18)


### Dependencies

* bump it-stream-types from 1.0.5 to 2.0.1 ([#89](https://github.com/libp2p/js-libp2p-utils/issues/89)) ([0de4a85](https://github.com/libp2p/js-libp2p-utils/commit/0de4a85bd6caa3dfec673ceb3be9130d4051e407))

## [3.0.9](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.8...v3.0.9) (2023-04-18)


### Dependencies

* **dev:** bump it-all from 2.0.1 to 3.0.1 ([#85](https://github.com/libp2p/js-libp2p-utils/issues/85)) ([b029517](https://github.com/libp2p/js-libp2p-utils/commit/b0295176c2c6553209ebb26149497a5f9a73fc9e))
* **dev:** bump it-map from 2.0.1 to 3.0.2 ([#88](https://github.com/libp2p/js-libp2p-utils/issues/88)) ([6e24d5a](https://github.com/libp2p/js-libp2p-utils/commit/6e24d5a91b4df40c7a395d3d3c9379120de0754d))

## [3.0.8](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.7...v3.0.8) (2023-04-12)


### Dependencies

* bump @libp2p/interface-connection from 3.1.1 to 4.0.0 ([#90](https://github.com/libp2p/js-libp2p-utils/issues/90)) ([d140507](https://github.com/libp2p/js-libp2p-utils/commit/d140507f1d4263886c515f4877425a01f28b88e7))

## [3.0.7](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.6...v3.0.7) (2023-03-31)


### Dependencies

* **dev:** bump it-pipe from 2.0.5 to 3.0.0 ([#87](https://github.com/libp2p/js-libp2p-utils/issues/87)) ([fc28634](https://github.com/libp2p/js-libp2p-utils/commit/fc286345ff55e23b7619da2bdcedfd848d7c1f85))

## [3.0.6](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.5...v3.0.6) (2023-03-27)


### Bug Fixes

* handle non ip4/ip6/dns addresses in isPrivate ([#84](https://github.com/libp2p/js-libp2p-utils/issues/84)) ([af2c222](https://github.com/libp2p/js-libp2p-utils/commit/af2c2221ad175a06f758a45fc71fbb2f870eece4))

## [3.0.5](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.4...v3.0.5) (2023-03-17)


### Trivial Changes

* replace err-code with CodeError ([#70](https://github.com/libp2p/js-libp2p-utils/issues/70)) ([beb252d](https://github.com/libp2p/js-libp2p-utils/commit/beb252d79f69d0f49d1fa4fd664a49e33ff80cd3)), closes [js-libp2p#1269](https://github.com/libp2p/js-libp2p/issues/1269)
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([acad1fe](https://github.com/libp2p/js-libp2p-utils/commit/acad1fe38a1cfef19f63de7283e721caec059d34))
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([1b96837](https://github.com/libp2p/js-libp2p-utils/commit/1b96837cac6c9625ed243d0f62595582a57f7f04))
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([10d6e7a](https://github.com/libp2p/js-libp2p-utils/commit/10d6e7a7731b746f199ffb2f186e28185cb512f5))


### Dependencies

* bump @multiformats/multiaddr from 11.6.1 to 12.0.0 ([#83](https://github.com/libp2p/js-libp2p-utils/issues/83)) ([3eeeeba](https://github.com/libp2p/js-libp2p-utils/commit/3eeeeba52b764b96463a1b6bcfcff394492eab2e))
* **dev:** bump aegir from 37.12.1 to 38.1.7 ([#80](https://github.com/libp2p/js-libp2p-utils/issues/80)) ([2c262ba](https://github.com/libp2p/js-libp2p-utils/commit/2c262ba37d3668bc4f957914c40c5167cd8faf4f))

## [3.0.4](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.3...v3.0.4) (2022-12-16)


### Documentation

* publish api docs ([#69](https://github.com/libp2p/js-libp2p-utils/issues/69)) ([044fd72](https://github.com/libp2p/js-libp2p-utils/commit/044fd7232eb0be2d8cd71fab6130c4f30190e22b))

## [3.0.3](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.2...v3.0.3) (2022-12-07)


### Bug Fixes

* update project readme ([#66](https://github.com/libp2p/js-libp2p-utils/issues/66)) ([7e977a2](https://github.com/libp2p/js-libp2p-utils/commit/7e977a2739717225a4b1d74304e69500652a3386))


### Dependencies

* bump private-ip from 2.3.4 to 3.0.0 ([#63](https://github.com/libp2p/js-libp2p-utils/issues/63)) ([956f404](https://github.com/libp2p/js-libp2p-utils/commit/956f404bba12f2c712999046b19825496fe8be41)), closes [ChainSafe/is-ip#1](https://github.com/ChainSafe/is-ip/issues/1) [#19](https://github.com/libp2p/js-libp2p-utils/issues/19) [#21](https://github.com/libp2p/js-libp2p-utils/issues/21)
* **dev:** bump it-all from 1.0.6 to 2.0.0 ([#62](https://github.com/libp2p/js-libp2p-utils/issues/62)) ([99cca25](https://github.com/libp2p/js-libp2p-utils/commit/99cca2505721f282ed557dcfd28d8b46d064d6e2)), closes [#28](https://github.com/libp2p/js-libp2p-utils/issues/28) [#28](https://github.com/libp2p/js-libp2p-utils/issues/28) [#27](https://github.com/libp2p/js-libp2p-utils/issues/27) [#24](https://github.com/libp2p/js-libp2p-utils/issues/24)
* **dev:** bump it-map from 1.0.6 to 2.0.0 ([#61](https://github.com/libp2p/js-libp2p-utils/issues/61)) ([88b05b4](https://github.com/libp2p/js-libp2p-utils/commit/88b05b4a6223774cd6dbaaa4f97e1da318f89856))
* **dev:** bump uint8arrays from 3.1.1 to 4.0.2 ([#60](https://github.com/libp2p/js-libp2p-utils/issues/60)) ([ca0b632](https://github.com/libp2p/js-libp2p-utils/commit/ca0b63243b0ae23b6fa9195387466516c9acce80)), closes [#41](https://github.com/libp2p/js-libp2p-utils/issues/41) [#40](https://github.com/libp2p/js-libp2p-utils/issues/40) [#28](https://github.com/libp2p/js-libp2p-utils/issues/28) [#41](https://github.com/libp2p/js-libp2p-utils/issues/41) [#40](https://github.com/libp2p/js-libp2p-utils/issues/40) [#28](https://github.com/libp2p/js-libp2p-utils/issues/28) [#41](https://github.com/libp2p/js-libp2p-utils/issues/41) [#40](https://github.com/libp2p/js-libp2p-utils/issues/40) [#28](https://github.com/libp2p/js-libp2p-utils/issues/28)

## [3.0.2](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.1...v3.0.2) (2022-09-21)


### Trivial Changes

* Update .github/workflows/stale.yml [skip ci] ([ea425dc](https://github.com/libp2p/js-libp2p-utils/commit/ea425dc19253202009497587681da1a7703ac429))


### Dependencies

* update @multiformats/multiaddr to 11.0.0 ([#59](https://github.com/libp2p/js-libp2p-utils/issues/59)) ([46bff23](https://github.com/libp2p/js-libp2p-utils/commit/46bff23bc5296359cfca02fbf078ee197a1629cc))

## [3.0.1](https://github.com/libp2p/js-libp2p-utils/compare/v3.0.0...v3.0.1) (2022-08-10)


### Bug Fixes

* update deps ([#55](https://github.com/libp2p/js-libp2p-utils/issues/55)) ([134c633](https://github.com/libp2p/js-libp2p-utils/commit/134c633f107247ce309ed7da3a29f872615ee920))

## [3.0.0](https://github.com/libp2p/js-libp2p-utils/compare/v2.0.1...v3.0.0) (2022-06-27)


### ⚠ BREAKING CHANGES

* **deps:** the API of the returned MultiaddrConnection has changed

### Trivial Changes

* **deps:** bump @libp2p/interface-connection from 1.0.1 to 2.1.0 ([#51](https://github.com/libp2p/js-libp2p-utils/issues/51)) ([0f99bf8](https://github.com/libp2p/js-libp2p-utils/commit/0f99bf833f7732d74eac4a06fd2b607555c7f34b))

## [2.0.1](https://github.com/libp2p/js-libp2p-utils/compare/v2.0.0...v2.0.1) (2022-06-27)


### Trivial Changes

* remove unused deps ([#52](https://github.com/libp2p/js-libp2p-utils/issues/52)) ([8f339c9](https://github.com/libp2p/js-libp2p-utils/commit/8f339c9a50b466d65b41492abfd1bd88ffa0a38c))

## [2.0.0](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.10...v2.0.0) (2022-06-15)


### ⚠ BREAKING CHANGES

* uses new single-issue libp2p interface modules

### Features

* update libp2p interfaces ([#47](https://github.com/libp2p/js-libp2p-utils/issues/47)) ([018fbe4](https://github.com/libp2p/js-libp2p-utils/commit/018fbe48f3506c0b90dc88779a3f12a2714ab09c))

### [1.0.10](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.9...v1.0.10) (2022-04-07)


### Trivial Changes

* update aegir ([#39](https://github.com/libp2p/js-libp2p-utils/issues/39)) ([34f1fde](https://github.com/libp2p/js-libp2p-utils/commit/34f1fde4310c6571e90a6d312924146e089b5a9d))

### [1.0.9](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.8...v1.0.9) (2022-03-15)


### Bug Fixes

* refactor address sort to be a regular sort function ([#35](https://github.com/libp2p/js-libp2p-utils/issues/35)) ([8d4e3d6](https://github.com/libp2p/js-libp2p-utils/commit/8d4e3d6f1b56d24e4e58df16ded87d3ca4f82a3f))

### [1.0.8](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.7...v1.0.8) (2022-03-03)


### Bug Fixes

* correct update path for stream-to-ma-conn ([#34](https://github.com/libp2p/js-libp2p-utils/issues/34)) ([90cc6f5](https://github.com/libp2p/js-libp2p-utils/commit/90cc6f563c8640ba52ebfe2f8794999664ccd7eb))

### [1.0.7](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.6...v1.0.7) (2022-03-02)


### Bug Fixes

* pass duplex to stream-to-ma-conn not stream ([#33](https://github.com/libp2p/js-libp2p-utils/issues/33)) ([ebc5c60](https://github.com/libp2p/js-libp2p-utils/commit/ebc5c6074c971e39c6e5c5c51e251aa00c544b50))

### [1.0.6](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.5...v1.0.6) (2022-02-10)


### Bug Fixes

* update interfaces ([#32](https://github.com/libp2p/js-libp2p-utils/issues/32)) ([5d960f3](https://github.com/libp2p/js-libp2p-utils/commit/5d960f3d1566ccb9bf043b71eca5a83117955940))

### [1.0.5](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.4...v1.0.5) (2022-01-15)


### Bug Fixes

* update it-* deps to typed versions ([#30](https://github.com/libp2p/js-libp2p-utils/issues/30)) ([b65ae5c](https://github.com/libp2p/js-libp2p-utils/commit/b65ae5c813efdc20ac11a13f349dc914ffc64c48))

### [1.0.4](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.3...v1.0.4) (2022-01-15)


### Trivial Changes

* engines version ([#29](https://github.com/libp2p/js-libp2p-utils/issues/29)) ([47ce53c](https://github.com/libp2p/js-libp2p-utils/commit/47ce53c34b0106101215ed4b3ffe9f1fffd51cb6))

### [1.0.3](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.2...v1.0.3) (2022-01-14)


### Trivial Changes

* project updates ([#23](https://github.com/libp2p/js-libp2p-utils/issues/23)) ([cb7ea61](https://github.com/libp2p/js-libp2p-utils/commit/cb7ea61e6df7a721863ad8fba7c73d376b2c3ab8))

### [1.0.2](https://github.com/libp2p/js-libp2p-utils/compare/v1.0.1...v1.0.2) (2022-01-08)


### Trivial Changes

* add semantic release config ([#22](https://github.com/libp2p/js-libp2p-utils/issues/22)) ([5fcf8c7](https://github.com/libp2p/js-libp2p-utils/commit/5fcf8c7f57864e4e92f6606656cf3ea1f214f0c4))

## [0.4.1](https://github.com/libp2p/js-libp2p-utils/compare/v0.4.0...v0.4.1) (2021-07-08)



# [0.4.0](https://github.com/libp2p/js-libp2p-utils/compare/v0.3.1...v0.4.0) (2021-07-07)


### chore

* update to new multiformats ([#18](https://github.com/libp2p/js-libp2p-utils/issues/18)) ([24ca72c](https://github.com/libp2p/js-libp2p-utils/commit/24ca72c95bf485af513fba59830796a5fcf71437))


### BREAKING CHANGES

* updates multiaddr which uses the new CID class



## [0.3.1](https://github.com/libp2p/js-libp2p-utils/compare/v0.3.0...v0.3.1) (2021-04-12)



# [0.3.0](https://github.com/libp2p/js-libp2p-utils/compare/v0.2.3...v0.3.0) (2021-04-08)


### Features

* add types ([#16](https://github.com/libp2p/js-libp2p-utils/issues/16)) ([e0552b5](https://github.com/libp2p/js-libp2p-utils/commit/e0552b5b6b1d912a8f6f1e39b1a4b70fca91f547))



<a name="0.2.3"></a>
## [0.2.3](https://github.com/libp2p/js-libp2p-utils/compare/v0.2.2...v0.2.3) (2020-11-30)



<a name="0.2.2"></a>
## [0.2.2](https://github.com/libp2p/js-libp2p-utils/compare/v0.2.1...v0.2.2) (2020-11-16)


### Features

* address sorter ([#13](https://github.com/libp2p/js-libp2p-utils/issues/13)) ([cb5e716](https://github.com/libp2p/js-libp2p-utils/commit/cb5e716))



<a name="0.2.1"></a>
## [0.2.1](https://github.com/libp2p/js-libp2p-utils/compare/v0.1.3...v0.2.1) (2020-10-08)


### Chores

* update deps ([#9](https://github.com/libp2p/js-libp2p-utils/issues/9)) ([a2ea68f](https://github.com/libp2p/js-libp2p-utils/commit/a2ea68f))


### Features

* is multiaddr private and loopback ([#10](https://github.com/libp2p/js-libp2p-utils/issues/10)) ([d7fa562](https://github.com/libp2p/js-libp2p-utils/commit/d7fa562))


### BREAKING CHANGES

* - The multiaddr dep of this module uses Uint8Arrays and may not be
  compatible with previous versions

* chore: remove gh url



<a name="0.2.0"></a>
# [0.2.0](https://github.com/libp2p/js-libp2p-utils/compare/v0.1.3...v0.2.0) (2020-08-07)


### Chores

* update deps ([#9](https://github.com/libp2p/js-libp2p-utils/issues/9)) ([a2ea68f](https://github.com/libp2p/js-libp2p-utils/commit/a2ea68f))


### BREAKING CHANGES

* - The multiaddr dep of this module uses Uint8Arrays and may not be
  compatible with previous versions

* chore: remove gh url



<a name="0.1.3"></a>
## [0.1.3](https://github.com/libp2p/js-libp2p-utils/compare/v0.1.2...v0.1.3) (2020-07-15)


### Features

* arrayEquals for non primitive types with equals function ([80668ff](https://github.com/libp2p/js-libp2p-utils/commit/80668ff))



<a name="0.1.2"></a>
## [0.1.2](https://github.com/libp2p/js-libp2p-utils/compare/v0.1.1...v0.1.2) (2020-02-15)


### Features

* stream to multiaddr connection converter ([#2](https://github.com/libp2p/js-libp2p-utils/issues/2)) ([6220631](https://github.com/libp2p/js-libp2p-utils/commit/6220631))



<a name="0.1.1"></a>
## [0.1.1](https://github.com/libp2p/js-libp2p-utils/compare/v0.1.0...v0.1.1) (2020-02-13)



<a name="0.1.0"></a>
# 0.1.0 (2019-09-23)


### Features

* ip port to multiaddr ([#1](https://github.com/libp2p/js-libp2p-utils/issues/1)) ([426b421](https://github.com/libp2p/js-libp2p-utils/commit/426b421))
