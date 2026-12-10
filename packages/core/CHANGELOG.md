# Changelog

## [0.9.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.8.0...core-v0.9.0) (2026-12-10)


### Features

* **core,cli:** warn in check when a version file drifts from its tag [TARE-89] ([#242](https://github.com/abinnovision/tallyrelease/issues/242)) ([3302e8f](https://github.com/abinnovision/tallyrelease/commit/3302e8f1e3eebfcff6cddc823a602fb6de3d9e23))
* support commit overrides in PR bodies ([#239](https://github.com/abinnovision/tallyrelease/issues/239)) ([3c872af](https://github.com/abinnovision/tallyrelease/commit/3c872af85838833346525ddb7f445df053948a80))


### Bug Fixes

* **deps:** bump the production-dependencies group across 1 directory with 2 updates ([#223](https://github.com/abinnovision/tallyrelease/issues/223)) ([a74ddfb](https://github.com/abinnovision/tallyrelease/commit/a74ddfbf7e69297da7ff92f99565a872e23db50e))

## [0.8.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.7.0...core-v0.8.0) (2026-11-18)


### Features

* terraform plugin for Terraform and OpenTofu modules ([#225](https://github.com/abinnovision/tallyrelease/issues/225)) ([f0d1e0e](https://github.com/abinnovision/tallyrelease/commit/f0d1e0e6792fb0e7773485f686957529ae36c0e9))

## [0.7.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.6.0...core-v0.7.0) (2026-11-08)


### Features

* filter absorption by dependency kind ([#215](https://github.com/abinnovision/tallyrelease/issues/215)) ([101307a](https://github.com/abinnovision/tallyrelease/commit/101307abc915fa17088a83fa172c6919a72fa7e4))
* group tagFormat replaces member tags ([#218](https://github.com/abinnovision/tallyrelease/issues/218)) ([19306a5](https://github.com/abinnovision/tallyrelease/commit/19306a5734eff7dd89ecb95661ec28aad2110601))
* one GitHub release per fixed group with releaseTag ([#217](https://github.com/abinnovision/tallyrelease/issues/217)) ([1278b6e](https://github.com/abinnovision/tallyrelease/commit/1278b6ea5516cfa47902a654e07e7f49eaf2b69d))

## [0.6.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.5.0...core-v0.6.0) (2026-11-07)


### Features

* **cli:** accept buildNumber unit overlays ([#175](https://github.com/abinnovision/tallyrelease/issues/175)) ([08260b4](https://github.com/abinnovision/tallyrelease/commit/08260b4a3cfb3a0aba9df26880f33905b2b710a3))
* **core,cli:** add the nightly prerelease channel ([#206](https://github.com/abinnovision/tallyrelease/issues/206)) ([ffc48ca](https://github.com/abinnovision/tallyrelease/commit/ffc48ca23f80f7d242ce60ddb75628b1f8822163))
* **core:** add scope-based attribution ([#180](https://github.com/abinnovision/tallyrelease/issues/180)) ([fef96fd](https://github.com/abinnovision/tallyrelease/commit/fef96fdc4b3b455557da02ab440889cd80358b72))
* **core:** compute build numbers for release list entries ([#176](https://github.com/abinnovision/tallyrelease/issues/176)) ([6663687](https://github.com/abinnovision/tallyrelease/commit/66636870a8536a63d8627de092b48a336614cc78))
* **core:** write version files without changelogs ([#198](https://github.com/abinnovision/tallyrelease/issues/198)) ([90cec17](https://github.com/abinnovision/tallyrelease/commit/90cec17cc9ae6c9d482ea7043e0b17026f8ba008))
* open prerelease PRs and reconcile them into GitHub prereleases ([#163](https://github.com/abinnovision/tallyrelease/issues/163)) ([a82f58c](https://github.com/abinnovision/tallyrelease/commit/a82f58ca529979f60abe8c466b2dd60934f428bc))
* plan prerelease cuts ([#162](https://github.com/abinnovision/tallyrelease/issues/162)) ([59423ae](https://github.com/abinnovision/tallyrelease/commit/59423aecf0e2fb596c6a78d53d042444919fd840))


### Bug Fixes

* **core:** apply releasePr set on glob unit keys ([#203](https://github.com/abinnovision/tallyrelease/issues/203)) ([f8e542d](https://github.com/abinnovision/tallyrelease/commit/f8e542d7349a0c58bf929d8738d71783d2d3ba64))
* **core:** name all plugins in E_PLUGIN_UNKNOWN and keep breaking footer order ([#201](https://github.com/abinnovision/tallyrelease/issues/201)) ([3634620](https://github.com/abinnovision/tallyrelease/commit/3634620a5423c25f5a42909a50a8ae71e53d53e1))

## [0.5.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.4.1...core-v0.5.0) (2026-11-01)


### Features

* **core:** add calver scheme ([#145](https://github.com/abinnovision/tallyrelease/issues/145)) ([3dfb7e7](https://github.com/abinnovision/tallyrelease/commit/3dfb7e76e615ae55da27a66453289db9135f60b4))
* **core:** add changelog plugin hook ([#131](https://github.com/abinnovision/tallyrelease/issues/131)) ([b258709](https://github.com/abinnovision/tallyrelease/commit/b2587092839aeba8aaaac4118fa13eb0347f56b4))
* **core:** add flutter scheme ([#146](https://github.com/abinnovision/tallyrelease/issues/146)) ([46239ff](https://github.com/abinnovision/tallyrelease/commit/46239ff0917530309d05b9c459847e95f0e4e91d))
* **core:** add schemeConformance to testing/conformance ([#113](https://github.com/abinnovision/tallyrelease/issues/113)) ([764df33](https://github.com/abinnovision/tallyrelease/commit/764df33adcb3f6fda03f27e52974b0609a1de71d))
* **core:** add validate plugin hook ([#130](https://github.com/abinnovision/tallyrelease/issues/130)) ([11e3d7e](https://github.com/abinnovision/tallyrelease/commit/11e3d7e8aeded2a42b39400118f6ba6a8dcba266))
* **core:** delete files consumed by released intent changes ([#141](https://github.com/abinnovision/tallyrelease/issues/141)) ([ce538f6](https://github.com/abinnovision/tallyrelease/commit/ce538f62a9ea5876f5af654a15e0b9fce27ce62c))
* **core:** export tag format helpers ([#120](https://github.com/abinnovision/tallyrelease/issues/120)) ([3357af8](https://github.com/abinnovision/tallyrelease/commit/3357af897518c8898560dd56d2cb68cdc8e2dd48))
* **core:** rewrite version markers in configured files ([#132](https://github.com/abinnovision/tallyrelease/issues/132)) ([c43bbbc](https://github.com/abinnovision/tallyrelease/commit/c43bbbc46865a587a6005b6d312da16b008bb7a4))
* generate docs from the config schema and typed error code registries ([#82](https://github.com/abinnovision/tallyrelease/issues/82)) ([9ee6b60](https://github.com/abinnovision/tallyrelease/commit/9ee6b6048cefaf74c9bd63403ab2db3badbc8b11))
* **plugins:** add dart plugin ([#147](https://github.com/abinnovision/tallyrelease/issues/147)) ([2c7c229](https://github.com/abinnovision/tallyrelease/commit/2c7c2297aa186db84e572fb266cadc252a2e3270))


### Bug Fixes

* **core:** import the testing fakes without vitest ([#76](https://github.com/abinnovision/tallyrelease/issues/76)) ([91c69dc](https://github.com/abinnovision/tallyrelease/commit/91c69dc36c5cb4fbd47cec360559450893842d52))

## [0.4.1](https://github.com/abinnovision/tallyrelease/compare/core-v0.4.0...core-v0.4.1) (2026-10-17)


### Miscellaneous Chores

* **core:** Synchronize tallyrelease versions

## [0.4.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.3.2...core-v0.4.0) (2026-10-17)


### Features

* add a forge object to released entries ([#60](https://github.com/abinnovision/tallyrelease/issues/60)) ([7647a2d](https://github.com/abinnovision/tallyrelease/commit/7647a2d2d018a4fc2a8d09417491f80866f8b8ea))
* **cli:** suggest a maintenance branch in major release PRs ([#55](https://github.com/abinnovision/tallyrelease/issues/55)) ([bc13891](https://github.com/abinnovision/tallyrelease/commit/bc138913fd6db49c25ff0871d0506a62fc0521ac))
* **core:** accept glob keys in unit overlays ([#61](https://github.com/abinnovision/tallyrelease/issues/61)) ([32c19b4](https://github.com/abinnovision/tallyrelease/commit/32c19b4258d9b6eed098bb9709fd9879542b9c3a))
* **core:** keep releases at HEAD in the build set ([#62](https://github.com/abinnovision/tallyrelease/issues/62)) ([2e4c1ea](https://github.com/abinnovision/tallyrelease/commit/2e4c1ea81b3885c75a057a22765aae26c07ba302))
* list propagated changes on release entries and drop deprecated fields ([#66](https://github.com/abinnovision/tallyrelease/issues/66)) ([df5ead8](https://github.com/abinnovision/tallyrelease/commit/df5ead84d5be8def8601d037f80d8b65edca443c))
* mark the latest release of each unit ([#63](https://github.com/abinnovision/tallyrelease/issues/63)) ([3b7a7cb](https://github.com/abinnovision/tallyrelease/commit/3b7a7cb4b0f51568d909acad0e6c209b79575713))

## [0.3.2](https://github.com/abinnovision/tallyrelease/compare/core-v0.3.1...core-v0.3.2) (2026-10-16)


### Miscellaneous Chores

* **core:** Synchronize tallyrelease versions

## [0.3.1](https://github.com/abinnovision/tallyrelease/compare/core-v0.3.0...core-v0.3.1) (2026-10-16)


### Bug Fixes

* **core:** count prereleases from a unit's introduction without a line base ([#48](https://github.com/abinnovision/tallyrelease/issues/48)) ([06a591b](https://github.com/abinnovision/tallyrelease/commit/06a591b3522cf60ce5bde56e393f464617ffa101))

## [0.3.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.2.0...core-v0.3.0) (2026-10-16)


### Features

* **cli:** add tallyrelease pr for shared and separate release PRs ([#34](https://github.com/abinnovision/tallyrelease/issues/34)) ([5dbb294](https://github.com/abinnovision/tallyrelease/commit/5dbb2944a6f9535511710cbcfa5c6ddfccb14fe8))
* **cli:** add tallyrelease run and fill released in plans ([#36](https://github.com/abinnovision/tallyrelease/issues/36)) ([8d90546](https://github.com/abinnovision/tallyrelease/commit/8d905469ed398a6daaa0e09f4fd9eb9c4c79c818))
* **core:** add changelog writer, release items and PR marker ([#30](https://github.com/abinnovision/tallyrelease/issues/30)) ([e74244e](https://github.com/abinnovision/tallyrelease/commit/e74244ebc4752e3de39614159ef0761f1cd2a33c))
* tag merged release PRs with tallyrelease release ([#35](https://github.com/abinnovision/tallyrelease/issues/35)) ([0058045](https://github.com/abinnovision/tallyrelease/commit/005804542b3f0b18a1a5afdb1a559231f8d10b4d))
* write version files and changelogs with tallyrelease version ([#33](https://github.com/abinnovision/tallyrelease/issues/33)) ([5961ce0](https://github.com/abinnovision/tallyrelease/commit/5961ce0c56b7ddbb4bff2cf154d5b5556212e8cb))

## [0.2.0](https://github.com/abinnovision/tallyrelease/compare/core-v0.1.1...core-v0.2.0) (2026-10-15)


### Features

* add fixed groups ([#23](https://github.com/abinnovision/tallyrelease/issues/23)) ([9822ded](https://github.com/abinnovision/tallyrelease/commit/9822dedcb572b852348e7df3577d101bf4d70e62))
* **cli:** add plan and explain commands ([#20](https://github.com/abinnovision/tallyrelease/issues/20)) ([4a68ff1](https://github.com/abinnovision/tallyrelease/commit/4a68ff10092b44fb994fd62f86a51b7af4bdbd5f))
* **core:** absorb internal changes as patch by default ([#22](https://github.com/abinnovision/tallyrelease/issues/22)) ([947b85f](https://github.com/abinnovision/tallyrelease/commit/947b85fd442ca650f0a47ee2349ffe41b9ea5b69))
* **core:** absorb unreleased dependencies and propagate releases ([#19](https://github.com/abinnovision/tallyrelease/issues/19)) ([bb987ba](https://github.com/abinnovision/tallyrelease/commit/bb987ba04fec52cea611cd0b8c9ed2e851fb0c9c))
* **core:** add semver scheme and conventional commit parser ([#16](https://github.com/abinnovision/tallyrelease/issues/16)) ([2012c0b](https://github.com/abinnovision/tallyrelease/commit/2012c0ba035d551335f14ba709ec6db5d5ea1582))
* **core:** compute release versions with computePlan ([#18](https://github.com/abinnovision/tallyrelease/issues/18)) ([0341c3e](https://github.com/abinnovision/tallyrelease/commit/0341c3eea127abf32c1eda59344481a3ee506e84))
* **core:** match unit tags and collect plan facts ([#17](https://github.com/abinnovision/tallyrelease/issues/17)) ([828f9bd](https://github.com/abinnovision/tallyrelease/commit/828f9bd427b6e69419bdbb00d6570edee0cd9e0e))
* enforce maintenance branch limits ([#24](https://github.com/abinnovision/tallyrelease/issues/24)) ([c5e382b](https://github.com/abinnovision/tallyrelease/commit/c5e382bb1d58430555b85d8076659272353c1e30))

## [0.1.1](https://github.com/abinnovision/tallyrelease/compare/core-v0.1.0...core-v0.1.1) (2026-10-15)


### Bug Fixes

* add unit tags and an affected --tag filter ([#14](https://github.com/abinnovision/tallyrelease/issues/14)) ([733e556](https://github.com/abinnovision/tallyrelease/commit/733e55642dc582e24e06d2e2b118110547ace742))

## 0.1.0 (2026-10-15)


### Features

* bootstrap tallyrelease with build selection (v0.1) ([#1](https://github.com/abinnovision/tallyrelease/issues/1)) ([4efde72](https://github.com/abinnovision/tallyrelease/commit/4efde72e32091df3c84a2b497272a3a0efdac659))
* **cli:** align human-readable output and add a local build base ([#8](https://github.com/abinnovision/tallyrelease/issues/8)) ([96cb5f0](https://github.com/abinnovision/tallyrelease/commit/96cb5f010f3090806da4317a50c23ba17884c5c5))
* make units build-only unless opted into release ([#6](https://github.com/abinnovision/tallyrelease/issues/6)) ([4b01768](https://github.com/abinnovision/tallyrelease/commit/4b0176809d38504eec22e35168f57ca17840ef13))


### Bug Fixes

* **cli:** clearer errors and package docs for the 0.1.0 release ([#11](https://github.com/abinnovision/tallyrelease/issues/11)) ([85fc7ed](https://github.com/abinnovision/tallyrelease/commit/85fc7ed70693bae01c9b90319d808f72f5eef6f6))
