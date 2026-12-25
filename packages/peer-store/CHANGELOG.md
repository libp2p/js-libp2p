## [8.2.1](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.2.0...v8.2.1) (2023-06-15)


### Trivial Changes

* Update .github/workflows/semantic-pull-request.yml [skip ci] ([d38eaf8](https://github.com/libp2p/js-libp2p-peer-store/commit/d38eaf85a359761d0d1f9ad127edbe06e6fc88ca))
* Update .github/workflows/stale.yml [skip ci] ([9fe80a2](https://github.com/libp2p/js-libp2p-peer-store/commit/9fe80a209adbed9c6491fe7be8d80585779cc47f))


### Dependencies

* **dev:** bump p-event from 5.0.1 to 6.0.0 ([#89](https://github.com/libp2p/js-libp2p-peer-store/issues/89)) ([9d96700](https://github.com/libp2p/js-libp2p-peer-store/commit/9d9670048b5e8feeac656cba92cb2e513e4a77be))

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^5.0.0 to ^5.1.0

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.0.1 to ^1.0.2
    * @libp2p/peer-collections bumped from ^5.1.0 to ^5.1.1
    * @libp2p/peer-id bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-id-factory bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-record bumped from ^7.0.0 to ^7.0.1
  * devDependencies
    * @libp2p/logger bumped from ^4.0.1 to ^4.0.2

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^7.0.1 to ^7.0.2

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.0.2 to ^1.1.0
    * @libp2p/peer-collections bumped from ^5.1.1 to ^5.1.2
    * @libp2p/peer-id bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-id-factory bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-record bumped from ^7.0.2 to ^7.0.3
  * devDependencies
    * @libp2p/logger bumped from ^4.0.2 to ^4.0.3

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^5.1.3 to ^5.1.4
    * @libp2p/peer-record bumped from ^7.0.4 to ^7.0.5
  * devDependencies
    * @libp2p/peer-id-factory bumped from ^4.0.3 to ^4.0.4

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^7.0.6 to ^7.0.7

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^7.0.8 to ^7.0.9

## [12.0.39](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.38...peer-store-v12.0.39) (2026-12-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.36 to ^7.0.37

## [12.0.38](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.37...peer-store-v12.0.38) (2026-12-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.2.1 to ^5.2.2
    * @libp2p/interface bumped from ^3.4.0 to ^3.5.0
    * @libp2p/peer-collections bumped from ^7.0.35 to ^7.0.36
    * @libp2p/peer-id bumped from ^6.0.19 to ^6.0.20
    * @libp2p/peer-record bumped from ^9.0.20 to ^9.0.21
  * devDependencies
    * @libp2p/logger bumped from ^6.2.17 to ^6.2.18

## [12.0.37](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.36...peer-store-v12.0.37) (2026-12-10)


### Bug Fixes

* **peer-store:** restore expired addresses when they are stored again ([#3773](https://github.com/libp2p/js-libp2p/issues/3773)) ([34ef0c0](https://github.com/libp2p/js-libp2p/commit/34ef0c0c4e34e715f60403af26e2f4f0f34b502d))

## [12.0.36](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.35...peer-store-v12.0.36) (2026-12-08)


### Bug Fixes

* **peer-store:** dedupe addresses with a trailing peer id ([#3720](https://github.com/libp2p/js-libp2p/issues/3720)) ([063ed55](https://github.com/libp2p/js-libp2p/commit/063ed55b9e54ef44517009ae2fed8ae4d5ec8d01))
* **peer-store:** preserve certified status when deduplicating addresses ([#3713](https://github.com/libp2p/js-libp2p/issues/3713)) ([f73e89f](https://github.com/libp2p/js-libp2p/commit/f73e89f418cfa9a2119d3005b49ad71eeca2058b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.34 to ^7.0.35

## [12.0.35](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.34...peer-store-v12.0.35) (2026-12-04)


### Bug Fixes

* **peer-store:** skip rewriting unchanged peer records ([#3753](https://github.com/libp2p/js-libp2p/issues/3753)) ([fad447b](https://github.com/libp2p/js-libp2p/commit/fad447b2d8f67b9241f3de5e2d39b955237f8e2f))
* stop rewriting the peer record on every stream ([#3692](https://github.com/libp2p/js-libp2p/issues/3692)) ([096e3d0](https://github.com/libp2p/js-libp2p/commit/096e3d05ecd265d6ed3ddb722a05c4ab04a41522))

## [12.0.34](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.33...peer-store-v12.0.34) (2026-11-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.2.0 to ^5.2.1
    * @libp2p/peer-collections bumped from ^7.0.33 to ^7.0.34
    * @libp2p/peer-id bumped from ^6.0.18 to ^6.0.19
    * @libp2p/peer-record bumped from ^9.0.19 to ^9.0.20
  * devDependencies
    * @libp2p/logger bumped from ^6.2.16 to ^6.2.17

## [12.0.33](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.32...peer-store-v12.0.33) (2026-11-20)


### Bug Fixes

* **peer-store:** limit the number of addresses stored per peer ([#3716](https://github.com/libp2p/js-libp2p/issues/3716)) ([f50d5b7](https://github.com/libp2p/js-libp2p/commit/f50d5b79ef08d5c18e9bb9fe4dbbd672d760fee4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.32 to ^7.0.33

## [12.0.32](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.31...peer-store-v12.0.32) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.31 to ^7.0.32

## [12.0.31](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.30...peer-store-v12.0.31) (2026-10-17)


### Bug Fixes

* share the key encoding across encrypters and keep RSA peer keys ([#3669](https://github.com/libp2p/js-libp2p/issues/3669)) ([95392ef](https://github.com/libp2p/js-libp2p/commit/95392efdf052c8a01f2df182b7b2b56356702c40))


### Dependencies

* bump p-event from 7.1.1 to 8.0.1 ([#3662](https://github.com/libp2p/js-libp2p/issues/3662)) ([57c4b44](https://github.com/libp2p/js-libp2p/commit/57c4b445656964fc55dffb28ebfb99d52e150a0a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.25 to ^5.2.0
    * @libp2p/peer-collections bumped from ^7.0.30 to ^7.0.31
    * @libp2p/peer-id bumped from ^6.0.17 to ^6.0.18
    * @libp2p/peer-record bumped from ^9.0.18 to ^9.0.19
  * devDependencies
    * @libp2p/logger bumped from ^6.2.15 to ^6.2.16

## [12.0.30](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.29...peer-store-v12.0.30) (2026-10-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.24 to ^5.1.25
    * @libp2p/interface bumped from ^3.3.1 to ^3.4.0
    * @libp2p/peer-collections bumped from ^7.0.29 to ^7.0.30
    * @libp2p/peer-id bumped from ^6.0.16 to ^6.0.17
    * @libp2p/peer-record bumped from ^9.0.17 to ^9.0.18
  * devDependencies
    * @libp2p/logger bumped from ^6.2.14 to ^6.2.15

## [12.0.29](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.28...peer-store-v12.0.29) (2026-10-10)


### Dependencies

* require main-event ^1.0.5 ([#3641](https://github.com/libp2p/js-libp2p/issues/3641)) ([e7359e5](https://github.com/libp2p/js-libp2p/commit/e7359e5f6291c56e2704d812ab1975c33c91ff3d))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.23 to ^5.1.24
    * @libp2p/interface bumped from ^3.3.0 to ^3.3.1
    * @libp2p/peer-collections bumped from ^7.0.28 to ^7.0.29
    * @libp2p/peer-id bumped from ^6.0.15 to ^6.0.16
    * @libp2p/peer-record bumped from ^9.0.16 to ^9.0.17
  * devDependencies
    * @libp2p/logger bumped from ^6.2.13 to ^6.2.14

## [12.0.28](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.27...peer-store-v12.0.28) (2026-08-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.27 to ^7.0.28

## [12.0.27](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.26...peer-store-v12.0.27) (2026-08-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.22 to ^5.1.23
    * @libp2p/interface bumped from ^3.2.5 to ^3.3.0
    * @libp2p/peer-collections bumped from ^7.0.26 to ^7.0.27
    * @libp2p/peer-id bumped from ^6.0.14 to ^6.0.15
    * @libp2p/peer-record bumped from ^9.0.15 to ^9.0.16
  * devDependencies
    * @libp2p/logger bumped from ^6.2.12 to ^6.2.13

## [12.0.26](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.25...peer-store-v12.0.26) (2026-07-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.21 to ^5.1.22
    * @libp2p/peer-collections bumped from ^7.0.25 to ^7.0.26
    * @libp2p/peer-id bumped from ^6.0.13 to ^6.0.14
    * @libp2p/peer-record bumped from ^9.0.14 to ^9.0.15
  * devDependencies
    * @libp2p/logger bumped from ^6.2.11 to ^6.2.12

## [12.0.25](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.24...peer-store-v12.0.25) (2026-07-26)


### Dependencies

* bump @types/sinon from 21.0.1 to 22.0.0 ([#3554](https://github.com/libp2p/js-libp2p/issues/3554)) ([02fcf70](https://github.com/libp2p/js-libp2p/commit/02fcf704d8795dd24f1dd243f67d12b7ffd9b259))
* bump sinon from 21.1.2 to 22.0.0 ([#3562](https://github.com/libp2p/js-libp2p/issues/3562)) ([382fbb4](https://github.com/libp2p/js-libp2p/commit/382fbb4cacc7abc0f29c0b3f2d95c1d46baf8e74))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.24 to ^7.0.25
    * @libp2p/peer-id bumped from ^6.0.12 to ^6.0.13
    * @libp2p/peer-record bumped from ^9.0.13 to ^9.0.14
  * devDependencies
    * @libp2p/logger bumped from ^6.2.10 to ^6.2.11

## [12.0.24](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.23...peer-store-v12.0.24) (2026-07-19)


### Bug Fixes

* **peer-store:** copy observation times from the matching address ([#3574](https://github.com/libp2p/js-libp2p/issues/3574)) ([89335e3](https://github.com/libp2p/js-libp2p/commit/89335e39f51eba5ffd71d6706fbc5054dd0aec2d))
* use the same peer id to load and store peer records ([#3570](https://github.com/libp2p/js-libp2p/issues/3570)) ([3bf5d39](https://github.com/libp2p/js-libp2p/commit/3bf5d395cbca1488eea6e87cd771e4613b661c30))
* verify records and public keys match what was requested ([#3577](https://github.com/libp2p/js-libp2p/issues/3577)) ([523b52b](https://github.com/libp2p/js-libp2p/commit/523b52bd690943526f5554a3d8418c8d0c92cae5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.23 to ^7.0.24

## [12.0.23](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.22...peer-store-v12.0.23) (2026-07-07)


### Dependencies

* upgrade aegir to 48.1.1 ([#3549](https://github.com/libp2p/js-libp2p/issues/3549)) ([08898d7](https://github.com/libp2p/js-libp2p/commit/08898d7df679f45b543f188232883decd4535691))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.20 to ^5.1.21
    * @libp2p/interface bumped from ^3.2.4 to ^3.2.5
    * @libp2p/peer-collections bumped from ^7.0.22 to ^7.0.23
    * @libp2p/peer-id bumped from ^6.0.11 to ^6.0.12
    * @libp2p/peer-record bumped from ^9.0.12 to ^9.0.13
  * devDependencies
    * @libp2p/logger bumped from ^6.2.9 to ^6.2.10

## [12.0.22](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.21...peer-store-v12.0.22) (2026-06-13)


### Dependencies

* update uint8array related deps ([#3542](https://github.com/libp2p/js-libp2p/issues/3542)) ([54ec417](https://github.com/libp2p/js-libp2p/commit/54ec417ec40d62cacd75a4789384344bdb4777d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.19 to ^5.1.20
    * @libp2p/interface bumped from ^3.2.3 to ^3.2.4
    * @libp2p/peer-collections bumped from ^7.0.21 to ^7.0.22
    * @libp2p/peer-id bumped from ^6.0.10 to ^6.0.11
    * @libp2p/peer-record bumped from ^9.0.11 to ^9.0.12
  * devDependencies
    * @libp2p/logger bumped from ^6.2.8 to ^6.2.9

## [12.0.21](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.20...peer-store-v12.0.21) (2026-05-30)


### Dependencies

* upgrade multiformats to 14 and multiaddr to 13.0.3 ([#3526](https://github.com/libp2p/js-libp2p/issues/3526)) ([5b8813a](https://github.com/libp2p/js-libp2p/commit/5b8813abcbca3fd59e6d137f2a42ff53e115cf99))
* upgrade to aegir v48 ([#3495](https://github.com/libp2p/js-libp2p/issues/3495)) ([29797a5](https://github.com/libp2p/js-libp2p/commit/29797a5bbbfc5b93d91fcdc244d7f65e2ce5e76c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.18 to ^5.1.19
    * @libp2p/interface bumped from ^3.2.2 to ^3.2.3
    * @libp2p/peer-collections bumped from ^7.0.20 to ^7.0.21
    * @libp2p/peer-id bumped from ^6.0.9 to ^6.0.10
    * @libp2p/peer-record bumped from ^9.0.10 to ^9.0.11
  * devDependencies
    * @libp2p/logger bumped from ^6.2.7 to ^6.2.8

## [12.0.20](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.19...peer-store-v12.0.20) (2026-05-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.19 to ^7.0.20

## [12.0.19](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.18...peer-store-v12.0.19) (2026-05-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.17 to ^5.1.18
    * @libp2p/peer-collections bumped from ^7.0.18 to ^7.0.19
    * @libp2p/peer-id bumped from ^6.0.8 to ^6.0.9
    * @libp2p/peer-record bumped from ^9.0.9 to ^9.0.10
  * devDependencies
    * @libp2p/logger bumped from ^6.2.6 to ^6.2.7

## [12.0.18](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.17...peer-store-v12.0.18) (2026-04-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.17 to ^7.0.18

## [12.0.17](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.16...peer-store-v12.0.17) (2026-04-16)


### Bug Fixes

* support Node.js type stripping by importing from .ts files ([#3448](https://github.com/libp2p/js-libp2p/issues/3448)) ([8623584](https://github.com/libp2p/js-libp2p/commit/86235842b7aaae7fe1a5fb33f19e1fe5e9c34e3b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.16 to ^5.1.17
    * @libp2p/interface bumped from ^3.2.1 to ^3.2.2
    * @libp2p/peer-collections bumped from ^7.0.16 to ^7.0.17
    * @libp2p/peer-id bumped from ^6.0.7 to ^6.0.8
    * @libp2p/peer-record bumped from ^9.0.8 to ^9.0.9
  * devDependencies
    * @libp2p/logger bumped from ^6.2.5 to ^6.2.6

## [12.0.16](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.15...peer-store-v12.0.16) (2026-04-14)


### Bug Fixes

* support require ([#3449](https://github.com/libp2p/js-libp2p/issues/3449)) ([f21efd1](https://github.com/libp2p/js-libp2p/commit/f21efd121a9d3755f28049541c1b0758e3498683))


### Dependencies

* update sinon types to 21.x.x ([#3443](https://github.com/libp2p/js-libp2p/issues/3443)) ([90100be](https://github.com/libp2p/js-libp2p/commit/90100be0ce46a7ca495462802c8ac5b72703cc3c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.15 to ^5.1.16
    * @libp2p/interface bumped from ^3.2.0 to ^3.2.1
    * @libp2p/peer-collections bumped from ^7.0.15 to ^7.0.16
    * @libp2p/peer-id bumped from ^6.0.6 to ^6.0.7
    * @libp2p/peer-record bumped from ^9.0.7 to ^9.0.8
  * devDependencies
    * @libp2p/logger bumped from ^6.2.4 to ^6.2.5

## [12.0.15](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.14...peer-store-v12.0.15) (2026-04-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.14 to ^5.1.15
    * @libp2p/interface bumped from ^3.1.1 to ^3.2.0
    * @libp2p/peer-collections bumped from ^7.0.14 to ^7.0.15
    * @libp2p/peer-id bumped from ^6.0.5 to ^6.0.6
    * @libp2p/peer-record bumped from ^9.0.6 to ^9.0.7
  * devDependencies
    * @libp2p/logger bumped from ^6.2.3 to ^6.2.4

## [12.0.14](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.13...peer-store-v12.0.14) (2026-03-27)


### Documentation

* repair broken links ([#3411](https://github.com/libp2p/js-libp2p/issues/3411)) ([dd251c5](https://github.com/libp2p/js-libp2p/commit/dd251c5e7986e920919ddcdad8fb6f75b4a9d889))


### Dependencies

* update protons to 8.x.x and protons-runtime to 6.x.x ([#3421](https://github.com/libp2p/js-libp2p/issues/3421)) ([1c3b617](https://github.com/libp2p/js-libp2p/commit/1c3b6177735c97ede56783560738eb54b4038e1a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.13 to ^5.1.14
    * @libp2p/interface bumped from ^3.1.0 to ^3.1.1
    * @libp2p/peer-collections bumped from ^7.0.13 to ^7.0.14
    * @libp2p/peer-id bumped from ^6.0.4 to ^6.0.5
    * @libp2p/peer-record bumped from ^9.0.5 to ^9.0.6
  * devDependencies
    * @libp2p/logger bumped from ^6.2.2 to ^6.2.3

## [12.0.13](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.12...peer-store-v12.0.13) (2026-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.12 to ^7.0.13

## [12.0.12](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.11...peer-store-v12.0.12) (2026-03-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.11 to ^7.0.12

## [12.0.11](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.10...peer-store-v12.0.11) (2026-02-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.10 to ^7.0.11

## [12.0.10](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.9...peer-store-v12.0.10) (2026-01-16)


### Bug Fixes

* use unknown promise type ([#3369](https://github.com/libp2p/js-libp2p/issues/3369)) ([d3291de](https://github.com/libp2p/js-libp2p/commit/d3291de10073c32073a80724b28fafe08751a31a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.9 to ^7.0.10
    * @libp2p/peer-record bumped from ^9.0.4 to ^9.0.5

## [12.0.9](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.8...peer-store-v12.0.9) (2025-11-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.8 to ^7.0.9
  * devDependencies
    * @libp2p/logger bumped from ^6.2.1 to ^6.2.2

## [12.0.8](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.7...peer-store-v12.0.8) (2025-11-13)


### Dependencies

* bump @types/sinon from 17.0.4 to 20.0.0 ([#3349](https://github.com/libp2p/js-libp2p/issues/3349)) ([10d54c1](https://github.com/libp2p/js-libp2p/commit/10d54c1ef36d22a4c7cd1585eacab9e6fcb9fdc7))
* bump delay from 6.0.0 to 7.0.0 ([#3345](https://github.com/libp2p/js-libp2p/issues/3345)) ([ea43a57](https://github.com/libp2p/js-libp2p/commit/ea43a57180dc63178602782e7589fca48b40e3a3))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.7 to ^7.0.8
  * devDependencies
    * @libp2p/logger bumped from ^6.2.0 to ^6.2.1

## [12.0.7](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.6...peer-store-v12.0.7) (2025-10-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.12 to ^5.1.13
    * @libp2p/interface bumped from ^3.0.2 to ^3.1.0
    * @libp2p/peer-collections bumped from ^7.0.6 to ^7.0.7
    * @libp2p/peer-id bumped from ^6.0.3 to ^6.0.4
    * @libp2p/peer-record bumped from ^9.0.3 to ^9.0.4
  * devDependencies
    * @libp2p/logger bumped from ^6.1.0 to ^6.2.0

## [12.0.6](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.5...peer-store-v12.0.6) (2025-10-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.5 to ^7.0.6
  * devDependencies
    * @libp2p/logger bumped from ^6.0.5 to ^6.1.0

## [12.0.5](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.4...peer-store-v12.0.5) (2025-10-03)


### Dependencies

* update datastore ([#3326](https://github.com/libp2p/js-libp2p/issues/3326)) ([a0f9da2](https://github.com/libp2p/js-libp2p/commit/a0f9da212fcc8ac8d21da835e87c9225ae138fdd))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.4 to ^7.0.5
  * devDependencies
    * @libp2p/logger bumped from ^6.0.4 to ^6.0.5

## [12.0.4](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.3...peer-store-v12.0.4) (2025-10-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.11 to ^5.1.12
    * @libp2p/interface bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-collections bumped from ^7.0.3 to ^7.0.4
    * @libp2p/peer-id bumped from ^6.0.2 to ^6.0.3
    * @libp2p/peer-record bumped from ^9.0.2 to ^9.0.3
  * devDependencies
    * @libp2p/logger bumped from ^6.0.3 to ^6.0.4

## [12.0.3](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.2...peer-store-v12.0.3) (2025-10-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.10 to ^5.1.11
    * @libp2p/interface bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-collections bumped from ^7.0.2 to ^7.0.3
    * @libp2p/peer-id bumped from ^6.0.1 to ^6.0.2
    * @libp2p/peer-record bumped from ^9.0.1 to ^9.0.2
  * devDependencies
    * @libp2p/logger bumped from ^6.0.2 to ^6.0.3

## [12.0.2](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.1...peer-store-v12.0.2) (2025-09-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^7.0.1 to ^7.0.2
  * devDependencies
    * @libp2p/logger bumped from ^6.0.1 to ^6.0.2

## [12.0.1](https://github.com/libp2p/js-libp2p/compare/peer-store-v12.0.0...peer-store-v12.0.1) (2025-09-24)


### Dependencies

* update p-event, p-wait-for and noble deps ([#3302](https://github.com/libp2p/js-libp2p/issues/3302)) ([55bbd8c](https://github.com/libp2p/js-libp2p/commit/55bbd8cde12fe1c05e8d264e6e2406ca9fe2f044))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.9 to ^5.1.10
    * @libp2p/peer-collections bumped from ^7.0.0 to ^7.0.1
    * @libp2p/peer-id bumped from ^6.0.0 to ^6.0.1
    * @libp2p/peer-record bumped from ^9.0.0 to ^9.0.1
  * devDependencies
    * @libp2p/logger bumped from ^6.0.0 to ^6.0.1

## [12.0.0](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.7...peer-store-v12.0.0) (2025-09-23)


### ⚠ BREAKING CHANGES

* requires @mulitformats/multiaddr 13.x.x or later
* - Stream handlers accept `stream, connection`, not `{ stream, connection }`

### Features

* streams as EventTargets ([#3218](https://github.com/libp2p/js-libp2p/issues/3218)) ([0f68898](https://github.com/libp2p/js-libp2p/commit/0f68898e6503975aae6f2bb6ba36aff65dabdfe8)), closes [#3226](https://github.com/libp2p/js-libp2p/issues/3226)


### Bug Fixes

* update project ([db9f40c](https://github.com/libp2p/js-libp2p/commit/db9f40c4fc4c230444d0f3ca79b65a0053bc35f7))


### Dependencies

* update @multiformats/multiaddr to 13.x.x ([#3268](https://github.com/libp2p/js-libp2p/issues/3268)) ([b8ecade](https://github.com/libp2p/js-libp2p/commit/b8ecade2a725d38d11dd8df888c5abb22e14f26b))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.8 to ^5.1.9
    * @libp2p/interface bumped from ^2.11.0 to ^3.0.0
    * @libp2p/peer-collections bumped from ^6.0.35 to ^7.0.0
    * @libp2p/peer-id bumped from ^5.1.9 to ^6.0.0
    * @libp2p/peer-record bumped from ^8.0.35 to ^9.0.0
  * devDependencies
    * @libp2p/logger bumped from ^5.2.0 to ^6.0.0

## [11.2.7](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.6...peer-store-v11.2.7) (2025-08-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.7 to ^5.1.8
    * @libp2p/interface bumped from ^2.10.5 to ^2.11.0
    * @libp2p/peer-collections bumped from ^6.0.34 to ^6.0.35
    * @libp2p/peer-id bumped from ^5.1.8 to ^5.1.9
    * @libp2p/peer-record bumped from ^8.0.34 to ^8.0.35
  * devDependencies
    * @libp2p/logger bumped from ^5.1.21 to ^5.2.0

## [11.2.6](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.5...peer-store-v11.2.6) (2025-06-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.6 to ^5.1.7
    * @libp2p/interface bumped from ^2.10.4 to ^2.10.5
    * @libp2p/peer-collections bumped from ^6.0.33 to ^6.0.34
    * @libp2p/peer-id bumped from ^5.1.7 to ^5.1.8
    * @libp2p/peer-record bumped from ^8.0.33 to ^8.0.34
  * devDependencies
    * @libp2p/logger bumped from ^5.1.20 to ^5.1.21

## [11.2.5](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.4...peer-store-v11.2.5) (2025-06-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^6.0.32 to ^6.0.33
    * @libp2p/peer-record bumped from ^8.0.32 to ^8.0.33

## [11.2.4](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.3...peer-store-v11.2.4) (2025-06-16)


### Bug Fixes

* update multiaddr ([#3184](https://github.com/libp2p/js-libp2p/issues/3184)) ([6c42ea6](https://github.com/libp2p/js-libp2p/commit/6c42ea64a6e22028a87ecb3422e418e99ff09279))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.5 to ^5.1.6
    * @libp2p/interface bumped from ^2.10.3 to ^2.10.4
    * @libp2p/peer-collections bumped from ^6.0.31 to ^6.0.32
    * @libp2p/peer-id bumped from ^5.1.6 to ^5.1.7
    * @libp2p/peer-record bumped from ^8.0.31 to ^8.0.32
  * devDependencies
    * @libp2p/logger bumped from ^5.1.19 to ^5.1.20

## [11.2.3](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.2...peer-store-v11.2.3) (2025-06-03)


### Bug Fixes

* abort async operations ([#3152](https://github.com/libp2p/js-libp2p/issues/3152)) ([8efb065](https://github.com/libp2p/js-libp2p/commit/8efb065d216fc587605a01d0b2ff93259c7ff723))
* deduplicate typed event target ([#3170](https://github.com/libp2p/js-libp2p/issues/3170)) ([cc7b34c](https://github.com/libp2p/js-libp2p/commit/cc7b34c0fe3ac5745fd082ae0198b8742371a412))
* finalize peerstore lock after use ([#3168](https://github.com/libp2p/js-libp2p/issues/3168)) ([b8600fc](https://github.com/libp2p/js-libp2p/commit/b8600fce83ec3ee97ac47e9f1d8032bb545a67d2))
* use a per-peer lock ([#3162](https://github.com/libp2p/js-libp2p/issues/3162)) ([2a7425c](https://github.com/libp2p/js-libp2p/commit/2a7425cdbcbbc18364c8385256ed457a46dafa4a))


### Documentation

* update typedoc config ([#3146](https://github.com/libp2p/js-libp2p/issues/3146)) ([14dbebe](https://github.com/libp2p/js-libp2p/commit/14dbebea8bd17addadac730afec0fa3b1cc6334a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.4 to ^5.1.5
    * @libp2p/interface bumped from ^2.10.2 to ^2.10.3
    * @libp2p/peer-collections bumped from ^6.0.30 to ^6.0.31
    * @libp2p/peer-id bumped from ^5.1.5 to ^5.1.6
    * @libp2p/peer-record bumped from ^8.0.30 to ^8.0.31
  * devDependencies
    * @libp2p/logger bumped from ^5.1.18 to ^5.1.19

## [11.2.2](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.1...peer-store-v11.2.2) (2025-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.3 to ^5.1.4
    * @libp2p/interface bumped from ^2.10.1 to ^2.10.2
    * @libp2p/peer-id bumped from ^5.1.4 to ^5.1.5
    * @libp2p/peer-record bumped from ^8.0.29 to ^8.0.30
  * devDependencies
    * @libp2p/logger bumped from ^5.1.17 to ^5.1.18

## [11.2.1](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.2.0...peer-store-v11.2.1) (2025-05-20)


### Dependencies

* bump sinon from 19.0.5 to 20.0.0 ([#3112](https://github.com/libp2p/js-libp2p/issues/3112)) ([d1ce677](https://github.com/libp2p/js-libp2p/commit/d1ce6774d8f7c338f15a05f80d09e361d21e7586))
* update aegir, fix all linting issues ([#3110](https://github.com/libp2p/js-libp2p/issues/3110)) ([510b033](https://github.com/libp2p/js-libp2p/commit/510b033f6b15358c7fae21486c3b09e730aa26cd))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.2 to ^5.1.3
    * @libp2p/interface bumped from ^2.10.0 to ^2.10.1
    * @libp2p/peer-id bumped from ^5.1.3 to ^5.1.4
    * @libp2p/peer-record bumped from ^8.0.28 to ^8.0.29
  * devDependencies
    * @libp2p/logger bumped from ^5.1.16 to ^5.1.17

## [11.2.0](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.1.4...peer-store-v11.2.0) (2025-05-19)


### Features

* add getInfo function to peerstore ([#3099](https://github.com/libp2p/js-libp2p/issues/3099)) ([a5a33af](https://github.com/libp2p/js-libp2p/commit/a5a33afd9fc7e5cc9060e0ac8d6daa8edb566ea8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.1 to ^5.1.2
    * @libp2p/interface bumped from ^2.9.0 to ^2.10.0
    * @libp2p/peer-id bumped from ^5.1.2 to ^5.1.3
    * @libp2p/peer-record bumped from ^8.0.27 to ^8.0.28
  * devDependencies
    * @libp2p/logger bumped from ^5.1.15 to ^5.1.16

## [11.1.4](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.1.3...peer-store-v11.1.4) (2025-04-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.0 to ^5.1.1
    * @libp2p/interface bumped from ^2.8.0 to ^2.9.0
    * @libp2p/peer-id bumped from ^5.1.1 to ^5.1.2
    * @libp2p/peer-record bumped from ^8.0.26 to ^8.0.27
  * devDependencies
    * @libp2p/logger bumped from ^5.1.14 to ^5.1.15

## [11.1.3](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.1.2...peer-store-v11.1.3) (2025-04-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.15 to ^5.1.0
    * @libp2p/interface bumped from ^2.7.0 to ^2.8.0
    * @libp2p/peer-id bumped from ^5.1.0 to ^5.1.1
    * @libp2p/peer-record bumped from ^8.0.25 to ^8.0.26
  * devDependencies
    * @libp2p/logger bumped from ^5.1.13 to ^5.1.14

## [11.1.2](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.1.1...peer-store-v11.1.2) (2025-03-18)


### Bug Fixes

* do not expire self multiaddrs ([#3053](https://github.com/libp2p/js-libp2p/issues/3053)) ([2f2322a](https://github.com/libp2p/js-libp2p/commit/2f2322a250414175b78a8fdcd2c416fcf10d2574)), closes [#3051](https://github.com/libp2p/js-libp2p/issues/3051)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^8.0.24 to ^8.0.25

## [11.1.1](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.1.0...peer-store-v11.1.1) (2025-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-id bumped from ^5.0.16 to ^5.1.0
    * @libp2p/peer-record bumped from ^8.0.23 to ^8.0.24
  * devDependencies
    * @libp2p/logger bumped from ^5.1.12 to ^5.1.13

## [11.1.0](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.22...peer-store-v11.1.0) (2025-03-03)


### Features

* expire peerstore data ([#3019](https://github.com/libp2p/js-libp2p/issues/3019)) ([80fe31a](https://github.com/libp2p/js-libp2p/commit/80fe31aa1c5c7938644a7e45b53740579297f804)), closes [#3017](https://github.com/libp2p/js-libp2p/issues/3017)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.14 to ^5.0.15
    * @libp2p/interface bumped from ^2.6.1 to ^2.7.0
    * @libp2p/peer-id bumped from ^5.0.15 to ^5.0.16
    * @libp2p/peer-record bumped from ^8.0.22 to ^8.0.23
  * devDependencies
    * @libp2p/logger bumped from ^5.1.11 to ^5.1.12

## [11.0.22](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.21...peer-store-v11.0.22) (2025-03-03)


### Bug Fixes

* .d.ts is in ./dist folder ([#3018](https://github.com/libp2p/js-libp2p/issues/3018)) ([52a46ec](https://github.com/libp2p/js-libp2p/commit/52a46ecad0d2ccd88eaf6190a1d6d67d388fd11b))
* pass digest to publicKeyFromProtobuf ([#3014](https://github.com/libp2p/js-libp2p/issues/3014)) ([3d9b07c](https://github.com/libp2p/js-libp2p/commit/3d9b07c34857376adc6942aaba19bc8a208f58df))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.13 to ^5.0.14
    * @libp2p/peer-id bumped from ^5.0.14 to ^5.0.15
    * @libp2p/peer-record bumped from ^8.0.21 to ^8.0.22
  * devDependencies
    * @libp2p/logger bumped from ^5.1.10 to ^5.1.11

## [11.0.21](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.20...peer-store-v11.0.21) (2025-02-25)


### Documentation

* add spellcheck to gh actions ([#2994](https://github.com/libp2p/js-libp2p/issues/2994)) ([5b084e9](https://github.com/libp2p/js-libp2p/commit/5b084e9682a572e82f7907714d7807b3b9856326))
* update spell check ([#2999](https://github.com/libp2p/js-libp2p/issues/2999)) ([6f8cfea](https://github.com/libp2p/js-libp2p/commit/6f8cfeafb2f6ddc231a85ca369fb33cf759940f7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.12 to ^5.0.13
    * @libp2p/interface bumped from ^2.6.0 to ^2.6.1
    * @libp2p/peer-id bumped from ^5.0.13 to ^5.0.14
    * @libp2p/peer-record bumped from ^8.0.20 to ^8.0.21
  * devDependencies
    * @libp2p/logger bumped from ^5.1.9 to ^5.1.10

## [11.0.20](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.19...peer-store-v11.0.20) (2025-02-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^8.0.19 to ^8.0.20

## [11.0.19](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.18...peer-store-v11.0.19) (2025-02-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^8.0.18 to ^8.0.19

## [11.0.18](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.17...peer-store-v11.0.18) (2025-02-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.11 to ^5.0.12
    * @libp2p/interface bumped from ^2.5.0 to ^2.6.0
    * @libp2p/peer-id bumped from ^5.0.12 to ^5.0.13
    * @libp2p/peer-record bumped from ^8.0.17 to ^8.0.18
  * devDependencies
    * @libp2p/logger bumped from ^5.1.8 to ^5.1.9

## [11.0.17](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.16...peer-store-v11.0.17) (2025-02-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.10 to ^5.0.11
    * @libp2p/interface bumped from ^2.4.1 to ^2.5.0
    * @libp2p/peer-id bumped from ^5.0.11 to ^5.0.12
    * @libp2p/peer-record bumped from ^8.0.16 to ^8.0.17
  * devDependencies
    * @libp2p/logger bumped from ^5.1.7 to ^5.1.8

## [11.0.16](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.15...peer-store-v11.0.16) (2025-02-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^8.0.15 to ^8.0.16

## [11.0.15](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.14...peer-store-v11.0.15) (2025-02-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.9 to ^5.0.10
    * @libp2p/interface bumped from ^2.4.0 to ^2.4.1
    * @libp2p/peer-id bumped from ^5.0.10 to ^5.0.11
    * @libp2p/peer-record bumped from ^8.0.14 to ^8.0.15
  * devDependencies
    * @libp2p/logger bumped from ^5.1.6 to ^5.1.7

## [11.0.14](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.13...peer-store-v11.0.14) (2025-01-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.8 to ^5.0.9
    * @libp2p/interface bumped from ^2.3.0 to ^2.4.0
    * @libp2p/peer-id bumped from ^5.0.9 to ^5.0.10
    * @libp2p/peer-record bumped from ^8.0.13 to ^8.0.14
  * devDependencies
    * @libp2p/logger bumped from ^5.1.5 to ^5.1.6

## [11.0.13](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.12...peer-store-v11.0.13) (2024-12-09)


### Bug Fixes

* ignore corrupt peerstore data ([#2859](https://github.com/libp2p/js-libp2p/issues/2859)) ([f2f9008](https://github.com/libp2p/js-libp2p/commit/f2f9008b8e7c634a3855fea746af0762af920beb))
* only log when data is invalid ([#2862](https://github.com/libp2p/js-libp2p/issues/2862)) ([a0c8ceb](https://github.com/libp2p/js-libp2p/commit/a0c8ceb9917518e82587dab1be71f02aa7a6a52c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.7 to ^5.0.8
    * @libp2p/interface bumped from ^2.2.1 to ^2.3.0
    * @libp2p/peer-id bumped from ^5.0.8 to ^5.0.9
    * @libp2p/peer-record bumped from ^8.0.12 to ^8.0.13
  * devDependencies
    * @libp2p/logger bumped from ^5.1.4 to ^5.1.5

## [11.0.12](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.11...peer-store-v11.0.12) (2024-11-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.6 to ^5.0.7
    * @libp2p/interface bumped from ^2.2.0 to ^2.2.1
    * @libp2p/peer-id bumped from ^5.0.7 to ^5.0.8
    * @libp2p/peer-record bumped from ^8.0.11 to ^8.0.12
  * devDependencies
    * @libp2p/logger bumped from ^5.1.3 to ^5.1.4

## [11.0.11](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.10...peer-store-v11.0.11) (2024-11-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^8.0.10 to ^8.0.11

## [11.0.10](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.9...peer-store-v11.0.10) (2024-10-28)


### Bug Fixes

* remove peer cache ([#2786](https://github.com/libp2p/js-libp2p/issues/2786)) ([7383821](https://github.com/libp2p/js-libp2p/commit/7383821e1a4bab17ee56a55c78d523e918db0bcc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.5 to ^5.0.6
    * @libp2p/interface bumped from ^2.1.3 to ^2.2.0
    * @libp2p/peer-id bumped from ^5.0.6 to ^5.0.7
    * @libp2p/peer-record bumped from ^8.0.9 to ^8.0.10
  * devDependencies
    * @libp2p/logger bumped from ^5.1.2 to ^5.1.3

## [11.0.9](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.8...peer-store-v11.0.9) (2024-10-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^6.0.8 to ^6.0.9
    * @libp2p/peer-id bumped from ^5.0.5 to ^5.0.6
    * @libp2p/peer-record bumped from ^8.0.8 to ^8.0.9
  * devDependencies
    * @libp2p/logger bumped from ^5.1.1 to ^5.1.2

## [11.0.8](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.7...peer-store-v11.0.8) (2024-10-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.4 to ^5.0.5
    * @libp2p/interface bumped from ^2.1.2 to ^2.1.3
    * @libp2p/peer-collections bumped from ^6.0.7 to ^6.0.8
    * @libp2p/peer-id bumped from ^5.0.4 to ^5.0.5
    * @libp2p/peer-record bumped from ^8.0.7 to ^8.0.8
  * devDependencies
    * @libp2p/logger bumped from ^5.1.0 to ^5.1.1

## [11.0.7](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.6...peer-store-v11.0.7) (2024-10-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^6.0.6 to ^6.0.7
    * @libp2p/peer-record bumped from ^8.0.6 to ^8.0.7

## [11.0.6](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.5...peer-store-v11.0.6) (2024-09-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^6.0.5 to ^6.0.6
    * @libp2p/peer-record bumped from ^8.0.5 to ^8.0.6

## [11.0.5](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.4...peer-store-v11.0.5) (2024-09-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^6.0.4 to ^6.0.5
    * @libp2p/peer-record bumped from ^8.0.4 to ^8.0.5
  * devDependencies
    * @libp2p/logger bumped from ^5.0.4 to ^5.1.0

## [11.0.4](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.3...peer-store-v11.0.4) (2024-09-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.3 to ^5.0.4
    * @libp2p/interface bumped from ^2.1.1 to ^2.1.2
    * @libp2p/peer-collections bumped from ^6.0.3 to ^6.0.4
    * @libp2p/peer-id bumped from ^5.0.3 to ^5.0.4
    * @libp2p/peer-record bumped from ^8.0.3 to ^8.0.4
  * devDependencies
    * @libp2p/logger bumped from ^5.0.3 to ^5.0.4

## [11.0.3](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.2...peer-store-v11.0.3) (2024-09-24)


### Bug Fixes

* export transiently referenced types ([#2717](https://github.com/libp2p/js-libp2p/issues/2717)) ([7f7ec82](https://github.com/libp2p/js-libp2p/commit/7f7ec82ae4ee7761360bdfdd294de271feaf1841))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.2 to ^5.0.3
    * @libp2p/interface bumped from ^2.1.0 to ^2.1.1
    * @libp2p/peer-collections bumped from ^6.0.2 to ^6.0.3
    * @libp2p/peer-id bumped from ^5.0.2 to ^5.0.3
    * @libp2p/peer-record bumped from ^8.0.2 to ^8.0.3
  * devDependencies
    * @libp2p/logger bumped from ^5.0.2 to ^5.0.3

## [11.0.2](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.1...peer-store-v11.0.2) (2024-09-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.1 to ^5.0.2
    * @libp2p/interface bumped from ^2.0.1 to ^2.1.0
    * @libp2p/peer-collections bumped from ^6.0.1 to ^6.0.2
    * @libp2p/peer-id bumped from ^5.0.1 to ^5.0.2
    * @libp2p/peer-record bumped from ^8.0.1 to ^8.0.2
  * devDependencies
    * @libp2p/logger bumped from ^5.0.1 to ^5.0.2

## [11.0.1](https://github.com/libp2p/js-libp2p/compare/peer-store-v11.0.0...peer-store-v11.0.1) (2024-09-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.0 to ^5.0.1
    * @libp2p/interface bumped from ^2.0.0 to ^2.0.1
    * @libp2p/peer-collections bumped from ^6.0.0 to ^6.0.1
    * @libp2p/peer-id bumped from ^5.0.0 to ^5.0.1
    * @libp2p/peer-record bumped from ^8.0.0 to ^8.0.1
  * devDependencies
    * @libp2p/logger bumped from ^5.0.0 to ^5.0.1

## [11.0.0](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.1.5...peer-store-v11.0.0) (2024-09-11)


### ⚠ BREAKING CHANGES

* - `@libp2p/peer-id-factory` has been removed, use `generateKeyPair` and `peerIdFromPrivateKey` instead
* The `.code` property has been removed from most errors, use `.name` instead

### Features

* use `.name` property instead of `.code` for errors ([#2655](https://github.com/libp2p/js-libp2p/issues/2655)) ([0d20426](https://github.com/libp2p/js-libp2p/commit/0d20426fd5ea19b03345c70289bbd692e4348e1f))


### Bug Fixes

* remove private key field from peer id ([#2660](https://github.com/libp2p/js-libp2p/issues/2660)) ([3eeb0c7](https://github.com/libp2p/js-libp2p/commit/3eeb0c705bd58285a6e1ec9fcbb6987c5959d504)), closes [#2659](https://github.com/libp2p/js-libp2p/issues/2659)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.9 to ^5.0.0
    * @libp2p/interface bumped from ^1.7.0 to ^2.0.0
    * @libp2p/peer-collections bumped from ^5.2.9 to ^6.0.0
    * @libp2p/peer-id bumped from ^4.2.4 to ^5.0.0
    * @libp2p/peer-record bumped from ^7.0.25 to ^8.0.0
  * devDependencies
    * @libp2p/logger bumped from ^4.0.20 to ^5.0.0

## [10.1.5](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.1.4...peer-store-v10.1.5) (2024-08-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.6.3 to ^1.7.0
    * @libp2p/peer-collections bumped from ^5.2.8 to ^5.2.9
    * @libp2p/peer-id bumped from ^4.2.3 to ^4.2.4
    * @libp2p/peer-record bumped from ^7.0.24 to ^7.0.25
  * devDependencies
    * @libp2p/logger bumped from ^4.0.19 to ^4.0.20
    * @libp2p/peer-id-factory bumped from ^4.2.3 to ^4.2.4

## [10.1.4](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.1.3...peer-store-v10.1.4) (2024-08-02)


### Dependencies

* bump aegir from 43.0.3 to 44.0.1 ([#2603](https://github.com/libp2p/js-libp2p/issues/2603)) ([944935f](https://github.com/libp2p/js-libp2p/commit/944935f8dbcc1083e4cb4a02b49a0aab3083d3d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.6.2 to ^1.6.3
    * @libp2p/peer-collections bumped from ^5.2.7 to ^5.2.8
    * @libp2p/peer-id bumped from ^4.2.2 to ^4.2.3
    * @libp2p/peer-record bumped from ^7.0.23 to ^7.0.24
  * devDependencies
    * @libp2p/logger bumped from ^4.0.18 to ^4.0.19
    * @libp2p/peer-id-factory bumped from ^4.2.2 to ^4.2.3

## [10.1.3](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.1.2...peer-store-v10.1.3) (2024-07-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.6.1 to ^1.6.2
    * @libp2p/peer-collections bumped from ^5.2.6 to ^5.2.7
    * @libp2p/peer-id bumped from ^4.2.1 to ^4.2.2
    * @libp2p/peer-record bumped from ^7.0.22 to ^7.0.23
  * devDependencies
    * @libp2p/logger bumped from ^4.0.17 to ^4.0.18
    * @libp2p/peer-id-factory bumped from ^4.2.1 to ^4.2.2

## [10.1.2](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.1.1...peer-store-v10.1.2) (2024-07-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.6.0 to ^1.6.1
    * @libp2p/peer-collections bumped from ^5.2.5 to ^5.2.6
    * @libp2p/peer-id bumped from ^4.2.0 to ^4.2.1
    * @libp2p/peer-record bumped from ^7.0.21 to ^7.0.22
  * devDependencies
    * @libp2p/logger bumped from ^4.0.16 to ^4.0.17
    * @libp2p/peer-id-factory bumped from ^4.2.0 to ^4.2.1

## [10.1.1](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.1.0...peer-store-v10.1.1) (2024-07-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.5.0 to ^1.6.0
    * @libp2p/peer-collections bumped from ^5.2.4 to ^5.2.5
    * @libp2p/peer-id bumped from ^4.1.4 to ^4.2.0
    * @libp2p/peer-record bumped from ^7.0.20 to ^7.0.21
  * devDependencies
    * @libp2p/logger bumped from ^4.0.15 to ^4.0.16
    * @libp2p/peer-id-factory bumped from ^4.1.4 to ^4.2.0

## [10.1.0](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.20...peer-store-v10.1.0) (2024-06-18)


### Features

* check service dependencies on startup ([#2586](https://github.com/libp2p/js-libp2p/issues/2586)) ([d1f1c2b](https://github.com/libp2p/js-libp2p/commit/d1f1c2be78bd195f404e62627c2c9f545845e5f5))


### Bug Fixes

* allow custom services to depend on each other ([#2588](https://github.com/libp2p/js-libp2p/issues/2588)) ([0447913](https://github.com/libp2p/js-libp2p/commit/044791342239b187d4fdabb957b0ca6af93d9b73))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.4.1 to ^1.5.0
    * @libp2p/peer-collections bumped from ^5.2.3 to ^5.2.4
    * @libp2p/peer-id bumped from ^4.1.3 to ^4.1.4
    * @libp2p/peer-record bumped from ^7.0.19 to ^7.0.20
  * devDependencies
    * @libp2p/logger bumped from ^4.0.14 to ^4.0.15
    * @libp2p/peer-id-factory bumped from ^4.1.3 to ^4.1.4

## [10.0.20](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.19...peer-store-v10.0.20) (2024-06-07)


### Dependencies

* bump aegir from 42.2.11 to 43.0.1 ([#2571](https://github.com/libp2p/js-libp2p/issues/2571)) ([757fb26](https://github.com/libp2p/js-libp2p/commit/757fb2674f0a3e06fd46d3ff63f7f461c32d47d2))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.4.0 to ^1.4.1
    * @libp2p/peer-collections bumped from ^5.2.2 to ^5.2.3
    * @libp2p/peer-id bumped from ^4.1.2 to ^4.1.3
    * @libp2p/peer-record bumped from ^7.0.18 to ^7.0.19
  * devDependencies
    * @libp2p/logger bumped from ^4.0.13 to ^4.0.14
    * @libp2p/peer-id-factory bumped from ^4.1.2 to ^4.1.3

## [10.0.19](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.18...peer-store-v10.0.19) (2024-05-17)


### Bug Fixes

* update project config ([48444f7](https://github.com/libp2p/js-libp2p/commit/48444f750ebe3f03290bf70e84d7590edc030ea4))


### Dependencies

* bump sinon from 17.0.2 to 18.0.0 ([#2548](https://github.com/libp2p/js-libp2p/issues/2548)) ([1eb5b27](https://github.com/libp2p/js-libp2p/commit/1eb5b2713585e0d4dde927ecd307ada0b774d824))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.3.1 to ^1.4.0
    * @libp2p/peer-collections bumped from ^5.2.1 to ^5.2.2
    * @libp2p/peer-id bumped from ^4.1.1 to ^4.1.2
    * @libp2p/peer-record bumped from ^7.0.17 to ^7.0.18
  * devDependencies
    * @libp2p/logger bumped from ^4.0.12 to ^4.0.13
    * @libp2p/peer-id-factory bumped from ^4.1.1 to ^4.1.2

## [10.0.18](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.17...peer-store-v10.0.18) (2024-05-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^5.2.0 to ^5.2.1
    * @libp2p/peer-record bumped from ^7.0.16 to ^7.0.17

## [10.0.17](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.16...peer-store-v10.0.17) (2024-05-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.3.0 to ^1.3.1
    * @libp2p/peer-collections bumped from ^5.1.11 to ^5.2.0
    * @libp2p/peer-id bumped from ^4.1.0 to ^4.1.1
    * @libp2p/peer-record bumped from ^7.0.15 to ^7.0.16
  * devDependencies
    * @libp2p/logger bumped from ^4.0.11 to ^4.0.12
    * @libp2p/peer-id-factory bumped from ^4.1.0 to ^4.1.1

## [10.0.16](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.15...peer-store-v10.0.16) (2024-04-24)


### Documentation

* fix broken links in docs site ([#2497](https://github.com/libp2p/js-libp2p/issues/2497)) ([fd1f834](https://github.com/libp2p/js-libp2p/commit/fd1f8343db030d74cd08bca6a0cffda93532765f)), closes [#2423](https://github.com/libp2p/js-libp2p/issues/2423)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.2.0 to ^1.3.0
    * @libp2p/peer-collections bumped from ^5.1.10 to ^5.1.11
    * @libp2p/peer-id bumped from ^4.0.10 to ^4.1.0
    * @libp2p/peer-record bumped from ^7.0.14 to ^7.0.15
  * devDependencies
    * @libp2p/logger bumped from ^4.0.10 to ^4.0.11
    * @libp2p/peer-id-factory bumped from ^4.0.10 to ^4.1.0

## [10.0.15](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.14...peer-store-v10.0.15) (2024-04-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^7.0.13 to ^7.0.14

## [10.0.14](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.13...peer-store-v10.0.14) (2024-04-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.6 to ^1.2.0
    * @libp2p/peer-collections bumped from ^5.1.9 to ^5.1.10
    * @libp2p/peer-id bumped from ^4.0.9 to ^4.0.10
    * @libp2p/peer-record bumped from ^7.0.12 to ^7.0.13
  * devDependencies
    * @libp2p/logger bumped from ^4.0.9 to ^4.0.10
    * @libp2p/peer-id-factory bumped from ^4.0.9 to ^4.0.10

## [10.0.13](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.12...peer-store-v10.0.13) (2024-04-05)


### Bug Fixes

* add @libp2p/record module to monorepo ([#2466](https://github.com/libp2p/js-libp2p/issues/2466)) ([3ffecc5](https://github.com/libp2p/js-libp2p/commit/3ffecc5bfe806a678c1b0228ff830f1811630718))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.5 to ^1.1.6
    * @libp2p/peer-collections bumped from ^5.1.8 to ^5.1.9
    * @libp2p/peer-id bumped from ^4.0.8 to ^4.0.9
    * @libp2p/peer-record bumped from ^7.0.11 to ^7.0.12
  * devDependencies
    * @libp2p/logger bumped from ^4.0.8 to ^4.0.9
    * @libp2p/peer-id-factory bumped from ^4.0.8 to ^4.0.9

## [10.0.12](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.11...peer-store-v10.0.12) (2024-03-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.4 to ^1.1.5
    * @libp2p/peer-collections bumped from ^5.1.7 to ^5.1.8
    * @libp2p/peer-id bumped from ^4.0.7 to ^4.0.8
    * @libp2p/peer-record bumped from ^7.0.10 to ^7.0.11
  * devDependencies
    * @libp2p/logger bumped from ^4.0.7 to ^4.0.8
    * @libp2p/peer-id-factory bumped from ^4.0.7 to ^4.0.8

## [10.0.11](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.10...peer-store-v10.0.11) (2024-02-27)


### Documentation

* add doc-check to all modules ([#2419](https://github.com/libp2p/js-libp2p/issues/2419)) ([6cdb243](https://github.com/libp2p/js-libp2p/commit/6cdb24362de9991e749f76b16fcd4c130e8106a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.3 to ^1.1.4
    * @libp2p/peer-collections bumped from ^5.1.6 to ^5.1.7
    * @libp2p/peer-id bumped from ^4.0.6 to ^4.0.7
    * @libp2p/peer-record bumped from ^7.0.9 to ^7.0.10
  * devDependencies
    * @libp2p/logger bumped from ^4.0.6 to ^4.0.7
    * @libp2p/peer-id-factory bumped from ^4.0.6 to ^4.0.7

## [10.0.9](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.8...peer-store-v10.0.9) (2024-02-07)


### Bug Fixes

* update patch versions of deps ([#2397](https://github.com/libp2p/js-libp2p/issues/2397)) ([0321812](https://github.com/libp2p/js-libp2p/commit/0321812e731515558f35ae2d53242035a343a21a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.2 to ^1.1.3
    * @libp2p/peer-collections bumped from ^5.1.5 to ^5.1.6
    * @libp2p/peer-id bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-record bumped from ^7.0.7 to ^7.0.8
  * devDependencies
    * @libp2p/logger bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-id-factory bumped from ^4.0.5 to ^4.0.6

## [10.0.7](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.6...peer-store-v10.0.7) (2024-01-16)


### Bug Fixes

* align dependency versions and update project config ([#2357](https://github.com/libp2p/js-libp2p/issues/2357)) ([8bbd436](https://github.com/libp2p/js-libp2p/commit/8bbd43628343f995804eea3102d0571ddcebc5c4))
* mark all packages side-effect free ([#2360](https://github.com/libp2p/js-libp2p/issues/2360)) ([3c96210](https://github.com/libp2p/js-libp2p/commit/3c96210cf6343b21199996918bae3a0f60220046))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.1 to ^1.1.2
    * @libp2p/peer-collections bumped from ^5.1.4 to ^5.1.5
    * @libp2p/peer-id bumped from ^4.0.4 to ^4.0.5
    * @libp2p/peer-record bumped from ^7.0.5 to ^7.0.6
  * devDependencies
    * @libp2p/logger bumped from ^4.0.4 to ^4.0.5
    * @libp2p/peer-id-factory bumped from ^4.0.4 to ^4.0.5

## [10.0.5](https://github.com/libp2p/js-libp2p/compare/peer-store-v10.0.4...peer-store-v10.0.5) (2024-01-06)


### Bug Fixes

* remove extra deps ([#2340](https://github.com/libp2p/js-libp2p/issues/2340)) ([53e83ee](https://github.com/libp2p/js-libp2p/commit/53e83eea50410391ec9cff4cd8097210b93894ff))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.1.0 to ^1.1.1
    * @libp2p/peer-collections bumped from ^5.1.2 to ^5.1.3
    * @libp2p/peer-id bumped from ^4.0.3 to ^4.0.4
    * @libp2p/peer-record bumped from ^7.0.3 to ^7.0.4
  * devDependencies
    * @libp2p/logger bumped from ^4.0.3 to ^4.0.4
    * @libp2p/peer-id-factory bumped from ^4.0.2 to ^4.0.3

## [10.0.0](https://github.com/libp2p/js-libp2p/compare/peer-store-v9.0.11...peer-store-v10.0.0) (2023-12-01)


### ⚠ BREAKING CHANGES

* requires libp2p v1

### Bug Fixes

* release majors of modules that had patches during v1.0 ([#2286](https://github.com/libp2p/js-libp2p/issues/2286)) ([738dd40](https://github.com/libp2p/js-libp2p/commit/738dd40f1e1b8ed1b83693763cc91c218ec2b41b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^4.0.10 to ^5.0.0
    * @libp2p/peer-id-factory bumped from ^3.0.10 to ^4.0.0
    * @libp2p/peer-record bumped from ^6.0.11 to ^7.0.0

## [9.0.11](https://github.com/libp2p/js-libp2p/compare/peer-store-v9.0.10...peer-store-v9.0.11) (2023-11-30)


### Bug Fixes

* restore lost commits ([#2268](https://github.com/libp2p/js-libp2p/issues/2268)) ([5775f1d](https://github.com/libp2p/js-libp2p/commit/5775f1df4f5561500e622dc0788fdacbc74e2755))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^1.0.0 to ^1.0.1
    * @libp2p/peer-collections bumped from ^4.0.9 to ^4.0.10
    * @libp2p/peer-id bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-id-factory bumped from ^3.0.9 to ^3.0.10
    * @libp2p/peer-record bumped from ^6.0.10 to ^6.0.11
  * devDependencies
    * @libp2p/logger bumped from ^4.0.0 to ^4.0.1

### [9.0.10](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.9...peer-store-v9.0.10) (2023-11-28)


### Bug Fixes

* use logging component everywhere ([#2228](https://www.github.com/libp2p/js-libp2p/issues/2228)) ([e5dfde0](https://www.github.com/libp2p/js-libp2p/commit/e5dfde0883191c93903ca552433f177d48adf0b3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.6 to ^1.0.0
    * @libp2p/peer-collections bumped from ^4.0.8 to ^4.0.9
    * @libp2p/peer-id bumped from ^3.0.6 to ^4.0.0
    * @libp2p/peer-id-factory bumped from ^3.0.8 to ^3.0.9
    * @libp2p/peer-record bumped from ^6.0.9 to ^6.0.10
  * devDependencies
    * @libp2p/logger bumped from ^3.1.0 to ^4.0.0

### [9.0.9](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.8...peer-store-v9.0.9) (2023-11-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.5 to ^0.1.6
    * @libp2p/logger bumped from ^3.0.5 to ^3.1.0
    * @libp2p/peer-collections bumped from ^4.0.7 to ^4.0.8
    * @libp2p/peer-id bumped from ^3.0.5 to ^3.0.6
    * @libp2p/peer-id-factory bumped from ^3.0.7 to ^3.0.8
    * @libp2p/peer-record bumped from ^6.0.8 to ^6.0.9

### [9.0.8](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.7...peer-store-v9.0.8) (2023-11-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.4 to ^0.1.5
    * @libp2p/logger bumped from ^3.0.4 to ^3.0.5
    * @libp2p/peer-collections bumped from ^4.0.6 to ^4.0.7
    * @libp2p/peer-id bumped from ^3.0.4 to ^3.0.5
    * @libp2p/peer-id-factory bumped from ^3.0.6 to ^3.0.7
    * @libp2p/peer-record bumped from ^6.0.7 to ^6.0.8

### [9.0.7](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.6...peer-store-v9.0.7) (2023-10-25)


### Bug Fixes

* rename event emitter class ([#2173](https://www.github.com/libp2p/js-libp2p/issues/2173)) ([50f912c](https://www.github.com/libp2p/js-libp2p/commit/50f912c2608caecc09acbcb0f46b4df4af073080))
* revert "refactor: rename event emitter class" ([#2172](https://www.github.com/libp2p/js-libp2p/issues/2172)) ([0ef5f7f](https://www.github.com/libp2p/js-libp2p/commit/0ef5f7f62d9c6d822e0a4b99cc203a1516b11f2f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.3 to ^0.1.4
    * @libp2p/logger bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-collections bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-id bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-id-factory bumped from ^3.0.5 to ^3.0.6
    * @libp2p/peer-record bumped from ^6.0.6 to ^6.0.7

### [9.0.6](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.5...peer-store-v9.0.6) (2023-10-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.2 to ^0.1.3
    * @libp2p/logger bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-collections bumped from ^4.0.4 to ^4.0.5
    * @libp2p/peer-id bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-id-factory bumped from ^3.0.4 to ^3.0.5
    * @libp2p/peer-record bumped from ^6.0.5 to ^6.0.6

### [9.0.5](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.4...peer-store-v9.0.5) (2023-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^4.0.3 to ^4.0.4
    * @libp2p/peer-id-factory bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-record bumped from ^6.0.4 to ^6.0.5

### [9.0.4](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.3...peer-store-v9.0.4) (2023-09-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-record bumped from ^6.0.3 to ^6.0.4

### [9.0.3](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.2...peer-store-v9.0.3) (2023-08-14)


### Bug Fixes

* update project config ([9c0353c](https://www.github.com/libp2p/js-libp2p/commit/9c0353cf5a1e13196ca0e7764f87e36478518f69))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.1 to ^0.1.2
    * @libp2p/logger bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-collections bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-id bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-id-factory bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-record bumped from ^6.0.2 to ^6.0.3

### [9.0.2](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.1...peer-store-v9.0.2) (2023-08-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ^0.1.0 to ^0.1.1
    * @libp2p/logger bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-collections bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-id bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-id-factory bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-record bumped from ^6.0.1 to ^6.0.2

### [9.0.1](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v9.0.0...peer-store-v9.0.1) (2023-08-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/peer-collections bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-id-factory bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-record bumped from ^6.0.0 to ^6.0.1

## [9.0.0](https://www.github.com/libp2p/js-libp2p/compare/peer-store-v8.2.1...peer-store-v9.0.0) (2023-07-31)


### ⚠ BREAKING CHANGES

* `stream.stat.*` and `conn.stat.*` properties are now accessed via `stream.*` and `conn.*`
* consolidate interface modules (#1833)

### Features

* merge stat properties into stream/connection objects ([#1856](https://www.github.com/libp2p/js-libp2p/issues/1856)) ([e9cafd3](https://www.github.com/libp2p/js-libp2p/commit/e9cafd3d8ab0f8e0655ff44e04aa41fccc912b51)), closes [#1849](https://www.github.com/libp2p/js-libp2p/issues/1849)


### Bug Fixes

* consolidate interface modules ([#1833](https://www.github.com/libp2p/js-libp2p/issues/1833)) ([4255b1e](https://www.github.com/libp2p/js-libp2p/commit/4255b1e2485d31e00c33efa029b6426246ea23e3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface bumped from ~0.0.1 to ^0.1.0
    * @libp2p/logger bumped from ^2.0.0 to ^3.0.0
    * @libp2p/peer-collections bumped from ^3.0.0 to ^4.0.0
    * @libp2p/peer-id bumped from ^2.0.0 to ^3.0.0
    * @libp2p/peer-id-factory bumped from ^2.0.0 to ^3.0.0
    * @libp2p/peer-record bumped from ^5.0.0 to ^6.0.0

## [8.2.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.1.4...v8.2.0) (2023-06-11)


### Features

* support peer queries ([#88](https://github.com/libp2p/js-libp2p-peer-store/issues/88)) ([6b780fe](https://github.com/libp2p/js-libp2p-peer-store/commit/6b780fe49e81ce82ea83326e76b23390ac966f02))

## [8.1.4](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.1.3...v8.1.4) (2023-06-03)


### Tests

* add tests for patching and merging protocols ([#87](https://github.com/libp2p/js-libp2p-peer-store/issues/87)) ([3e51962](https://github.com/libp2p/js-libp2p-peer-store/commit/3e5196237d3416ca730696bae6ec0797958d90c7))

## [8.1.3](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.1.2...v8.1.3) (2023-06-03)


### Dependencies

* **dev:** bump delay from 5.0.0 to 6.0.0 ([#85](https://github.com/libp2p/js-libp2p-peer-store/issues/85)) ([95fb9a0](https://github.com/libp2p/js-libp2p-peer-store/commit/95fb9a0c2c547483489dc071d34bd0c56dedb330))
* move @libp2p/peer-id-factory to dependencies ([#86](https://github.com/libp2p/js-libp2p-peer-store/issues/86)) ([7152014](https://github.com/libp2p/js-libp2p-peer-store/commit/71520143e5844a2dc39a03fbcc23938c2d39687d)), closes [/github.com/libp2p/js-libp2p-peer-store/blob/master/src/utils/bytes-to-peer.ts#L2](https://github.com/libp2p//github.com/libp2p/js-libp2p-peer-store/blob/master/src/utils/bytes-to-peer.ts/issues/L2)

## [8.1.2](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.1.1...v8.1.2) (2023-05-10)


### Dependencies

* **dev:** bump aegir from 38.1.8 to 39.0.5 ([#81](https://github.com/libp2p/js-libp2p-peer-store/issues/81)) ([9c8c655](https://github.com/libp2p/js-libp2p-peer-store/commit/9c8c65591c5dafd46afd54646904abc12f50658d))

## [8.1.1](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.1.0...v8.1.1) (2023-05-10)


### Dependencies

* bump @libp2p/interface from 2.0.0 to 3.1.0 ([#83](https://github.com/libp2p/js-libp2p-peer-store/issues/83)) ([9a8d6c6](https://github.com/libp2p/js-libp2p-peer-store/commit/9a8d6c61d3d64dca463c74df2984a4e294424f51))

## [8.1.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v8.0.0...v8.1.0) (2023-05-10)


### Features

* add consume peer record method ([#84](https://github.com/libp2p/js-libp2p-peer-store/issues/84)) ([dcfc803](https://github.com/libp2p/js-libp2p-peer-store/commit/dcfc8030f94d85fe13d93d12188050c5d5cd35a2))

## [8.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v7.0.2...v8.0.0) (2023-04-24)


### ⚠ BREAKING CHANGES

* make peerstore atomic (#75)

### Features

* make peerstore atomic ([#75](https://github.com/libp2p/js-libp2p-peer-store/issues/75)) ([4e89d3b](https://github.com/libp2p/js-libp2p-peer-store/commit/4e89d3bfeef0b64ccb7ccc09185a9d682ab376e3))

## [7.0.2](https://github.com/libp2p/js-libp2p-peer-store/compare/v7.0.1...v7.0.2) (2023-04-11)


### Bug Fixes

* dispatch peer event on adding new addresses as well as set ([#74](https://github.com/libp2p/js-libp2p-peer-store/issues/74)) ([f6d7658](https://github.com/libp2p/js-libp2p-peer-store/commit/f6d76580eb463b09ab737d817d0a0e609212ed6e))

## [7.0.1](https://github.com/libp2p/js-libp2p-peer-store/compare/v7.0.0...v7.0.1) (2023-03-17)


### Dependencies

* bump @multiformats/multiaddr from 11.6.1 to 12.0.0 ([#73](https://github.com/libp2p/js-libp2p-peer-store/issues/73)) ([8ef9aa1](https://github.com/libp2p/js-libp2p-peer-store/commit/8ef9aa1db5baf797e9f1afbaf896801ee0ba3ef4))

## [7.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v6.0.4...v7.0.0) (2023-03-13)


### ⚠ BREAKING CHANGES

* update interface-datastore to 8.x.x (#70)

### Trivial Changes

* Update .github/workflows/semantic-pull-request.yml [skip ci] ([d2b7c22](https://github.com/libp2p/js-libp2p-peer-store/commit/d2b7c229c7497c8a05bed9cb05d85e9da96e9c12))


### Dependencies

* update interface-datastore to 8.x.x ([#70](https://github.com/libp2p/js-libp2p-peer-store/issues/70)) ([864bd19](https://github.com/libp2p/js-libp2p-peer-store/commit/864bd19e711ed0d0f0a8a509c04b6b3692097232))

## [6.0.4](https://github.com/libp2p/js-libp2p-peer-store/compare/v6.0.3...v6.0.4) (2023-03-02)


### Bug Fixes

* remove it-pipe ([#69](https://github.com/libp2p/js-libp2p-peer-store/issues/69)) ([dcf2e8e](https://github.com/libp2p/js-libp2p-peer-store/commit/dcf2e8e851771ea4dad025c3808d25533a06e651)), closes [#44](https://github.com/libp2p/js-libp2p-peer-store/issues/44)

## [6.0.3](https://github.com/libp2p/js-libp2p-peer-store/compare/v6.0.2...v6.0.3) (2023-03-02)


### Dependencies

* **dev:** bump aegir from 37.12.1 to 38.1.6 ([#66](https://github.com/libp2p/js-libp2p-peer-store/issues/66)) ([df47658](https://github.com/libp2p/js-libp2p-peer-store/commit/df47658459ef0f691fa509475cea7161ddc0e78e))

## [6.0.2](https://github.com/libp2p/js-libp2p-peer-store/compare/v6.0.1...v6.0.2) (2023-03-02)


### Bug Fixes

* allow overwriting tags ([#68](https://github.com/libp2p/js-libp2p-peer-store/issues/68)) ([4182211](https://github.com/libp2p/js-libp2p-peer-store/commit/4182211c0bea6df9054bb0050928c68ce467ba2a))


### Trivial Changes

* Update .github/workflows/semantic-pull-request.yml [skip ci] ([e1271cf](https://github.com/libp2p/js-libp2p-peer-store/commit/e1271cf951e5e3d9c6f73f0b00c086e63d89f7de))


### Dependencies

* **dev:** bump protons from 6.1.3 to 7.0.2 ([#60](https://github.com/libp2p/js-libp2p-peer-store/issues/60)) ([0b5e25f](https://github.com/libp2p/js-libp2p-peer-store/commit/0b5e25fdc454958e6d607f046bb2c7253dceb5e4))

## [6.0.1](https://github.com/libp2p/js-libp2p-peer-store/compare/v6.0.0...v6.0.1) (2023-02-28)


### Trivial Changes

* replace err-code with CodeError ([#53](https://github.com/libp2p/js-libp2p-peer-store/issues/53)) ([e6b87d7](https://github.com/libp2p/js-libp2p-peer-store/commit/e6b87d7f67fdd7124da265a0ca6566989a17a629)), closes [js-libp2p#1269](https://github.com/libp2p/js-libp2p/issues/1269)
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([1139dc4](https://github.com/libp2p/js-libp2p-peer-store/commit/1139dc4f495dcd905344c3ed283339ea2b79f5c2))


### Documentation

* Update API link ([#65](https://github.com/libp2p/js-libp2p-peer-store/issues/65)) ([1b75110](https://github.com/libp2p/js-libp2p-peer-store/commit/1b75110ef6017b82d55134e5fd961b9c5dbfa211)), closes [#64](https://github.com/libp2p/js-libp2p-peer-store/issues/64)

## [6.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v5.0.1...v6.0.0) (2023-01-06)


### ⚠ BREAKING CHANGES

* bump multiformats from 10.0.3 to 11.0.0 (#52)

### Dependencies

* bump multiformats from 10.0.3 to 11.0.0 ([#52](https://github.com/libp2p/js-libp2p-peer-store/issues/52)) ([0b1335c](https://github.com/libp2p/js-libp2p-peer-store/commit/0b1335c1b6f01fc8e750704f0821523fdd2d1502))

## [5.0.1](https://github.com/libp2p/js-libp2p-peer-store/compare/v5.0.0...v5.0.1) (2022-12-16)


### Documentation

* publish api docs ([#51](https://github.com/libp2p/js-libp2p-peer-store/issues/51)) ([149e3b9](https://github.com/libp2p/js-libp2p-peer-store/commit/149e3b94746944d0a70f5fd1ff46743e3b4ef13f))

## [5.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v4.0.0...v5.0.0) (2022-10-12)


### ⚠ BREAKING CHANGES

* modules no longer implement `Initializable` instead switching to constructor injection

### Bug Fixes

* remove @libp2p/components ([#39](https://github.com/libp2p/js-libp2p-peer-store/issues/39)) ([7434179](https://github.com/libp2p/js-libp2p-peer-store/commit/74341798cc3fb70935fec26004eef2f84a0c269c))

## [4.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.1.5...v4.0.0) (2022-10-07)


### ⚠ BREAKING CHANGES

* bump @libp2p/components from 2.1.1 to 3.0.0 (#36)

### Dependencies

* bump @libp2p/components from 2.1.1 to 3.0.0 ([#36](https://github.com/libp2p/js-libp2p-peer-store/issues/36)) ([8c76da7](https://github.com/libp2p/js-libp2p-peer-store/commit/8c76da7f581f29cc54a32fbe7b96b87e73370b00))

## [3.1.5](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.1.4...v3.1.5) (2022-09-21)


### Bug Fixes

* do not recreate multiaddr ([#34](https://github.com/libp2p/js-libp2p-peer-store/issues/34)) ([8fbcc57](https://github.com/libp2p/js-libp2p-peer-store/commit/8fbcc57c7f8c027c612f448fcc5a062b3c891971))


### Dependencies

* update @multiformats/multiaddr to 11.0.0 ([#35](https://github.com/libp2p/js-libp2p-peer-store/issues/35)) ([49aa018](https://github.com/libp2p/js-libp2p-peer-store/commit/49aa0189a2e73653bd4cf0335c97721db72e67c0))

## [3.1.4](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.1.3...v3.1.4) (2022-09-20)


### Bug Fixes

* wrong letter in `multiaddrs` of README.md ([#33](https://github.com/libp2p/js-libp2p-peer-store/issues/33)) ([487c059](https://github.com/libp2p/js-libp2p-peer-store/commit/487c059d4798ba6e0dab8db259863aa2cb10d880))


### Trivial Changes

* Update .github/workflows/stale.yml [skip ci] ([7a48e4d](https://github.com/libp2p/js-libp2p-peer-store/commit/7a48e4d11e4455e71554ef1c43d1a5650da979e8))

## [3.1.3](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.1.2...v3.1.3) (2022-08-12)


### Dependencies

* update interface-datastore ([#30](https://github.com/libp2p/js-libp2p-peer-store/issues/30)) ([5aff937](https://github.com/libp2p/js-libp2p-peer-store/commit/5aff9373a2757b6ac399e205f077820728d1c72e))

## [3.1.2](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.1.1...v3.1.2) (2022-08-11)


### Dependencies

* update peer-record ([#27](https://github.com/libp2p/js-libp2p-peer-store/issues/27)) ([e0f6db3](https://github.com/libp2p/js-libp2p-peer-store/commit/e0f6db30ef8e8ebf42d6f5172a652028e2646c5a))
* update protons to 5.1.0 ([#24](https://github.com/libp2p/js-libp2p-peer-store/issues/24)) ([9eed384](https://github.com/libp2p/js-libp2p-peer-store/commit/9eed3842bace3b3ff15ef5fbbc33ca4288dc79e0))

## [3.1.1](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.1.0...v3.1.1) (2022-08-03)


### Trivial Changes

* update project ([#20](https://github.com/libp2p/js-libp2p-peer-store/issues/20)) ([fce3db5](https://github.com/libp2p/js-libp2p-peer-store/commit/fce3db536890b4bf223ce0a92453dadb6898440a))


### Dependencies

* update uint8arraylist and interface deps ([#21](https://github.com/libp2p/js-libp2p-peer-store/issues/21)) ([f693e84](https://github.com/libp2p/js-libp2p-peer-store/commit/f693e8442d342d2e340dcec4ca2c7f5ede91ceb9))

## [3.1.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v3.0.0...v3.1.0) (2022-06-24)


### Features

* add peer tagging ([#12](https://github.com/libp2p/js-libp2p-peer-store/issues/12)) ([c360e41](https://github.com/libp2p/js-libp2p-peer-store/commit/c360e4151e4c5b78d3cbe4658477163e52acc205))

## [3.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v2.0.0...v3.0.0) (2022-06-16)


### ⚠ BREAKING CHANGES

* registrar API has changed

### Trivial Changes

* update deps ([#10](https://github.com/libp2p/js-libp2p-peer-store/issues/10)) ([9d0c7c0](https://github.com/libp2p/js-libp2p-peer-store/commit/9d0c7c05b6b254de7768cf5966729e9e1a53c715))
* update readme and package.json ([#11](https://github.com/libp2p/js-libp2p-peer-store/issues/11)) ([be2de56](https://github.com/libp2p/js-libp2p-peer-store/commit/be2de561932c7f6af63ec08b82ace75b5f3b9223))

## [2.0.0](https://github.com/libp2p/js-libp2p-peer-store/compare/v1.0.17...v2.0.0) (2022-06-15)


### ⚠ BREAKING CHANGES

* uses new single-issue libp2p interface modules

Co-authored-by: Alex Potsides <alex@achingbrain.net>

### Features

* update to latest interfaces ([#4](https://github.com/libp2p/js-libp2p-peer-store/issues/4)) ([8cb4a9a](https://github.com/libp2p/js-libp2p-peer-store/commit/8cb4a9a6f4904197552bf26cde62c1ac2f8172d0))

### [1.0.17](https://github.com/libp2p/js-libp2p-peer-store/compare/v1.0.16...v1.0.17) (2022-06-09)


### Trivial Changes

* use correct module name in readme ([#1](https://github.com/libp2p/js-libp2p-peer-store/issues/1)) ([4f8377d](https://github.com/libp2p/js-libp2p-peer-store/commit/4f8377dd0f277e6490eabafe8cc4416e03976c14))

## [@libp2p/peer-store-v1.0.16](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.15...@libp2p/peer-store-v1.0.16) (2022-05-20)


### Bug Fixes

* update sibling deps ([#216](https://github.com/libp2p/js-libp2p-interfaces/issues/216)) ([0ceca65](https://github.com/libp2p/js-libp2p-interfaces/commit/0ceca658901e92de554c828105b328b88a1416f8))

## [@libp2p/peer-store-v1.0.15](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.14...@libp2p/peer-store-v1.0.15) (2022-05-20)


### Bug Fixes

* update interfaces ([#215](https://github.com/libp2p/js-libp2p-interfaces/issues/215)) ([72e6890](https://github.com/libp2p/js-libp2p-interfaces/commit/72e6890826dadbd6e7cbba5536bde350ca4286e6))

## [@libp2p/peer-store-v1.0.14](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.13...@libp2p/peer-store-v1.0.14) (2022-05-10)


### Trivial Changes

* **deps:** bump sinon from 13.0.2 to 14.0.0 ([#211](https://github.com/libp2p/js-libp2p-interfaces/issues/211)) ([8859f70](https://github.com/libp2p/js-libp2p-interfaces/commit/8859f70943c0bcdb210f54a338ae901739e5e6f2))

## [@libp2p/peer-store-v1.0.13](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.12...@libp2p/peer-store-v1.0.13) (2022-05-10)


### Bug Fixes

* regenerate protobuf code ([#212](https://github.com/libp2p/js-libp2p-interfaces/issues/212)) ([3cf210e](https://github.com/libp2p/js-libp2p-interfaces/commit/3cf210e230863f8049ac6c3ed2e73abb180fb8b2))

## [@libp2p/peer-store-v1.0.12](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.11...@libp2p/peer-store-v1.0.12) (2022-05-04)


### Bug Fixes

* move startable and events interfaces ([#209](https://github.com/libp2p/js-libp2p-interfaces/issues/209)) ([8ce8a08](https://github.com/libp2p/js-libp2p-interfaces/commit/8ce8a08c94b0738aa32da516558977b195ddd8ed))

## [@libp2p/peer-store-v1.0.11](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.10...@libp2p/peer-store-v1.0.11) (2022-05-01)


### Bug Fixes

* move connection manager mock to connection manager module ([#205](https://github.com/libp2p/js-libp2p-interfaces/issues/205)) ([a367375](https://github.com/libp2p/js-libp2p-interfaces/commit/a367375accc690d7b4608c9a3313f91df700efd8))

## [@libp2p/peer-store-v1.0.10](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.9...@libp2p/peer-store-v1.0.10) (2022-04-19)


### Bug Fixes

* move dev deps to prod ([#195](https://github.com/libp2p/js-libp2p-interfaces/issues/195)) ([3e1ffc7](https://github.com/libp2p/js-libp2p-interfaces/commit/3e1ffc7b174e74be483943ad4e5fcab823ae3f6d))

## [@libp2p/peer-store-v1.0.9](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.8...@libp2p/peer-store-v1.0.9) (2022-04-14)


### Bug Fixes

* add logger methods, fix peer id deserialization ([#194](https://github.com/libp2p/js-libp2p-interfaces/issues/194)) ([f0e1fad](https://github.com/libp2p/js-libp2p-interfaces/commit/f0e1fad42701d73eef4233ec2b9a8aafa0b2ab96))

## [@libp2p/peer-store-v1.0.8](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.7...@libp2p/peer-store-v1.0.8) (2022-04-08)


### Bug Fixes

* swap protobufjs for protons ([#191](https://github.com/libp2p/js-libp2p-interfaces/issues/191)) ([d72b30c](https://github.com/libp2p/js-libp2p-interfaces/commit/d72b30cfca4b9145e0b31db28e8fa3329a180e83))


### Trivial Changes

* update aegir ([#192](https://github.com/libp2p/js-libp2p-interfaces/issues/192)) ([41c1494](https://github.com/libp2p/js-libp2p-interfaces/commit/41c14941e8b67d6601a90b4d48a2776573d55e60))

## [@libp2p/peer-store-v1.0.7](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.6...@libp2p/peer-store-v1.0.7) (2022-03-24)


### Bug Fixes

* rename peer data to peer info ([#187](https://github.com/libp2p/js-libp2p-interfaces/issues/187)) ([dfea342](https://github.com/libp2p/js-libp2p-interfaces/commit/dfea3429bad57abde040397e4e7a58539829e9c2))

## [@libp2p/peer-store-v1.0.6](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.5...@libp2p/peer-store-v1.0.6) (2022-03-15)


### Bug Fixes

* simplify transport interface, update interfaces for use with libp2p ([#180](https://github.com/libp2p/js-libp2p-interfaces/issues/180)) ([ec81622](https://github.com/libp2p/js-libp2p-interfaces/commit/ec81622e5b7c6d256e0f8aed6d3695642473293b))

## [@libp2p/peer-store-v1.0.5](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.4...@libp2p/peer-store-v1.0.5) (2022-02-27)


### Bug Fixes

* rename crypto to connection-encrypter ([#179](https://github.com/libp2p/js-libp2p-interfaces/issues/179)) ([d197f55](https://github.com/libp2p/js-libp2p-interfaces/commit/d197f554d7cdadb3b05ed2d6c69fda2c4362b1eb))

## [@libp2p/peer-store-v1.0.4](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.3...@libp2p/peer-store-v1.0.4) (2022-02-27)


### Bug Fixes

* update package config and add connection gater interface ([#178](https://github.com/libp2p/js-libp2p-interfaces/issues/178)) ([c6079a6](https://github.com/libp2p/js-libp2p-interfaces/commit/c6079a6367f004788062df3e30ad2e26330d947b))

## [@libp2p/peer-store-v1.0.3](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.2...@libp2p/peer-store-v1.0.3) (2022-02-12)


### Bug Fixes

* hide implementations behind factory methods ([#167](https://github.com/libp2p/js-libp2p-interfaces/issues/167)) ([2fba080](https://github.com/libp2p/js-libp2p-interfaces/commit/2fba0800c9896af6dcc49da4fa904bb4a3e3e40d))

## [@libp2p/peer-store-v1.0.2](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.1...@libp2p/peer-store-v1.0.2) (2022-02-11)


### Bug Fixes

* simpler topologies ([#164](https://github.com/libp2p/js-libp2p-interfaces/issues/164)) ([45fcaa1](https://github.com/libp2p/js-libp2p-interfaces/commit/45fcaa10a6a3215089340ff2eff117d7fd1100e7))

## [@libp2p/peer-store-v1.0.1](https://github.com/libp2p/js-libp2p-interfaces/compare/@libp2p/peer-store-v1.0.0...@libp2p/peer-store-v1.0.1) (2022-02-10)


### Bug Fixes

* remove node event emitters ([#161](https://github.com/libp2p/js-libp2p-interfaces/issues/161)) ([221fb6a](https://github.com/libp2p/js-libp2p-interfaces/commit/221fb6a024430dc56288d73d8b8ce1aa88427701))

## @libp2p/peer-store-v1.0.0 (2022-02-09)


### Features

* add peer store/records, and streams are just streams ([#160](https://github.com/libp2p/js-libp2p-interfaces/issues/160)) ([8860a0c](https://github.com/libp2p/js-libp2p-interfaces/commit/8860a0cd46b359a5648402d83870f7ff957222fe))
