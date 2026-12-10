# Changelog

## [1.3.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/adk-v1.2.0...adk-v1.3.0) (2026-12-10)


### Features

* **adk:** widen @google/adk and @google/genai dependency ranges ([#503](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/503)) ([b917e42](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/b917e422e26498b859ea217d27a06cdf58c2d60c))


### Miscellaneous Chores

* **deps:** bump @toolbox-sdk/core to ^1.2.1 in toolbox-adk ([#507](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/507)) ([f229823](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/f2298237a69f8917820d46c380f76ac0a6485893))
* **deps:** bump axios from 1.18.0 to 1.20.0 ([#463](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/463)) ([545de0d](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/545de0dde9744bc53b7401c0127c569cf071fd85))
* **deps:** bump qs, @google/adk and express ([#453](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/453)) ([d9f07cf](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/d9f07cf080164ae1a72c166c5abcfd00740d2a7c))
* **deps:** update dependency @google/genai to v3 ([#490](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/490)) ([62af4cb](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/62af4cb7067ddea1faec3d71be435c599f2f9a56))
* **deps:** update js-ts-nonmajor ([#466](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/466)) ([90e91a2](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/90e91a2b333313e3e6c0e021747367a1a0b3aade))
* **deps:** update js-ts-nonmajor ([#481](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/481)) ([b59e9ce](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/b59e9ce85277c4f98751fa30f83a6dc66e687772))
* **deps:** update mcp toolbox server version in integration tests to v1.14.0 ([#467](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/467)) ([09b890b](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/09b890b0e546df19445ac313d169b8e794d83260))

## [1.2.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/adk-v1.1.0...adk-v1.2.0) (2026-09-01)


### Features

* **adk:** support secure parameters in ADK tools and client ([30c4b42](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/30c4b42381a9c400370cea96fc85cf2e39f5e112))
* support zod v4 alongside v3 ([#438](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/438)) ([ac0a539](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/ac0a539dbff107c482c3904be0fd74a71ccdbd30))

## [1.1.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/adk-v1.0.0...adk-v1.1.0) (2026-07-29)


### Features

* **core:** support 2026 Stateless MCP, array-based auto-negotiation, and HTTP transport routing ([#412](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/412)) ([fd2ba6e](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/fd2ba6e81e7e68d9ae5d6dfe8b8a0234042059b6))


### Miscellaneous Chores

* **deps:** bump @toolbox-sdk/core to ^1.1.0 in toolbox-adk ([#431](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/431)) ([55aa3fd](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/55aa3fded6be1e6659684919565342a6ddfcbbeb))

## [1.0.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/adk-v0.3.0...adk-v1.0.0) (2026-07-01)


### Features

* This release marks the first stable 1.0 of @toolbox-sdk/adk, now built on the stable @toolbox-sdk/core 1.0 line.


## [0.3.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/adk-v0.2.1...adk-v0.3.0) (2026-03-04)


### ⚠ BREAKING CHANGES

* Remove legacy Toolbox protocol support ([#255](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/255))

### Features

* Enable package-specific client identification for MCP ([#238](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/238)) ([43b759e](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/43b759e2d3acc35c90683fd27db4649b482ee80b))


### Miscellaneous Chores

* Deprecate native Toolbox protocol ([#256](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/256)) ([77e8527](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/77e8527dba2b36edd7f73ccb167d3363fa1e903d))


## [0.2.1](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/adk-v0.1.5...adk-v0.2.1) (2026-01-29)


### ⚠ BREAKING CHANGES

* add MCP support ([#196](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/196))

### Features

* add MCP support ([#196](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/196)) ([35e7fef](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/35e7fef4c389c14adb117e60ea7541ed475646d9))
* **mcp:** add MCP v20251125 ([#206](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/206)) ([ef630da](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/ef630da8d07dd260f24ea57a14b4c18e3b65b2d3))


## 0.1.5 (2025-12-03)


### Features


* **toolbox-adk:** Add the new `@toolbox-sdk/adk` package to integrate MCP Toolbox JS SDK seamlessly with ADK TS ([#115](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/115))([#124](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/124))([#117](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/117))([#122](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/122))([#123](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/123)).

### Documentation

* **toolbox-adk:** add readme and developer files ([#128](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/128)) ([32683b1](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/32683b17806fd58f676cbf02aefc965caa418a57))
