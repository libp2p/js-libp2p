# Changelog

## [17.2.9](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.8...gossipsub-v17.2.9) (2026-12-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.3.0 to ^3.3.1
    * @libp2p/utils bumped from ^7.4.8 to ^7.4.9
  * devDependencies
    * @libp2p/floodsub bumped from ^11.1.5 to ^11.1.6
    * @libp2p/peer-store bumped from ^12.0.38 to ^12.0.39

## [17.2.8](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.7...gossipsub-v17.2.8) (2026-12-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.2.1 to ^5.2.2
    * @libp2p/interface bumped from ^3.4.0 to ^3.5.0
    * @libp2p/interface-internal bumped from ^3.2.5 to ^3.3.0
    * @libp2p/peer-id bumped from ^6.0.19 to ^6.0.20
    * @libp2p/utils bumped from ^7.4.7 to ^7.4.8
  * devDependencies
    * @libp2p/floodsub bumped from ^11.1.4 to ^11.1.5
    * @libp2p/logger bumped from ^6.2.17 to ^6.2.18
    * @libp2p/peer-store bumped from ^12.0.37 to ^12.0.38

## [17.2.7](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.6...gossipsub-v17.2.7) (2026-12-13)


### Bug Fixes

* **gossipsub:** clear heartbeat timer on stop ([#3708](https://github.com/libp2p/js-libp2p/issues/3708)) ([10bcfec](https://github.com/libp2p/js-libp2p/commit/10bcfec23330f7ff2aaf92dbf1b137f4924ceab5)), closes [#3703](https://github.com/libp2p/js-libp2p/issues/3703)

## [17.2.6](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.5...gossipsub-v17.2.6) (2026-12-10)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.36 to ^12.0.37

## [17.2.5](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.4...gossipsub-v17.2.5) (2026-12-08)


### Bug Fixes

* **gossipsub:** clear cached scores when discarding peer state ([#3754](https://github.com/libp2p/js-libp2p/issues/3754)) ([425659d](https://github.com/libp2p/js-libp2p/commit/425659db54017e28dc1ae22e6cdb604f172559b5))
* **gossipsub:** keep the peer when a replaced inbound stream errors ([#3702](https://github.com/libp2p/js-libp2p/issues/3702)) ([11be418](https://github.com/libp2p/js-libp2p/commit/11be418aa008398d4181c548ec83b5db8cd67f58))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.2.4 to ^3.2.5
  * devDependencies
    * @libp2p/floodsub bumped from ^11.1.3 to ^11.1.4
    * @libp2p/peer-store bumped from ^12.0.35 to ^12.0.36

## [17.2.4](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.3...gossipsub-v17.2.4) (2026-12-04)


### Bug Fixes

* **gossipsub:** clear mesh tags when disconnecting peers ([98369dc](https://github.com/libp2p/js-libp2p/commit/98369dce6104ed09fa64afa2b96eee49021b99dd))
* **gossipsub:** remove mesh topic tags on disconnect ([#3755](https://github.com/libp2p/js-libp2p/issues/3755)) ([98369dc](https://github.com/libp2p/js-libp2p/commit/98369dce6104ed09fa64afa2b96eee49021b99dd))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.34 to ^12.0.35

## [17.2.3](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.2...gossipsub-v17.2.3) (2026-11-29)


### Dependencies

* bump major versions from dependabot ([#3737](https://github.com/libp2p/js-libp2p/issues/3737)) ([848e264](https://github.com/libp2p/js-libp2p/commit/848e2648868514e54d7477b6b6a9d4cdcb5b44e8))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.2.0 to ^5.2.1
    * @libp2p/interface-internal bumped from ^3.2.3 to ^3.2.4
    * @libp2p/peer-id bumped from ^6.0.18 to ^6.0.19
    * @libp2p/utils bumped from ^7.4.6 to ^7.4.7
  * devDependencies
    * @libp2p/floodsub bumped from ^11.1.2 to ^11.1.3
    * @libp2p/logger bumped from ^6.2.16 to ^6.2.17
    * @libp2p/peer-store bumped from ^12.0.33 to ^12.0.34

## [17.2.2](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.1...gossipsub-v17.2.2) (2026-11-20)


### Bug Fixes

* **gossipsub:** cap prune backoff and process all prune entries ([#3682](https://github.com/libp2p/js-libp2p/issues/3682)) ([0d3ca9f](https://github.com/libp2p/js-libp2p/commit/0d3ca9f0ce5fde129c7c2599fa848e4da6caf3f6))
* **gossipsub:** process duplicate graft/prune entries once ([#3714](https://github.com/libp2p/js-libp2p/issues/3714)) ([2289425](https://github.com/libp2p/js-libp2p/commit/22894255613fb13a49b31cb69ae03d629386d662))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.2.2 to ^3.2.3
    * @libp2p/utils bumped from ^7.4.5 to ^7.4.6
  * devDependencies
    * @libp2p/floodsub bumped from ^11.1.1 to ^11.1.2
    * @libp2p/peer-store bumped from ^12.0.32 to ^12.0.33

## [17.2.1](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.2.0...gossipsub-v17.2.1) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.2.1 to ^3.2.2
    * @libp2p/utils bumped from ^7.4.4 to ^7.4.5
  * devDependencies
    * @libp2p/floodsub bumped from ^11.1.0 to ^11.1.1
    * @libp2p/peer-store bumped from ^12.0.31 to ^12.0.32

## [17.2.0](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.1.4...gossipsub-v17.2.0) (2026-10-17)


### Features

* **crypto:** add publicKeyForPeer to bind keys to peer ids ([#3667](https://github.com/libp2p/js-libp2p/issues/3667)) ([f0e64b9](https://github.com/libp2p/js-libp2p/commit/f0e64b9b82bd29078c9aaf8d73304a227ba9afc7))


### Dependencies

* bump p-event from 7.1.1 to 8.0.1 ([#3662](https://github.com/libp2p/js-libp2p/issues/3662)) ([57c4b44](https://github.com/libp2p/js-libp2p/commit/57c4b445656964fc55dffb28ebfb99d52e150a0a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.25 to ^5.2.0
    * @libp2p/interface-internal bumped from ^3.2.0 to ^3.2.1
    * @libp2p/peer-id bumped from ^6.0.17 to ^6.0.18
    * @libp2p/utils bumped from ^7.4.3 to ^7.4.4
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.32 to ^11.1.0
    * @libp2p/logger bumped from ^6.2.15 to ^6.2.16
    * @libp2p/peer-store bumped from ^12.0.30 to ^12.0.31

## [17.1.4](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.1.3...gossipsub-v17.1.4) (2026-10-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.24 to ^5.1.25
    * @libp2p/interface bumped from ^3.3.1 to ^3.4.0
    * @libp2p/interface-internal bumped from ^3.1.14 to ^3.2.0
    * @libp2p/peer-id bumped from ^6.0.16 to ^6.0.17
    * @libp2p/utils bumped from ^7.4.2 to ^7.4.3
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.31 to ^11.0.32
    * @libp2p/logger bumped from ^6.2.14 to ^6.2.15
    * @libp2p/peer-store bumped from ^12.0.29 to ^12.0.30

## [17.1.3](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.1.2...gossipsub-v17.1.3) (2026-10-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.23 to ^5.1.24
    * @libp2p/interface bumped from ^3.3.0 to ^3.3.1
    * @libp2p/interface-internal bumped from ^3.1.13 to ^3.1.14
    * @libp2p/peer-id bumped from ^6.0.15 to ^6.0.16
    * @libp2p/utils bumped from ^7.4.1 to ^7.4.2
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.30 to ^11.0.31
    * @libp2p/logger bumped from ^6.2.13 to ^6.2.14
    * @libp2p/peer-store bumped from ^12.0.28 to ^12.0.29

## [17.1.2](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.1.1...gossipsub-v17.1.2) (2026-09-23)


### Bug Fixes

* **gossipsub:** enforce StrictNoSign field presence ([#3633](https://github.com/libp2p/js-libp2p/issues/3633)) ([fb139d1](https://github.com/libp2p/js-libp2p/commit/fb139d1c867b0dca375a2000fefca80c75929b42))
* **gossipsub:** finish monorepo conformance ([#3624](https://github.com/libp2p/js-libp2p/issues/3624)) ([d91797b](https://github.com/libp2p/js-libp2p/commit/d91797b557227f66e1cf087c59f21f3cf43bd2bb))


### Documentation

* **gossipsub:** convert README to generated format ([#3566](https://github.com/libp2p/js-libp2p/issues/3566)) ([ee66662](https://github.com/libp2p/js-libp2p/commit/ee6666220c775592eed26070a1894382ce2050fb))

## [17.1.1](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.1.0...gossipsub-v17.1.1) (2026-08-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.12 to ^3.1.13
    * @libp2p/utils bumped from ^7.4.0 to ^7.4.1
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.29 to ^11.0.30
    * @libp2p/peer-store bumped from ^12.0.27 to ^12.0.28

## [17.1.0](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.0.1...gossipsub-v17.1.0) (2026-08-27)


### Features

* enforce idontwant ([#3595](https://github.com/libp2p/js-libp2p/issues/3595)) ([87dca02](https://github.com/libp2p/js-libp2p/commit/87dca02b07f169a41e91f01379eb4ec9a3288856))
* **gossipsub:** add floodPublish option to PublishOpts ([#3610](https://github.com/libp2p/js-libp2p/issues/3610)) ([4a6c5d1](https://github.com/libp2p/js-libp2p/commit/4a6c5d11af8dcda44bed5a2ec9db5101ab45212d))

## [17.0.1](https://github.com/libp2p/js-libp2p/compare/gossipsub-v17.0.0...gossipsub-v17.0.1) (2026-08-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.22 to ^5.1.23
    * @libp2p/interface bumped from ^3.2.5 to ^3.3.0
    * @libp2p/interface-internal bumped from ^3.1.11 to ^3.1.12
    * @libp2p/peer-id bumped from ^6.0.14 to ^6.0.15
    * @libp2p/utils bumped from ^7.3.2 to ^7.4.0
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.28 to ^11.0.29
    * @libp2p/logger bumped from ^6.2.12 to ^6.2.13
    * @libp2p/peer-store bumped from ^12.0.26 to ^12.0.27

## [17.0.0](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.1.1...gossipsub-v17.0.0) (2026-08-13)


### ⚠ BREAKING CHANGES

* **gossipsub:** gossipsub now caps the memory a single remote peer may occupy in the topics map via maxTopicBytesPerPeer (default 1 MiB, ~1000 topics per peer). Subscriptions beyond a peer's budget are ignored; raise the option to restore the previous unbounded behaviour.

### Bug Fixes

* **gossipsub:** bound subscribed topic bytes per peer ([#3593](https://github.com/libp2p/js-libp2p/issues/3593)) ([d553417](https://github.com/libp2p/js-libp2p/commit/d5534174d8b7d23ac1bd45a7e738664fbfb0cf4c))

## [16.1.1](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.1.0...gossipsub-v16.1.1) (2026-07-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.21 to ^5.1.22
    * @libp2p/interface-internal bumped from ^3.1.10 to ^3.1.11
    * @libp2p/peer-id bumped from ^6.0.13 to ^6.0.14
    * @libp2p/utils bumped from ^7.3.1 to ^7.3.2
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.27 to ^11.0.28
    * @libp2p/logger bumped from ^6.2.11 to ^6.2.12
    * @libp2p/peer-store bumped from ^12.0.25 to ^12.0.26

## [16.1.0](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.0.5...gossipsub-v16.1.0) (2026-07-26)


### Features

* **gossipsub:** graft peers into the mesh on subscribe ([#3583](https://github.com/libp2p/js-libp2p/issues/3583)) ([d9292b6](https://github.com/libp2p/js-libp2p/commit/d9292b69008f5a7c3d1531d4cf5daa17a2e41f2c))


### Dependencies

* bump @types/sinon from 21.0.1 to 22.0.0 ([#3554](https://github.com/libp2p/js-libp2p/issues/3554)) ([02fcf70](https://github.com/libp2p/js-libp2p/commit/02fcf704d8795dd24f1dd243f67d12b7ffd9b259))
* bump sinon from 21.1.2 to 22.0.0 ([#3562](https://github.com/libp2p/js-libp2p/issues/3562)) ([382fbb4](https://github.com/libp2p/js-libp2p/commit/382fbb4cacc7abc0f29c0b3f2d95c1d46baf8e74))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.9 to ^3.1.10
    * @libp2p/peer-id bumped from ^6.0.12 to ^6.0.13
    * @libp2p/utils bumped from ^7.3.0 to ^7.3.1
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.26 to ^11.0.27
    * @libp2p/logger bumped from ^6.2.10 to ^6.2.11
    * @libp2p/peer-store bumped from ^12.0.24 to ^12.0.25

## [16.0.5](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.0.4...gossipsub-v16.0.5) (2026-07-19)


### Bug Fixes

* **gossipsub:** reject malformed key and signature during validation ([#3578](https://github.com/libp2p/js-libp2p/issues/3578)) ([ff9e5fc](https://github.com/libp2p/js-libp2p/commit/ff9e5fc7c17b7e58436669d73d0f9c86a68e0793))
* **gossipsub:** validate the message key for all peer id types ([#3569](https://github.com/libp2p/js-libp2p/issues/3569)) ([cec2b1f](https://github.com/libp2p/js-libp2p/commit/cec2b1f349d130065e561349a0336a239528267f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.8 to ^3.1.9
    * @libp2p/utils bumped from ^7.2.4 to ^7.3.0
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.25 to ^11.0.26
    * @libp2p/peer-store bumped from ^12.0.23 to ^12.0.24

## [16.0.4](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.0.3...gossipsub-v16.0.4) (2026-07-07)


### Dependencies

* upgrade aegir to 48.1.1 ([#3549](https://github.com/libp2p/js-libp2p/issues/3549)) ([08898d7](https://github.com/libp2p/js-libp2p/commit/08898d7df679f45b543f188232883decd4535691))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.20 to ^5.1.21
    * @libp2p/interface bumped from ^3.2.4 to ^3.2.5
    * @libp2p/interface-internal bumped from ^3.1.7 to ^3.1.8
    * @libp2p/peer-id bumped from ^6.0.11 to ^6.0.12
    * @libp2p/utils bumped from ^7.2.3 to ^7.2.4
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.24 to ^11.0.25
    * @libp2p/logger bumped from ^6.2.9 to ^6.2.10
    * @libp2p/peer-store bumped from ^12.0.22 to ^12.0.23

## [16.0.3](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.0.2...gossipsub-v16.0.3) (2026-06-13)


### Bug Fixes

* use getRandomValues from WebCrypto ([#3540](https://github.com/libp2p/js-libp2p/issues/3540)) ([404c782](https://github.com/libp2p/js-libp2p/commit/404c7824a85e83082297fd968de32e00234c12ba))


### Dependencies

* update uint8array related deps ([#3542](https://github.com/libp2p/js-libp2p/issues/3542)) ([54ec417](https://github.com/libp2p/js-libp2p/commit/54ec417ec40d62cacd75a4789384344bdb4777d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.19 to ^5.1.20
    * @libp2p/interface bumped from ^3.2.3 to ^3.2.4
    * @libp2p/interface-internal bumped from ^3.1.6 to ^3.1.7
    * @libp2p/peer-id bumped from ^6.0.10 to ^6.0.11
    * @libp2p/utils bumped from ^7.2.2 to ^7.2.3
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.23 to ^11.0.24
    * @libp2p/logger bumped from ^6.2.8 to ^6.2.9
    * @libp2p/peer-store bumped from ^12.0.21 to ^12.0.22

## [16.0.2](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.0.1...gossipsub-v16.0.2) (2026-06-06)


### Bug Fixes

* **gossipsub:** remove closed outbound streams from the registry ([#3531](https://github.com/libp2p/js-libp2p/issues/3531)) ([7ae12f9](https://github.com/libp2p/js-libp2p/commit/7ae12f9b0a6ca49b854afdd5457211eabf00e8a9))

## [16.0.1](https://github.com/libp2p/js-libp2p/compare/gossipsub-v16.0.0...gossipsub-v16.0.1) (2026-05-30)


### Dependencies

* upgrade multiformats to 14 and multiaddr to 13.0.3 ([#3526](https://github.com/libp2p/js-libp2p/issues/3526)) ([5b8813a](https://github.com/libp2p/js-libp2p/commit/5b8813abcbca3fd59e6d137f2a42ff53e115cf99))
* upgrade to aegir v48 ([#3495](https://github.com/libp2p/js-libp2p/issues/3495)) ([29797a5](https://github.com/libp2p/js-libp2p/commit/29797a5bbbfc5b93d91fcdc244d7f65e2ce5e76c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.18 to ^5.1.19
    * @libp2p/interface bumped from ^3.2.2 to ^3.2.3
    * @libp2p/interface-internal bumped from ^3.1.5 to ^3.1.6
    * @libp2p/peer-id bumped from ^6.0.9 to ^6.0.10
    * @libp2p/utils bumped from ^7.2.1 to ^7.2.2
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.22 to ^11.0.23
    * @libp2p/logger bumped from ^6.2.7 to ^6.2.8
    * @libp2p/peer-store bumped from ^12.0.20 to ^12.0.21

## [16.0.0](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.23...gossipsub-v16.0.0) (2026-05-27)


### ⚠ BREAKING CHANGES

* **gossipsub:** apply decodeRpcLimits to control messages ([#3520](https://github.com/libp2p/js-libp2p/issues/3520))

### Bug Fixes

* **gossipsub:** apply decodeRpcLimits to control messages ([#3520](https://github.com/libp2p/js-libp2p/issues/3520)) ([773dd80](https://github.com/libp2p/js-libp2p/commit/773dd80ded24dbd6b19e675c89fd2f3b45f2d899))


### Documentation

* @libp2p/gossipsub ([#3516](https://github.com/libp2p/js-libp2p/issues/3516)) ([c6329a0](https://github.com/libp2p/js-libp2p/commit/c6329a0efdb33f63534468fd90e6bc274ae6fe15))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.21 to ^11.0.22

## [15.0.23](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.22...gossipsub-v15.0.23) (2026-05-16)


### Bug Fixes

* **gossipsub:** prune empty topic entries from topics map, reset topic map on stop ([#3405](https://github.com/libp2p/js-libp2p/issues/3405)) ([2514c01](https://github.com/libp2p/js-libp2p/commit/2514c018ada60b9dbe11f1c9c83b6cc0208b9916))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.4 to ^3.1.5
    * @libp2p/utils bumped from ^7.2.0 to ^7.2.1
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.20 to ^11.0.21
    * @libp2p/peer-store bumped from ^12.0.19 to ^12.0.20

## [15.0.22](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.21...gossipsub-v15.0.22) (2026-05-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.17 to ^5.1.18
    * @libp2p/interface-internal bumped from ^3.1.3 to ^3.1.4
    * @libp2p/peer-id bumped from ^6.0.8 to ^6.0.9
    * @libp2p/utils bumped from ^7.1.0 to ^7.2.0
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.19 to ^11.0.20
    * @libp2p/logger bumped from ^6.2.6 to ^6.2.7
    * @libp2p/peer-store bumped from ^12.0.18 to ^12.0.19

## [15.0.21](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.20...gossipsub-v15.0.21) (2026-05-04)


### Bug Fixes

* **gossipsub:** use monotonic seqnos ([#3487](https://github.com/libp2p/js-libp2p/issues/3487)) ([d1ab982](https://github.com/libp2p/js-libp2p/commit/d1ab98294b65f9d19506efa270bf80fedaaa145b))
* **gossipsub:** use monotonic seqnos for spec compliance and kubo interop ([d1ab982](https://github.com/libp2p/js-libp2p/commit/d1ab98294b65f9d19506efa270bf80fedaaa145b))

## [15.0.20](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.19...gossipsub-v15.0.20) (2026-04-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.2 to ^3.1.3
    * @libp2p/utils bumped from ^7.0.17 to ^7.1.0
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.18 to ^11.0.19
    * @libp2p/peer-store bumped from ^12.0.17 to ^12.0.18

## [15.0.19](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.18...gossipsub-v15.0.19) (2026-04-16)


### Bug Fixes

* support Node.js type stripping by importing from .ts files ([#3448](https://github.com/libp2p/js-libp2p/issues/3448)) ([8623584](https://github.com/libp2p/js-libp2p/commit/86235842b7aaae7fe1a5fb33f19e1fe5e9c34e3b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.16 to ^5.1.17
    * @libp2p/interface bumped from ^3.2.1 to ^3.2.2
    * @libp2p/interface-internal bumped from ^3.1.1 to ^3.1.2
    * @libp2p/peer-id bumped from ^6.0.7 to ^6.0.8
    * @libp2p/utils bumped from ^7.0.16 to ^7.0.17
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.17 to ^11.0.18
    * @libp2p/logger bumped from ^6.2.5 to ^6.2.6
    * @libp2p/peer-store bumped from ^12.0.16 to ^12.0.17

## [15.0.18](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.17...gossipsub-v15.0.18) (2026-04-14)


### Bug Fixes

* support require ([#3449](https://github.com/libp2p/js-libp2p/issues/3449)) ([f21efd1](https://github.com/libp2p/js-libp2p/commit/f21efd121a9d3755f28049541c1b0758e3498683))


### Dependencies

* update p-retry to 8.x.x ([#3442](https://github.com/libp2p/js-libp2p/issues/3442)) ([aaf3fbb](https://github.com/libp2p/js-libp2p/commit/aaf3fbbe224bb7c62dfb9a2ffc8751794a93daec))
* update sinon types to 21.x.x ([#3443](https://github.com/libp2p/js-libp2p/issues/3443)) ([90100be](https://github.com/libp2p/js-libp2p/commit/90100be0ce46a7ca495462802c8ac5b72703cc3c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.15 to ^5.1.16
    * @libp2p/interface bumped from ^3.2.0 to ^3.2.1
    * @libp2p/interface-internal bumped from ^3.1.0 to ^3.1.1
    * @libp2p/peer-id bumped from ^6.0.6 to ^6.0.7
    * @libp2p/utils bumped from ^7.0.15 to ^7.0.16
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.16 to ^11.0.17
    * @libp2p/logger bumped from ^6.2.4 to ^6.2.5
    * @libp2p/peer-store bumped from ^12.0.15 to ^12.0.16

## [15.0.17](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.16...gossipsub-v15.0.17) (2026-04-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.14 to ^5.1.15
    * @libp2p/interface bumped from ^3.1.1 to ^3.2.0
    * @libp2p/interface-internal bumped from ^3.0.14 to ^3.1.0
    * @libp2p/peer-id bumped from ^6.0.5 to ^6.0.6
    * @libp2p/utils bumped from ^7.0.14 to ^7.0.15
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.15 to ^11.0.16
    * @libp2p/logger bumped from ^6.2.3 to ^6.2.4
    * @libp2p/peer-store bumped from ^12.0.14 to ^12.0.15

## [15.0.16](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.15...gossipsub-v15.0.16) (2026-03-27)


### Documentation

* repair broken links ([#3411](https://github.com/libp2p/js-libp2p/issues/3411)) ([dd251c5](https://github.com/libp2p/js-libp2p/commit/dd251c5e7986e920919ddcdad8fb6f75b4a9d889))


### Dependencies

* update protons to 8.x.x and protons-runtime to 6.x.x ([#3421](https://github.com/libp2p/js-libp2p/issues/3421)) ([1c3b617](https://github.com/libp2p/js-libp2p/commit/1c3b6177735c97ede56783560738eb54b4038e1a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.13 to ^5.1.14
    * @libp2p/interface bumped from ^3.1.0 to ^3.1.1
    * @libp2p/interface-internal bumped from ^3.0.13 to ^3.0.14
    * @libp2p/peer-id bumped from ^6.0.4 to ^6.0.5
    * @libp2p/utils bumped from ^7.0.13 to ^7.0.14
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.14 to ^11.0.15
    * @libp2p/logger bumped from ^6.2.2 to ^6.2.3
    * @libp2p/peer-store bumped from ^12.0.13 to ^12.0.14

## [15.0.15](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.14...gossipsub-v15.0.15) (2026-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.12 to ^3.0.13
    * @libp2p/utils bumped from ^7.0.12 to ^7.0.13
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.13 to ^11.0.14
    * @libp2p/peer-store bumped from ^12.0.12 to ^12.0.13

## [15.0.14](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.13...gossipsub-v15.0.14) (2026-03-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.11 to ^3.0.12
    * @libp2p/utils bumped from ^7.0.11 to ^7.0.12
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.12 to ^11.0.13
    * @libp2p/peer-store bumped from ^12.0.11 to ^12.0.12

## [15.0.13](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.12...gossipsub-v15.0.13) (2026-02-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.10 to ^3.0.11
    * @libp2p/utils bumped from ^7.0.10 to ^7.0.11
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.11 to ^11.0.12
    * @libp2p/peer-store bumped from ^12.0.10 to ^12.0.11

## [15.0.12](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.11...gossipsub-v15.0.12) (2026-01-16)


### Bug Fixes

* remove outdated dep ([#3372](https://github.com/libp2p/js-libp2p/issues/3372)) ([05acd0c](https://github.com/libp2p/js-libp2p/commit/05acd0c35f1fd0fae893f6823ad5fde4616785c2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.9 to ^3.0.10
    * @libp2p/utils bumped from ^7.0.9 to ^7.0.10
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.10 to ^11.0.11
    * @libp2p/peer-store bumped from ^12.0.9 to ^12.0.10

## [15.0.11](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.10...gossipsub-v15.0.11) (2025-11-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.8 to ^3.0.9
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.9 to ^11.0.10
    * @libp2p/interface-compliance-tests bumped from ^7.0.9 to ^7.0.10
    * @libp2p/logger bumped from ^6.2.1 to ^6.2.2
    * @libp2p/peer-store bumped from ^12.0.8 to ^12.0.9

## [15.0.10](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.9...gossipsub-v15.0.10) (2025-11-13)


### Dependencies

* bump @types/sinon from 17.0.4 to 20.0.0 ([#3349](https://github.com/libp2p/js-libp2p/issues/3349)) ([10d54c1](https://github.com/libp2p/js-libp2p/commit/10d54c1ef36d22a4c7cd1585eacab9e6fcb9fdc7))
* bump delay from 6.0.0 to 7.0.0 ([#3345](https://github.com/libp2p/js-libp2p/issues/3345)) ([ea43a57](https://github.com/libp2p/js-libp2p/commit/ea43a57180dc63178602782e7589fca48b40e3a3))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.7 to ^3.0.8
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.8 to ^11.0.9
    * @libp2p/interface-compliance-tests bumped from ^7.0.8 to ^7.0.9
    * @libp2p/logger bumped from ^6.2.0 to ^6.2.1
    * @libp2p/peer-store bumped from ^12.0.7 to ^12.0.8

## [15.0.9](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.8...gossipsub-v15.0.9) (2025-10-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.12 to ^5.1.13
    * @libp2p/interface bumped from ^3.0.2 to ^3.1.0
    * @libp2p/interface-internal bumped from ^3.0.6 to ^3.0.7
    * @libp2p/peer-id bumped from ^6.0.3 to ^6.0.4
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.7 to ^11.0.8
    * @libp2p/interface-compliance-tests bumped from ^7.0.7 to ^7.0.8
    * @libp2p/logger bumped from ^6.1.0 to ^6.2.0
    * @libp2p/peer-store bumped from ^12.0.6 to ^12.0.7

## [15.0.8](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.7...gossipsub-v15.0.8) (2025-10-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.5 to ^3.0.6
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.6 to ^11.0.7
    * @libp2p/interface-compliance-tests bumped from ^7.0.6 to ^7.0.7
    * @libp2p/logger bumped from ^6.0.5 to ^6.1.0
    * @libp2p/peer-store bumped from ^12.0.5 to ^12.0.6

## [15.0.7](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.6...gossipsub-v15.0.7) (2025-10-03)


### Dependencies

* update datastore ([#3326](https://github.com/libp2p/js-libp2p/issues/3326)) ([a0f9da2](https://github.com/libp2p/js-libp2p/commit/a0f9da212fcc8ac8d21da835e87c9225ae138fdd))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.4 to ^3.0.5
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.5 to ^11.0.6
    * @libp2p/interface-compliance-tests bumped from ^7.0.5 to ^7.0.6
    * @libp2p/logger bumped from ^6.0.4 to ^6.0.5
    * @libp2p/peer-store bumped from ^12.0.4 to ^12.0.5

## [15.0.6](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.5...gossipsub-v15.0.6) (2025-10-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.11 to ^5.1.12
    * @libp2p/interface bumped from ^3.0.1 to ^3.0.2
    * @libp2p/interface-internal bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-id bumped from ^6.0.2 to ^6.0.3
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.4 to ^11.0.5
    * @libp2p/interface-compliance-tests bumped from ^7.0.4 to ^7.0.5
    * @libp2p/logger bumped from ^6.0.3 to ^6.0.4
    * @libp2p/peer-store bumped from ^12.0.3 to ^12.0.4

## [15.0.5](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.4...gossipsub-v15.0.5) (2025-10-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.10 to ^5.1.11
    * @libp2p/interface bumped from ^3.0.0 to ^3.0.1
    * @libp2p/interface-internal bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-id bumped from ^6.0.1 to ^6.0.2
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.3 to ^11.0.4
    * @libp2p/interface-compliance-tests bumped from ^7.0.3 to ^7.0.4
    * @libp2p/logger bumped from ^6.0.2 to ^6.0.3
    * @libp2p/peer-store bumped from ^12.0.2 to ^12.0.3

## [15.0.4](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.3...gossipsub-v15.0.4) (2025-09-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.1 to ^3.0.2
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.2 to ^11.0.3
    * @libp2p/interface-compliance-tests bumped from ^7.0.2 to ^7.0.3
    * @libp2p/logger bumped from ^6.0.1 to ^6.0.2
    * @libp2p/peer-store bumped from ^12.0.1 to ^12.0.2

## [15.0.3](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.2...gossipsub-v15.0.3) (2025-09-26)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.1 to ^11.0.2

## [15.0.2](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.1...gossipsub-v15.0.2) (2025-09-25)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^7.0.1 to ^7.0.2

## [15.0.1](https://github.com/libp2p/js-libp2p/compare/gossipsub-v15.0.0...gossipsub-v15.0.1) (2025-09-24)


### Dependencies

* update p-event, p-wait-for and noble deps ([#3302](https://github.com/libp2p/js-libp2p/issues/3302)) ([55bbd8c](https://github.com/libp2p/js-libp2p/commit/55bbd8cde12fe1c05e8d264e6e2406ca9fe2f044))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.9 to ^5.1.10
    * @libp2p/interface-internal bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-id bumped from ^6.0.0 to ^6.0.1
  * devDependencies
    * @libp2p/floodsub bumped from ^11.0.0 to ^11.0.1
    * @libp2p/interface-compliance-tests bumped from ^7.0.0 to ^7.0.1
    * @libp2p/logger bumped from ^6.0.0 to ^6.0.1
    * @libp2p/peer-store bumped from ^12.0.0 to ^12.0.1

## [15.0.0](https://github.com/libp2p/js-libp2p/compare/gossipsub-v14.1.1...gossipsub-v15.0.0) (2025-09-23)


### ⚠ BREAKING CHANGES

* the `@libp2p/pubsub` module has been removed

### Bug Fixes

* remove pubsub ([#3291](https://github.com/libp2p/js-libp2p/issues/3291)) ([9a9b11f](https://github.com/libp2p/js-libp2p/commit/9a9b11fd44cf91a67a85805882e210ab1bff7ef2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.0 to ^5.1.9
    * @libp2p/interface bumped from ^2.0.0 to ^3.0.0
    * @libp2p/interface-internal bumped from ^2.0.0 to ^3.0.0
    * @libp2p/peer-id bumped from ^5.0.0 to ^6.0.0
  * devDependencies
    * @libp2p/floodsub bumped from ^10.0.0 to ^11.0.0
    * @libp2p/interface-compliance-tests bumped from ^6.0.0 to ^7.0.0
    * @libp2p/logger bumped from ^5.0.0 to ^6.0.0
    * @libp2p/peer-store bumped from ^11.0.0 to ^12.0.0
