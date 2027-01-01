## [9.3.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.3.5...v9.3.6) (2023-06-01)


### Bug Fixes

* skip self-query if not running ([#479](https://github.com/libp2p/js-libp2p-kad-dht/issues/479)) ([7095290](https://github.com/libp2p/js-libp2p-kad-dht/commit/70952907a27fd8778773172059879656b4f08855))

### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.1 to ^5.0.2

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^0.1.11 to ^1.0.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.2 to ^5.0.3

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^1.0.0 to ^1.0.1
    * @libp2p/peer-collections bumped from ^4.0.10 to ^5.0.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.3 to ^5.0.4
    * @libp2p/peer-id-factory bumped from ^3.0.10 to ^4.0.0
    * @libp2p/peer-store bumped from ^9.0.11 to ^10.0.0

### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.4 to ^5.0.5

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^1.0.1 to ^1.0.2
    * @libp2p/peer-collections bumped from ^5.0.0 to ^5.1.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.5 to ^5.0.6
    * @libp2p/peer-store bumped from ^10.0.0 to ^10.0.1

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^3.0.1 to ^3.0.2
    * @libp2p/interface bumped from ^1.0.1 to ^1.0.2
    * @libp2p/interface-internal bumped from ^1.0.2 to ^1.0.3
    * @libp2p/peer-collections bumped from ^5.1.0 to ^5.1.1
    * @libp2p/peer-id bumped from ^4.0.1 to ^4.0.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.6 to ^5.0.7
    * @libp2p/logger bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-id-factory bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-store bumped from ^10.0.1 to ^10.0.2

### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.7 to ^5.0.8
    * @libp2p/peer-store bumped from ^10.0.2 to ^10.0.3

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^3.0.2 to ^3.0.3
    * @libp2p/interface bumped from ^1.0.2 to ^1.1.0
    * @libp2p/interface-internal bumped from ^1.0.3 to ^1.0.4
    * @libp2p/peer-collections bumped from ^5.1.1 to ^5.1.2
    * @libp2p/peer-id bumped from ^4.0.2 to ^4.0.3
    * @libp2p/utils bumped from ^5.0.3 to ^5.1.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.8 to ^5.1.0
    * @libp2p/logger bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-id-factory bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-store bumped from ^10.0.3 to ^10.0.4

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^3.0.4 to ^4.0.0
    * @libp2p/interface-internal bumped from ^1.0.5 to ^1.0.6
    * @libp2p/peer-collections bumped from ^5.1.3 to ^5.1.4
    * @libp2p/utils bumped from ^5.2.0 to ^5.2.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.1.1 to ^5.1.2
    * @libp2p/peer-id-factory bumped from ^4.0.3 to ^4.0.4
    * @libp2p/peer-store bumped from ^10.0.5 to ^10.0.6

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/utils bumped from ^5.2.4 to ^5.2.5
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.3.0 to ^5.3.1
    * @libp2p/peer-store bumped from ^10.0.9 to ^10.0.10

## [16.5.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.16...kad-dht-v16.5.0) (2027-01-01)


### Features

* **kad-dht:** emit a progress event when a put finishes ([#3837](https://github.com/libp2p/js-libp2p/issues/3837)) ([5778ff6](https://github.com/libp2p/js-libp2p/commit/5778ff627c8e5c2ca1a201ed13f2e2990149e4b4))

## [16.4.16](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.15...kad-dht-v16.4.16) (2026-12-22)


### Bug Fixes

* **kad-dht:** accept any multihash as provider record key ([#3752](https://github.com/libp2p/js-libp2p/issues/3752)) ([b3e1db3](https://github.com/libp2p/js-libp2p/commit/b3e1db3307bf28dd43c44ed06588ce29acdc9d49))
* **kad-dht:** check PUT_VALUE keys and FIND_NODE target entries ([#3793](https://github.com/libp2p/js-libp2p/issues/3793)) ([462cffc](https://github.com/libp2p/js-libp2p/commit/462cffc57cef0e699dfaf0ab61532b1fd98b311e))
* **kad-dht:** filter closer peers in GET_VALUE and GET_PROVIDERS ([#3795](https://github.com/libp2p/js-libp2p/issues/3795)) ([8c05200](https://github.com/libp2p/js-libp2p/commit/8c05200c925eba0b641a5d538e8f8eea5a67418c))
* **kad-dht:** limit repeated fields when decoding messages ([#3800](https://github.com/libp2p/js-libp2p/issues/3800)) ([26ec841](https://github.com/libp2p/js-libp2p/commit/26ec841513a9bde716c08dd36996d5ffb4e81f7d))
* **kad-dht:** skip forgotten providers and cap provider key length ([#3792](https://github.com/libp2p/js-libp2p/issues/3792)) ([04484f8](https://github.com/libp2p/js-libp2p/commit/04484f8c55aa38c392fc84812631fb844b04b1ee))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.3.0 to ^3.3.1
    * @libp2p/peer-collections bumped from ^7.0.36 to ^7.0.37
    * @libp2p/ping bumped from ^3.1.21 to ^3.1.22
    * @libp2p/utils bumped from ^7.4.8 to ^7.4.9
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.38 to ^12.0.39

## [16.4.15](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.14...kad-dht-v16.4.15) (2026-12-19)


### Bug Fixes

* **kad-dht:** avoid per-peer allocation when finding closest peers ([#3783](https://github.com/libp2p/js-libp2p/issues/3783)) ([d2e5a23](https://github.com/libp2p/js-libp2p/commit/d2e5a23203c07dfc6e2b859e58a41d5bfe2ac02f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.2.1 to ^5.2.2
    * @libp2p/interface bumped from ^3.4.0 to ^3.5.0
    * @libp2p/interface-internal bumped from ^3.2.5 to ^3.3.0
    * @libp2p/peer-collections bumped from ^7.0.35 to ^7.0.36
    * @libp2p/peer-id bumped from ^6.0.19 to ^6.0.20
    * @libp2p/ping bumped from ^3.1.20 to ^3.1.21
    * @libp2p/utils bumped from ^7.4.7 to ^7.4.8
  * devDependencies
    * @libp2p/logger bumped from ^6.2.17 to ^6.2.18
    * @libp2p/peer-store bumped from ^12.0.37 to ^12.0.38

## [16.4.14](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.13...kad-dht-v16.4.14) (2026-12-10)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.36 to ^12.0.37

## [16.4.13](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.12...kad-dht-v16.4.13) (2026-12-08)


### Bug Fixes

* **kad-dht:** refuse records the selector ranks below the stored one ([#3395](https://github.com/libp2p/js-libp2p/issues/3395)) ([39d978f](https://github.com/libp2p/js-libp2p/commit/39d978ffdb2fe24f6141c27ea2ee2bbba87c3612))
* **kad-dht:** validate records before a local put ([#3767](https://github.com/libp2p/js-libp2p/issues/3767)) ([091f8e9](https://github.com/libp2p/js-libp2p/commit/091f8e946e897902df433b8d07a8f3de81edd414))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.2.4 to ^3.2.5
    * @libp2p/peer-collections bumped from ^7.0.34 to ^7.0.35
    * @libp2p/ping bumped from ^3.1.19 to ^3.1.20
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.35 to ^12.0.36

## [16.4.12](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.11...kad-dht-v16.4.12) (2026-12-04)


### Bug Fixes

* **kad-dht:** remove unused anyCloser and isCloser ([#3749](https://github.com/libp2p/js-libp2p/issues/3749)) ([c4cc9a1](https://github.com/libp2p/js-libp2p/commit/c4cc9a150f8325abbcc8d4150a7d9ea1122fb265))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.34 to ^12.0.35

## [16.4.11](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.10...kad-dht-v16.4.11) (2026-11-29)


### Dependencies

* bump major versions from dependabot ([#3737](https://github.com/libp2p/js-libp2p/issues/3737)) ([848e264](https://github.com/libp2p/js-libp2p/commit/848e2648868514e54d7477b6b6a9d4cdcb5b44e8))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.2.0 to ^5.2.1
    * @libp2p/interface-internal bumped from ^3.2.3 to ^3.2.4
    * @libp2p/peer-collections bumped from ^7.0.33 to ^7.0.34
    * @libp2p/peer-id bumped from ^6.0.18 to ^6.0.19
    * @libp2p/ping bumped from ^3.1.18 to ^3.1.19
    * @libp2p/utils bumped from ^7.4.6 to ^7.4.7
  * devDependencies
    * @libp2p/logger bumped from ^6.2.16 to ^6.2.17
    * @libp2p/peer-store bumped from ^12.0.33 to ^12.0.34

## [16.4.10](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.9...kad-dht-v16.4.10) (2026-11-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.2.2 to ^3.2.3
    * @libp2p/peer-collections bumped from ^7.0.32 to ^7.0.33
    * @libp2p/ping bumped from ^3.1.17 to ^3.1.18
    * @libp2p/utils bumped from ^7.4.5 to ^7.4.6
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.32 to ^12.0.33

## [16.4.9](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.8...kad-dht-v16.4.9) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.2.1 to ^3.2.2
    * @libp2p/peer-collections bumped from ^7.0.31 to ^7.0.32
    * @libp2p/ping bumped from ^3.1.16 to ^3.1.17
    * @libp2p/utils bumped from ^7.4.4 to ^7.4.5
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.31 to ^12.0.32

## [16.4.8](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.7...kad-dht-v16.4.8) (2026-10-17)


### Bug Fixes

* **kad-dht:** apply the timeout signal when pinging old contacts ([#3671](https://github.com/libp2p/js-libp2p/issues/3671)) ([2d4c93e](https://github.com/libp2p/js-libp2p/commit/2d4c93ed6813392cb7de268aceca145f90246c81))


### Dependencies

* bump p-event from 7.1.1 to 8.0.1 ([#3662](https://github.com/libp2p/js-libp2p/issues/3662)) ([57c4b44](https://github.com/libp2p/js-libp2p/commit/57c4b445656964fc55dffb28ebfb99d52e150a0a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.25 to ^5.2.0
    * @libp2p/interface-internal bumped from ^3.2.0 to ^3.2.1
    * @libp2p/peer-collections bumped from ^7.0.30 to ^7.0.31
    * @libp2p/peer-id bumped from ^6.0.17 to ^6.0.18
    * @libp2p/ping bumped from ^3.1.15 to ^3.1.16
    * @libp2p/utils bumped from ^7.4.3 to ^7.4.4
  * devDependencies
    * @libp2p/logger bumped from ^6.2.15 to ^6.2.16
    * @libp2p/peer-store bumped from ^12.0.30 to ^12.0.31

## [16.4.7](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.6...kad-dht-v16.4.7) (2026-10-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.24 to ^5.1.25
    * @libp2p/interface bumped from ^3.3.1 to ^3.4.0
    * @libp2p/interface-internal bumped from ^3.1.14 to ^3.2.0
    * @libp2p/peer-collections bumped from ^7.0.29 to ^7.0.30
    * @libp2p/peer-id bumped from ^6.0.16 to ^6.0.17
    * @libp2p/ping bumped from ^3.1.14 to ^3.1.15
    * @libp2p/utils bumped from ^7.4.2 to ^7.4.3
  * devDependencies
    * @libp2p/logger bumped from ^6.2.14 to ^6.2.15
    * @libp2p/peer-store bumped from ^12.0.29 to ^12.0.30

## [16.4.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.5...kad-dht-v16.4.6) (2026-10-10)


### Dependencies

* require main-event ^1.0.5 ([#3641](https://github.com/libp2p/js-libp2p/issues/3641)) ([e7359e5](https://github.com/libp2p/js-libp2p/commit/e7359e5f6291c56e2704d812ab1975c33c91ff3d))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.23 to ^5.1.24
    * @libp2p/interface bumped from ^3.3.0 to ^3.3.1
    * @libp2p/interface-internal bumped from ^3.1.13 to ^3.1.14
    * @libp2p/peer-collections bumped from ^7.0.28 to ^7.0.29
    * @libp2p/peer-id bumped from ^6.0.15 to ^6.0.16
    * @libp2p/ping bumped from ^3.1.13 to ^3.1.14
    * @libp2p/utils bumped from ^7.4.1 to ^7.4.2
  * devDependencies
    * @libp2p/logger bumped from ^6.2.13 to ^6.2.14
    * @libp2p/peer-store bumped from ^12.0.28 to ^12.0.29

## [16.4.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.4...kad-dht-v16.4.5) (2026-08-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.12 to ^3.1.13
    * @libp2p/peer-collections bumped from ^7.0.27 to ^7.0.28
    * @libp2p/ping bumped from ^3.1.12 to ^3.1.13
    * @libp2p/utils bumped from ^7.4.0 to ^7.4.1
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.27 to ^12.0.28

## [16.4.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.3...kad-dht-v16.4.4) (2026-08-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.22 to ^5.1.23
    * @libp2p/interface bumped from ^3.2.5 to ^3.3.0
    * @libp2p/interface-internal bumped from ^3.1.11 to ^3.1.12
    * @libp2p/peer-collections bumped from ^7.0.26 to ^7.0.27
    * @libp2p/peer-id bumped from ^6.0.14 to ^6.0.15
    * @libp2p/ping bumped from ^3.1.11 to ^3.1.12
    * @libp2p/utils bumped from ^7.3.2 to ^7.4.0
  * devDependencies
    * @libp2p/logger bumped from ^6.2.12 to ^6.2.13
    * @libp2p/peer-store bumped from ^12.0.26 to ^12.0.27

## [16.4.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.2...kad-dht-v16.4.3) (2026-08-13)


### Bug Fixes

* log datastore key as string ([#3590](https://github.com/libp2p/js-libp2p/issues/3590)) ([47cf9cd](https://github.com/libp2p/js-libp2p/commit/47cf9cdc15a465f84df11f4add0f15110d0c870a))

## [16.4.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.1...kad-dht-v16.4.2) (2026-07-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.21 to ^5.1.22
    * @libp2p/interface-internal bumped from ^3.1.10 to ^3.1.11
    * @libp2p/peer-collections bumped from ^7.0.25 to ^7.0.26
    * @libp2p/peer-id bumped from ^6.0.13 to ^6.0.14
    * @libp2p/ping bumped from ^3.1.10 to ^3.1.11
    * @libp2p/utils bumped from ^7.3.1 to ^7.3.2
  * devDependencies
    * @libp2p/logger bumped from ^6.2.11 to ^6.2.12
    * @libp2p/peer-store bumped from ^12.0.25 to ^12.0.26

## [16.4.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.4.0...kad-dht-v16.4.1) (2026-07-26)


### Dependencies

* bump @types/sinon from 21.0.1 to 22.0.0 ([#3554](https://github.com/libp2p/js-libp2p/issues/3554)) ([02fcf70](https://github.com/libp2p/js-libp2p/commit/02fcf704d8795dd24f1dd243f67d12b7ffd9b259))
* bump sinon from 21.1.2 to 22.0.0 ([#3562](https://github.com/libp2p/js-libp2p/issues/3562)) ([382fbb4](https://github.com/libp2p/js-libp2p/commit/382fbb4cacc7abc0f29c0b3f2d95c1d46baf8e74))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.9 to ^3.1.10
    * @libp2p/peer-collections bumped from ^7.0.24 to ^7.0.25
    * @libp2p/peer-id bumped from ^6.0.12 to ^6.0.13
    * @libp2p/ping bumped from ^3.1.9 to ^3.1.10
    * @libp2p/utils bumped from ^7.3.0 to ^7.3.1
  * devDependencies
    * @libp2p/logger bumped from ^6.2.10 to ^6.2.11
    * @libp2p/peer-store bumped from ^12.0.24 to ^12.0.25

## [16.4.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.3.4...kad-dht-v16.4.0) (2026-07-19)


### Features

* **kad-dht:** terminate query paths once the closest-K set is full ([#3539](https://github.com/libp2p/js-libp2p/issues/3539)) ([bd7f0cd](https://github.com/libp2p/js-libp2p/commit/bd7f0cda6d1ef7dfda23210a1534cc17e1a1c9ef))


### Bug Fixes

* verify records and public keys match what was requested ([#3577](https://github.com/libp2p/js-libp2p/issues/3577)) ([523b52b](https://github.com/libp2p/js-libp2p/commit/523b52bd690943526f5554a3d8418c8d0c92cae5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.8 to ^3.1.9
    * @libp2p/peer-collections bumped from ^7.0.23 to ^7.0.24
    * @libp2p/ping bumped from ^3.1.8 to ^3.1.9
    * @libp2p/utils bumped from ^7.2.4 to ^7.3.0
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.23 to ^12.0.24

## [16.3.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.3.3...kad-dht-v16.3.4) (2026-07-07)


### Bug Fixes

* **kad-dht:** only keep peers that responded in getClosestPeers ([#3537](https://github.com/libp2p/js-libp2p/issues/3537)) ([47a51e3](https://github.com/libp2p/js-libp2p/commit/47a51e3d1e0c508461b4bca1825b42e7397b9e7c))
* **kad-dht:** run the periodic routing table refresh ([#3538](https://github.com/libp2p/js-libp2p/issues/3538)) ([d4dad9b](https://github.com/libp2p/js-libp2p/commit/d4dad9bf53f6e50012499837fb6db213d2022efd))


### Dependencies

* upgrade aegir to 48.1.1 ([#3549](https://github.com/libp2p/js-libp2p/issues/3549)) ([08898d7](https://github.com/libp2p/js-libp2p/commit/08898d7df679f45b543f188232883decd4535691))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.20 to ^5.1.21
    * @libp2p/interface bumped from ^3.2.4 to ^3.2.5
    * @libp2p/interface-internal bumped from ^3.1.7 to ^3.1.8
    * @libp2p/peer-collections bumped from ^7.0.22 to ^7.0.23
    * @libp2p/peer-id bumped from ^6.0.11 to ^6.0.12
    * @libp2p/ping bumped from ^3.1.7 to ^3.1.8
    * @libp2p/record bumped from ^4.0.14 to ^4.0.15
    * @libp2p/utils bumped from ^7.2.3 to ^7.2.4
  * devDependencies
    * @libp2p/logger bumped from ^6.2.9 to ^6.2.10
    * @libp2p/peer-store bumped from ^12.0.22 to ^12.0.23

## [16.3.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.3.2...kad-dht-v16.3.3) (2026-06-13)


### Bug Fixes

* use getRandomValues from WebCrypto ([#3540](https://github.com/libp2p/js-libp2p/issues/3540)) ([404c782](https://github.com/libp2p/js-libp2p/commit/404c7824a85e83082297fd968de32e00234c12ba))


### Documentation

* **kad-dht:** correct the alpha option default in the JSDoc ([#3541](https://github.com/libp2p/js-libp2p/issues/3541)) ([5e07d59](https://github.com/libp2p/js-libp2p/commit/5e07d5963d691ed8e695ca0af8e1d8f23af54795))


### Dependencies

* update uint8array related deps ([#3542](https://github.com/libp2p/js-libp2p/issues/3542)) ([54ec417](https://github.com/libp2p/js-libp2p/commit/54ec417ec40d62cacd75a4789384344bdb4777d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.19 to ^5.1.20
    * @libp2p/interface bumped from ^3.2.3 to ^3.2.4
    * @libp2p/interface-internal bumped from ^3.1.6 to ^3.1.7
    * @libp2p/peer-collections bumped from ^7.0.21 to ^7.0.22
    * @libp2p/peer-id bumped from ^6.0.10 to ^6.0.11
    * @libp2p/ping bumped from ^3.1.6 to ^3.1.7
    * @libp2p/record bumped from ^4.0.13 to ^4.0.14
    * @libp2p/utils bumped from ^7.2.2 to ^7.2.3
  * devDependencies
    * @libp2p/logger bumped from ^6.2.8 to ^6.2.9
    * @libp2p/peer-store bumped from ^12.0.21 to ^12.0.22

## [16.3.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.3.1...kad-dht-v16.3.2) (2026-06-06)


### Refactors

* **kad-dht:** only check dialability for closer peers ([#3528](https://github.com/libp2p/js-libp2p/issues/3528)) ([7550173](https://github.com/libp2p/js-libp2p/commit/75501730c073e7a69ac0018353bb6ba3cc944846))

## [16.3.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.3.0...kad-dht-v16.3.1) (2026-05-30)


### Dependencies

* upgrade multiformats to 14 and multiaddr to 13.0.3 ([#3526](https://github.com/libp2p/js-libp2p/issues/3526)) ([5b8813a](https://github.com/libp2p/js-libp2p/commit/5b8813abcbca3fd59e6d137f2a42ff53e115cf99))
* upgrade to aegir v48 ([#3495](https://github.com/libp2p/js-libp2p/issues/3495)) ([29797a5](https://github.com/libp2p/js-libp2p/commit/29797a5bbbfc5b93d91fcdc244d7f65e2ce5e76c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.18 to ^5.1.19
    * @libp2p/interface bumped from ^3.2.2 to ^3.2.3
    * @libp2p/interface-internal bumped from ^3.1.5 to ^3.1.6
    * @libp2p/peer-collections bumped from ^7.0.20 to ^7.0.21
    * @libp2p/peer-id bumped from ^6.0.9 to ^6.0.10
    * @libp2p/ping bumped from ^3.1.5 to ^3.1.6
    * @libp2p/record bumped from ^4.0.12 to ^4.0.13
    * @libp2p/utils bumped from ^7.2.1 to ^7.2.2
  * devDependencies
    * @libp2p/logger bumped from ^6.2.7 to ^6.2.8
    * @libp2p/peer-store bumped from ^12.0.20 to ^12.0.21

## [16.3.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.7...kad-dht-v16.3.0) (2026-05-18)


### Features

* allow async selectors and adding validators/selectors ([#3506](https://github.com/libp2p/js-libp2p/issues/3506)) ([d59c165](https://github.com/libp2p/js-libp2p/commit/d59c165ac794e4895f54777201a666c1777b3195))

## [16.2.7](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.6...kad-dht-v16.2.7) (2026-05-16)


### Bug Fixes

* **kad-dht:** reset stream on RPC handler error ([#3509](https://github.com/libp2p/js-libp2p/issues/3509)) ([8878139](https://github.com/libp2p/js-libp2p/commit/8878139d33aed4e55d82fed63f760a44ed29fd22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.4 to ^3.1.5
    * @libp2p/peer-collections bumped from ^7.0.19 to ^7.0.20
    * @libp2p/ping bumped from ^3.1.4 to ^3.1.5
    * @libp2p/utils bumped from ^7.2.0 to ^7.2.1
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.19 to ^12.0.20

## [16.2.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.5...kad-dht-v16.2.6) (2026-05-13)


### Bug Fixes

* **kad-dht:** only echo PUT_VALUE response on success ([#3502](https://github.com/libp2p/js-libp2p/issues/3502)) ([5692f3f](https://github.com/libp2p/js-libp2p/commit/5692f3f168049cc658ada36e8251b445683f5806))

## [16.2.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.4...kad-dht-v16.2.5) (2026-05-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.17 to ^5.1.18
    * @libp2p/interface-internal bumped from ^3.1.3 to ^3.1.4
    * @libp2p/peer-collections bumped from ^7.0.18 to ^7.0.19
    * @libp2p/peer-id bumped from ^6.0.8 to ^6.0.9
    * @libp2p/ping bumped from ^3.1.3 to ^3.1.4
    * @libp2p/utils bumped from ^7.1.0 to ^7.2.0
  * devDependencies
    * @libp2p/logger bumped from ^6.2.6 to ^6.2.7
    * @libp2p/peer-store bumped from ^12.0.18 to ^12.0.19

## [16.2.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.3...kad-dht-v16.2.4) (2026-04-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.1.2 to ^3.1.3
    * @libp2p/peer-collections bumped from ^7.0.17 to ^7.0.18
    * @libp2p/ping bumped from ^3.1.2 to ^3.1.3
    * @libp2p/utils bumped from ^7.0.17 to ^7.1.0
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.17 to ^12.0.18

## [16.2.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.2...kad-dht-v16.2.3) (2026-04-20)


### Bug Fixes

* **kad-dht:** getClosestPeers timeout ([#3425](https://github.com/libp2p/js-libp2p/issues/3425)) ([fd68eec](https://github.com/libp2p/js-libp2p/commit/fd68eecf718a55e4241ecda3cfe757425c78da9a))

## [16.2.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.1...kad-dht-v16.2.2) (2026-04-16)


### Bug Fixes

* support Node.js type stripping by importing from .ts files ([#3448](https://github.com/libp2p/js-libp2p/issues/3448)) ([8623584](https://github.com/libp2p/js-libp2p/commit/86235842b7aaae7fe1a5fb33f19e1fe5e9c34e3b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.16 to ^5.1.17
    * @libp2p/interface bumped from ^3.2.1 to ^3.2.2
    * @libp2p/interface-internal bumped from ^3.1.1 to ^3.1.2
    * @libp2p/peer-collections bumped from ^7.0.16 to ^7.0.17
    * @libp2p/peer-id bumped from ^6.0.7 to ^6.0.8
    * @libp2p/ping bumped from ^3.1.1 to ^3.1.2
    * @libp2p/record bumped from ^4.0.11 to ^4.0.12
    * @libp2p/utils bumped from ^7.0.16 to ^7.0.17
  * devDependencies
    * @libp2p/logger bumped from ^6.2.5 to ^6.2.6
    * @libp2p/peer-store bumped from ^12.0.16 to ^12.0.17

## [16.2.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.2.0...kad-dht-v16.2.1) (2026-04-14)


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
    * @libp2p/peer-collections bumped from ^7.0.15 to ^7.0.16
    * @libp2p/peer-id bumped from ^6.0.6 to ^6.0.7
    * @libp2p/ping bumped from ^3.1.0 to ^3.1.1
    * @libp2p/record bumped from ^4.0.10 to ^4.0.11
    * @libp2p/utils bumped from ^7.0.15 to ^7.0.16
  * devDependencies
    * @libp2p/logger bumped from ^6.2.4 to ^6.2.5
    * @libp2p/peer-store bumped from ^12.0.15 to ^12.0.16

## [16.2.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.7...kad-dht-v16.2.0) (2026-04-08)


### Features

* add DialTarget type ([#3428](https://github.com/libp2p/js-libp2p/issues/3428)) ([2a3e547](https://github.com/libp2p/js-libp2p/commit/2a3e547380a62dffae31f7b5423dfcf1fc0c7433))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.14 to ^5.1.15
    * @libp2p/interface bumped from ^3.1.1 to ^3.2.0
    * @libp2p/interface-internal bumped from ^3.0.14 to ^3.1.0
    * @libp2p/peer-collections bumped from ^7.0.14 to ^7.0.15
    * @libp2p/peer-id bumped from ^6.0.5 to ^6.0.6
    * @libp2p/ping bumped from ^3.0.14 to ^3.1.0
    * @libp2p/utils bumped from ^7.0.14 to ^7.0.15
  * devDependencies
    * @libp2p/logger bumped from ^6.2.3 to ^6.2.4
    * @libp2p/peer-store bumped from ^12.0.14 to ^12.0.15

## [16.1.7](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.6...kad-dht-v16.1.7) (2026-03-27)


### Documentation

* repair broken links ([#3411](https://github.com/libp2p/js-libp2p/issues/3411)) ([dd251c5](https://github.com/libp2p/js-libp2p/commit/dd251c5e7986e920919ddcdad8fb6f75b4a9d889))


### Dependencies

* update protons to 8.x.x and protons-runtime to 6.x.x ([#3421](https://github.com/libp2p/js-libp2p/issues/3421)) ([1c3b617](https://github.com/libp2p/js-libp2p/commit/1c3b6177735c97ede56783560738eb54b4038e1a))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.13 to ^5.1.14
    * @libp2p/interface bumped from ^3.1.0 to ^3.1.1
    * @libp2p/interface-internal bumped from ^3.0.13 to ^3.0.14
    * @libp2p/peer-collections bumped from ^7.0.13 to ^7.0.14
    * @libp2p/peer-id bumped from ^6.0.4 to ^6.0.5
    * @libp2p/ping bumped from ^3.0.13 to ^3.0.14
    * @libp2p/record bumped from ^4.0.9 to ^4.0.10
    * @libp2p/utils bumped from ^7.0.13 to ^7.0.14
  * devDependencies
    * @libp2p/logger bumped from ^6.2.2 to ^6.2.3
    * @libp2p/peer-store bumped from ^12.0.13 to ^12.0.14

## [16.1.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.5...kad-dht-v16.1.6) (2026-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.12 to ^3.0.13
    * @libp2p/peer-collections bumped from ^7.0.12 to ^7.0.13
    * @libp2p/ping bumped from ^3.0.12 to ^3.0.13
    * @libp2p/utils bumped from ^7.0.12 to ^7.0.13
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.12 to ^12.0.13

## [16.1.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.4...kad-dht-v16.1.5) (2026-03-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.11 to ^3.0.12
    * @libp2p/peer-collections bumped from ^7.0.11 to ^7.0.12
    * @libp2p/ping bumped from ^3.0.11 to ^3.0.12
    * @libp2p/utils bumped from ^7.0.11 to ^7.0.12
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.11 to ^12.0.12

## [16.1.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.3...kad-dht-v16.1.4) (2026-02-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.10 to ^3.0.11
    * @libp2p/peer-collections bumped from ^7.0.10 to ^7.0.11
    * @libp2p/ping bumped from ^3.0.10 to ^3.0.11
    * @libp2p/utils bumped from ^7.0.10 to ^7.0.11
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.10 to ^12.0.11

## [16.1.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.2...kad-dht-v16.1.3) (2026-01-16)


### Bug Fixes

* use unknown promise type ([#3369](https://github.com/libp2p/js-libp2p/issues/3369)) ([d3291de](https://github.com/libp2p/js-libp2p/commit/d3291de10073c32073a80724b28fafe08751a31a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.9 to ^3.0.10
    * @libp2p/peer-collections bumped from ^7.0.9 to ^7.0.10
    * @libp2p/ping bumped from ^3.0.9 to ^3.0.10
    * @libp2p/record bumped from ^4.0.8 to ^4.0.9
    * @libp2p/utils bumped from ^7.0.9 to ^7.0.10
  * devDependencies
    * @libp2p/peer-store bumped from ^12.0.9 to ^12.0.10

## [16.1.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.1...kad-dht-v16.1.2) (2025-11-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.8 to ^3.0.9
    * @libp2p/peer-collections bumped from ^7.0.8 to ^7.0.9
    * @libp2p/ping bumped from ^3.0.8 to ^3.0.9
    * @libp2p/utils bumped from ^7.0.8 to ^7.0.9
  * devDependencies
    * @libp2p/logger bumped from ^6.2.1 to ^6.2.2
    * @libp2p/peer-store bumped from ^12.0.8 to ^12.0.9

## [16.1.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.1.0...kad-dht-v16.1.1) (2025-11-13)


### Dependencies

* bump @types/sinon from 17.0.4 to 20.0.0 ([#3349](https://github.com/libp2p/js-libp2p/issues/3349)) ([10d54c1](https://github.com/libp2p/js-libp2p/commit/10d54c1ef36d22a4c7cd1585eacab9e6fcb9fdc7))
* bump delay from 6.0.0 to 7.0.0 ([#3345](https://github.com/libp2p/js-libp2p/issues/3345)) ([ea43a57](https://github.com/libp2p/js-libp2p/commit/ea43a57180dc63178602782e7589fca48b40e3a3))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.7 to ^3.0.8
    * @libp2p/peer-collections bumped from ^7.0.7 to ^7.0.8
    * @libp2p/ping bumped from ^3.0.7 to ^3.0.8
    * @libp2p/utils bumped from ^7.0.7 to ^7.0.8
  * devDependencies
    * @libp2p/logger bumped from ^6.2.0 to ^6.2.1
    * @libp2p/peer-store bumped from ^12.0.7 to ^12.0.8

## [16.1.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.6...kad-dht-v16.1.0) (2025-10-29)


### Features

* add routing field to providers ([#3340](https://github.com/libp2p/js-libp2p/issues/3340)) ([d1ff510](https://github.com/libp2p/js-libp2p/commit/d1ff510bbe5b752e927a26995040d9439cbca2f9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.12 to ^5.1.13
    * @libp2p/interface bumped from ^3.0.2 to ^3.1.0
    * @libp2p/interface-internal bumped from ^3.0.6 to ^3.0.7
    * @libp2p/peer-collections bumped from ^7.0.6 to ^7.0.7
    * @libp2p/peer-id bumped from ^6.0.3 to ^6.0.4
    * @libp2p/ping bumped from ^3.0.6 to ^3.0.7
    * @libp2p/utils bumped from ^7.0.6 to ^7.0.7
  * devDependencies
    * @libp2p/logger bumped from ^6.1.0 to ^6.2.0
    * @libp2p/peer-store bumped from ^12.0.6 to ^12.0.7

## [16.0.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.5...kad-dht-v16.0.6) (2025-10-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.5 to ^3.0.6
    * @libp2p/peer-collections bumped from ^7.0.5 to ^7.0.6
    * @libp2p/ping bumped from ^3.0.5 to ^3.0.6
    * @libp2p/utils bumped from ^7.0.5 to ^7.0.6
  * devDependencies
    * @libp2p/logger bumped from ^6.0.5 to ^6.1.0
    * @libp2p/peer-store bumped from ^12.0.5 to ^12.0.6

## [16.0.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.4...kad-dht-v16.0.5) (2025-10-03)


### Dependencies

* update datastore ([#3326](https://github.com/libp2p/js-libp2p/issues/3326)) ([a0f9da2](https://github.com/libp2p/js-libp2p/commit/a0f9da212fcc8ac8d21da835e87c9225ae138fdd))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.4 to ^3.0.5
    * @libp2p/peer-collections bumped from ^7.0.4 to ^7.0.5
    * @libp2p/ping bumped from ^3.0.4 to ^3.0.5
    * @libp2p/utils bumped from ^7.0.4 to ^7.0.5
  * devDependencies
    * @libp2p/logger bumped from ^6.0.4 to ^6.0.5
    * @libp2p/peer-store bumped from ^12.0.4 to ^12.0.5

## [16.0.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.3...kad-dht-v16.0.4) (2025-10-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.11 to ^5.1.12
    * @libp2p/interface bumped from ^3.0.1 to ^3.0.2
    * @libp2p/interface-internal bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-collections bumped from ^7.0.3 to ^7.0.4
    * @libp2p/peer-id bumped from ^6.0.2 to ^6.0.3
    * @libp2p/ping bumped from ^3.0.3 to ^3.0.4
    * @libp2p/utils bumped from ^7.0.3 to ^7.0.4
  * devDependencies
    * @libp2p/logger bumped from ^6.0.3 to ^6.0.4
    * @libp2p/peer-store bumped from ^12.0.3 to ^12.0.4

## [16.0.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.2...kad-dht-v16.0.3) (2025-10-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.10 to ^5.1.11
    * @libp2p/interface bumped from ^3.0.0 to ^3.0.1
    * @libp2p/interface-internal bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-collections bumped from ^7.0.2 to ^7.0.3
    * @libp2p/peer-id bumped from ^6.0.1 to ^6.0.2
    * @libp2p/ping bumped from ^3.0.2 to ^3.0.3
    * @libp2p/utils bumped from ^7.0.2 to ^7.0.3
  * devDependencies
    * @libp2p/logger bumped from ^6.0.2 to ^6.0.3
    * @libp2p/peer-store bumped from ^12.0.2 to ^12.0.3

## [16.0.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.1...kad-dht-v16.0.2) (2025-09-27)


### Bug Fixes

* update error logs to use %e token ([#3261](https://github.com/libp2p/js-libp2p/issues/3261)) ([e10c5c0](https://github.com/libp2p/js-libp2p/commit/e10c5c0c51876ab83da51d558ee4789fc3c38a49))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-collections bumped from ^7.0.1 to ^7.0.2
    * @libp2p/ping bumped from ^3.0.1 to ^3.0.2
    * @libp2p/utils bumped from ^7.0.1 to ^7.0.2
  * devDependencies
    * @libp2p/logger bumped from ^6.0.1 to ^6.0.2
    * @libp2p/peer-store bumped from ^12.0.1 to ^12.0.2

## [16.0.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v16.0.0...kad-dht-v16.0.1) (2025-09-24)


### Dependencies

* update p-event, p-wait-for and noble deps ([#3302](https://github.com/libp2p/js-libp2p/issues/3302)) ([55bbd8c](https://github.com/libp2p/js-libp2p/commit/55bbd8cde12fe1c05e8d264e6e2406ca9fe2f044))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.9 to ^5.1.10
    * @libp2p/interface-internal bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-collections bumped from ^7.0.0 to ^7.0.1
    * @libp2p/peer-id bumped from ^6.0.0 to ^6.0.1
    * @libp2p/ping bumped from ^3.0.0 to ^3.0.1
    * @libp2p/utils bumped from ^7.0.0 to ^7.0.1
  * devDependencies
    * @libp2p/logger bumped from ^6.0.0 to ^6.0.1
    * @libp2p/peer-store bumped from ^12.0.0 to ^12.0.1

## [16.0.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.11...kad-dht-v16.0.0) (2025-09-23)


### ⚠ BREAKING CHANGES

* requires @mulitformats/multiaddr 13.x.x or later
* - Stream handlers accept `stream, connection`, not `{ stream, connection }`

### Features

* streams as EventTargets ([#3218](https://github.com/libp2p/js-libp2p/issues/3218)) ([0f68898](https://github.com/libp2p/js-libp2p/commit/0f68898e6503975aae6f2bb6ba36aff65dabdfe8)), closes [#3226](https://github.com/libp2p/js-libp2p/issues/3226)


### Bug Fixes

* update project ([db9f40c](https://github.com/libp2p/js-libp2p/commit/db9f40c4fc4c230444d0f3ca79b65a0053bc35f7))


### Documentation

* update kad-dht api docs link ([#3195](https://github.com/libp2p/js-libp2p/issues/3195)) ([0f07e3d](https://github.com/libp2p/js-libp2p/commit/0f07e3df5fab90558c816ae2e0051fbfc3aa6cf6))


### Dependencies

* update @multiformats/multiaddr to 13.x.x ([#3268](https://github.com/libp2p/js-libp2p/issues/3268)) ([b8ecade](https://github.com/libp2p/js-libp2p/commit/b8ecade2a725d38d11dd8df888c5abb22e14f26b))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.8 to ^5.1.9
    * @libp2p/interface bumped from ^2.11.0 to ^3.0.0
    * @libp2p/interface-internal bumped from ^2.3.19 to ^3.0.0
    * @libp2p/peer-collections bumped from ^6.0.35 to ^7.0.0
    * @libp2p/peer-id bumped from ^5.1.9 to ^6.0.0
    * @libp2p/ping bumped from ^2.0.37 to ^3.0.0
    * @libp2p/record bumped from ^4.0.7 to ^4.0.8
    * @libp2p/utils bumped from ^6.7.2 to ^7.0.0
  * devDependencies
    * @libp2p/logger bumped from ^5.2.0 to ^6.0.0
    * @libp2p/peer-store bumped from ^11.2.7 to ^12.0.0

## [15.1.11](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.10...kad-dht-v15.1.11) (2025-08-19)


### Bug Fixes

* avoid wasteful reprovides outside threshold ([#3238](https://github.com/libp2p/js-libp2p/issues/3238)) ([aa770ab](https://github.com/libp2p/js-libp2p/commit/aa770ab81b6ca2a86cc2d6df12a3176a292455bf))
* silence max listeners warning for dht routing table ([#3233](https://github.com/libp2p/js-libp2p/issues/3233)) ([cf9aab5](https://github.com/libp2p/js-libp2p/commit/cf9aab5c841ec08bc023b9f49083c95ad78a7a07))
* use failure event instead of error ([#3219](https://github.com/libp2p/js-libp2p/issues/3219)) ([4420fad](https://github.com/libp2p/js-libp2p/commit/4420fad686921f887854e1b37ecd01f65b276e0d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.7 to ^5.1.8
    * @libp2p/interface bumped from ^2.10.5 to ^2.11.0
    * @libp2p/interface-internal bumped from ^2.3.18 to ^2.3.19
    * @libp2p/peer-collections bumped from ^6.0.34 to ^6.0.35
    * @libp2p/peer-id bumped from ^5.1.8 to ^5.1.9
    * @libp2p/ping bumped from ^2.0.36 to ^2.0.37
    * @libp2p/utils bumped from ^6.7.1 to ^6.7.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.16 to ^6.5.0
    * @libp2p/logger bumped from ^5.1.21 to ^5.2.0
    * @libp2p/peer-store bumped from ^11.2.6 to ^11.2.7

## [15.1.10](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.9...kad-dht-v15.1.10) (2025-07-08)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.15 to ^6.4.16

## [15.1.9](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.8...kad-dht-v15.1.9) (2025-07-07)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.14 to ^6.4.15

## [15.1.8](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.7...kad-dht-v15.1.8) (2025-07-03)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.13 to ^6.4.14

## [15.1.7](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.6...kad-dht-v15.1.7) (2025-06-25)


### Bug Fixes

* remove signal event listener used during query ([#3202](https://github.com/libp2p/js-libp2p/issues/3202)) ([2d6079b](https://github.com/libp2p/js-libp2p/commit/2d6079bc16d591806877fa6efbced0fecca352d2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.6 to ^5.1.7
    * @libp2p/interface bumped from ^2.10.4 to ^2.10.5
    * @libp2p/interface-internal bumped from ^2.3.17 to ^2.3.18
    * @libp2p/peer-collections bumped from ^6.0.33 to ^6.0.34
    * @libp2p/peer-id bumped from ^5.1.7 to ^5.1.8
    * @libp2p/ping bumped from ^2.0.35 to ^2.0.36
    * @libp2p/utils bumped from ^6.7.0 to ^6.7.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.12 to ^6.4.13
    * @libp2p/logger bumped from ^5.1.20 to ^5.1.21
    * @libp2p/peer-store bumped from ^11.2.5 to ^11.2.6

## [15.1.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.5...kad-dht-v15.1.6) (2025-06-18)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.11 to ^6.4.12

## [15.1.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.4...kad-dht-v15.1.5) (2025-06-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.3.16 to ^2.3.17
    * @libp2p/peer-collections bumped from ^6.0.32 to ^6.0.33
    * @libp2p/ping bumped from ^2.0.34 to ^2.0.35
    * @libp2p/utils bumped from ^6.6.7 to ^6.7.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.10 to ^6.4.11
    * @libp2p/peer-store bumped from ^11.2.4 to ^11.2.5

## [15.1.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.3...kad-dht-v15.1.4) (2025-06-16)


### Bug Fixes

* return closest known peers, even if they are not closer ([#3182](https://github.com/libp2p/js-libp2p/issues/3182)) ([ae595d8](https://github.com/libp2p/js-libp2p/commit/ae595d8db4456e57064876f7646ad3d2610177c2))
* update multiaddr ([#3184](https://github.com/libp2p/js-libp2p/issues/3184)) ([6c42ea6](https://github.com/libp2p/js-libp2p/commit/6c42ea64a6e22028a87ecb3422e418e99ff09279))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.5 to ^5.1.6
    * @libp2p/interface bumped from ^2.10.3 to ^2.10.4
    * @libp2p/interface-internal bumped from ^2.3.15 to ^2.3.16
    * @libp2p/peer-collections bumped from ^6.0.31 to ^6.0.32
    * @libp2p/peer-id bumped from ^5.1.6 to ^5.1.7
    * @libp2p/ping bumped from ^2.0.33 to ^2.0.34
    * @libp2p/utils bumped from ^6.6.6 to ^6.6.7
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.9 to ^6.4.10
    * @libp2p/logger bumped from ^5.1.19 to ^5.1.20
    * @libp2p/peer-store bumped from ^11.2.3 to ^11.2.4

## [15.1.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.2...kad-dht-v15.1.3) (2025-06-03)


### Bug Fixes

* abort async operations ([#3152](https://github.com/libp2p/js-libp2p/issues/3152)) ([8efb065](https://github.com/libp2p/js-libp2p/commit/8efb065d216fc587605a01d0b2ff93259c7ff723))
* add kad-dht to capabilities ([#3156](https://github.com/libp2p/js-libp2p/issues/3156)) ([b32bc84](https://github.com/libp2p/js-libp2p/commit/b32bc8406e92de89fb4f6be12e32f32fa7f3e7c5))
* add time out to incoming KAD streams ([#3167](https://github.com/libp2p/js-libp2p/issues/3167)) ([6a3ae02](https://github.com/libp2p/js-libp2p/commit/6a3ae02f57079bc40181054447586a285c699c48))
* deduplicate typed event target ([#3170](https://github.com/libp2p/js-libp2p/issues/3170)) ([cc7b34c](https://github.com/libp2p/js-libp2p/commit/cc7b34c0fe3ac5745fd082ae0198b8742371a412))
* empty routing table on stop ([#3166](https://github.com/libp2p/js-libp2p/issues/3166)) ([57dbdaa](https://github.com/libp2p/js-libp2p/commit/57dbdaa762f62d7bcf2e13f338519395fdf65fef))
* remove provider lock ([#3169](https://github.com/libp2p/js-libp2p/issues/3169)) ([8499ef4](https://github.com/libp2p/js-libp2p/commit/8499ef400755c6f3dc94f65e5a94d657628b1b1b))


### Documentation

* update typedoc config ([#3146](https://github.com/libp2p/js-libp2p/issues/3146)) ([14dbebe](https://github.com/libp2p/js-libp2p/commit/14dbebea8bd17addadac730afec0fa3b1cc6334a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.4 to ^5.1.5
    * @libp2p/interface bumped from ^2.10.2 to ^2.10.3
    * @libp2p/interface-internal bumped from ^2.3.14 to ^2.3.15
    * @libp2p/peer-collections bumped from ^6.0.30 to ^6.0.31
    * @libp2p/peer-id bumped from ^5.1.5 to ^5.1.6
    * @libp2p/ping bumped from ^2.0.32 to ^2.0.33
    * @libp2p/record bumped from ^4.0.6 to ^4.0.7
    * @libp2p/utils bumped from ^6.6.5 to ^6.6.6
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.8 to ^6.4.9
    * @libp2p/logger bumped from ^5.1.18 to ^5.1.19
    * @libp2p/peer-store bumped from ^11.2.2 to ^11.2.3

## [15.1.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.1...kad-dht-v15.1.2) (2025-05-22)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.3 to ^5.1.4
    * @libp2p/interface bumped from ^2.10.1 to ^2.10.2
    * @libp2p/interface-internal bumped from ^2.3.13 to ^2.3.14
    * @libp2p/peer-collections bumped from ^6.0.29 to ^6.0.30
    * @libp2p/peer-id bumped from ^5.1.4 to ^5.1.5
    * @libp2p/ping bumped from ^2.0.31 to ^2.0.32
    * @libp2p/utils bumped from ^6.6.4 to ^6.6.5
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.7 to ^6.4.8
    * @libp2p/logger bumped from ^5.1.17 to ^5.1.18
    * @libp2p/peer-store bumped from ^11.2.1 to ^11.2.2

## [15.1.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.1.0...kad-dht-v15.1.1) (2025-05-20)


### Dependencies

* bump sinon from 19.0.5 to 20.0.0 ([#3112](https://github.com/libp2p/js-libp2p/issues/3112)) ([d1ce677](https://github.com/libp2p/js-libp2p/commit/d1ce6774d8f7c338f15a05f80d09e361d21e7586))
* update aegir, fix all linting issues ([#3110](https://github.com/libp2p/js-libp2p/issues/3110)) ([510b033](https://github.com/libp2p/js-libp2p/commit/510b033f6b15358c7fae21486c3b09e730aa26cd))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.2 to ^5.1.3
    * @libp2p/interface bumped from ^2.10.0 to ^2.10.1
    * @libp2p/interface-internal bumped from ^2.3.12 to ^2.3.13
    * @libp2p/peer-collections bumped from ^6.0.28 to ^6.0.29
    * @libp2p/peer-id bumped from ^5.1.3 to ^5.1.4
    * @libp2p/ping bumped from ^2.0.30 to ^2.0.31
    * @libp2p/record bumped from ^4.0.5 to ^4.0.6
    * @libp2p/utils bumped from ^6.6.3 to ^6.6.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.6 to ^6.4.7
    * @libp2p/logger bumped from ^5.1.16 to ^5.1.17
    * @libp2p/peer-store bumped from ^11.2.0 to ^11.2.1

## [15.1.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.0.2...kad-dht-v15.1.0) (2025-05-19)


### Features

* add path index to events ([#3102](https://github.com/libp2p/js-libp2p/issues/3102)) ([185b23e](https://github.com/libp2p/js-libp2p/commit/185b23eac36303ff02ea475a0ec2c0be0774e6a0))


### Bug Fixes

* ensure greater spec compliance ([#3105](https://github.com/libp2p/js-libp2p/issues/3105)) ([3577af8](https://github.com/libp2p/js-libp2p/commit/3577af88ad169cfacfd3c94428fbe4cb828f21a2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.1 to ^5.1.2
    * @libp2p/interface bumped from ^2.9.0 to ^2.10.0
    * @libp2p/interface-internal bumped from ^2.3.11 to ^2.3.12
    * @libp2p/peer-collections bumped from ^6.0.27 to ^6.0.28
    * @libp2p/peer-id bumped from ^5.1.2 to ^5.1.3
    * @libp2p/ping bumped from ^2.0.29 to ^2.0.30
    * @libp2p/utils bumped from ^6.6.2 to ^6.6.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.5 to ^6.4.6
    * @libp2p/logger bumped from ^5.1.15 to ^5.1.16
    * @libp2p/peer-store bumped from ^11.1.4 to ^11.2.0

## [15.0.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.0.1...kad-dht-v15.0.2) (2025-04-17)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.4 to ^6.4.5

## [15.0.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v15.0.0...kad-dht-v15.0.1) (2025-04-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.1.0 to ^5.1.1
    * @libp2p/interface bumped from ^2.8.0 to ^2.9.0
    * @libp2p/interface-internal bumped from ^2.3.10 to ^2.3.11
    * @libp2p/peer-collections bumped from ^6.0.26 to ^6.0.27
    * @libp2p/peer-id bumped from ^5.1.1 to ^5.1.2
    * @libp2p/ping bumped from ^2.0.28 to ^2.0.29
    * @libp2p/utils bumped from ^6.6.1 to ^6.6.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.3 to ^6.4.4
    * @libp2p/logger bumped from ^5.1.14 to ^5.1.15
    * @libp2p/peer-store bumped from ^11.1.3 to ^11.1.4

## [15.0.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.15...kad-dht-v15.0.0) (2025-04-09)


### ⚠ BREAKING CHANGES

* `@libp2p/kad-dht` now depends on `@libp2p/ping` - please configure this in your service map

### Bug Fixes

* update stream deps ([#3055](https://github.com/libp2p/js-libp2p/issues/3055)) ([b2124c2](https://github.com/libp2p/js-libp2p/commit/b2124c2db02d7870b958f294da42ec79084818a3))
* use libp2p ping instad of kad ping ([#3074](https://github.com/libp2p/js-libp2p/issues/3074)) ([4f37aff](https://github.com/libp2p/js-libp2p/commit/4f37aff532282db1b9a544161e3becc4533ae402))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.15 to ^5.1.0
    * @libp2p/interface bumped from ^2.7.0 to ^2.8.0
    * @libp2p/interface-internal bumped from ^2.3.9 to ^2.3.10
    * @libp2p/peer-collections bumped from ^6.0.25 to ^6.0.26
    * @libp2p/peer-id bumped from ^5.1.0 to ^5.1.1
    * @libp2p/ping bumped from ^2.0.27 to ^2.0.28
    * @libp2p/utils bumped from ^6.6.0 to ^6.6.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.2 to ^6.4.3
    * @libp2p/logger bumped from ^5.1.13 to ^5.1.14
    * @libp2p/peer-store bumped from ^11.1.2 to ^11.1.3

## [14.2.15](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.14...kad-dht-v14.2.15) (2025-03-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.3.8 to ^2.3.9
    * @libp2p/peer-collections bumped from ^6.0.24 to ^6.0.25
    * @libp2p/utils bumped from ^6.5.8 to ^6.6.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.1 to ^6.4.2
    * @libp2p/peer-store bumped from ^11.1.1 to ^11.1.2

## [14.2.14](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.13...kad-dht-v14.2.14) (2025-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.3.7 to ^2.3.8
    * @libp2p/peer-collections bumped from ^6.0.23 to ^6.0.24
    * @libp2p/peer-id bumped from ^5.0.16 to ^5.1.0
    * @libp2p/utils bumped from ^6.5.7 to ^6.5.8
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.4.0 to ^6.4.1
    * @libp2p/logger bumped from ^5.1.12 to ^5.1.13
    * @libp2p/peer-store bumped from ^11.1.0 to ^11.1.1

## [14.2.13](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.12...kad-dht-v14.2.13) (2025-03-03)


### Bug Fixes

* decrease default routing table size ([#3023](https://github.com/libp2p/js-libp2p/issues/3023)) ([48cd9b6](https://github.com/libp2p/js-libp2p/commit/48cd9b6529d78a6a5797c40332015d15c242128a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.14 to ^5.0.15
    * @libp2p/interface bumped from ^2.6.1 to ^2.7.0
    * @libp2p/interface-internal bumped from ^2.3.6 to ^2.3.7
    * @libp2p/peer-collections bumped from ^6.0.22 to ^6.0.23
    * @libp2p/peer-id bumped from ^5.0.15 to ^5.0.16
    * @libp2p/utils bumped from ^6.5.6 to ^6.5.7
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.7 to ^6.4.0
    * @libp2p/logger bumped from ^5.1.11 to ^5.1.12
    * @libp2p/peer-store bumped from ^11.0.22 to ^11.1.0

## [14.2.12](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.11...kad-dht-v14.2.12) (2025-03-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.13 to ^5.0.14
    * @libp2p/interface-internal bumped from ^2.3.5 to ^2.3.6
    * @libp2p/peer-collections bumped from ^6.0.21 to ^6.0.22
    * @libp2p/peer-id bumped from ^5.0.14 to ^5.0.15
    * @libp2p/utils bumped from ^6.5.5 to ^6.5.6
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.6 to ^6.3.7
    * @libp2p/logger bumped from ^5.1.10 to ^5.1.11
    * @libp2p/peer-store bumped from ^11.0.21 to ^11.0.22

## [14.2.11](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.10...kad-dht-v14.2.11) (2025-02-26)


### Bug Fixes

* improve kad distance list performance ([#3009](https://github.com/libp2p/js-libp2p/issues/3009)) ([4939ef7](https://github.com/libp2p/js-libp2p/commit/4939ef7aeda77ee506d38fef548344e5bdd73d52))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.5 to ^6.3.6

## [14.2.10](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.9...kad-dht-v14.2.10) (2025-02-25)


### Documentation

* add spellcheck to gh actions ([#2994](https://github.com/libp2p/js-libp2p/issues/2994)) ([5b084e9](https://github.com/libp2p/js-libp2p/commit/5b084e9682a572e82f7907714d7807b3b9856326))
* update spell check ([#2999](https://github.com/libp2p/js-libp2p/issues/2999)) ([6f8cfea](https://github.com/libp2p/js-libp2p/commit/6f8cfeafb2f6ddc231a85ca369fb33cf759940f7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.12 to ^5.0.13
    * @libp2p/interface bumped from ^2.6.0 to ^2.6.1
    * @libp2p/interface-internal bumped from ^2.3.4 to ^2.3.5
    * @libp2p/peer-collections bumped from ^6.0.20 to ^6.0.21
    * @libp2p/peer-id bumped from ^5.0.13 to ^5.0.14
    * @libp2p/record bumped from ^4.0.4 to ^4.0.5
    * @libp2p/utils bumped from ^6.5.4 to ^6.5.5
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.4 to ^6.3.5
    * @libp2p/logger bumped from ^5.1.9 to ^5.1.10
    * @libp2p/peer-store bumped from ^11.0.20 to ^11.0.21

## [14.2.9](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.8...kad-dht-v14.2.9) (2025-02-21)


### Bug Fixes

* update race-signal ([#2986](https://github.com/libp2p/js-libp2p/issues/2986)) ([2a3cec9](https://github.com/libp2p/js-libp2p/commit/2a3cec9220f1250b7558635c4cb37d61f745645d)), closes [#2702](https://github.com/libp2p/js-libp2p/issues/2702)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.3.3 to ^2.3.4
    * @libp2p/peer-collections bumped from ^6.0.19 to ^6.0.20
    * @libp2p/utils bumped from ^6.5.3 to ^6.5.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.3 to ^6.3.4
    * @libp2p/peer-store bumped from ^11.0.19 to ^11.0.20

## [14.2.8](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.7...kad-dht-v14.2.8) (2025-02-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.3.2 to ^2.3.3
    * @libp2p/peer-collections bumped from ^6.0.18 to ^6.0.19
    * @libp2p/utils bumped from ^6.5.2 to ^6.5.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.2 to ^6.3.3
    * @libp2p/peer-store bumped from ^11.0.18 to ^11.0.19

## [14.2.7](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.6...kad-dht-v14.2.7) (2025-02-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.11 to ^5.0.12
    * @libp2p/interface bumped from ^2.5.0 to ^2.6.0
    * @libp2p/interface-internal bumped from ^2.3.1 to ^2.3.2
    * @libp2p/peer-collections bumped from ^6.0.17 to ^6.0.18
    * @libp2p/peer-id bumped from ^5.0.12 to ^5.0.13
    * @libp2p/utils bumped from ^6.5.1 to ^6.5.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.1 to ^6.3.2
    * @libp2p/logger bumped from ^5.1.8 to ^5.1.9
    * @libp2p/peer-store bumped from ^11.0.17 to ^11.0.18

## [14.2.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.5...kad-dht-v14.2.6) (2025-02-18)


### Dependencies

* bump it-length-prefixed from 9.1.1 to 10.0.1 ([#2962](https://github.com/libp2p/js-libp2p/issues/2962)) ([1fc0e26](https://github.com/libp2p/js-libp2p/commit/1fc0e26620d2fd9d752179ab4f6dcc7b6ed5ee5c))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.3.0 to ^2.3.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.3.0 to ^6.3.1

## [14.2.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.4...kad-dht-v14.2.5) (2025-02-13)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.7 to ^6.3.0

## [14.2.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.3...kad-dht-v14.2.4) (2025-02-10)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.6 to ^6.2.7

## [14.2.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.2...kad-dht-v14.2.3) (2025-02-10)


### Bug Fixes

* import types from interface module ([#2946](https://github.com/libp2p/js-libp2p/issues/2946)) ([d5b399e](https://github.com/libp2p/js-libp2p/commit/d5b399e3098e8dc20e33138d9b2cd5bcd844f700))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.10 to ^5.0.11
    * @libp2p/interface bumped from ^2.4.1 to ^2.5.0
    * @libp2p/interface-internal bumped from ^2.2.4 to ^2.3.0
    * @libp2p/peer-collections bumped from ^6.0.16 to ^6.0.17
    * @libp2p/peer-id bumped from ^5.0.11 to ^5.0.12
    * @libp2p/utils bumped from ^6.5.0 to ^6.5.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.5 to ^6.2.6
    * @libp2p/logger bumped from ^5.1.7 to ^5.1.8
    * @libp2p/peer-store bumped from ^11.0.16 to ^11.0.17

## [14.2.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.1...kad-dht-v14.2.2) (2025-02-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.2.3 to ^2.2.4
    * @libp2p/peer-collections bumped from ^6.0.15 to ^6.0.16
    * @libp2p/utils bumped from ^6.4.0 to ^6.5.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.4 to ^6.2.5
    * @libp2p/peer-store bumped from ^11.0.15 to ^11.0.16

## [14.2.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.2.0...kad-dht-v14.2.1) (2025-02-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.9 to ^5.0.10
    * @libp2p/interface bumped from ^2.4.0 to ^2.4.1
    * @libp2p/interface-internal bumped from ^2.2.2 to ^2.2.3
    * @libp2p/peer-collections bumped from ^6.0.14 to ^6.0.15
    * @libp2p/peer-id bumped from ^5.0.10 to ^5.0.11
    * @libp2p/utils bumped from ^6.3.1 to ^6.4.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.3 to ^6.2.4
    * @libp2p/logger bumped from ^5.1.6 to ^5.1.7
    * @libp2p/peer-store bumped from ^11.0.14 to ^11.0.15

## [14.2.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.6...kad-dht-v14.2.0) (2025-01-07)


### Features

* add traceFunction call to metrics ([#2898](https://github.com/libp2p/js-libp2p/issues/2898)) ([20d9ba7](https://github.com/libp2p/js-libp2p/commit/20d9ba73e2fc76e42327458b2a1e29d1ba162bba))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.8 to ^5.0.9
    * @libp2p/interface bumped from ^2.3.0 to ^2.4.0
    * @libp2p/interface-internal bumped from ^2.2.1 to ^2.2.2
    * @libp2p/peer-collections bumped from ^6.0.13 to ^6.0.14
    * @libp2p/peer-id bumped from ^5.0.9 to ^5.0.10
    * @libp2p/utils bumped from ^6.3.0 to ^6.3.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.2 to ^6.2.3
    * @libp2p/logger bumped from ^5.1.5 to ^5.1.6
    * @libp2p/peer-store bumped from ^11.0.13 to ^11.0.14

## [14.1.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.5...kad-dht-v14.1.6) (2024-12-12)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.1 to ^6.2.2

## [14.1.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.4...kad-dht-v14.1.5) (2024-12-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.2.0 to ^2.2.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.2.0 to ^6.2.1

## [14.1.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.3...kad-dht-v14.1.4) (2024-12-09)


### Bug Fixes

* do not add peers to routing table during RPC handling ([#2866](https://github.com/libp2p/js-libp2p/issues/2866)) ([99f5f27](https://github.com/libp2p/js-libp2p/commit/99f5f270b9e7b69e4ef543c1ff1c019815af58cb))
* include DHT client in FIND_NODE response if exact match ([#2835](https://github.com/libp2p/js-libp2p/issues/2835)) ([98f3c77](https://github.com/libp2p/js-libp2p/commit/98f3c773dce0deea7abf15c77fad5d2bb83b507e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.7 to ^5.0.8
    * @libp2p/interface bumped from ^2.2.1 to ^2.3.0
    * @libp2p/interface-internal bumped from ^2.1.1 to ^2.2.0
    * @libp2p/peer-collections bumped from ^6.0.12 to ^6.0.13
    * @libp2p/peer-id bumped from ^5.0.8 to ^5.0.9
    * @libp2p/utils bumped from ^6.2.1 to ^6.3.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.11 to ^6.2.0
    * @libp2p/logger bumped from ^5.1.4 to ^5.1.5
    * @libp2p/peer-store bumped from ^11.0.12 to ^11.0.13

## [14.1.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.2...kad-dht-v14.1.3) (2024-11-19)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.10 to ^6.1.11

## [14.1.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.1...kad-dht-v14.1.2) (2024-11-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.6 to ^5.0.7
    * @libp2p/interface bumped from ^2.2.0 to ^2.2.1
    * @libp2p/interface-internal bumped from ^2.1.0 to ^2.1.1
    * @libp2p/peer-collections bumped from ^6.0.11 to ^6.0.12
    * @libp2p/peer-id bumped from ^5.0.7 to ^5.0.8
    * @libp2p/utils bumped from ^6.2.0 to ^6.2.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.9 to ^6.1.10
    * @libp2p/logger bumped from ^5.1.3 to ^5.1.4
    * @libp2p/peer-store bumped from ^11.0.11 to ^11.0.12

## [14.1.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.1.0...kad-dht-v14.1.1) (2024-11-16)


### Bug Fixes

* increase providers validity to 48 hours ([#2801](https://github.com/libp2p/js-libp2p/issues/2801)) ([4329553](https://github.com/libp2p/js-libp2p/commit/43295539045639fe003e762dede1ec1a5aa60c77))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.0.10 to ^2.1.0
    * @libp2p/peer-collections bumped from ^6.0.10 to ^6.0.11
    * @libp2p/utils bumped from ^6.1.3 to ^6.2.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.8 to ^6.1.9
    * @libp2p/peer-store bumped from ^11.0.10 to ^11.0.11

## [14.1.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.0.2...kad-dht-v14.1.0) (2024-10-28)


### Features

* add reprovide ([#2785](https://github.com/libp2p/js-libp2p/issues/2785)) ([52b3b1a](https://github.com/libp2p/js-libp2p/commit/52b3b1a16e56f73de9a75e7f62d5c3b367d757d9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.5 to ^5.0.6
    * @libp2p/interface bumped from ^2.1.3 to ^2.2.0
    * @libp2p/interface-internal bumped from ^2.0.9 to ^2.0.10
    * @libp2p/peer-collections bumped from ^6.0.9 to ^6.0.10
    * @libp2p/peer-id bumped from ^5.0.6 to ^5.0.7
    * @libp2p/utils bumped from ^6.1.2 to ^6.1.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.7 to ^6.1.8
    * @libp2p/logger bumped from ^5.1.2 to ^5.1.3
    * @libp2p/peer-store bumped from ^11.0.9 to ^11.0.10

## [14.0.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.0.1...kad-dht-v14.0.2) (2024-10-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.0.8 to ^2.0.9
    * @libp2p/peer-collections bumped from ^6.0.8 to ^6.0.9
    * @libp2p/peer-id bumped from ^5.0.5 to ^5.0.6
    * @libp2p/utils bumped from ^6.1.1 to ^6.1.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.6 to ^6.1.7
    * @libp2p/logger bumped from ^5.1.1 to ^5.1.2
    * @libp2p/peer-store bumped from ^11.0.8 to ^11.0.9

## [14.0.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v14.0.0...kad-dht-v14.0.1) (2024-10-09)


### Bug Fixes

* use keep-alive as a tag prefix ([#2757](https://github.com/libp2p/js-libp2p/issues/2757)) ([29b47ad](https://github.com/libp2p/js-libp2p/commit/29b47adb47b48e9a2b01580bd0d50dc7c2be8fd6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.4 to ^5.0.5
    * @libp2p/interface bumped from ^2.1.2 to ^2.1.3
    * @libp2p/interface-internal bumped from ^2.0.7 to ^2.0.8
    * @libp2p/peer-collections bumped from ^6.0.7 to ^6.0.8
    * @libp2p/peer-id bumped from ^5.0.4 to ^5.0.5
    * @libp2p/utils bumped from ^6.1.0 to ^6.1.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.5 to ^6.1.6
    * @libp2p/logger bumped from ^5.1.0 to ^5.1.1
    * @libp2p/peer-store bumped from ^11.0.7 to ^11.0.8

## [14.0.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.1.2...kad-dht-v14.0.0) (2024-10-05)


### ⚠ BREAKING CHANGES

* the routing ping options have been split into "old contact" and "new contact" and renamed according

### Features

* ping peers before adding to routing table ([#2745](https://github.com/libp2p/js-libp2p/issues/2745)) ([661d658](https://github.com/libp2p/js-libp2p/commit/661d6586ace41973a61eb04a97692ef8cb74831a))


### Bug Fixes

* pass abort signal to stream close ([32c176f](https://github.com/libp2p/js-libp2p/commit/32c176fd53e9aa953885398ddc67387e46875b85))
* tag kad-close peers with keepalive ([#2740](https://github.com/libp2p/js-libp2p/issues/2740)) ([12bcd86](https://github.com/libp2p/js-libp2p/commit/12bcd86bfad3b89b3676f7a15bc3aa08dca79b07))
* track closest peers separately from main routing table ([#2748](https://github.com/libp2p/js-libp2p/issues/2748)) ([27b2fa6](https://github.com/libp2p/js-libp2p/commit/27b2fa6b61af646c9459120b3bf6f31c2bd89878))
* write correct ping message ([35b4802](https://github.com/libp2p/js-libp2p/commit/35b48025cad5c96b4acba0bdbe1308f96a9d1f47))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.0.6 to ^2.0.7
    * @libp2p/peer-collections bumped from ^6.0.6 to ^6.0.7
    * @libp2p/utils bumped from ^6.0.6 to ^6.1.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.4 to ^6.1.5
    * @libp2p/peer-store bumped from ^11.0.6 to ^11.0.7

## [13.1.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.1.1...kad-dht-v13.1.2) (2024-09-30)


### Bug Fixes

* record query metrics properly ([#2736](https://github.com/libp2p/js-libp2p/issues/2736)) ([58784ab](https://github.com/libp2p/js-libp2p/commit/58784abf7c311308eb33a50b1e652d996592394a))

## [13.1.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.1.0...kad-dht-v13.1.1) (2024-09-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.0.5 to ^2.0.6
    * @libp2p/peer-collections bumped from ^6.0.5 to ^6.0.6
    * @libp2p/utils bumped from ^6.0.5 to ^6.0.6
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.3 to ^6.1.4
    * @libp2p/peer-store bumped from ^11.0.5 to ^11.0.6

## [13.1.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.0.4...kad-dht-v13.1.0) (2024-09-25)


### Features

* add inbound rpc request metrics ([#2721](https://github.com/libp2p/js-libp2p/issues/2721)) ([fa83ee1](https://github.com/libp2p/js-libp2p/commit/fa83ee1c7b246cd264730368b39b45fe63b9999e))


### Bug Fixes

* reduce dht logging and update metrics ([#2725](https://github.com/libp2p/js-libp2p/issues/2725)) ([80fb47f](https://github.com/libp2p/js-libp2p/commit/80fb47f2c860628a210ca8d34d65971d6778f4d3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^2.0.4 to ^2.0.5
    * @libp2p/peer-collections bumped from ^6.0.4 to ^6.0.5
    * @libp2p/utils bumped from ^6.0.4 to ^6.0.5
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.2 to ^6.1.3
    * @libp2p/logger bumped from ^5.0.4 to ^5.1.0
    * @libp2p/peer-store bumped from ^11.0.4 to ^11.0.5

## [13.0.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.0.3...kad-dht-v13.0.4) (2024-09-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.3 to ^5.0.4
    * @libp2p/interface bumped from ^2.1.1 to ^2.1.2
    * @libp2p/interface-internal bumped from ^2.0.3 to ^2.0.4
    * @libp2p/peer-collections bumped from ^6.0.3 to ^6.0.4
    * @libp2p/peer-id bumped from ^5.0.3 to ^5.0.4
    * @libp2p/utils bumped from ^6.0.3 to ^6.0.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.1 to ^6.1.2
    * @libp2p/logger bumped from ^5.0.3 to ^5.0.4
    * @libp2p/peer-store bumped from ^11.0.3 to ^11.0.4

## [13.0.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.0.2...kad-dht-v13.0.3) (2024-09-24)


### Bug Fixes

* export transiently referenced types ([#2717](https://github.com/libp2p/js-libp2p/issues/2717)) ([7f7ec82](https://github.com/libp2p/js-libp2p/commit/7f7ec82ae4ee7761360bdfdd294de271feaf1841))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.2 to ^5.0.3
    * @libp2p/interface bumped from ^2.1.0 to ^2.1.1
    * @libp2p/interface-internal bumped from ^2.0.2 to ^2.0.3
    * @libp2p/peer-collections bumped from ^6.0.2 to ^6.0.3
    * @libp2p/peer-id bumped from ^5.0.2 to ^5.0.3
    * @libp2p/utils bumped from ^6.0.2 to ^6.0.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.1.0 to ^6.1.1
    * @libp2p/logger bumped from ^5.0.2 to ^5.0.3
    * @libp2p/peer-store bumped from ^11.0.2 to ^11.0.3

## [13.0.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.0.1...kad-dht-v13.0.2) (2024-09-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.1 to ^5.0.2
    * @libp2p/interface bumped from ^2.0.1 to ^2.1.0
    * @libp2p/interface-internal bumped from ^2.0.1 to ^2.0.2
    * @libp2p/peer-collections bumped from ^6.0.1 to ^6.0.2
    * @libp2p/peer-id bumped from ^5.0.1 to ^5.0.2
    * @libp2p/utils bumped from ^6.0.1 to ^6.0.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.0.1 to ^6.1.0
    * @libp2p/logger bumped from ^5.0.1 to ^5.0.2
    * @libp2p/peer-store bumped from ^11.0.1 to ^11.0.2

## [13.0.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v13.0.0...kad-dht-v13.0.1) (2024-09-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^5.0.0 to ^5.0.1
    * @libp2p/interface bumped from ^2.0.0 to ^2.0.1
    * @libp2p/interface-internal bumped from ^2.0.0 to ^2.0.1
    * @libp2p/peer-collections bumped from ^6.0.0 to ^6.0.1
    * @libp2p/peer-id bumped from ^5.0.0 to ^5.0.1
    * @libp2p/utils bumped from ^6.0.0 to ^6.0.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^6.0.0 to ^6.0.1
    * @libp2p/logger bumped from ^5.0.0 to ^5.0.1
    * @libp2p/peer-store bumped from ^11.0.0 to ^11.0.1

## [13.0.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.1.5...kad-dht-v13.0.0) (2024-09-11)


### ⚠ BREAKING CHANGES

* - `@libp2p/peer-id-factory` has been removed, use `generateKeyPair` and `peerIdFromPrivateKey` instead
* The `.code` property has been removed from most errors, use `.name` instead
* `@libp2p/interface` no longer exports a `CustomEvent` polyfill

### Features

* use `.name` property instead of `.code` for errors ([#2655](https://github.com/libp2p/js-libp2p/issues/2655)) ([0d20426](https://github.com/libp2p/js-libp2p/commit/0d20426fd5ea19b03345c70289bbd692e4348e1f))


### Bug Fixes

* remove CustomEvent export from `@libp2p/interface` ([#2656](https://github.com/libp2p/js-libp2p/issues/2656)) ([fab6fc9](https://github.com/libp2p/js-libp2p/commit/fab6fc960b6bc03a6bc00ae5a4b3551d7d080c73))
* remove private key field from peer id ([#2660](https://github.com/libp2p/js-libp2p/issues/2660)) ([3eeb0c7](https://github.com/libp2p/js-libp2p/commit/3eeb0c705bd58285a6e1ec9fcbb6987c5959d504)), closes [#2659](https://github.com/libp2p/js-libp2p/issues/2659)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.9 to ^5.0.0
    * @libp2p/interface bumped from ^1.7.0 to ^2.0.0
    * @libp2p/interface-internal bumped from ^1.3.4 to ^2.0.0
    * @libp2p/peer-collections bumped from ^5.2.9 to ^6.0.0
    * @libp2p/peer-id bumped from ^4.2.4 to ^5.0.0
    * @libp2p/utils bumped from ^5.4.9 to ^6.0.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.12 to ^6.0.0
    * @libp2p/logger bumped from ^4.0.20 to ^5.0.0
    * @libp2p/peer-store bumped from ^10.1.5 to ^11.0.0

## [12.1.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.1.4...kad-dht-v12.1.5) (2024-08-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.8 to ^4.1.9
    * @libp2p/interface bumped from ^1.6.3 to ^1.7.0
    * @libp2p/interface-internal bumped from ^1.3.3 to ^1.3.4
    * @libp2p/peer-collections bumped from ^5.2.8 to ^5.2.9
    * @libp2p/peer-id bumped from ^4.2.3 to ^4.2.4
    * @libp2p/utils bumped from ^5.4.8 to ^5.4.9
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.11 to ^5.4.12
    * @libp2p/logger bumped from ^4.0.19 to ^4.0.20
    * @libp2p/peer-id-factory bumped from ^4.2.3 to ^4.2.4
    * @libp2p/peer-store bumped from ^10.1.4 to ^10.1.5

## [12.1.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.1.3...kad-dht-v12.1.4) (2024-08-02)


### Dependencies

* bump aegir from 43.0.3 to 44.0.1 ([#2603](https://github.com/libp2p/js-libp2p/issues/2603)) ([944935f](https://github.com/libp2p/js-libp2p/commit/944935f8dbcc1083e4cb4a02b49a0aab3083d3d9))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.7 to ^4.1.8
    * @libp2p/interface bumped from ^1.6.2 to ^1.6.3
    * @libp2p/interface-internal bumped from ^1.3.2 to ^1.3.3
    * @libp2p/peer-collections bumped from ^5.2.7 to ^5.2.8
    * @libp2p/peer-id bumped from ^4.2.2 to ^4.2.3
    * @libp2p/record bumped from ^4.0.3 to ^4.0.4
    * @libp2p/utils bumped from ^5.4.7 to ^5.4.8
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.10 to ^5.4.11
    * @libp2p/logger bumped from ^4.0.18 to ^4.0.19
    * @libp2p/peer-id-factory bumped from ^4.2.2 to ^4.2.3
    * @libp2p/peer-store bumped from ^10.1.3 to ^10.1.4

## [12.1.3](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.1.2...kad-dht-v12.1.3) (2024-07-29)


### Bug Fixes

* make kad-dht init object optional ([#2618](https://github.com/libp2p/js-libp2p/issues/2618)) ([928801a](https://github.com/libp2p/js-libp2p/commit/928801a80232d437a058e79f5b21e12eac128f2c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.6 to ^4.1.7
    * @libp2p/interface bumped from ^1.6.1 to ^1.6.2
    * @libp2p/interface-internal bumped from ^1.3.1 to ^1.3.2
    * @libp2p/peer-collections bumped from ^5.2.6 to ^5.2.7
    * @libp2p/peer-id bumped from ^4.2.1 to ^4.2.2
    * @libp2p/utils bumped from ^5.4.6 to ^5.4.7
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.9 to ^5.4.10
    * @libp2p/logger bumped from ^4.0.17 to ^4.0.18
    * @libp2p/peer-id-factory bumped from ^4.2.1 to ^4.2.2
    * @libp2p/peer-store bumped from ^10.1.2 to ^10.1.3

## [12.1.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.1.1...kad-dht-v12.1.2) (2024-07-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.5 to ^4.1.6
    * @libp2p/interface bumped from ^1.6.0 to ^1.6.1
    * @libp2p/interface-internal bumped from ^1.3.0 to ^1.3.1
    * @libp2p/peer-collections bumped from ^5.2.5 to ^5.2.6
    * @libp2p/peer-id bumped from ^4.2.0 to ^4.2.1
    * @libp2p/utils bumped from ^5.4.5 to ^5.4.6
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.8 to ^5.4.9
    * @libp2p/logger bumped from ^4.0.16 to ^4.0.17
    * @libp2p/peer-id-factory bumped from ^4.2.0 to ^4.2.1
    * @libp2p/peer-store bumped from ^10.1.1 to ^10.1.2

## [12.1.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.1.0...kad-dht-v12.1.1) (2024-07-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.4 to ^4.1.5
    * @libp2p/interface bumped from ^1.5.0 to ^1.6.0
    * @libp2p/interface-internal bumped from ^1.2.4 to ^1.3.0
    * @libp2p/peer-collections bumped from ^5.2.4 to ^5.2.5
    * @libp2p/peer-id bumped from ^4.1.4 to ^4.2.0
    * @libp2p/utils bumped from ^5.4.4 to ^5.4.5
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.7 to ^5.4.8
    * @libp2p/logger bumped from ^4.0.15 to ^4.0.16
    * @libp2p/peer-id-factory bumped from ^4.1.4 to ^4.2.0
    * @libp2p/peer-store bumped from ^10.1.0 to ^10.1.1

## [12.1.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.18...kad-dht-v12.1.0) (2024-06-18)


### Features

* check service dependencies on startup ([#2586](https://github.com/libp2p/js-libp2p/issues/2586)) ([d1f1c2b](https://github.com/libp2p/js-libp2p/commit/d1f1c2be78bd195f404e62627c2c9f545845e5f5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.3 to ^4.1.4
    * @libp2p/interface bumped from ^1.4.1 to ^1.5.0
    * @libp2p/interface-internal bumped from ^1.2.3 to ^1.2.4
    * @libp2p/peer-collections bumped from ^5.2.3 to ^5.2.4
    * @libp2p/peer-id bumped from ^4.1.3 to ^4.1.4
    * @libp2p/utils bumped from ^5.4.3 to ^5.4.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.6 to ^5.4.7
    * @libp2p/logger bumped from ^4.0.14 to ^4.0.15
    * @libp2p/peer-id-factory bumped from ^4.1.3 to ^4.1.4
    * @libp2p/peer-store bumped from ^10.0.20 to ^10.1.0

## [12.0.18](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.17...kad-dht-v12.0.18) (2024-06-07)


### Dependencies

* bump aegir from 42.2.11 to 43.0.1 ([#2571](https://github.com/libp2p/js-libp2p/issues/2571)) ([757fb26](https://github.com/libp2p/js-libp2p/commit/757fb2674f0a3e06fd46d3ff63f7f461c32d47d2))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.2 to ^4.1.3
    * @libp2p/interface bumped from ^1.4.0 to ^1.4.1
    * @libp2p/interface-internal bumped from ^1.2.2 to ^1.2.3
    * @libp2p/peer-collections bumped from ^5.2.2 to ^5.2.3
    * @libp2p/peer-id bumped from ^4.1.2 to ^4.1.3
    * @libp2p/record bumped from ^4.0.2 to ^4.0.3
    * @libp2p/utils bumped from ^5.4.2 to ^5.4.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.5 to ^5.4.6
    * @libp2p/logger bumped from ^4.0.13 to ^4.0.14
    * @libp2p/peer-id-factory bumped from ^4.1.2 to ^4.1.3
    * @libp2p/peer-store bumped from ^10.0.19 to ^10.0.20

## [12.0.17](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.16...kad-dht-v12.0.17) (2024-05-17)


### Bug Fixes

* update project config ([48444f7](https://github.com/libp2p/js-libp2p/commit/48444f750ebe3f03290bf70e84d7590edc030ea4))


### Dependencies

* bump sinon from 17.0.2 to 18.0.0 ([#2548](https://github.com/libp2p/js-libp2p/issues/2548)) ([1eb5b27](https://github.com/libp2p/js-libp2p/commit/1eb5b2713585e0d4dde927ecd307ada0b774d824))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.1 to ^4.1.2
    * @libp2p/interface bumped from ^1.3.1 to ^1.4.0
    * @libp2p/interface-internal bumped from ^1.2.1 to ^1.2.2
    * @libp2p/peer-collections bumped from ^5.2.1 to ^5.2.2
    * @libp2p/peer-id bumped from ^4.1.1 to ^4.1.2
    * @libp2p/record bumped from ^4.0.1 to ^4.0.2
    * @libp2p/utils bumped from ^5.4.1 to ^5.4.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.4 to ^5.4.5
    * @libp2p/logger bumped from ^4.0.12 to ^4.0.13
    * @libp2p/peer-id-factory bumped from ^4.1.1 to ^4.1.2
    * @libp2p/peer-store bumped from ^10.0.18 to ^10.0.19

## [12.0.16](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.15...kad-dht-v12.0.16) (2024-05-14)


### Bug Fixes

* increase default DHT query timeout ([#2525](https://github.com/libp2p/js-libp2p/issues/2525)) ([1488a73](https://github.com/libp2p/js-libp2p/commit/1488a7371eb80751662b7ab71967ab537d912119))
* load peerstore peers into routing table at startup ([#2534](https://github.com/libp2p/js-libp2p/issues/2534)) ([510d9ce](https://github.com/libp2p/js-libp2p/commit/510d9ce6563095e9d01a64e88dd7dab8e18641ee))
* time out DHT network requests separately from query ([#2524](https://github.com/libp2p/js-libp2p/issues/2524)) ([bfa7660](https://github.com/libp2p/js-libp2p/commit/bfa7660d5f91d1b9bf4a6859d4567d3613404de2))
* use prefix binary tree for routing table ([#2536](https://github.com/libp2p/js-libp2p/issues/2536)) ([7ae6063](https://github.com/libp2p/js-libp2p/commit/7ae6063dfbc754f95a2c4bd0a6bd146f2989a5f5))
* use xor-compare for finding closer peers ([#2538](https://github.com/libp2p/js-libp2p/issues/2538)) ([83c14d0](https://github.com/libp2p/js-libp2p/commit/83c14d08f4f10a207f142f0d7d383e0fbff7858a))


### Dependencies

* **dev:** bump execa from 8.0.1 to 9.0.2 ([#2542](https://github.com/libp2p/js-libp2p/issues/2542)) ([43046b9](https://github.com/libp2p/js-libp2p/commit/43046b9aebebfadeb1c092a1ef768c63c32298e3))
* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^1.2.0 to ^1.2.1
    * @libp2p/peer-collections bumped from ^5.2.0 to ^5.2.1
    * @libp2p/utils bumped from ^5.4.0 to ^5.4.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.3 to ^5.4.4
    * @libp2p/peer-store bumped from ^10.0.17 to ^10.0.18

## [12.0.15](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.14...kad-dht-v12.0.15) (2024-05-01)


### Bug Fixes

* begin routing table refresh after routing table has started ([#2511](https://github.com/libp2p/js-libp2p/issues/2511)) ([3bc94b4](https://github.com/libp2p/js-libp2p/commit/3bc94b403b117cdc5ed57f73da22c6fda8a3ef51))
* return self in FIND_NODE for self ([#2512](https://github.com/libp2p/js-libp2p/issues/2512)) ([9e9a32b](https://github.com/libp2p/js-libp2p/commit/9e9a32b77d7f4ab9130a628f3f2bd0421e81d445))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.1.0 to ^4.1.1
    * @libp2p/interface bumped from ^1.3.0 to ^1.3.1
    * @libp2p/interface-internal bumped from ^1.1.1 to ^1.2.0
    * @libp2p/peer-collections bumped from ^5.1.11 to ^5.2.0
    * @libp2p/peer-id bumped from ^4.1.0 to ^4.1.1
    * @libp2p/utils bumped from ^5.3.2 to ^5.4.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.2 to ^5.4.3
    * @libp2p/logger bumped from ^4.0.11 to ^4.0.12
    * @libp2p/peer-id-factory bumped from ^4.1.0 to ^4.1.1
    * @libp2p/peer-store bumped from ^10.0.16 to ^10.0.17

## [12.0.14](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.13...kad-dht-v12.0.14) (2024-04-24)


### Bug Fixes

* return closest peers from FIND_NODE ([#2499](https://github.com/libp2p/js-libp2p/issues/2499)) ([0d55966](https://github.com/libp2p/js-libp2p/commit/0d55966f1aa57ec9491d7e17ce3af58e6dd3ae1a))


### Documentation

* fix broken links in docs site ([#2497](https://github.com/libp2p/js-libp2p/issues/2497)) ([fd1f834](https://github.com/libp2p/js-libp2p/commit/fd1f8343db030d74cd08bca6a0cffda93532765f)), closes [#2423](https://github.com/libp2p/js-libp2p/issues/2423)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.6 to ^4.1.0
    * @libp2p/interface bumped from ^1.2.0 to ^1.3.0
    * @libp2p/interface-internal bumped from ^1.1.0 to ^1.1.1
    * @libp2p/peer-collections bumped from ^5.1.10 to ^5.1.11
    * @libp2p/peer-id bumped from ^4.0.10 to ^4.1.0
    * @libp2p/record bumped from ^4.0.0 to ^4.0.1
    * @libp2p/utils bumped from ^5.3.1 to ^5.3.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.1 to ^5.4.2
    * @libp2p/logger bumped from ^4.0.10 to ^4.0.11
    * @libp2p/peer-id-factory bumped from ^4.0.10 to ^4.1.0
    * @libp2p/peer-store bumped from ^10.0.15 to ^10.0.16

## [12.0.13](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.12...kad-dht-v12.0.13) (2024-04-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/utils bumped from ^5.3.0 to ^5.3.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.4.0 to ^5.4.1
    * @libp2p/peer-store bumped from ^10.0.14 to ^10.0.15

## [12.0.12](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.11...kad-dht-v12.0.12) (2024-04-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.5 to ^4.0.6
    * @libp2p/interface bumped from ^1.1.6 to ^1.2.0
    * @libp2p/interface-internal bumped from ^1.0.11 to ^1.1.0
    * @libp2p/peer-collections bumped from ^5.1.9 to ^5.1.10
    * @libp2p/peer-id bumped from ^4.0.9 to ^4.0.10
    * @libp2p/utils bumped from ^5.2.8 to ^5.3.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.3.4 to ^5.4.0
    * @libp2p/logger bumped from ^4.0.9 to ^4.0.10
    * @libp2p/peer-id-factory bumped from ^4.0.9 to ^4.0.10
    * @libp2p/peer-store bumped from ^10.0.13 to ^10.0.14

## [12.0.11](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.10...kad-dht-v12.0.11) (2024-04-05)


### Bug Fixes

* add @libp2p/record module to monorepo ([#2466](https://github.com/libp2p/js-libp2p/issues/2466)) ([3ffecc5](https://github.com/libp2p/js-libp2p/commit/3ffecc5bfe806a678c1b0228ff830f1811630718))
* count dht providers and abort when enough found ([#2470](https://github.com/libp2p/js-libp2p/issues/2470)) ([3e515f0](https://github.com/libp2p/js-libp2p/commit/3e515f007d685a35fe98ad9961fe1ccbb04f3e69))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.4 to ^4.0.5
    * @libp2p/interface bumped from ^1.1.5 to ^1.1.6
    * @libp2p/interface-internal bumped from ^1.0.10 to ^1.0.11
    * @libp2p/peer-collections bumped from ^5.1.8 to ^5.1.9
    * @libp2p/peer-id bumped from ^4.0.8 to ^4.0.9
    * @libp2p/record bumped from ^3.0.4 to ^4.0.0
    * @libp2p/utils bumped from ^5.2.7 to ^5.2.8
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.3.3 to ^5.3.4
    * @libp2p/logger bumped from ^4.0.8 to ^4.0.9
    * @libp2p/peer-id-factory bumped from ^4.0.8 to ^4.0.9
    * @libp2p/peer-store bumped from ^10.0.12 to ^10.0.13

## [12.0.10](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.9...kad-dht-v12.0.10) (2024-03-28)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.3 to ^4.0.4
    * @libp2p/interface bumped from ^1.1.4 to ^1.1.5
    * @libp2p/interface-internal bumped from ^1.0.9 to ^1.0.10
    * @libp2p/peer-collections bumped from ^5.1.7 to ^5.1.8
    * @libp2p/peer-id bumped from ^4.0.7 to ^4.0.8
    * @libp2p/utils bumped from ^5.2.6 to ^5.2.7
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.3.2 to ^5.3.3
    * @libp2p/logger bumped from ^4.0.7 to ^4.0.8
    * @libp2p/peer-id-factory bumped from ^4.0.7 to ^4.0.8
    * @libp2p/peer-store bumped from ^10.0.11 to ^10.0.12

## [12.0.9](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.8...kad-dht-v12.0.9) (2024-03-11)


### Bug Fixes

* typescript enums need to be value-compatible ([#2433](https://github.com/libp2p/js-libp2p/issues/2433)) ([83ef371](https://github.com/libp2p/js-libp2p/commit/83ef3717e6f55c12606b145d519ae83ff64c6227))

## [12.0.8](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.7...kad-dht-v12.0.8) (2024-02-27)


### Documentation

* add doc-check to all modules ([#2419](https://github.com/libp2p/js-libp2p/issues/2419)) ([6cdb243](https://github.com/libp2p/js-libp2p/commit/6cdb24362de9991e749f76b16fcd4c130e8106a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.2 to ^4.0.3
    * @libp2p/interface bumped from ^1.1.3 to ^1.1.4
    * @libp2p/interface-internal bumped from ^1.0.8 to ^1.0.9
    * @libp2p/peer-collections bumped from ^5.1.6 to ^5.1.7
    * @libp2p/peer-id bumped from ^4.0.6 to ^4.0.7
    * @libp2p/utils bumped from ^5.2.5 to ^5.2.6
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.3.1 to ^5.3.2
    * @libp2p/logger bumped from ^4.0.6 to ^4.0.7
    * @libp2p/peer-id-factory bumped from ^4.0.6 to ^4.0.7
    * @libp2p/peer-store bumped from ^10.0.10 to ^10.0.11

## [12.0.6](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.5...kad-dht-v12.0.6) (2024-02-07)


### Bug Fixes

* update patch versions of deps ([#2397](https://github.com/libp2p/js-libp2p/issues/2397)) ([0321812](https://github.com/libp2p/js-libp2p/commit/0321812e731515558f35ae2d53242035a343a21a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.1 to ^4.0.2
    * @libp2p/interface bumped from ^1.1.2 to ^1.1.3
    * @libp2p/interface-internal bumped from ^1.0.7 to ^1.0.8
    * @libp2p/peer-collections bumped from ^5.1.5 to ^5.1.6
    * @libp2p/peer-id bumped from ^4.0.5 to ^4.0.6
    * @libp2p/utils bumped from ^5.2.3 to ^5.2.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.2.0 to ^5.3.0
    * @libp2p/logger bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-id-factory bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-store bumped from ^10.0.8 to ^10.0.9

## [12.0.5](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.4...kad-dht-v12.0.5) (2024-01-24)


### Bug Fixes

* add local definition of isPrivateIp ([#2362](https://github.com/libp2p/js-libp2p/issues/2362)) ([f27138c](https://github.com/libp2p/js-libp2p/commit/f27138ca1f552c4ad3e5d325fef626ba6783f0fd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/utils bumped from ^5.2.2 to ^5.2.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.1.3 to ^5.2.0
    * @libp2p/peer-store bumped from ^10.0.7 to ^10.0.8

## [12.0.4](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.3...kad-dht-v12.0.4) (2024-01-16)


### Bug Fixes

* align dependency versions and update project config ([#2357](https://github.com/libp2p/js-libp2p/issues/2357)) ([8bbd436](https://github.com/libp2p/js-libp2p/commit/8bbd43628343f995804eea3102d0571ddcebc5c4))
* mark all packages side-effect free ([#2360](https://github.com/libp2p/js-libp2p/issues/2360)) ([3c96210](https://github.com/libp2p/js-libp2p/commit/3c96210cf6343b21199996918bae3a0f60220046))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^4.0.0 to ^4.0.1
    * @libp2p/interface bumped from ^1.1.1 to ^1.1.2
    * @libp2p/interface-internal bumped from ^1.0.6 to ^1.0.7
    * @libp2p/peer-collections bumped from ^5.1.4 to ^5.1.5
    * @libp2p/peer-id bumped from ^4.0.4 to ^4.0.5
    * @libp2p/utils bumped from ^5.2.1 to ^5.2.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.1.2 to ^5.1.3
    * @libp2p/logger bumped from ^4.0.4 to ^4.0.5
    * @libp2p/peer-id-factory bumped from ^4.0.4 to ^4.0.5
    * @libp2p/peer-store bumped from ^10.0.6 to ^10.0.7

## [12.0.2](https://github.com/libp2p/js-libp2p/compare/kad-dht-v12.0.1...kad-dht-v12.0.2) (2024-01-06)


### Bug Fixes

* do not find peer when DHT yields peers without multiaddrs ([#2344](https://github.com/libp2p/js-libp2p/issues/2344)) ([d011f61](https://github.com/libp2p/js-libp2p/commit/d011f61304433a647431163592e7a0171010bc2a))
* ensure dht query is aborted on early exit ([#2341](https://github.com/libp2p/js-libp2p/issues/2341)) ([388d02b](https://github.com/libp2p/js-libp2p/commit/388d02b3366ed2d9918102e6119bdf4bf133886e))
* remove extra deps ([#2340](https://github.com/libp2p/js-libp2p/issues/2340)) ([53e83ee](https://github.com/libp2p/js-libp2p/commit/53e83eea50410391ec9cff4cd8097210b93894ff))
* replace p-queue with less restrictive queue ([#2339](https://github.com/libp2p/js-libp2p/issues/2339)) ([528d737](https://github.com/libp2p/js-libp2p/commit/528d73781f416ea97af044bb49d9701f97c9eeec))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^3.0.3 to ^3.0.4
    * @libp2p/interface bumped from ^1.1.0 to ^1.1.1
    * @libp2p/interface-internal bumped from ^1.0.4 to ^1.0.5
    * @libp2p/peer-collections bumped from ^5.1.2 to ^5.1.3
    * @libp2p/peer-id bumped from ^4.0.3 to ^4.0.4
    * @libp2p/utils bumped from ^5.1.1 to ^5.2.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.1.0 to ^5.1.1
    * @libp2p/logger bumped from ^4.0.3 to ^4.0.4
    * @libp2p/peer-id-factory bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-store bumped from ^10.0.4 to ^10.0.5

## [12.0.0](https://github.com/libp2p/js-libp2p/compare/kad-dht-v11.0.8...kad-dht-v12.0.0) (2023-12-20)


### ⚠ BREAKING CHANGES

* the `kadDHT` function returns a single DHT - see the readme for how to configure amino/lan as before

### Features

* use single DHT only by default ([#2322](https://github.com/libp2p/js-libp2p/issues/2322)) ([c003789](https://github.com/libp2p/js-libp2p/commit/c00378909453ee58080aa4d30ba1f4794cff581b))

## [11.0.1](https://github.com/libp2p/js-libp2p/compare/kad-dht-v11.0.0...kad-dht-v11.0.1) (2023-11-30)


### Bug Fixes

* restore lost commits ([#2268](https://github.com/libp2p/js-libp2p/issues/2268)) ([5775f1d](https://github.com/libp2p/js-libp2p/commit/5775f1df4f5561500e622dc0788fdacbc74e2755))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^3.0.0 to ^3.0.1
    * @libp2p/interface bumped from ^1.0.0 to ^1.0.1
    * @libp2p/interface-internal bumped from ^0.1.10 to ^0.1.11
    * @libp2p/peer-collections bumped from ^4.0.9 to ^4.0.10
    * @libp2p/peer-id bumped from ^4.0.0 to ^4.0.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^5.0.0 to ^5.0.1
    * @libp2p/logger bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-id-factory bumped from ^3.0.9 to ^3.0.10
    * @libp2p/peer-store bumped from ^9.0.10 to ^9.0.11

## [11.0.0](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.15...kad-dht-v11.0.0) (2023-11-28)


### ⚠ BREAKING CHANGES

* the `.protocols` property has been removed from the `PeerInfo` interface

### Bug Fixes

* remove protocols from PeerInfo ([#2166](https://www.github.com/libp2p/js-libp2p/issues/2166)) ([5468cd1](https://www.github.com/libp2p/js-libp2p/commit/5468cd13a76281e46b221fdbd7d4005c0d3f2252))
* use logging component everywhere ([#2228](https://www.github.com/libp2p/js-libp2p/issues/2228)) ([e5dfde0](https://www.github.com/libp2p/js-libp2p/commit/e5dfde0883191c93903ca552433f177d48adf0b3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.8 to ^3.0.0
    * @libp2p/interface bumped from ^0.1.6 to ^1.0.0
    * @libp2p/interface-internal bumped from ^0.1.9 to ^0.1.10
    * @libp2p/peer-collections bumped from ^4.0.8 to ^4.0.9
    * @libp2p/peer-id bumped from ^3.0.6 to ^4.0.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.1.5 to ^5.0.0
    * @libp2p/logger bumped from ^3.1.0 to ^4.0.0
    * @libp2p/peer-id-factory bumped from ^3.0.8 to ^3.0.9
    * @libp2p/peer-store bumped from ^9.0.9 to ^9.0.10

### [10.0.15](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.14...kad-dht-v10.0.15) (2023-11-10)


### Bug Fixes

* crash during DHT query abort when reading is slow ([#2225](https://www.github.com/libp2p/js-libp2p/issues/2225)) ([c960eb6](https://www.github.com/libp2p/js-libp2p/commit/c960eb659d2deff0c29cb2f5fe2a506310b8f971)), closes [#2216](https://www.github.com/libp2p/js-libp2p/issues/2216)

### [10.0.14](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.13...kad-dht-v10.0.14) (2023-11-07)


### Bug Fixes

* do not overwrite signal property of options ([#2214](https://www.github.com/libp2p/js-libp2p/issues/2214)) ([70d5efc](https://www.github.com/libp2p/js-libp2p/commit/70d5efc2e901a2c419fe3f82d767f278b6d698fd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.7 to ^2.0.8
    * @libp2p/interface bumped from ^0.1.5 to ^0.1.6
    * @libp2p/interface-internal bumped from ^0.1.8 to ^0.1.9
    * @libp2p/logger bumped from ^3.0.5 to ^3.1.0
    * @libp2p/peer-collections bumped from ^4.0.7 to ^4.0.8
    * @libp2p/peer-id bumped from ^3.0.5 to ^3.0.6
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.1.4 to ^4.1.5
    * @libp2p/peer-id-factory bumped from ^3.0.7 to ^3.0.8
    * @libp2p/peer-store bumped from ^9.0.8 to ^9.0.9

### [10.0.13](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.12...kad-dht-v10.0.13) (2023-11-07)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.1.3 to ^4.1.4

### [10.0.12](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.11...kad-dht-v10.0.12) (2023-11-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.6 to ^2.0.7
    * @libp2p/interface bumped from ^0.1.4 to ^0.1.5
    * @libp2p/interface-internal bumped from ^0.1.7 to ^0.1.8
    * @libp2p/logger bumped from ^3.0.4 to ^3.0.5
    * @libp2p/peer-collections bumped from ^4.0.6 to ^4.0.7
    * @libp2p/peer-id bumped from ^3.0.4 to ^3.0.5
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.1.2 to ^4.1.3
    * @libp2p/peer-id-factory bumped from ^3.0.6 to ^3.0.7
    * @libp2p/peer-store bumped from ^9.0.7 to ^9.0.8

### [10.0.11](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.10...kad-dht-v10.0.11) (2023-10-25)


### Bug Fixes

* rename event emitter class ([#2173](https://www.github.com/libp2p/js-libp2p/issues/2173)) ([50f912c](https://www.github.com/libp2p/js-libp2p/commit/50f912c2608caecc09acbcb0f46b4df4af073080))
* revert "refactor: rename event emitter class" ([#2172](https://www.github.com/libp2p/js-libp2p/issues/2172)) ([0ef5f7f](https://www.github.com/libp2p/js-libp2p/commit/0ef5f7f62d9c6d822e0a4b99cc203a1516b11f2f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.5 to ^2.0.6
    * @libp2p/interface bumped from ^0.1.3 to ^0.1.4
    * @libp2p/interface-internal bumped from ^0.1.6 to ^0.1.7
    * @libp2p/logger bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-collections bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-id bumped from ^3.0.3 to ^3.0.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.1.1 to ^4.1.2
    * @libp2p/peer-id-factory bumped from ^3.0.5 to ^3.0.6
    * @libp2p/peer-store bumped from ^9.0.6 to ^9.0.7

### [10.0.10](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.9...kad-dht-v10.0.10) (2023-10-25)


### Bug Fixes

* allow DHT self-query to time out ([#2169](https://www.github.com/libp2p/js-libp2p/issues/2169)) ([ce0e38d](https://www.github.com/libp2p/js-libp2p/commit/ce0e38d28240303f7afc7f37de441b067e3e855e))
* export DHT record class ([#2168](https://www.github.com/libp2p/js-libp2p/issues/2168)) ([2f6a239](https://www.github.com/libp2p/js-libp2p/commit/2f6a2397f7e8ec7cf2edda7c9996be263a423661))

### [10.0.9](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.8...kad-dht-v10.0.9) (2023-10-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.4 to ^2.0.5
    * @libp2p/interface bumped from ^0.1.2 to ^0.1.3
    * @libp2p/interface-internal bumped from ^0.1.5 to ^0.1.6
    * @libp2p/logger bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-collections bumped from ^4.0.4 to ^4.0.5
    * @libp2p/peer-id bumped from ^3.0.2 to ^3.0.3
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.1.0 to ^4.1.1
    * @libp2p/peer-id-factory bumped from ^3.0.4 to ^3.0.5
    * @libp2p/peer-store bumped from ^9.0.5 to ^9.0.6

### [10.0.8](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.7...kad-dht-v10.0.8) (2023-10-01)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.6 to ^4.1.0

### [10.0.7](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.6...kad-dht-v10.0.7) (2023-09-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.3 to ^2.0.4
    * @libp2p/interface-internal bumped from ^0.1.4 to ^0.1.5
    * @libp2p/peer-collections bumped from ^4.0.3 to ^4.0.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.5 to ^4.0.6
    * @libp2p/peer-id-factory bumped from ^3.0.3 to ^3.0.4
    * @libp2p/peer-store bumped from ^9.0.4 to ^9.0.5

### [10.0.6](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.5...kad-dht-v10.0.6) (2023-09-10)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/peer-store bumped from ^9.0.3 to ^9.0.4

### [10.0.5](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.4...kad-dht-v10.0.5) (2023-08-25)


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.4 to ^4.0.5

### [10.0.4](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.3...kad-dht-v10.0.4) (2023-08-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/interface-internal bumped from ^0.1.3 to ^0.1.4
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.3 to ^4.0.4

### [10.0.3](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.2...kad-dht-v10.0.3) (2023-08-14)


### Bug Fixes

* **@libp2p/kad-dht:** update timeout ref type ([02b8932](https://www.github.com/libp2p/js-libp2p/commit/02b89323130f6d70a0f804f7f1a6adba81ea4d0a))
* update project config ([9c0353c](https://www.github.com/libp2p/js-libp2p/commit/9c0353cf5a1e13196ca0e7764f87e36478518f69))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.2 to ^2.0.3
    * @libp2p/interface bumped from ^0.1.1 to ^0.1.2
    * @libp2p/interface-internal bumped from ^0.1.2 to ^0.1.3
    * @libp2p/logger bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-collections bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-id bumped from ^3.0.1 to ^3.0.2
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.2 to ^4.0.3
    * @libp2p/peer-id-factory bumped from ^3.0.2 to ^3.0.3
    * @libp2p/peer-store bumped from ^9.0.2 to ^9.0.3

### [10.0.2](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.1...kad-dht-v10.0.2) (2023-08-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.1 to ^2.0.2
    * @libp2p/interface bumped from ^0.1.0 to ^0.1.1
    * @libp2p/interface-internal bumped from ^0.1.1 to ^0.1.2
    * @libp2p/logger bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-collections bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-id bumped from ^3.0.0 to ^3.0.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.1 to ^4.0.2
    * @libp2p/peer-id-factory bumped from ^3.0.1 to ^3.0.2
    * @libp2p/peer-store bumped from ^9.0.1 to ^9.0.2

### [10.0.1](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v10.0.0...kad-dht-v10.0.1) (2023-08-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @libp2p/crypto bumped from ^2.0.0 to ^2.0.1
    * @libp2p/interface-internal bumped from ^0.1.0 to ^0.1.1
    * @libp2p/peer-collections bumped from ^4.0.0 to ^4.0.1
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^4.0.0 to ^4.0.1
    * @libp2p/peer-id-factory bumped from ^3.0.0 to ^3.0.1
    * @libp2p/peer-store bumped from ^9.0.0 to ^9.0.1

## [10.0.0](https://www.github.com/libp2p/js-libp2p/compare/kad-dht-v9.3.6...kad-dht-v10.0.0) (2023-07-31)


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
    * @libp2p/crypto bumped from ^1.0.0 to ^2.0.0
    * @libp2p/interface bumped from ~0.0.1 to ^0.1.0
    * @libp2p/interface-internal bumped from ~0.0.1 to ^0.1.0
    * @libp2p/logger bumped from ^2.0.0 to ^3.0.0
    * @libp2p/peer-collections bumped from ^3.0.0 to ^4.0.0
    * @libp2p/peer-id bumped from ^2.0.0 to ^3.0.0
  * devDependencies
    * @libp2p/interface-compliance-tests bumped from ^3.0.0 to ^4.0.0
    * @libp2p/peer-id-factory bumped from ^2.0.0 to ^3.0.0
    * @libp2p/peer-store bumped from ^8.0.0 to ^9.0.0

## [9.3.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.3.4...v9.3.5) (2023-05-26)


### Bug Fixes

* use events to delay before self-query ([#478](https://github.com/libp2p/js-libp2p-kad-dht/issues/478)) ([46313a8](https://github.com/libp2p/js-libp2p-kad-dht/commit/46313a876783da7c036f79daa69a558bd8f1a245))


### Dependencies

* **dev:** bump delay from 5.0.0 to 6.0.0 ([#476](https://github.com/libp2p/js-libp2p-kad-dht/issues/476)) ([50524f9](https://github.com/libp2p/js-libp2p-kad-dht/commit/50524f9d74a819fc1fbc2d6faff28a59e7d9b4aa))

## [9.3.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.3.3...v9.3.4) (2023-05-22)


### Bug Fixes

* add events dep ([#477](https://github.com/libp2p/js-libp2p-kad-dht/issues/477)) ([3744a20](https://github.com/libp2p/js-libp2p-kad-dht/commit/3744a209e6bf8eaa75365056286f2f734c9ad1bf))

## [9.3.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.3.2...v9.3.3) (2023-05-09)


### Bug Fixes

* work in browsers without extra deps ([#474](https://github.com/libp2p/js-libp2p-kad-dht/issues/474)) ([0c8d464](https://github.com/libp2p/js-libp2p-kad-dht/commit/0c8d464e91f63a799debd29c54dd358b38e11ea9))

## [9.3.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.3.1...v9.3.2) (2023-05-09)


### Bug Fixes

* only start self-query if node is not stopped ([843fe61](https://github.com/libp2p/js-libp2p-kad-dht/commit/843fe6171b7bc8a61e0b5de18a7ccced5398307a))

## [9.3.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.3.0...v9.3.1) (2023-05-09)


### Bug Fixes

* if client mode is specifed, do not auto-switch to server mode ([#475](https://github.com/libp2p/js-libp2p-kad-dht/issues/475)) ([abe6a25](https://github.com/libp2p/js-libp2p-kad-dht/commit/abe6a25c09b8e619661c427e5c7b7a4c45fa3d92))

## [9.3.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.2.0...v9.3.0) (2023-05-09)


### Features

* switch to server mode automatically when addresses change ([#473](https://github.com/libp2p/js-libp2p-kad-dht/issues/473)) ([de51cbe](https://github.com/libp2p/js-libp2p-kad-dht/commit/de51cbe0c3f5e6b17c45d1297c359cdafd83b0a2))

## [9.2.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.1.5...v9.2.0) (2023-05-05)


### Features

* invoke onProgress callback if passed as an option ([#472](https://github.com/libp2p/js-libp2p-kad-dht/issues/472)) ([0bef25f](https://github.com/libp2p/js-libp2p-kad-dht/commit/0bef25ff823581cf3462be32b23e737abd2fca3a))

## [9.1.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.1.4...v9.1.5) (2023-05-05)


### Bug Fixes

* log peer id not whole object ([#470](https://github.com/libp2p/js-libp2p-kad-dht/issues/470)) ([e9efb7f](https://github.com/libp2p/js-libp2p-kad-dht/commit/e9efb7f7e5141bd40dc422cd45c964f8cc404764))
* only choose query peers after initial self-query has run ([#471](https://github.com/libp2p/js-libp2p-kad-dht/issues/471)) ([4d05154](https://github.com/libp2p/js-libp2p-kad-dht/commit/4d0515497511e283c5d5b5a4d723c4ea783eb2a8))

## [9.1.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.1.3...v9.1.4) (2023-05-04)


### Dependencies

* update @libp2p/interface-peer-discovery to 2.0.0 ([#469](https://github.com/libp2p/js-libp2p-kad-dht/issues/469)) ([2c0fc68](https://github.com/libp2p/js-libp2p-kad-dht/commit/2c0fc6865c4e6ddc5b598b1693cf8fb408a31ecf))

## [9.1.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.1.2...v9.1.3) (2023-05-04)


### Dependencies

* **dev:** bump @libp2p/interface from 2.0.0 to 3.0.0 ([#466](https://github.com/libp2p/js-libp2p-kad-dht/issues/466)) ([d8f8e5a](https://github.com/libp2p/js-libp2p-kad-dht/commit/d8f8e5a3b2d5c57fc89129c2cf8ed2ed7c52d171))

## [9.1.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.1.1...v9.1.2) (2023-05-04)


### Dependencies

* **dev:** bump aegir from 38.1.8 to 39.0.5 ([#468](https://github.com/libp2p/js-libp2p-kad-dht/issues/468)) ([dc53728](https://github.com/libp2p/js-libp2p-kad-dht/commit/dc53728db6772323bbac6e1e876e3d999f1d8fd0))

## [9.1.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.1.0...v9.1.1) (2023-05-04)


### Bug Fixes

* wait for self-query to have run before running queries ([#457](https://github.com/libp2p/js-libp2p-kad-dht/issues/457)) ([9d5bdb9](https://github.com/libp2p/js-libp2p-kad-dht/commit/9d5bdb98e8ed9183064b895f9fc858bbde5f1127))

## [9.1.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v9.0.0...v9.1.0) (2023-04-27)


### Features

* use symbols to return routers ([#464](https://github.com/libp2p/js-libp2p-kad-dht/issues/464)) ([d681aaf](https://github.com/libp2p/js-libp2p-kad-dht/commit/d681aaf49425e6e8638dc31eba5f158085cd4485))

## [9.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.12...v9.0.0) (2023-04-24)


### ⚠ BREAKING CHANGES

* bump @libp2p/interface-peer-store from 1.2.9 to 2.0.0 (#460)

### Dependencies

* bump @libp2p/interface-peer-store from 1.2.9 to 2.0.0 ([#460](https://github.com/libp2p/js-libp2p-kad-dht/issues/460)) ([e3f15f1](https://github.com/libp2p/js-libp2p-kad-dht/commit/e3f15f17a65d98940fcba4ba7a46fd17ab509785))

## [8.0.12](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.11...v8.0.12) (2023-04-19)


### Tests

* enable skipped xor test ([#458](https://github.com/libp2p/js-libp2p-kad-dht/issues/458)) ([4acfd70](https://github.com/libp2p/js-libp2p-kad-dht/commit/4acfd7047154276ae70a2c1f07775abcacd82170))

## [8.0.11](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.10...v8.0.11) (2023-04-19)


### Dependencies

* update it-stream-types ([#456](https://github.com/libp2p/js-libp2p-kad-dht/issues/456)) ([2dfccee](https://github.com/libp2p/js-libp2p-kad-dht/commit/2dfccee3614bbcde1bf0ff9b1c8dbded79f86d91))

## [8.0.10](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.9...v8.0.10) (2023-04-17)


### Bug Fixes

* remove timeout-abort-controller dependency ([#454](https://github.com/libp2p/js-libp2p-kad-dht/issues/454)) ([7f3245e](https://github.com/libp2p/js-libp2p-kad-dht/commit/7f3245e5b9379c7fcf0eb3f7cccb60d2b81aaadb))

## [8.0.9](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.8...v8.0.9) (2023-04-14)


### Dependencies

* bump @libp2p/interface-connection from 3.1.1 to 4.0.0 ([#452](https://github.com/libp2p/js-libp2p-kad-dht/issues/452)) ([75b1b50](https://github.com/libp2p/js-libp2p-kad-dht/commit/75b1b504ce529dfa447113092fd600041fb112de))

## [8.0.8](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.7...v8.0.8) (2023-04-14)


### Dependencies

* bump @libp2p/interface-internal/connection-manager from 1.5.0 to 2.0.0 ([#455](https://github.com/libp2p/js-libp2p-kad-dht/issues/455)) ([e4ed616](https://github.com/libp2p/js-libp2p-kad-dht/commit/e4ed6168add1653400853c5c2bc416790b0699a2))

## [8.0.7](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.6...v8.0.7) (2023-04-13)


### Dependencies

* update any-signal to 4.x.x ([#453](https://github.com/libp2p/js-libp2p-kad-dht/issues/453)) ([852d757](https://github.com/libp2p/js-libp2p-kad-dht/commit/852d757cc09bfa468b7c405c3a1506d3e3cfb90b))

## [8.0.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.5...v8.0.6) (2023-04-03)


### Dependencies

* update `it-*` deps to latest versions ([#450](https://github.com/libp2p/js-libp2p-kad-dht/issues/450)) ([0d07558](https://github.com/libp2p/js-libp2p-kad-dht/commit/0d07558c94728f2a0323ccd6d86b3816f4562966))

## [8.0.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.4...v8.0.5) (2023-03-31)


### Dependencies

* bump it-map from 2.0.1 to 3.0.1 ([#440](https://github.com/libp2p/js-libp2p-kad-dht/issues/440)) ([8e02b3d](https://github.com/libp2p/js-libp2p-kad-dht/commit/8e02b3d6db1f323e103fbcdff59fabcc8f4d67c6))
* bump it-take from 2.0.1 to 3.0.1 ([#439](https://github.com/libp2p/js-libp2p-kad-dht/issues/439)) ([f85e2f9](https://github.com/libp2p/js-libp2p-kad-dht/commit/f85e2f9576095035117ddb3f5794bf9aef1e8453))
* **dev:** bump it-last from 2.0.1 to 3.0.1 ([#438](https://github.com/libp2p/js-libp2p-kad-dht/issues/438)) ([23cc94f](https://github.com/libp2p/js-libp2p-kad-dht/commit/23cc94f224dbb01a3f0454c6a8d9f6722a1f40c4))

## [8.0.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.3...v8.0.4) (2023-03-30)


### Bug Fixes

* correction package.json exports types path ([#436](https://github.com/libp2p/js-libp2p-kad-dht/issues/436)) ([5024646](https://github.com/libp2p/js-libp2p-kad-dht/commit/502464690ab8f5610fea9347fc99f2a41cf62774))

## [8.0.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.2...v8.0.3) (2023-03-29)


### Bug Fixes

* updated for pqueue7 ([#433](https://github.com/libp2p/js-libp2p-kad-dht/issues/433)) ([62205a0](https://github.com/libp2p/js-libp2p-kad-dht/commit/62205a0cce3f40f238116810f75640466f8e3972))

## [8.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.1...v8.0.2) (2023-03-24)


### Dependencies

* **dev:** bump @types/which from 2.0.2 to 3.0.0 ([#435](https://github.com/libp2p/js-libp2p-kad-dht/issues/435)) ([f8ad02a](https://github.com/libp2p/js-libp2p-kad-dht/commit/f8ad02a26d80a66f684817e2587e5f705e83de2b))

## [8.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v8.0.0...v8.0.1) (2023-03-17)


### Dependencies

* bump @multiformats/multiaddr from 11.6.1 to 12.0.0 ([#434](https://github.com/libp2p/js-libp2p-kad-dht/issues/434)) ([49dcc65](https://github.com/libp2p/js-libp2p-kad-dht/commit/49dcc65c4b34bc4ddce8f04f6b1a9761f1693311))

## [8.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v7.0.3...v8.0.0) (2023-03-14)


### ⚠ BREAKING CHANGES

* requires an instance of `interface-datastore@8.x.x`

### Dependencies

* update interface-datastore to 8.x.x ([#430](https://github.com/libp2p/js-libp2p-kad-dht/issues/430)) ([923ef72](https://github.com/libp2p/js-libp2p-kad-dht/commit/923ef72ff39930fb773f3d619f8d1a23cf15d65d))

## [7.0.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v7.0.2...v7.0.3) (2023-03-10)


### Dependencies

* bump protons-runtime from 4.0.2 to 5.0.0 ([#416](https://github.com/libp2p/js-libp2p-kad-dht/issues/416)) ([7ebf172](https://github.com/libp2p/js-libp2p-kad-dht/commit/7ebf172b6b454315ff8d0fcd15509b768a5da4ad))
* **dev:** bump execa from 6.1.0 to 7.0.0 ([#421](https://github.com/libp2p/js-libp2p-kad-dht/issues/421)) ([04124d4](https://github.com/libp2p/js-libp2p-kad-dht/commit/04124d48a065d226a4ec370efec38dfe4f3c5ff4))

## [7.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v7.0.1...v7.0.2) (2023-03-10)


### Dependencies

* **dev:** bump aegir from 37.12.1 to 38.1.7 ([#427](https://github.com/libp2p/js-libp2p-kad-dht/issues/427)) ([bf7d1ba](https://github.com/libp2p/js-libp2p-kad-dht/commit/bf7d1bac21d0346098cc206951602dc39224d43a))

## [7.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v7.0.0...v7.0.1) (2023-03-10)


### Bug Fixes

* correct `KBucketTree` types ([#426](https://github.com/libp2p/js-libp2p-kad-dht/issues/426)) ([ea8e6d0](https://github.com/libp2p/js-libp2p-kad-dht/commit/ea8e6d0fc7db9192539532c8d74b3e5e053056fd)), closes [/github.com/tristanls/k-bucket/blob/3aa5b4f1dacb835752995a25409ab319d2070b9e/index.js#L413](https://github.com/libp2p//github.com/tristanls/k-bucket/blob/3aa5b4f1dacb835752995a25409ab319d2070b9e/index.js/issues/L413)
* update p-queue types ([#428](https://github.com/libp2p/js-libp2p-kad-dht/issues/428)) ([f5b85fc](https://github.com/libp2p/js-libp2p-kad-dht/commit/f5b85fccfd920984073319f6c62015231611ba26))


### Trivial Changes

* replace err-code with CodeError ([#413](https://github.com/libp2p/js-libp2p-kad-dht/issues/413)) ([e05d2a0](https://github.com/libp2p/js-libp2p-kad-dht/commit/e05d2a07eee96bfd91bdd01707f5c8112151c377)), closes [js-libp2p#1269](https://github.com/libp2p/js-libp2p/issues/1269)
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([a70ab3f](https://github.com/libp2p/js-libp2p-kad-dht/commit/a70ab3f200cb73703b6301b81ba6b922c37b5bc3))
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([1652c6c](https://github.com/libp2p/js-libp2p-kad-dht/commit/1652c6cccd8dc1381c4b28091f87cadcac9782b5))
* Update .github/workflows/semantic-pull-request.yml [skip ci] ([ea13c2a](https://github.com/libp2p/js-libp2p-kad-dht/commit/ea13c2a10c689655656880b584315ebab374871c))

## [7.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.1.1...v7.0.0) (2023-01-06)


### ⚠ BREAKING CHANGES

* bump multiformats from 10.0.3 to 11.0.0 (#412)

### Dependencies

* bump multiformats from 10.0.3 to 11.0.0 ([#412](https://github.com/libp2p/js-libp2p-kad-dht/issues/412)) ([18c8276](https://github.com/libp2p/js-libp2p-kad-dht/commit/18c8276b8638c2e3a3733dae2c973c552f92303c))

## [6.1.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.1.0...v6.1.1) (2022-12-16)


### Documentation

* publish api docs ([#411](https://github.com/libp2p/js-libp2p-kad-dht/issues/411)) ([718e01b](https://github.com/libp2p/js-libp2p-kad-dht/commit/718e01b86299e69ac1f2fed12c77b0675aeee9cf))

## [6.1.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.0.4...v6.1.0) (2022-12-07)


### Features

* allow passing ProvidersInit in KadDHT constructor ([#404](https://github.com/libp2p/js-libp2p-kad-dht/issues/404)) ([e64af85](https://github.com/libp2p/js-libp2p-kad-dht/commit/e64af85d6ef02d99521689ed8b60e0c3702efbc5))


### Bug Fixes

* treat /dns, /dns4, and /dns6 addrs as public ([#406](https://github.com/libp2p/js-libp2p-kad-dht/issues/406)) ([e27747a](https://github.com/libp2p/js-libp2p-kad-dht/commit/e27747ab9c32b6f72b04bb24cbc51e95384c1747)), closes [#377](https://github.com/libp2p/js-libp2p-kad-dht/issues/377)

## [6.0.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.0.3...v6.0.4) (2022-12-07)


### Bug Fixes

* use multihash bytes for provide message keys ([#405](https://github.com/libp2p/js-libp2p-kad-dht/issues/405)) ([d7e7b5d](https://github.com/libp2p/js-libp2p-kad-dht/commit/d7e7b5d56334ca6e9a305c9473e9d62468933f05)), closes [#381](https://github.com/libp2p/js-libp2p-kad-dht/issues/381)

## [6.0.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.0.2...v6.0.3) (2022-12-07)


### Dependencies

* bump private-ip from 2.3.4 to 3.0.0 ([#400](https://github.com/libp2p/js-libp2p-kad-dht/issues/400)) ([5a567e3](https://github.com/libp2p/js-libp2p-kad-dht/commit/5a567e31e46671c0e5bcb9a7859a2ca82e33e58a))

## [6.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.0.1...v6.0.2) (2022-12-07)


### Dependencies

* **dev:** bump @libp2p/interface-mocks from 7.1.0 to 8.0.1 ([#399](https://github.com/libp2p/js-libp2p-kad-dht/issues/399)) ([26cbb88](https://github.com/libp2p/js-libp2p-kad-dht/commit/26cbb88772da0496b46909019ea4b371a7947b51))
* **dev:** bump sinon from 14.0.2 to 15.0.0 ([#403](https://github.com/libp2p/js-libp2p-kad-dht/issues/403)) ([f78a0ea](https://github.com/libp2p/js-libp2p-kad-dht/commit/f78a0ea8d0f387906422797668697fb66d4b3749))

## [6.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v6.0.0...v6.0.1) (2022-11-07)


### Bug Fixes

* enable and fix browser tests ([#352](https://github.com/libp2p/js-libp2p-kad-dht/issues/352)) ([5244428](https://github.com/libp2p/js-libp2p-kad-dht/commit/5244428d0a6a7c3151f2fcb043400e61a4c78a36))

## [6.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v5.0.2...v6.0.0) (2022-11-05)


### ⚠ BREAKING CHANGES

* requires @libp2p/interface-metrics v4

### Bug Fixes

* update to metrics v4 ([#398](https://github.com/libp2p/js-libp2p-kad-dht/issues/398)) ([3182cb0](https://github.com/libp2p/js-libp2p-kad-dht/commit/3182cb0dbcfa8eca0ceb243db53c43eed14c1af8))

## [5.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v5.0.1...v5.0.2) (2022-11-05)


### Dependencies

* bump it-all from 1.0.6 to 2.0.0 ([#389](https://github.com/libp2p/js-libp2p-kad-dht/issues/389)) ([0596485](https://github.com/libp2p/js-libp2p-kad-dht/commit/059648530a991cb04e8f7408791d6facf4b57e41))
* bump it-drain from 1.0.5 to 2.0.0 ([#390](https://github.com/libp2p/js-libp2p-kad-dht/issues/390)) ([fdda357](https://github.com/libp2p/js-libp2p-kad-dht/commit/fdda357118f7020469aba57122f322e6210ff907))
* bump it-first from 1.0.7 to 2.0.0 ([#391](https://github.com/libp2p/js-libp2p-kad-dht/issues/391)) ([681c24e](https://github.com/libp2p/js-libp2p-kad-dht/commit/681c24ea1cd7c65f82ca76c00c9c3051432665f8))
* bump it-length from 1.0.4 to 2.0.0 ([#394](https://github.com/libp2p/js-libp2p-kad-dht/issues/394)) ([ae07736](https://github.com/libp2p/js-libp2p-kad-dht/commit/ae0773619c80c30c2eb556a8802833c1051c3cb0))
* bump it-map from 1.0.6 to 2.0.0 ([#396](https://github.com/libp2p/js-libp2p-kad-dht/issues/396)) ([ac5101c](https://github.com/libp2p/js-libp2p-kad-dht/commit/ac5101c764a7eb1be0d531e6a61268b2a8f1a613))
* bump it-merge from 1.0.4 to 2.0.0 ([#393](https://github.com/libp2p/js-libp2p-kad-dht/issues/393)) ([1acb5f1](https://github.com/libp2p/js-libp2p-kad-dht/commit/1acb5f170351a72860bf9552ecba0f1bf98dc3b6))
* bump it-parallel from 2.0.2 to 3.0.0 ([#392](https://github.com/libp2p/js-libp2p-kad-dht/issues/392)) ([06a2c48](https://github.com/libp2p/js-libp2p-kad-dht/commit/06a2c480f88447c8631d9348ad28af5308d73eb9))
* bump it-take from 1.0.2 to 2.0.0 ([#397](https://github.com/libp2p/js-libp2p-kad-dht/issues/397)) ([4e909d2](https://github.com/libp2p/js-libp2p-kad-dht/commit/4e909d286e0bee6f423abe59216b412fe38a2563))
* **dev:** bump it-filter from 1.0.3 to 2.0.0 ([#395](https://github.com/libp2p/js-libp2p-kad-dht/issues/395)) ([5668f9c](https://github.com/libp2p/js-libp2p-kad-dht/commit/5668f9c6ea9afddc76dd41714515cea65aed1c50))
* **dev:** bump it-last from 1.0.6 to 2.0.0 ([#388](https://github.com/libp2p/js-libp2p-kad-dht/issues/388)) ([5b55239](https://github.com/libp2p/js-libp2p-kad-dht/commit/5b55239d5a85cb00ea8189fa2803a881313070cc))

## [5.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v5.0.0...v5.0.1) (2022-10-12)


### Bug Fixes

* update export ([#387](https://github.com/libp2p/js-libp2p-kad-dht/issues/387)) ([9dbbe55](https://github.com/libp2p/js-libp2p-kad-dht/commit/9dbbe55a6a525e78ed8ee8cc7b30636ff93cd18d))

## [5.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v4.0.2...v5.0.0) (2022-10-12)


### ⚠ BREAKING CHANGES

* modules no longer implement `Initializable` instead switching to constructor injection

### Bug Fixes

* remove @libp2p/components ([#386](https://github.com/libp2p/js-libp2p-kad-dht/issues/386)) ([abe5207](https://github.com/libp2p/js-libp2p-kad-dht/commit/abe52072b41d4188af59d61a78b02f38f1cc38a8)), closes [libp2p/js-libp2p-components#6](https://github.com/libp2p/js-libp2p-components/issues/6)

## [4.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v4.0.1...v4.0.2) (2022-10-11)


### Dependencies

* **dev:** bump @libp2p/peer-store from 3.1.5 to 4.0.0 ([#382](https://github.com/libp2p/js-libp2p-kad-dht/issues/382)) ([94c0dc8](https://github.com/libp2p/js-libp2p-kad-dht/commit/94c0dc850f2b7f16eaa6e70d7157c3b2a3bbf7d5))

## [4.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v4.0.0...v4.0.1) (2022-10-11)


### Dependencies

* bump @libp2p/interface-address-manager from 1.0.3 to 2.0.0 ([#383](https://github.com/libp2p/js-libp2p-kad-dht/issues/383)) ([5e7dfeb](https://github.com/libp2p/js-libp2p-kad-dht/commit/5e7dfeb0fa0479180d92e604052dbb5b16baf5f7))

## [4.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.1.0...v4.0.0) (2022-10-07)


### ⚠ BREAKING CHANGES

* bump @libp2p/components from 2.1.1 to 3.0.0 (#379)

### Dependencies

* bump @libp2p/components from 2.1.1 to 3.0.0 ([#379](https://github.com/libp2p/js-libp2p-kad-dht/issues/379)) ([124be9c](https://github.com/libp2p/js-libp2p-kad-dht/commit/124be9c3be6d49a460d7fdb3e01217fcd7729e8d))
* **dev:** bump @libp2p/interface-mocks from 4.0.3 to 6.0.0 ([#378](https://github.com/libp2p/js-libp2p-kad-dht/issues/378)) ([fc6741b](https://github.com/libp2p/js-libp2p-kad-dht/commit/fc6741b01edf5c54dfa8177aff20e035bd28f425))

## [3.1.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.6...v3.1.0) (2022-10-04)


### Features

* tag kad-close peers ([#375](https://github.com/libp2p/js-libp2p-kad-dht/issues/375)) ([df15a83](https://github.com/libp2p/js-libp2p-kad-dht/commit/df15a832f9f274b3ebea9b7752e66a149828147c))

## [3.0.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.5...v3.0.6) (2022-09-29)


### Bug Fixes

* re-enable ensuring queries run along disjoint paths ([#371](https://github.com/libp2p/js-libp2p-kad-dht/issues/371)) ([5ae4440](https://github.com/libp2p/js-libp2p-kad-dht/commit/5ae4440e7578d3d6adb557f780fcd23ce7fc13b5))


### Trivial Changes

* remove IRC badge from readme ([#374](https://github.com/libp2p/js-libp2p-kad-dht/issues/374)) ([e48754f](https://github.com/libp2p/js-libp2p-kad-dht/commit/e48754fa5f16420000804d5f8cb9f536cb7e2596))

## [3.0.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.4...v3.0.5) (2022-09-21)


### Dependencies

* update @multiformats/multiaddr to 11.0.0 ([#372](https://github.com/libp2p/js-libp2p-kad-dht/issues/372)) ([cb0bc9e](https://github.com/libp2p/js-libp2p-kad-dht/commit/cb0bc9e2ec44a7d9ba9ac3c2b6079af5b6d76840))


### Trivial Changes

* increase test timeouts ([#373](https://github.com/libp2p/js-libp2p-kad-dht/issues/373)) ([ad25fae](https://github.com/libp2p/js-libp2p-kad-dht/commit/ad25fae47426fd14ac14364e83b755837fb3a400))
* Update .github/workflows/stale.yml [skip ci] ([2236c50](https://github.com/libp2p/js-libp2p-kad-dht/commit/2236c505f756c3efa7deefe70a2c070f009c36c6))

## [3.0.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.3...v3.0.4) (2022-08-12)


### Dependencies

* update interface-datastore and datastore-level ([#367](https://github.com/libp2p/js-libp2p-kad-dht/issues/367)) ([b2f8e55](https://github.com/libp2p/js-libp2p-kad-dht/commit/b2f8e557eb9721873a401f59ddd3fa12d6ee2ba3))

## [3.0.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.2...v3.0.3) (2022-08-11)


### Dependencies

* update protons to 5.1.0 ([#364](https://github.com/libp2p/js-libp2p-kad-dht/issues/364)) ([52323ab](https://github.com/libp2p/js-libp2p-kad-dht/commit/52323ab051bc6a02084c5653d9998aaa5721b49f))

## [3.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.1...v3.0.2) (2022-08-10)


### Bug Fixes

* update deps to new versions ([#363](https://github.com/libp2p/js-libp2p-kad-dht/issues/363)) ([7d058d6](https://github.com/libp2p/js-libp2p-kad-dht/commit/7d058d6b8dfd28fd83991778bc32ff463238fe42))

## [3.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v3.0.0...v3.0.1) (2022-07-31)


### Trivial Changes

* update project config ([#356](https://github.com/libp2p/js-libp2p-kad-dht/issues/356)) ([d944d81](https://github.com/libp2p/js-libp2p-kad-dht/commit/d944d81a24875aad602b2a56bdd6a2c012e4208e))


### Dependencies

* update it-length-prefixed and protons for no-copy ops ([#357](https://github.com/libp2p/js-libp2p-kad-dht/issues/357)) ([518abfe](https://github.com/libp2p/js-libp2p-kad-dht/commit/518abfe34d7b733f7652ea72e6302a15fc5de64b))

## [3.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v2.0.0...v3.0.0) (2022-06-17)


### ⚠ BREAKING CHANGES

* Updates to new registrar API

### Features

* specify stream limits ([#348](https://github.com/libp2p/js-libp2p-kad-dht/issues/348)) ([c2a9238](https://github.com/libp2p/js-libp2p-kad-dht/commit/c2a923863c2b4dd1fd95922ffdb21b6bc45f42c8))

## [2.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.16...v2.0.0) (2022-06-15)


### ⚠ BREAKING CHANGES

* uses new single-issue libp2p interface modules

### Features

* update libp2p interfaces ([#345](https://github.com/libp2p/js-libp2p-kad-dht/issues/345)) ([273f756](https://github.com/libp2p/js-libp2p-kad-dht/commit/273f756fe9da43e9eb6184f51eae29d6d50cffac))

### [1.0.16](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.15...v1.0.16) (2022-06-01)


### Bug Fixes

* ping peers with correct protocol ([#344](https://github.com/libp2p/js-libp2p-kad-dht/issues/344)) ([e7ccf13](https://github.com/libp2p/js-libp2p-kad-dht/commit/e7ccf13df07c6a4770fb75307996fd38bfbb54ae))

### [1.0.15](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.14...v1.0.15) (2022-05-25)


### Trivial Changes

* fix readme.md ([#342](https://github.com/libp2p/js-libp2p-kad-dht/issues/342)) ([ddea70d](https://github.com/libp2p/js-libp2p-kad-dht/commit/ddea70d23faca82b269271be3fa647896cf498e7)), closes [#324](https://github.com/libp2p/js-libp2p-kad-dht/issues/324)

### [1.0.14](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.13...v1.0.14) (2022-05-24)


### Bug Fixes

* increase ping concurrency ([#341](https://github.com/libp2p/js-libp2p-kad-dht/issues/341)) ([fa7cfc1](https://github.com/libp2p/js-libp2p-kad-dht/commit/fa7cfc15134cd3909f1c12ea222bae3d1cb06360))

### [1.0.13](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.12...v1.0.13) (2022-05-23)


### Bug Fixes

* update deps ([#340](https://github.com/libp2p/js-libp2p-kad-dht/issues/340)) ([69ebfbd](https://github.com/libp2p/js-libp2p-kad-dht/commit/69ebfbd2aaa4d0fb948d2f8c0c8b329b2222aee9))

### [1.0.12](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.11...v1.0.12) (2022-05-16)


### Bug Fixes

* remove p-map dependency ([#335](https://github.com/libp2p/js-libp2p-kad-dht/issues/335)) ([b50039d](https://github.com/libp2p/js-libp2p-kad-dht/commit/b50039d1e0e7fba6ed5c8cc25777302037a0dadb))

### [1.0.11](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.10...v1.0.11) (2022-05-10)


### Bug Fixes

* encode enums correctly ([#332](https://github.com/libp2p/js-libp2p-kad-dht/issues/332)) ([af1e701](https://github.com/libp2p/js-libp2p-kad-dht/commit/af1e70179bf2889015966a48de38450289920ae1))

### [1.0.10](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.9...v1.0.10) (2022-05-06)


### Bug Fixes

* update interfaces ([#330](https://github.com/libp2p/js-libp2p-kad-dht/issues/330)) ([e10d5f5](https://github.com/libp2p/js-libp2p-kad-dht/commit/e10d5f5346adbfef5f46fa81961f8870b48210f9))

### [1.0.9](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.8...v1.0.9) (2022-05-04)


### Bug Fixes

* update interfaces ([#329](https://github.com/libp2p/js-libp2p-kad-dht/issues/329)) ([b97187e](https://github.com/libp2p/js-libp2p-kad-dht/commit/b97187ed26ec49ee8cc551f2f1e1e72dcdd9de13))

### [1.0.8](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.7...v1.0.8) (2022-05-03)


### Trivial Changes

* update aegir config ([#312](https://github.com/libp2p/js-libp2p-kad-dht/issues/312)) ([526e65e](https://github.com/libp2p/js-libp2p-kad-dht/commit/526e65ede9bc154245970bda3f63113a81ca6c6e))
* update interfaces to new version ([#327](https://github.com/libp2p/js-libp2p-kad-dht/issues/327)) ([388042b](https://github.com/libp2p/js-libp2p-kad-dht/commit/388042b239e7dc9215c4f0e0cd9d2424df4109f6))

### [1.0.7](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.6...v1.0.7) (2022-04-19)


### Bug Fixes

* return self when asked for self ([#318](https://github.com/libp2p/js-libp2p-kad-dht/issues/318)) ([c84fa2a](https://github.com/libp2p/js-libp2p-kad-dht/commit/c84fa2a7959e9c1b2f60349b7d9271df7cb992d0))

### [1.0.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.5...v1.0.6) (2022-04-17)


### Bug Fixes

* max listeners warning ([#316](https://github.com/libp2p/js-libp2p-kad-dht/issues/316)) ([18ba9c0](https://github.com/libp2p/js-libp2p-kad-dht/commit/18ba9c0b57e6aa51cbbaeea44b36888be88b1df7))

### [1.0.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.4...v1.0.5) (2022-04-14)


### Trivial Changes

* update deps ([#313](https://github.com/libp2p/js-libp2p-kad-dht/issues/313)) ([347a597](https://github.com/libp2p/js-libp2p-kad-dht/commit/347a5974edc34fb548305929bdc3af10da2a0563))

### [1.0.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.3...v1.0.4) (2022-04-09)


### Trivial Changes

* update aegir ([#311](https://github.com/libp2p/js-libp2p-kad-dht/issues/311)) ([fc44105](https://github.com/libp2p/js-libp2p-kad-dht/commit/fc44105e6c2c1ea6714201e5be26fbd7c8b10321))

### [1.0.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.2...v1.0.3) (2022-03-24)


### Bug Fixes

* update interfaces ([#305](https://github.com/libp2p/js-libp2p-kad-dht/issues/305)) ([2def2bd](https://github.com/libp2p/js-libp2p-kad-dht/commit/2def2bdcd2cf60daeb36da94c041361cc2e683cb))

### [1.0.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.1...v1.0.2) (2022-03-23)


### Bug Fixes

* add record validators and selectors ([#304](https://github.com/libp2p/js-libp2p-kad-dht/issues/304)) ([27c3948](https://github.com/libp2p/js-libp2p-kad-dht/commit/27c3948376106ba8bc80e5ac0148e64f5b066cb0))

### [1.0.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v1.0.0...v1.0.1) (2022-03-16)


### Bug Fixes

* update interfaces ([#302](https://github.com/libp2p/js-libp2p-kad-dht/issues/302)) ([940aba3](https://github.com/libp2p/js-libp2p-kad-dht/commit/940aba35018e5b34cf43d682e29176a1df37d20b))

## [1.0.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.6...v1.0.0) (2022-03-04)


### ⚠ BREAKING CHANGES

* switch to named exports, ESM only

### Features

* convert to typescript ([#300](https://github.com/libp2p/js-libp2p-kad-dht/issues/300)) ([9696346](https://github.com/libp2p/js-libp2p-kad-dht/commit/9696346bcf48e882c0126268bdec99ec01ec2023))

## [0.28.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.5...v0.28.6) (2022-01-19)



## [0.28.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.4...v0.28.5) (2022-01-19)


### Bug Fixes

* update component metric API use ([#293](https://github.com/libp2p/js-libp2p-kad-dht/issues/293)) ([c026f03](https://github.com/libp2p/js-libp2p-kad-dht/commit/c026f0389373718131ee26424b786e55285c1c5e))



## [0.28.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.3...v0.28.4) (2022-01-17)



## [0.28.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.2...v0.28.3) (2022-01-17)


### Bug Fixes

* catch not found errors ([#291](https://github.com/libp2p/js-libp2p-kad-dht/issues/291)) ([f0a4307](https://github.com/libp2p/js-libp2p-kad-dht/commit/f0a430731d5b026d80495ec1c8fc457d77c29451))



## [0.28.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.1...v0.28.2) (2022-01-15)


### Bug Fixes

* remove abort controller deps ([#276](https://github.com/libp2p/js-libp2p-kad-dht/issues/276)) ([26cd857](https://github.com/libp2p/js-libp2p-kad-dht/commit/26cd8571a0e050f4ef524f2672d604dcd1288b14))



## [0.28.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.28.0...v0.28.1) (2021-12-31)


### Bug Fixes

* catch errors from setMaxListeners ([#275](https://github.com/libp2p/js-libp2p-kad-dht/issues/275)) ([de2c601](https://github.com/libp2p/js-libp2p-kad-dht/commit/de2c601632bac41cc8b85b2d3a122f4ed24a7aed))



# [0.28.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.6...v0.28.0) (2021-12-30)


### Features

* async peer store ([#272](https://github.com/libp2p/js-libp2p-kad-dht/issues/272)) ([12804e2](https://github.com/libp2p/js-libp2p-kad-dht/commit/12804e260e76ac9b990244ff437e9147795fde3d))


### BREAKING CHANGES

* peerstore methods are now all async



## [0.27.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.5...v0.27.6) (2021-12-29)


### Bug Fixes

* return pk when found ([#273](https://github.com/libp2p/js-libp2p-kad-dht/issues/273)) ([e7d2d7f](https://github.com/libp2p/js-libp2p-kad-dht/commit/e7d2d7ff6744fda4d984bf1ca802027427726809))



## [0.27.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.4...v0.27.5) (2021-12-21)


### Bug Fixes

* silence max listeners exceeded warning ([#270](https://github.com/libp2p/js-libp2p-kad-dht/issues/270)) ([7b6c90f](https://github.com/libp2p/js-libp2p-kad-dht/commit/7b6c90fa76207a028c14609b4f8834ae9be2bf76))



## [0.27.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.3...v0.27.4) (2021-12-15)


### Features

* log component metrics ([#269](https://github.com/libp2p/js-libp2p-kad-dht/issues/269)) ([db4f7f7](https://github.com/libp2p/js-libp2p-kad-dht/commit/db4f7f7e56ff7f146112c06f18ffe93f359b8856))



## [0.27.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.2...v0.27.3) (2021-12-07)


### Bug Fixes

* add default query timeouts ([#266](https://github.com/libp2p/js-libp2p-kad-dht/issues/266)) ([4df2c3f](https://github.com/libp2p/js-libp2p-kad-dht/commit/4df2c3f1f1a8de7583e71acecb64a03e050263d4))



## [0.27.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.1...v0.27.2) (2021-12-03)


### Bug Fixes

* only provide to wan in server mode ([#264](https://github.com/libp2p/js-libp2p-kad-dht/issues/264)) ([79c0bdb](https://github.com/libp2p/js-libp2p-kad-dht/commit/79c0bdb6471adbea69383f3537c73cf8c5797de8))



## [0.27.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.27.0...v0.27.1) (2021-12-02)



# [0.27.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.7...v0.27.0) (2021-12-01)


### Bug Fixes

* do not send messages if the network is not running ([#259](https://github.com/libp2p/js-libp2p-kad-dht/issues/259)) ([50ea7aa](https://github.com/libp2p/js-libp2p-kad-dht/commit/50ea7aaa5b22fc7269ec73bf269abfcf6f35b657))


### chore

* update libp2p-crypto ([#260](https://github.com/libp2p/js-libp2p-kad-dht/issues/260)) ([64f775b](https://github.com/libp2p/js-libp2p-kad-dht/commit/64f775b34397d02eec6eb3c2ccde05abab551722))


### BREAKING CHANGES

* requires node 15+



## [0.26.7](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.6...v0.26.7) (2021-11-26)



## [0.26.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.5...v0.26.6) (2021-11-26)


### Bug Fixes

* increase time between table refresh ([#256](https://github.com/libp2p/js-libp2p-kad-dht/issues/256)) ([1471fb9](https://github.com/libp2p/js-libp2p-kad-dht/commit/1471fb94000c6f80c8a7d64b4a9ca342275a7ec8))



## [0.26.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.4...v0.26.5) (2021-11-25)


### Bug Fixes

* do not pollute routing table with useless peers ([#254](https://github.com/libp2p/js-libp2p-kad-dht/issues/254)) ([4f79899](https://github.com/libp2p/js-libp2p-kad-dht/commit/4f7989900c6239fa449841be90ebe7f0ed517316))



## [0.26.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.3...v0.26.4) (2021-11-25)


### Bug Fixes

* require at least one successful put ([#253](https://github.com/libp2p/js-libp2p-kad-dht/issues/253)) ([f7a2a02](https://github.com/libp2p/js-libp2p-kad-dht/commit/f7a2a02ef49c35bf7de1fc0d7a8256281819a740))



## [0.26.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.2...v0.26.3) (2021-11-25)


### Bug Fixes

* count successful puts ([#252](https://github.com/libp2p/js-libp2p-kad-dht/issues/252)) ([d90f1a6](https://github.com/libp2p/js-libp2p-kad-dht/commit/d90f1a61d8bfd1128312ab5daed3bf831aced74d))



## [0.26.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.1...v0.26.2) (2021-11-24)


### Bug Fixes

* remove trailing slash from datastore prefixes ([#241](https://github.com/libp2p/js-libp2p-kad-dht/issues/241)) ([2d26f9b](https://github.com/libp2p/js-libp2p-kad-dht/commit/2d26f9bbf77ceabf6cdc7904896454b82b2a8b38))



## [0.26.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.26.0...v0.26.1) (2021-11-22)


### Bug Fixes

* prefix records with key, remove disjoint queries ([#239](https://github.com/libp2p/js-libp2p-kad-dht/issues/239)) ([e31696c](https://github.com/libp2p/js-libp2p-kad-dht/commit/e31696c3a4363f2fa7c6a6534d67b57252bafe36))



# [0.26.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.25.0...v0.26.0) (2021-11-18)


### Bug Fixes

* refactor query logic ([#237](https://github.com/libp2p/js-libp2p-kad-dht/issues/237)) ([1f8bc6a](https://github.com/libp2p/js-libp2p-kad-dht/commit/1f8bc6a23d3db592606c789648f13199078e176c))


### Features

* ping old DHT peers before eviction ([#229](https://github.com/libp2p/js-libp2p-kad-dht/issues/229)) ([eff54bf](https://github.com/libp2p/js-libp2p-kad-dht/commit/eff54bf0c40f03dcff03d139d0bb275e2af175b0))



# [0.25.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.24.0...v0.25.0) (2021-09-24)


### Bug Fixes

* browser compatibility ([#226](https://github.com/libp2p/js-libp2p-kad-dht/issues/226)) ([01b7ec1](https://github.com/libp2p/js-libp2p-kad-dht/commit/01b7ec15c059653a83634020bc9668bd7d25c1a9))
* browser override path ([#228](https://github.com/libp2p/js-libp2p-kad-dht/issues/228)) ([3c737c1](https://github.com/libp2p/js-libp2p-kad-dht/commit/3c737c16399ac7e541b417f0e8b76157ed2f86ff))


### chore

* update datastore ([#227](https://github.com/libp2p/js-libp2p-kad-dht/issues/227)) ([64a3044](https://github.com/libp2p/js-libp2p-kad-dht/commit/64a304432ecc69c5a13b2af17781ea8b833295d0))


### BREAKING CHANGES

* provided datastore must implement interface-datastore@6.0.0



## [0.24.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.24.1...v0.24.2) (2021-09-14)


### Bug Fixes

* browser override path ([#228](https://github.com/libp2p/js-libp2p-kad-dht/issues/228)) ([3c737c1](https://github.com/libp2p/js-libp2p-kad-dht/commit/3c737c16399ac7e541b417f0e8b76157ed2f86ff))



## [0.24.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.24.0...v0.24.1) (2021-09-07)


### Bug Fixes

* browser compatibility ([#226](https://github.com/libp2p/js-libp2p-kad-dht/issues/226)) ([01b7ec1](https://github.com/libp2p/js-libp2p-kad-dht/commit/01b7ec15c059653a83634020bc9668bd7d25c1a9))



# [0.24.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.23.4...v0.24.0) (2021-09-03)


### Features

* periodically fill the routing table with KADIds ([#215](https://github.com/libp2p/js-libp2p-kad-dht/issues/215)) ([d812a91](https://github.com/libp2p/js-libp2p-kad-dht/commit/d812a91e7b59589e8f46b60ba23dcbb4db02d75a))


### BREAKING CHANGES

* .start() is now async and random walk has been removed



## [0.23.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.23.3...v0.23.4) (2021-09-03)


### Reverts

* Revert "feat: periodically fill the routing table with KADIds (#215)" ([dd16a28](https://github.com/libp2p/js-libp2p-kad-dht/commit/dd16a28d321e82b8c41ca942a07023b31c23f250)), closes [#215](https://github.com/libp2p/js-libp2p-kad-dht/issues/215)



## [0.23.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.23.2...v0.23.3) (2021-09-03)


### Features

* periodically fill the routing table with KADIds ([#215](https://github.com/libp2p/js-libp2p-kad-dht/issues/215)) ([10f0cc8](https://github.com/libp2p/js-libp2p-kad-dht/commit/10f0cc860b47581019dd8d9ec5b383337708679d))


### BREAKING CHANGES

* .start() is now async and random walk has been removed



## [0.23.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.22.0...v0.23.2) (2021-08-18)


### chore

* update to new multiformats ([#220](https://github.com/libp2p/js-libp2p-kad-dht/issues/220)) ([565eb00](https://github.com/libp2p/js-libp2p-kad-dht/commit/565eb003c0c5d165088d113f8caecc5f7a5a12ad))


### BREAKING CHANGES

* uses new multiformats CID class



## [0.23.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.23.0...v0.23.1) (2021-07-08)



# [0.23.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.22.0...v0.23.0) (2021-07-07)


### chore

* update to new multiformats ([#220](https://github.com/libp2p/js-libp2p-kad-dht/issues/220)) ([565eb00](https://github.com/libp2p/js-libp2p-kad-dht/commit/565eb003c0c5d165088d113f8caecc5f7a5a12ad))


### BREAKING CHANGES

* uses new multiformats CID class



# [0.22.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.21.0...v0.22.0) (2021-04-28)



# [0.21.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.20.6...v0.21.0) (2021-02-16)


### Features

* add types and update all deps ([#214](https://github.com/libp2p/js-libp2p-kad-dht/issues/214)) ([7195282](https://github.com/libp2p/js-libp2p-kad-dht/commit/71952820ef3f737204b7a615db69ae680ef652a8))



<a name="0.20.6"></a>
## [0.20.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.20.5...v0.20.6) (2021-01-26)



<a name="0.20.5"></a>
## [0.20.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.20.4...v0.20.5) (2021-01-21)


### Bug Fixes

* do not throw on empty provider list ([#212](https://github.com/libp2p/js-libp2p-kad-dht/issues/212)) ([3c2096e](https://github.com/libp2p/js-libp2p-kad-dht/commit/3c2096e))



<a name="0.20.4"></a>
## [0.20.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.20.3...v0.20.4) (2020-12-17)


### Features

* adds removeLocal function ([#211](https://github.com/libp2p/js-libp2p-kad-dht/issues/211)) ([d0db16b](https://github.com/libp2p/js-libp2p-kad-dht/commit/d0db16b))



<a name="0.20.3"></a>
## [0.20.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.20.2...v0.20.3) (2020-12-09)


### Features

* adds custom multicodec protocol option ([#206](https://github.com/libp2p/js-libp2p-kad-dht/issues/206)) ([20d57b5](https://github.com/libp2p/js-libp2p-kad-dht/commit/20d57b5))



<a name="0.20.2"></a>
## [0.20.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.20.1...v0.20.2) (2020-12-04)


### Features

* onPut and onRemove events ([#205](https://github.com/libp2p/js-libp2p-kad-dht/issues/205)) ([b28afdd](https://github.com/libp2p/js-libp2p-kad-dht/commit/b28afdd))



<a name="0.20.1"></a>
## [0.20.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.9...v0.20.1) (2020-08-11)


### Bug Fixes

* replace node buffers with uint8arrays ([#202](https://github.com/libp2p/js-libp2p-kad-dht/issues/202)) ([989be87](https://github.com/libp2p/js-libp2p-kad-dht/commit/989be87))


### BREAKING CHANGES

* - Where node Buffers were returned, now Uint8Arrays are

* chore: remove gh dep urls



<a name="0.20.0"></a>
# [0.20.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.9...v0.20.0) (2020-08-10)


### Bug Fixes

* replace node buffers with uint8arrays ([#202](https://github.com/libp2p/js-libp2p-kad-dht/issues/202)) ([989be87](https://github.com/libp2p/js-libp2p-kad-dht/commit/989be87))


### BREAKING CHANGES

* - Where node Buffers were returned, now Uint8Arrays are

* chore: remove gh dep urls



<a name="0.19.9"></a>
## [0.19.9](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.8...v0.19.9) (2020-07-10)


### Bug Fixes

* actually send the add provider rpc with addresses ([#201](https://github.com/libp2p/js-libp2p-kad-dht/issues/201)) ([f3188be](https://github.com/libp2p/js-libp2p-kad-dht/commit/f3188be))


### Features

* add support for client mode ([#200](https://github.com/libp2p/js-libp2p-kad-dht/issues/200)) ([91f6e4f](https://github.com/libp2p/js-libp2p-kad-dht/commit/91f6e4f))



<a name="0.19.8"></a>
## [0.19.8](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.7...v0.19.8) (2020-07-08)


### Bug Fixes

* check for an existing connection before using the dialer ([#199](https://github.com/libp2p/js-libp2p-kad-dht/issues/199)) ([578c5d0](https://github.com/libp2p/js-libp2p-kad-dht/commit/578c5d0))



<a name="0.19.7"></a>
## [0.19.7](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.6...v0.19.7) (2020-06-23)



<a name="0.19.6"></a>
## [0.19.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.5...v0.19.6) (2020-06-16)


### Bug Fixes

* use utils.mapParallel for parallel processing of peers ([#166](https://github.com/libp2p/js-libp2p-kad-dht/issues/166)) ([534a2d9](https://github.com/libp2p/js-libp2p-kad-dht/commit/534a2d9))



<a name="0.19.5"></a>
## [0.19.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.4...v0.19.5) (2020-06-05)


### Bug Fixes

* providers leaking resources on dht construction ([#194](https://github.com/libp2p/js-libp2p-kad-dht/issues/194)) ([59f373a](https://github.com/libp2p/js-libp2p-kad-dht/commit/59f373a))



<a name="0.19.4"></a>
## [0.19.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.3...v0.19.4) (2020-05-20)



<a name="0.19.3"></a>
## [0.19.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.2...v0.19.3) (2020-05-15)



<a name="0.19.2"></a>
## [0.19.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.1...v0.19.2) (2020-04-28)


### Bug Fixes

* add buffer ([#185](https://github.com/libp2p/js-libp2p-kad-dht/issues/185)) ([a28d279](https://github.com/libp2p/js-libp2p-kad-dht/commit/a28d279))



<a name="0.19.1"></a>
## [0.19.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.0...v0.19.1) (2020-04-27)



<a name="0.19.0"></a>
# [0.19.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.19.0-pre.0...v0.19.0) (2020-04-24)


### Chores

* peer-discovery not using peer-info ([#180](https://github.com/libp2p/js-libp2p-kad-dht/issues/180)) ([f0fb212](https://github.com/libp2p/js-libp2p-kad-dht/commit/f0fb212))


### BREAKING CHANGES

* peer event emitted with id and multiaddrs properties instead of peer-info



<a name="0.19.0-pre.0"></a>
# [0.19.0-pre.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.6...v0.19.0-pre.0) (2020-04-16)


### Chores

* use new peer store api ([#179](https://github.com/libp2p/js-libp2p-kad-dht/issues/179)) ([194c701](https://github.com/libp2p/js-libp2p-kad-dht/commit/194c701))


### BREAKING CHANGES

* uses new peer-store api



<a name="0.18.6"></a>
## [0.18.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.5...v0.18.6) (2020-03-26)



<a name="0.18.5"></a>
## [0.18.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.4...v0.18.5) (2020-02-14)


### Bug Fixes

* remove use of assert module ([#173](https://github.com/libp2p/js-libp2p-kad-dht/issues/173)) ([de85eb6](https://github.com/libp2p/js-libp2p-kad-dht/commit/de85eb6))



<a name="0.18.4"></a>
## [0.18.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.3...v0.18.4) (2020-02-05)



<a name="0.18.3"></a>
## [0.18.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.2...v0.18.3) (2019-12-12)


### Bug Fixes

* dont use peer ids in sets ([#165](https://github.com/libp2p/js-libp2p-kad-dht/issues/165)) ([e12e540](https://github.com/libp2p/js-libp2p-kad-dht/commit/e12e540))



<a name="0.18.2"></a>
## [0.18.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.1...v0.18.2) (2019-12-06)


### Bug Fixes

* get many should not fail if found locally ([#161](https://github.com/libp2p/js-libp2p-kad-dht/issues/161)) ([091db13](https://github.com/libp2p/js-libp2p-kad-dht/commit/091db13))



<a name="0.18.1"></a>
## [0.18.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.18.0...v0.18.1) (2019-12-05)


### Bug Fixes

* find providers should yield when found locally ([#160](https://github.com/libp2p/js-libp2p-kad-dht/issues/160)) ([e40834a](https://github.com/libp2p/js-libp2p-kad-dht/commit/e40834a))



<a name="0.18.0"></a>
# [0.18.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.17.1...v0.18.0) (2019-11-30)


### Features

* find providers and closest peers return async iterable ([#157](https://github.com/libp2p/js-libp2p-kad-dht/issues/157)) ([f0e6800](https://github.com/libp2p/js-libp2p-kad-dht/commit/f0e6800))


### BREAKING CHANGES

* API for find providers and closest peers return async iterable instead of an array of PeerInfo



<a name="0.17.1"></a>
## [0.17.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.17.0...v0.17.1) (2019-11-28)


### Bug Fixes

* remove extraneous message size filter ([#156](https://github.com/libp2p/js-libp2p-kad-dht/issues/156)) ([58b6b36](https://github.com/libp2p/js-libp2p-kad-dht/commit/58b6b36))



<a name="0.17.0"></a>
# [0.17.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.16.1...v0.17.0) (2019-11-26)


### Bug Fixes

* stop and start should not fail ([#152](https://github.com/libp2p/js-libp2p-kad-dht/issues/152)) ([eee2f61](https://github.com/libp2p/js-libp2p-kad-dht/commit/eee2f61))


### Code Refactoring

* async await ([#148](https://github.com/libp2p/js-libp2p-kad-dht/issues/148)) ([c49fa92](https://github.com/libp2p/js-libp2p-kad-dht/commit/c49fa92))


### BREAKING CHANGES

* Switch to using async/await and async iterators.

Co-Authored-By: Jacob Heun <jacobheun@gmail.com>



<a name="0.16.1"></a>
## [0.16.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.16.0...v0.16.1) (2019-10-21)



<a name="0.16.0"></a>
# [0.16.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.15.3...v0.16.0) (2019-08-16)


### Code Refactoring

* use async datastore ([#140](https://github.com/libp2p/js-libp2p-kad-dht/issues/140)) ([daf9b00](https://github.com/libp2p/js-libp2p-kad-dht/commit/daf9b00))


### BREAKING CHANGES

* The DHT now requires its datastore to have
a promise based api, instead of callbacks. Datastores that use
ipfs/interface-datastore@0.7 or later should be used.
https://github.com/ipfs/interface-datastore/releases/tag/v0.7.0



<a name="0.15.3"></a>
## [0.15.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.15.2...v0.15.3) (2019-07-29)


### Bug Fixes

* _findNProvidersAsync discarding search results ([#137](https://github.com/libp2p/js-libp2p-kad-dht/issues/137)) ([e656c6b](https://github.com/libp2p/js-libp2p-kad-dht/commit/e656c6b))



<a name="0.15.2"></a>
## [0.15.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.15.1...v0.15.2) (2019-05-31)


### Bug Fixes

* favour providers peerInfo over sender peerInfo in ADD_PROVIDER ([#129](https://github.com/libp2p/js-libp2p-kad-dht/issues/129)) ([6da26b0](https://github.com/libp2p/js-libp2p-kad-dht/commit/6da26b0))



<a name="0.15.1"></a>
## [0.15.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.15.0...v0.15.1) (2019-05-30)


### Bug Fixes

* in _findNProviders correctly calculate pathSize ([5841dfe](https://github.com/libp2p/js-libp2p-kad-dht/commit/5841dfe))
* send correct payload in ADD_PROVIDER RPC ([#127](https://github.com/libp2p/js-libp2p-kad-dht/issues/127)) ([8d92d5a](https://github.com/libp2p/js-libp2p-kad-dht/commit/8d92d5a))


### Features

* use promisify-es6 instead of pify ([1d228e0](https://github.com/libp2p/js-libp2p-kad-dht/commit/1d228e0))



<a name="0.15.0"></a>
# [0.15.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.15...v0.15.0) (2019-05-13)


### Chores

* update cids dependency ([#117](https://github.com/libp2p/js-libp2p-kad-dht/issues/117)) ([04e213a](https://github.com/libp2p/js-libp2p-kad-dht/commit/04e213a))


### BREAKING CHANGES

* v1 CIDs are now encoded in base32 when stringified.

https://github.com/ipfs/js-ipfs/issues/1995

License: MIT
Signed-off-by: Alan Shaw <alan.shaw@protocol.ai>



<a name="0.14.15"></a>
## [0.14.15](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.14...v0.14.15) (2019-05-10)


### Bug Fixes

* query stop with query not initialized ([b29dfde](https://github.com/libp2p/js-libp2p-kad-dht/commit/b29dfde))



<a name="0.14.14"></a>
## [0.14.14](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.13...v0.14.14) (2019-05-08)


### Bug Fixes

* performance improvements ([#107](https://github.com/libp2p/js-libp2p-kad-dht/issues/107)) ([ddf80fe](https://github.com/libp2p/js-libp2p-kad-dht/commit/ddf80fe))



<a name="0.14.13"></a>
## [0.14.13](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.12...v0.14.13) (2019-04-22)


### Bug Fixes

* random walk ([#104](https://github.com/libp2p/js-libp2p-kad-dht/issues/104)) ([9db17eb](https://github.com/libp2p/js-libp2p-kad-dht/commit/9db17eb))


### Features

* add delay support to random walk ([#101](https://github.com/libp2p/js-libp2p-kad-dht/issues/101)) ([7b70fa7](https://github.com/libp2p/js-libp2p-kad-dht/commit/7b70fa7))
* limit scope of queries to k closest peers ([#97](https://github.com/libp2p/js-libp2p-kad-dht/issues/97)) ([f03619e](https://github.com/libp2p/js-libp2p-kad-dht/commit/f03619e))



<a name="0.14.12"></a>
## [0.14.12](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.11...v0.14.12) (2019-04-04)


### Bug Fixes

* stop running queries on shutdown ([#95](https://github.com/libp2p/js-libp2p-kad-dht/issues/95)) ([e137297](https://github.com/libp2p/js-libp2p-kad-dht/commit/e137297))



<a name="0.14.11"></a>
## [0.14.11](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.10...v0.14.11) (2019-03-28)


### Bug Fixes

* ensure queries stop after error or success ([#93](https://github.com/libp2p/js-libp2p-kad-dht/issues/93)) ([0e55b20](https://github.com/libp2p/js-libp2p-kad-dht/commit/0e55b20))
* getMany with nvals=1 now goes out to network if no local val ([#91](https://github.com/libp2p/js-libp2p-kad-dht/issues/91)) ([478ee88](https://github.com/libp2p/js-libp2p-kad-dht/commit/478ee88))



<a name="0.14.10"></a>
## [0.14.10](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.9...v0.14.10) (2019-03-27)


### Bug Fixes

* false discovery ([#92](https://github.com/libp2p/js-libp2p-kad-dht/issues/92)) ([466c992](https://github.com/libp2p/js-libp2p-kad-dht/commit/466c992))



<a name="0.14.9"></a>
## [0.14.9](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.8...v0.14.9) (2019-03-18)


### Bug Fixes

* reduce bundle size ([#90](https://github.com/libp2p/js-libp2p-kad-dht/issues/90)) ([f79eeb2](https://github.com/libp2p/js-libp2p-kad-dht/commit/f79eeb2))



<a name="0.14.8"></a>
## [0.14.8](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.7...v0.14.8) (2019-03-13)


### Bug Fixes

* incoming message should not connect to peers ([#88](https://github.com/libp2p/js-libp2p-kad-dht/issues/88)) ([8c16b81](https://github.com/libp2p/js-libp2p-kad-dht/commit/8c16b81))



<a name="0.14.7"></a>
## [0.14.7](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.6...v0.14.7) (2019-03-04)


### Bug Fixes

* put query for closest peers ([#85](https://github.com/libp2p/js-libp2p-kad-dht/issues/85)) ([84a40cd](https://github.com/libp2p/js-libp2p-kad-dht/commit/84a40cd))



<a name="0.14.6"></a>
## [0.14.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.5...v0.14.6) (2019-02-25)


### Bug Fixes

* specify # of peers for successful put ([#72](https://github.com/libp2p/js-libp2p-kad-dht/issues/72)) ([97e8e60](https://github.com/libp2p/js-libp2p-kad-dht/commit/97e8e60))


### Features

* expose randomwalk parameters in config ([#77](https://github.com/libp2p/js-libp2p-kad-dht/issues/77)) ([dc5a67f](https://github.com/libp2p/js-libp2p-kad-dht/commit/dc5a67f))



<a name="0.14.5"></a>
## [0.14.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.4...v0.14.5) (2019-02-05)


### Features

* emit event on peer connected ([#66](https://github.com/libp2p/js-libp2p-kad-dht/issues/66)) ([ba0a537](https://github.com/libp2p/js-libp2p-kad-dht/commit/ba0a537))



<a name="0.14.4"></a>
## [0.14.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.3...v0.14.4) (2019-01-14)



<a name="0.14.3"></a>
## [0.14.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.2...v0.14.3) (2019-01-04)



<a name="0.14.2"></a>
## [0.14.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.1...v0.14.2) (2019-01-04)



<a name="0.14.1"></a>
## [0.14.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.14.0...v0.14.1) (2018-12-11)


### Bug Fixes

* typo get many option ([#63](https://github.com/libp2p/js-libp2p-kad-dht/issues/63)) ([de5a9fb](https://github.com/libp2p/js-libp2p-kad-dht/commit/de5a9fb))



<a name="0.14.0"></a>
# [0.14.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.13.0...v0.14.0) (2018-12-11)


### Chores

* update options timeout property ([#62](https://github.com/libp2p/js-libp2p-kad-dht/issues/62)) ([3046b54](https://github.com/libp2p/js-libp2p-kad-dht/commit/3046b54))


### BREAKING CHANGES

* get, getMany, findProviders and findPeer do not accept a timeout number anymore. It must be a property of an object options.

Co-Authored-By: vasco-santos <vasco.santos@ua.pt>



<a name="0.13.0"></a>
# [0.13.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.12.1...v0.13.0) (2018-12-05)


### Bug Fixes

* make 'find peer query' test reliable ([#58](https://github.com/libp2p/js-libp2p-kad-dht/issues/58)) ([54336dd](https://github.com/libp2p/js-libp2p-kad-dht/commit/54336dd))


### Features

* run queries on disjoint paths ([#37](https://github.com/libp2p/js-libp2p-kad-dht/issues/37)) ([#39](https://github.com/libp2p/js-libp2p-kad-dht/issues/39)) ([742b3fb](https://github.com/libp2p/js-libp2p-kad-dht/commit/742b3fb))



<a name="0.12.1"></a>
## [0.12.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.12.0...v0.12.1) (2018-11-30)


### Features

* allow configurable validators and selectors ([#57](https://github.com/libp2p/js-libp2p-kad-dht/issues/57)) ([b731a1d](https://github.com/libp2p/js-libp2p-kad-dht/commit/b731a1d))



<a name="0.12.0"></a>
# [0.12.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.11.1...v0.12.0) (2018-11-22)



<a name="0.11.1"></a>
## [0.11.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.11.0...v0.11.1) (2018-11-12)



<a name="0.11.0"></a>
# [0.11.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.6...v0.11.0) (2018-11-09)


### Bug Fixes

* record outdated local correction ([#49](https://github.com/libp2p/js-libp2p-kad-dht/issues/49)) ([d1869ed](https://github.com/libp2p/js-libp2p-kad-dht/commit/d1869ed))


### Features

* select first record when no selector function ([#51](https://github.com/libp2p/js-libp2p-kad-dht/issues/51)) ([683a903](https://github.com/libp2p/js-libp2p-kad-dht/commit/683a903))



<a name="0.10.6"></a>
## [0.10.6](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.5...v0.10.6) (2018-10-25)



<a name="0.10.5"></a>
## [0.10.5](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.4...v0.10.5) (2018-10-01)


### Features

* start random walk and allow configuration for disabling ([#42](https://github.com/libp2p/js-libp2p-kad-dht/issues/42)) ([abe9407](https://github.com/libp2p/js-libp2p-kad-dht/commit/abe9407))



<a name="0.10.4"></a>
## [0.10.4](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.3...v0.10.4) (2018-09-27)


### Bug Fixes

* find peer and providers options ([#45](https://github.com/libp2p/js-libp2p-kad-dht/issues/45)) ([bba7500](https://github.com/libp2p/js-libp2p-kad-dht/commit/bba7500))



<a name="0.10.3"></a>
## [0.10.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.2...v0.10.3) (2018-09-20)


### Bug Fixes

* dht get options ([#40](https://github.com/libp2p/js-libp2p-kad-dht/issues/40)) ([0a2f9fe](https://github.com/libp2p/js-libp2p-kad-dht/commit/0a2f9fe))



<a name="0.10.2"></a>
## [0.10.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.0...v0.10.2) (2018-08-29)


### Bug Fixes

* dont read when just doing a write ([7a92139](https://github.com/libp2p/js-libp2p-kad-dht/commit/7a92139))
* make findProviders treat timeout the same as findPeer ([#35](https://github.com/libp2p/js-libp2p-kad-dht/issues/35)) ([fcdb01d](https://github.com/libp2p/js-libp2p-kad-dht/commit/fcdb01d))



<a name="0.10.1"></a>
## [0.10.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.10.0...v0.10.1) (2018-07-13)


### Bug Fixes

* dont read when just doing a write ([7a92139](https://github.com/libp2p/js-libp2p-kad-dht/commit/7a92139))



<a name="0.10.0"></a>
# [0.10.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.9.0...v0.10.0) (2018-04-05)



<a name="0.9.0"></a>
# [0.9.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.8.0...v0.9.0) (2018-03-15)


### Features

* upgrade the discovery service to random-walk ([b8e0f72](https://github.com/libp2p/js-libp2p-kad-dht/commit/b8e0f72))



<a name="0.8.0"></a>
# [0.8.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.7.0...v0.8.0) (2018-02-07)



<a name="0.7.0"></a>
# [0.7.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.6.0...v0.7.0) (2018-02-07)


### Bug Fixes

* release providers resources ([#23](https://github.com/libp2p/js-libp2p-kad-dht/issues/23)) ([ff87f4b](https://github.com/libp2p/js-libp2p-kad-dht/commit/ff87f4b))


### Features

* use libp2p-switch ([054e5e5](https://github.com/libp2p/js-libp2p-kad-dht/commit/054e5e5))



<a name="0.6.3"></a>
## [0.6.3](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.6.2...v0.6.3) (2018-01-30)



<a name="0.6.2"></a>
## [0.6.2](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.6.1...v0.6.2) (2018-01-30)



<a name="0.6.1"></a>
## [0.6.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.6.0...v0.6.1) (2018-01-30)


### Bug Fixes

* release providers resources ([#23](https://github.com/libp2p/js-libp2p-kad-dht/issues/23)) ([ff87f4b](https://github.com/libp2p/js-libp2p-kad-dht/commit/ff87f4b))



<a name="0.6.0"></a>
# [0.6.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.5.1...v0.6.0) (2017-11-09)



<a name="0.5.1"></a>
## [0.5.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.5.0...v0.5.1) (2017-09-07)


### Features

* replace protocol-buffers with protons ([#16](https://github.com/libp2p/js-libp2p-kad-dht/issues/16)) ([de259ff](https://github.com/libp2p/js-libp2p-kad-dht/commit/de259ff))



<a name="0.5.0"></a>
# [0.5.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.4.1...v0.5.0) (2017-09-03)


### Features

* p2p addrs situation ([#15](https://github.com/libp2p/js-libp2p-kad-dht/issues/15)) ([3870dd2](https://github.com/libp2p/js-libp2p-kad-dht/commit/3870dd2))



<a name="0.4.1"></a>
## [0.4.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.4.0...v0.4.1) (2017-07-22)



<a name="0.4.0"></a>
# [0.4.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.3.0...v0.4.0) (2017-07-22)



<a name="0.3.0"></a>
# [0.3.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.2.1...v0.3.0) (2017-07-17)


### Bug Fixes

* no more circular dependency, become a good block of libp2p ([#13](https://github.com/libp2p/js-libp2p-kad-dht/issues/13)) ([810be4d](https://github.com/libp2p/js-libp2p-kad-dht/commit/810be4d))



<a name="0.2.1"></a>
## [0.2.1](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.2.0...v0.2.1) (2017-07-13)



<a name="0.2.0"></a>
# [0.2.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/v0.1.0...v0.2.0) (2017-07-07)


### Features

* using libp2p new state methods ([#12](https://github.com/libp2p/js-libp2p-kad-dht/issues/12)) ([982f789](https://github.com/libp2p/js-libp2p-kad-dht/commit/982f789))



<a name="0.1.0"></a>
# [0.1.0](https://github.com/libp2p/js-libp2p-kad-dht/compare/4bd1fbc...v0.1.0) (2017-04-07)


### Features

* v0.1.0 ([4bd1fbc](https://github.com/libp2p/js-libp2p-kad-dht/commit/4bd1fbc))
