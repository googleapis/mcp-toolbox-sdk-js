# Changelog

## [1.2.2](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v1.2.1...core-v1.2.2) (2026-12-24)


### Miscellaneous Chores

* **deps:** bump axios from 1.20.0 to 1.23.0 ([#514](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/514)) ([2d81d08](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/2d81d08a79d8be15d27e7924b59fe17793d19d4a))
* **deps:** update mcp toolbox server version in integration tests to v1.19.0 ([#495](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/495)) ([9f48642](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/9f48642e0ffe614a2c101f957c1aae893cfee2e1))
* **deps:** update mcp toolbox server version in integration tests to v1.20.0 ([#510](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/510)) ([d5f0635](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/d5f0635d1fac7d3dfc59622c743c93223aaaebc9))
* **deps:** update mcp toolbox server version in integration tests to v1.21.0 ([#512](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/512)) ([e179fe5](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/e179fe50ef71f0743950c79940906cf5b550f4a0))

## [1.2.1](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v1.2.0...core-v1.2.1) (2026-12-08)


### Bug Fixes

* **core:** disable HTTP redirects and encode toolset name in URL path ([#501](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/501)) ([52d5624](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/52d56243fcc9f8abc222ca4e8406c690ee9b287e))


## [1.2.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v1.1.0...core-v1.2.0) (2026-09-01)


### Features

* **core:** client tool and toolset loading with secure parameters ([71d6b89](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/71d6b89e4d8d22b51df94fe614643ab35c3ddb47))
* **core:** protocol and wire transport support for secure parameters ([bb96632](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/bb96632092ea16cda01b831e93df0f9fd0d5a5ca))
* **core:** tool-level secure parameter binding, fast-fail and validation ([1d97342](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/1d9734213d67135ef42e830e21937d09b36518e6))
* support zod v4 alongside v3 ([#438](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/438)) ([ac0a539](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/ac0a539dbff107c482c3904be0fd74a71ccdbd30))


## [1.1.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v1.0.1...core-v1.1.0) (2026-07-29)


### Features

* **core:** promote MCP draft protocol to official 2026-07-28 version ([#419](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/419)) ([8cd3b6f](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/8cd3b6f46a27932262f2208bf357863c98391223))
* **core:** support 2026 Stateless MCP, array-based auto-negotiation, and HTTP transport routing ([#412](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/412)) ([fd2ba6e](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/fd2ba6e81e7e68d9ae5d6dfe8b8a0234042059b6))
* **core:** support response _meta serverInfo and resultType in draft protocol ([#421](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/421)) ([9934997](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/99349974db4ecd13b37891c7652185d5cf9328fa))

### Bug Fixes

* **core:** preserve query parameters in connection URLs for toolset binding ([#420](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/420)) ([0f62ea3](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/0f62ea3fe67e30ee5dad8ad6afe999493443b662))


## [1.0.1](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v1.0.0...core-v1.0.1) (2026-07-01)


### Bug Fixes

* **core:** add 'number' schema type mapping to fix float parameter loading ([#359](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/359)) ([efb2b0f](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/efb2b0f75ad1fbda495e642435fcf66d58f3ac6e))


## [1.0.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v0.3.0...core-v1.0.0) (2026-04-02)


### Documentation

* Documentation migrated to the MCP Toolbox official docsite ([#295](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/295)) ([0a85d54](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/0a85d54d169c9b8e1a177b1dd46d286c4dd2c59b))

## [0.3.0](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v0.2.1...core-v0.3.0) (2026-03-04)


### ⚠ BREAKING CHANGES

* Remove legacy Toolbox protocol support ([#255](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/255))

### Features

* Enable package-specific client identification for MCP ([#238](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/238)) ([43b759e](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/43b759e2d3acc35c90683fd27db4649b482ee80b))


### Bug Fixes

* preserve default values for tool parameters ([#268](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/268)) ([f51849a](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/f51849a80cf8884860a3dc969beffa1cff5de769))
* Recursive schema parsing for array items with MCP transport ([#286](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/286)) ([15fded5](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/15fded59f1e912d6a43b785af79e13ce75f1f73b))
* prevent user arguments from overriding bound parameters ([#287](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/287)) ([1cd049c](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/1cd049c34c4f12d431941e1b2335059fa076083f))


### Miscellaneous Chores

* Deprecate native Toolbox protocol ([#256](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/256)) ([77e8527](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/77e8527dba2b36edd7f73ccb167d3363fa1e903d))
* make the HTTP warnings logic consistent ([#265](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/265)) ([81b0f16](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/81b0f16cd92de595519fba789c45a3c0023f8167))
* standardize HTTP security warnings ([#253](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/253)) ([81df01d](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/81df01d08b0240994fbf67cf75b5a67b6d6522af))


## [0.2.1](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v0.1.5...core-v0.2.1) (2026-01-29)


### ⚠ BREAKING CHANGES

* add MCP support ([#196](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/196))

### Features

* add MCP support ([#196](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/196)) ([35e7fef](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/35e7fef4c389c14adb117e60ea7541ed475646d9))
* **mcp:** add MCP v20251125 ([#206](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/206)) ([ef630da](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/ef630da8d07dd260f24ea57a14b4c18e3b65b2d3))


### Bug Fixes

* **mcp:** merge multiple JSON objects in MCP tool output ([#205](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/205)) ([34cdd43](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/34cdd4348310ca2b93a194f9395592579fda6b2f))


## [0.1.5](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v0.1.2...core-v0.1.5) (2025-12-03)

### Miscellaneous Chores

* export additional types from toolbox-core ([#116](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/116)) ([6ace767](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/6ace76785bc8161e083b1539fd86d51ea4f07724))

## [0.1.2](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v0.1.1...core-v0.1.2) (2025-08-19)


### Features

* Add support for map parameter type ([#78](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/78)) ([5de08c1](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/5de08c10368ffe67ccb776ecda6cdab0a1a76484))


### Bug fixes

* Revert back zod version to v3 ([#88](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/88)) ([6163c34](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/6163c340c577926b5f2d5607abde5e2c1131ee59))


### Documentation

* Add note regarding local testing ([#89](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/89)) ([6ed5348](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/6ed53481a89d459c057352c7db237326dd10b35f))
* fix method name ([#76](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/76)) ([6f18e99](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/6f18e99242533a0313c8c27206127b22927626d2))
* improve contributor guidance ([#72](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/72)) ([7012e0a](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/7012e0a477872db6e68a535a67acb772ed6ca2e1))

## [0.1.1](https://github.com/googleapis/mcp-toolbox-sdk-js/compare/core-v0.1.0...core-v0.1.1) (2025-07-17)


### Features

* **toolbox-core:** Add support for optional parameters ([#66](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/66)) ([bfbc4f6](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/bfbc4f66d62688aee2754a2ef73d78af5c075306))


### Bug Fixes

* **toolbox-core:** Simplify tool invocation response handling ([#69](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/69)) ([c7dce48](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/c7dce4844462ddf415872257c217808791ad5e9a))

## 0.1.0 (2025-06-23)


### Features

* **toolbox-core:** Add load toolset method ([#17](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/17)) ([2449b18](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/2449b186778090bf0e3a352a08f961de584208bc))
* **toolbox-core:** Added basic tool and client with loadTool() ([#12](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/12)) ([cc6072b](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/cc6072bf7f5e4d8a74c87b7e3900ec6f6e3179db))
* **toolbox-core:** Added toolbox protocol ([#7](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/7)) ([35822b2](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/35822b22ea423e7c1a514f1ab8240b320bf0f14f))
* **toolbox-core:** allow users to import via the require syntax ([#55](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/55)) ([41144e5](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/41144e5697b17f452ee5b8efd01bc4bbecca1b91))
* **toolbox-core:** cache id tokens for client headers ([#60](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/60)) ([952013a](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/952013a43e5e6afae262cc3194f906383b475c7d))
* **toolbox-core:** Add auth token getters ([#38](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/38)) ([6611291](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/661129160801f7f89de4fe7920017b4b23524ab7))
* **toolbox-core:** add bound params ([#25](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/25)) ([5238fca](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/5238fca1321a13aaf20b1958fbf4422d6d563968))
* **toolbox-core:** add client headers ([#23](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/23)) ([edb347c](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/edb347c7256dbd4434ad4e8b52ba71c53351b80a))
* **toolbox-core:** Add helper methods for retrieving Google ID Tokens ([#41](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/41)) ([794f40a](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/794f40a98e59d902b2593e2f26182aaf72c88923))


### Documentation

* **toolbox-core:** added a developer.md file ([#19](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/19)) ([c8cc15f](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/c8cc15f20bcfe1962c5301c9952deaa385ecab16))
* **toolbox-core:** Add guide on how to use with various orchestration frameworks ([#46](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/46)) ([58da3b1](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/58da3b1e25cc0f029105f8c3daf42347ec34d139))
* **toolbox-core:** add README ([#35](https://github.com/googleapis/mcp-toolbox-sdk-js/issues/35)) ([68105c1](https://github.com/googleapis/mcp-toolbox-sdk-js/commit/68105c1e98298efc6290e4a1ae6d9a792850150a))
