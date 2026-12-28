# Changelog

## [0.14.1](https://github.com/descope/descope-react-native/compare/v0.14.0...v0.14.1) (2026-12-28)


### Bug Fixes

* bump native SDKs to only exchange flow bridge messages with the flow page ([#195](https://github.com/descope/descope-react-native/issues/195)) ([79c0a90](https://github.com/descope/descope-react-native/commit/79c0a906c288bdfe5c214361b7cfba16e3be7f81))

## [0.14.0](https://github.com/descope/descope-react-native/compare/v0.13.1...v0.14.0) (2026-12-05)


### Features

* bump SDKs and surface traceId on flow errors ([#190](https://github.com/descope/descope-react-native/issues/190)) ([8570021](https://github.com/descope/descope-react-native/commit/8570021f4a094a262bd91f59b8d87597eb22ae85))
* send authenticatorAttachment in passkey finish requests on iOS ([#192](https://github.com/descope/descope-react-native/issues/192)) ([ec4b082](https://github.com/descope/descope-react-native/commit/ec4b0826fe4e61cac47d15de081a725934265567))
* send x-descope-protocol-version 2 so logins can get ML-DSA session tokens ([#193](https://github.com/descope/descope-react-native/issues/193)) ([6cb4f39](https://github.com/descope/descope-react-native/commit/6cb4f39794f2a1414d9769986797970a0dab2ec5))

## [0.13.1](https://github.com/descope/descope-react-native/compare/v0.13.0...v0.13.1) (2026-09-08)


### Bug Fixes

* bump @descope/core-js-sdk to 2.70.1 ([#188](https://github.com/descope/descope-react-native/issues/188)) ([7dd50a3](https://github.com/descope/descope-react-native/commit/7dd50a32025c4a7c661f998edfd246638b2d50b0)), closes [#187](https://github.com/descope/descope-react-native/issues/187)

## [0.13.0](https://github.com/descope/descope-react-native/compare/v0.12.0...v0.13.0) (2026-09-02)


### Features

* pass the session JWT to the flow web component ([#184](https://github.com/descope/descope-react-native/issues/184)) ([9fffee0](https://github.com/descope/descope-react-native/commit/9fffee0332cc3ffba334b636a10819c497962432))

## [0.12.0](https://github.com/descope/descope-react-native/compare/v0.11.1...v0.12.0) (2026-08-13)


### Features

* bump native SDKs and surface externalToken from flows ([#177](https://github.com/descope/descope-react-native/issues/177)) ([e75f496](https://github.com/descope/descope-react-native/commit/e75f49639808250f329879cdf369a7de09206b25))
* support native passkeys without running a flow ([#182](https://github.com/descope/descope-react-native/issues/182)) ([502e96b](https://github.com/descope/descope-react-native/commit/502e96b0948c53fd1c21756050d6ce3e7fe8187e))
* surface flowOutput from flows ([#183](https://github.com/descope/descope-react-native/issues/183)) ([4e4bb37](https://github.com/descope/descope-react-native/commit/4e4bb373fb9e3280247fa947af580cb2ef872d63))


### Bug Fixes

* **ci:** prevent script injection in update-release-lockfiles workflow ([#181](https://github.com/descope/descope-react-native/issues/181)) ([5a267a7](https://github.com/descope/descope-react-native/commit/5a267a70a43de0d03cc79e36b410127f920f20d6))

## [0.11.1](https://github.com/descope/descope-react-native/compare/v0.11.0...v0.11.1) (2026-06-09)


### Bug Fixes

* **deps:** bump @descope/core-js-sdk to 2.62.2 ([#173](https://github.com/descope/descope-react-native/issues/173)) ([eb33c3f](https://github.com/descope/descope-react-native/commit/eb33c3fb89b6d1fb7bb2d0fc487e4a7534d7b01f))

## [0.11.0](https://github.com/descope/descope-react-native/compare/v0.10.1...v0.11.0) (2026-06-07)


### Features

* add background-aware session auto-refresh ([#170](https://github.com/descope/descope-react-native/issues/170)) ([82a49bf](https://github.com/descope/descope-react-native/commit/82a49bf3d40cd5de49d5ddaa9873dc139312a57c))


### Bug Fixes

* **deps:** bump @descope/core-js-sdk to 2.62.1 (Metro/Hermes RN 0.85 fix) ([#172](https://github.com/descope/descope-react-native/issues/172)) ([0fd6a29](https://github.com/descope/descope-react-native/commit/0fd6a29084b8f1f5be0e211461508fb70d988e92))

## [0.10.1](https://github.com/descope/descope-react-native/compare/v0.10.0...v0.10.1) (2026-04-29)


### Bug Fixes

* Update Android SDK to 0.18.2 to include token decode fix among other changes ([#168](https://github.com/descope/descope-react-native/issues/168)) ([89cd945](https://github.com/descope/descope-react-native/commit/89cd945a55a12dfdfc781529639cb66ffeafe3e7))

## [0.10.0](https://github.com/descope/descope-react-native/compare/0.9.0...v0.10.0) (2026-04-28)


### Features

* Add `clientInputs` to allow passing parameters into a flow ([#166](https://github.com/descope/descope-react-native/issues/166)) ([363f79c](https://github.com/descope/descope-react-native/commit/363f79ce021acf68c5f1e1e5ff6e8615b67b56f2))
* support authenticated flows in FlowView ([#165](https://github.com/descope/descope-react-native/issues/165)) ([0c5b7f5](https://github.com/descope/descope-react-native/commit/0c5b7f5f078a9fb4f4de9ff1d6451a5da47a51c5))
