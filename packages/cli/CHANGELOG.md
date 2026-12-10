# Changelog

## [0.9.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.8.0...cli-v0.9.0) (2026-12-10)


### Features

* **cli:** support .config/tallyrelease.yaml ([#234](https://github.com/abinnovision/tallyrelease/issues/234)) ([0e8a114](https://github.com/abinnovision/tallyrelease/commit/0e8a11401b8c8223ad4e6f7e2c516e3914b52a6f))
* **core,cli:** warn in check when a version file drifts from its tag [TARE-89] ([#242](https://github.com/abinnovision/tallyrelease/issues/242)) ([3302e8f](https://github.com/abinnovision/tallyrelease/commit/3302e8f1e3eebfcff6cddc823a602fb6de3d9e23))
* support commit overrides in PR bodies ([#239](https://github.com/abinnovision/tallyrelease/issues/239)) ([3c872af](https://github.com/abinnovision/tallyrelease/commit/3c872af85838833346525ddb7f445df053948a80))


### Bug Fixes

* **deps:** bump the production-dependencies group across 1 directory with 2 updates ([#223](https://github.com/abinnovision/tallyrelease/issues/223)) ([a74ddfb](https://github.com/abinnovision/tallyrelease/commit/a74ddfbf7e69297da7ff92f99565a872e23db50e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.9.0
    * @tallyrelease/plugins bumped to 0.9.0

## [0.8.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.7.0...cli-v0.8.0) (2026-11-18)


### Features

* terraform plugin for Terraform and OpenTofu modules ([#225](https://github.com/abinnovision/tallyrelease/issues/225)) ([f0d1e0e](https://github.com/abinnovision/tallyrelease/commit/f0d1e0e6792fb0e7773485f686957529ae36c0e9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.8.0
    * @tallyrelease/plugins bumped to 0.8.0

## [0.7.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.6.0...cli-v0.7.0) (2026-11-08)


### Features

* filter absorption by dependency kind ([#215](https://github.com/abinnovision/tallyrelease/issues/215)) ([101307a](https://github.com/abinnovision/tallyrelease/commit/101307abc915fa17088a83fa172c6919a72fa7e4))
* group tagFormat replaces member tags ([#218](https://github.com/abinnovision/tallyrelease/issues/218)) ([19306a5](https://github.com/abinnovision/tallyrelease/commit/19306a5734eff7dd89ecb95661ec28aad2110601))
* one GitHub release per fixed group with releaseTag ([#217](https://github.com/abinnovision/tallyrelease/issues/217)) ([1278b6e](https://github.com/abinnovision/tallyrelease/commit/1278b6ea5516cfa47902a654e07e7f49eaf2b69d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.7.0
    * @tallyrelease/plugins bumped to 0.7.0

## [0.6.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.5.0...cli-v0.6.0) (2026-11-07)


### Features

* **cli:** accept buildNumber unit overlays ([#175](https://github.com/abinnovision/tallyrelease/issues/175)) ([08260b4](https://github.com/abinnovision/tallyrelease/commit/08260b4a3cfb3a0aba9df26880f33905b2b710a3))
* **cli:** add line to release list entries ([#174](https://github.com/abinnovision/tallyrelease/issues/174)) ([695ff9f](https://github.com/abinnovision/tallyrelease/commit/695ff9f5cc72abc7f07dd4ff3bf2aaacd05cfa4d))
* **cli:** base scheduled runs on the last scheduled run ([#205](https://github.com/abinnovision/tallyrelease/issues/205)) ([d7b3c4c](https://github.com/abinnovision/tallyrelease/commit/d7b3c4c523704f4cfb8bca9a011053e4e5bd152b))
* **cli:** emit build numbers in the release list ([#177](https://github.com/abinnovision/tallyrelease/issues/177)) ([61b6183](https://github.com/abinnovision/tallyrelease/commit/61b6183fbb2186bce8f81364fff1ae621b8e5f3e))
* **cli:** stamp build versions with the version command ([#196](https://github.com/abinnovision/tallyrelease/issues/196)) ([1baf026](https://github.com/abinnovision/tallyrelease/commit/1baf026d84bfbced39a4a4fe423d7af0df47ef91))
* **core,cli:** add the nightly prerelease channel ([#206](https://github.com/abinnovision/tallyrelease/issues/206)) ([ffc48ca](https://github.com/abinnovision/tallyrelease/commit/ffc48ca23f80f7d242ce60ddb75628b1f8822163))
* **core:** add scope-based attribution ([#180](https://github.com/abinnovision/tallyrelease/issues/180)) ([fef96fd](https://github.com/abinnovision/tallyrelease/commit/fef96fdc4b3b455557da02ab440889cd80358b72))
* open prerelease PRs and reconcile them into GitHub prereleases ([#163](https://github.com/abinnovision/tallyrelease/issues/163)) ([a82f58c](https://github.com/abinnovision/tallyrelease/commit/a82f58ca529979f60abe8c466b2dd60934f428bc))
* plan prerelease cuts ([#162](https://github.com/abinnovision/tallyrelease/issues/162)) ([59423ae](https://github.com/abinnovision/tallyrelease/commit/59423aecf0e2fb596c6a78d53d042444919fd840))
* **plugins:** add pub workspace edges and melos inputs to the dart plugin ([#169](https://github.com/abinnovision/tallyrelease/issues/169)) ([f57b14a](https://github.com/abinnovision/tallyrelease/commit/f57b14ac4c24273715f641727c15f7dc5bd5b603))
* **plugins:** version dart units with semver and drop buildOffset ([#166](https://github.com/abinnovision/tallyrelease/issues/166)) ([f1fd1d4](https://github.com/abinnovision/tallyrelease/commit/f1fd1d44d85d250bb4a915fed72851f4495bc5bb))


### Bug Fixes

* **cli:** keep the cli version in a tallyrelease version file ([#199](https://github.com/abinnovision/tallyrelease/issues/199)) ([e67848e](https://github.com/abinnovision/tallyrelease/commit/e67848e0c5868b339ece93fbbdb9e263e6b3c4ef))
* **core:** apply releasePr set on glob unit keys ([#203](https://github.com/abinnovision/tallyrelease/issues/203)) ([f8e542d](https://github.com/abinnovision/tallyrelease/commit/f8e542d7349a0c58bf929d8738d71783d2d3ba64))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.6.0
    * @tallyrelease/plugins bumped to 0.6.0

## [0.5.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.4.1...cli-v0.5.0) (2026-11-01)


### Features

* **cli:** add --format json to explain ([#158](https://github.com/abinnovision/tallyrelease/issues/158)) ([11df886](https://github.com/abinnovision/tallyrelease/commit/11df886a1bec5ec18fcb59e0068c4e8794a219f0))
* **cli:** gate local plugins in privileged commands ([#124](https://github.com/abinnovision/tallyrelease/issues/124)) ([b9796b4](https://github.com/abinnovision/tallyrelease/commit/b9796b4ee4413784cbf4e06d47b3a4268de4c444))
* **cli:** load local plugins from plugins.&lt;name&gt;.path ([#122](https://github.com/abinnovision/tallyrelease/issues/122)) ([7743418](https://github.com/abinnovision/tallyrelease/commit/7743418a3cb8e84c1a45b6d939907dc444cb4ae8))
* **cli:** load npm plugin packages from plugins.&lt;name&gt;.package ([#123](https://github.com/abinnovision/tallyrelease/issues/123)) ([b4d43e4](https://github.com/abinnovision/tallyrelease/commit/b4d43e4ed2e94c71200561c6885b7bd8c7d75638))
* **cli:** remove the shadow command ([#157](https://github.com/abinnovision/tallyrelease/issues/157)) ([f6c741b](https://github.com/abinnovision/tallyrelease/commit/f6c741b457f508535c01f6f3c6876862644efcba))
* **cli:** throw typed forge errors ([#152](https://github.com/abinnovision/tallyrelease/issues/152)) ([505be19](https://github.com/abinnovision/tallyrelease/commit/505be19f17c6a0059b6b417da61175959eb94793))
* **core:** add calver scheme ([#145](https://github.com/abinnovision/tallyrelease/issues/145)) ([3dfb7e7](https://github.com/abinnovision/tallyrelease/commit/3dfb7e76e615ae55da27a66453289db9135f60b4))
* **core:** add validate plugin hook ([#130](https://github.com/abinnovision/tallyrelease/issues/130)) ([11e3d7e](https://github.com/abinnovision/tallyrelease/commit/11e3d7e8aeded2a42b39400118f6ba6a8dcba266))
* **core:** delete files consumed by released intent changes ([#141](https://github.com/abinnovision/tallyrelease/issues/141)) ([ce538f6](https://github.com/abinnovision/tallyrelease/commit/ce538f62a9ea5876f5af654a15e0b9fce27ce62c))
* **core:** rewrite version markers in configured files ([#132](https://github.com/abinnovision/tallyrelease/issues/132)) ([c43bbbc](https://github.com/abinnovision/tallyrelease/commit/c43bbbc46865a587a6005b6d312da16b008bb7a4))
* generate docs from the config schema and typed error code registries ([#82](https://github.com/abinnovision/tallyrelease/issues/82)) ([9ee6b60](https://github.com/abinnovision/tallyrelease/commit/9ee6b6048cefaf74c9bd63403ab2db3badbc8b11))
* **plugins:** add changesets plugin ([#142](https://github.com/abinnovision/tallyrelease/issues/142)) ([2499f71](https://github.com/abinnovision/tallyrelease/commit/2499f710f546f7b5f5acb09737d669374fb522f9))
* **plugins:** add dart plugin ([#147](https://github.com/abinnovision/tallyrelease/issues/147)) ([2c7c229](https://github.com/abinnovision/tallyrelease/commit/2c7c2297aa186db84e572fb266cadc252a2e3270))
* **plugins:** add go plugin ([#136](https://github.com/abinnovision/tallyrelease/issues/136)) ([1442763](https://github.com/abinnovision/tallyrelease/commit/1442763f263ece8217ada540a94cd6c231916413))
* **plugins:** check go module major version paths ([#137](https://github.com/abinnovision/tallyrelease/issues/137)) ([e348478](https://github.com/abinnovision/tallyrelease/commit/e3484787af5f19ce615ddedd8ce84a20d76d623f))


### Bug Fixes

* **cli:** name the file in malformed plugin manifest errors ([#78](https://github.com/abinnovision/tallyrelease/issues/78)) ([81f23f8](https://github.com/abinnovision/tallyrelease/commit/81f23f8542ee4897b46fbe244bbdbcfce38affe8))
* **cli:** run git with the injected env and drop hook repository variables ([#79](https://github.com/abinnovision/tallyrelease/issues/79)) ([c008d0a](https://github.com/abinnovision/tallyrelease/commit/c008d0ac88fe4d66cf72409686e73c2ffd550274))
* **cli:** search older workflow run pages for the last success ([#74](https://github.com/abinnovision/tallyrelease/issues/74)) ([7d1002c](https://github.com/abinnovision/tallyrelease/commit/7d1002c6dce6a8b0aeb702e87f8837c6768a057d))
* **core:** import the testing fakes without vitest ([#76](https://github.com/abinnovision/tallyrelease/issues/76)) ([91c69dc](https://github.com/abinnovision/tallyrelease/commit/91c69dc36c5cb4fbd47cec360559450893842d52))
* **deps:** bump zod from 4.6.6 to 4.6.7 in the production-dependencies group ([#84](https://github.com/abinnovision/tallyrelease/issues/84)) ([880286d](https://github.com/abinnovision/tallyrelease/commit/880286d582b8a70ee790056f72a1ac76829b0ca8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.5.0
    * @tallyrelease/plugins bumped to 0.5.0

## [0.4.1](https://github.com/abinnovision/tallyrelease/compare/cli-v0.4.0...cli-v0.4.1) (2026-10-17)


### Bug Fixes

* **cli:** title shared release PRs after the branch ([#67](https://github.com/abinnovision/tallyrelease/issues/67)) ([5ab65fd](https://github.com/abinnovision/tallyrelease/commit/5ab65fd9573afbe0d82282ca5653b08a20858a6e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.4.1

## [0.4.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.3.2...cli-v0.4.0) (2026-10-17)


### Features

* add a forge object to released entries ([#60](https://github.com/abinnovision/tallyrelease/issues/60)) ([7647a2d](https://github.com/abinnovision/tallyrelease/commit/7647a2d2d018a4fc2a8d09417491f80866f8b8ea))
* **cli:** list the changes of each release in the run output ([#59](https://github.com/abinnovision/tallyrelease/issues/59)) ([5c2494c](https://github.com/abinnovision/tallyrelease/commit/5c2494cf749caaae93cf817d378694a4316483b0))
* **cli:** list unit tags and group on release entries ([#64](https://github.com/abinnovision/tallyrelease/issues/64)) ([7dc24d2](https://github.com/abinnovision/tallyrelease/commit/7dc24d254c74f557174b21b823a053a7b20404fa))
* **cli:** suggest a maintenance branch in major release PRs ([#55](https://github.com/abinnovision/tallyrelease/issues/55)) ([bc13891](https://github.com/abinnovision/tallyrelease/commit/bc138913fd6db49c25ff0871d0506a62fc0521ac))
* **core:** accept glob keys in unit overlays ([#61](https://github.com/abinnovision/tallyrelease/issues/61)) ([32c19b4](https://github.com/abinnovision/tallyrelease/commit/32c19b4258d9b6eed098bb9709fd9879542b9c3a))
* **core:** keep releases at HEAD in the build set ([#62](https://github.com/abinnovision/tallyrelease/issues/62)) ([2e4c1ea](https://github.com/abinnovision/tallyrelease/commit/2e4c1ea81b3885c75a057a22765aae26c07ba302))
* list propagated changes on release entries and drop deprecated fields ([#66](https://github.com/abinnovision/tallyrelease/issues/66)) ([df5ead8](https://github.com/abinnovision/tallyrelease/commit/df5ead84d5be8def8601d037f80d8b65edca443c))
* mark the latest release of each unit ([#63](https://github.com/abinnovision/tallyrelease/issues/63)) ([3b7a7cb](https://github.com/abinnovision/tallyrelease/commit/3b7a7cb4b0f51568d909acad0e6c209b79575713))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.4.0

## [0.3.2](https://github.com/abinnovision/tallyrelease/compare/cli-v0.3.1...cli-v0.3.2) (2026-10-16)


### Bug Fixes

* **cli:** commit releases as the configured git identity ([#53](https://github.com/abinnovision/tallyrelease/issues/53)) ([0b741b8](https://github.com/abinnovision/tallyrelease/commit/0b741b87ed8e00ffe4fd497e4b662e9a1796851c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.3.2

## [0.3.1](https://github.com/abinnovision/tallyrelease/compare/cli-v0.3.0...cli-v0.3.1) (2026-10-16)


### Bug Fixes

* **core:** count prereleases from a unit's introduction without a line base ([#48](https://github.com/abinnovision/tallyrelease/issues/48)) ([06a591b](https://github.com/abinnovision/tallyrelease/commit/06a591b3522cf60ce5bde56e393f464617ffa101))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.3.1

## [0.3.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.2.0...cli-v0.3.0) (2026-10-16)


### Features

* **cli:** add kustomize plugin for affected detection ([#45](https://github.com/abinnovision/tallyrelease/issues/45)) ([781e6c5](https://github.com/abinnovision/tallyrelease/commit/781e6c5d96add66d27095aa85116889f4f885615))
* **cli:** add release forge methods and a git writer ([#31](https://github.com/abinnovision/tallyrelease/issues/31)) ([608dfdf](https://github.com/abinnovision/tallyrelease/commit/608dfdfdbcf683f183dd818b06f54fb37aebb02e))
* **cli:** add tallyrelease pr for shared and separate release PRs ([#34](https://github.com/abinnovision/tallyrelease/issues/34)) ([5dbb294](https://github.com/abinnovision/tallyrelease/commit/5dbb2944a6f9535511710cbcfa5c6ddfccb14fe8))
* **cli:** add tallyrelease run and fill released in plans ([#36](https://github.com/abinnovision/tallyrelease/issues/36)) ([8d90546](https://github.com/abinnovision/tallyrelease/commit/8d905469ed398a6daaa0e09f4fd9eb9c4c79c818))
* **cli:** write the releases list from tallyrelease run ([#37](https://github.com/abinnovision/tallyrelease/issues/37)) ([bc93e36](https://github.com/abinnovision/tallyrelease/commit/bc93e367b16fd3bcb8c76293e33cc6a58efe5eca))
* **core:** add changelog writer, release items and PR marker ([#30](https://github.com/abinnovision/tallyrelease/issues/30)) ([e74244e](https://github.com/abinnovision/tallyrelease/commit/e74244ebc4752e3de39614159ef0761f1cd2a33c))
* tag merged release PRs with tallyrelease release ([#35](https://github.com/abinnovision/tallyrelease/issues/35)) ([0058045](https://github.com/abinnovision/tallyrelease/commit/005804542b3f0b18a1a5afdb1a559231f8d10b4d))
* write version files and changelogs with tallyrelease version ([#33](https://github.com/abinnovision/tallyrelease/issues/33)) ([5961ce0](https://github.com/abinnovision/tallyrelease/commit/5961ce0c56b7ddbb4bff2cf154d5b5556212e8cb))


### Bug Fixes

* **cli:** do not log expected 404 responses ([#43](https://github.com/abinnovision/tallyrelease/issues/43)) ([58b7461](https://github.com/abinnovision/tallyrelease/commit/58b74615123ce5b960f2022baf0e7a08014be777))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.3.0

## [0.2.0](https://github.com/abinnovision/tallyrelease/compare/cli-v0.1.1...cli-v0.2.0) (2026-10-15)


### Features

* add fixed groups ([#23](https://github.com/abinnovision/tallyrelease/issues/23)) ([9822ded](https://github.com/abinnovision/tallyrelease/commit/9822dedcb572b852348e7df3577d101bf4d70e62))
* **cli:** add plan --summary for GitHub step summaries ([#28](https://github.com/abinnovision/tallyrelease/issues/28)) ([7f6f156](https://github.com/abinnovision/tallyrelease/commit/7f6f156b291ed138a5dc170fc2a48dc332702e7a))
* **cli:** add plan and explain commands ([#20](https://github.com/abinnovision/tallyrelease/issues/20)) ([4a68ff1](https://github.com/abinnovision/tallyrelease/commit/4a68ff10092b44fb994fd62f86a51b7af4bdbd5f))
* **cli:** add shadow comparison against release-please ([#21](https://github.com/abinnovision/tallyrelease/issues/21)) ([2623aae](https://github.com/abinnovision/tallyrelease/commit/2623aaee6e8e653218f5623658e25fa97de62176))
* **core:** absorb internal changes as patch by default ([#22](https://github.com/abinnovision/tallyrelease/issues/22)) ([947b85f](https://github.com/abinnovision/tallyrelease/commit/947b85fd442ca650f0a47ee2349ffe41b9ea5b69))
* **core:** compute release versions with computePlan ([#18](https://github.com/abinnovision/tallyrelease/issues/18)) ([0341c3e](https://github.com/abinnovision/tallyrelease/commit/0341c3eea127abf32c1eda59344481a3ee506e84))
* **core:** match unit tags and collect plan facts ([#17](https://github.com/abinnovision/tallyrelease/issues/17)) ([828f9bd](https://github.com/abinnovision/tallyrelease/commit/828f9bd427b6e69419bdbb00d6570edee0cd9e0e))
* enforce maintenance branch limits ([#24](https://github.com/abinnovision/tallyrelease/issues/24)) ([c5e382b](https://github.com/abinnovision/tallyrelease/commit/c5e382bb1d58430555b85d8076659272353c1e30))


### Bug Fixes

* **cli:** fail on unreadable git blobs instead of treating them as absent ([#29](https://github.com/abinnovision/tallyrelease/issues/29)) ([1b5cad9](https://github.com/abinnovision/tallyrelease/commit/1b5cad9026c99fd687f60aecadf3e5cf69c9a47e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.2.0

## [0.1.1](https://github.com/abinnovision/tallyrelease/compare/cli-v0.1.0...cli-v0.1.1) (2026-10-15)


### Bug Fixes

* add unit tags and an affected --tag filter ([#14](https://github.com/abinnovision/tallyrelease/issues/14)) ([733e556](https://github.com/abinnovision/tallyrelease/commit/733e55642dc582e24e06d2e2b118110547ace742))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.1.1

## 0.1.0 (2026-10-15)


### Features

* bootstrap tallyrelease with build selection (v0.1) ([#1](https://github.com/abinnovision/tallyrelease/issues/1)) ([4efde72](https://github.com/abinnovision/tallyrelease/commit/4efde72e32091df3c84a2b497272a3a0efdac659))
* **cli:** align human-readable output and add a local build base ([#8](https://github.com/abinnovision/tallyrelease/issues/8)) ([96cb5f0](https://github.com/abinnovision/tallyrelease/commit/96cb5f010f3090806da4317a50c23ba17884c5c5))
* **cli:** publish the tallyrelease.yaml JSON schema ([#9](https://github.com/abinnovision/tallyrelease/issues/9)) ([c5b5c94](https://github.com/abinnovision/tallyrelease/commit/c5b5c946315fdcab2a486cfc2eeef5dd47b6a8f8))
* **cli:** render the unit graph as mermaid ([#7](https://github.com/abinnovision/tallyrelease/issues/7)) ([297413a](https://github.com/abinnovision/tallyrelease/commit/297413a06534b803c5e98e3ee84cb8921bdebdd6))
* make units build-only unless opted into release ([#6](https://github.com/abinnovision/tallyrelease/issues/6)) ([4b01768](https://github.com/abinnovision/tallyrelease/commit/4b0176809d38504eec22e35168f57ca17840ef13))


### Bug Fixes

* **cli:** clearer errors and package docs for the 0.1.0 release ([#11](https://github.com/abinnovision/tallyrelease/issues/11)) ([85fc7ed](https://github.com/abinnovision/tallyrelease/commit/85fc7ed70693bae01c9b90319d808f72f5eef6f6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tallyrelease/core bumped to 0.1.0
