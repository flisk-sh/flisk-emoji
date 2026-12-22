<p align="center"><img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/png/flisk-thunder-512.png" width="160" alt="Flisk green thunder"></p>

# Flisk green thunder <img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/png/flisk-thunder-64.png" width="28" alt="flisk emoji">

The Flisk bolt as a custom emoji. It is an image, not a Unicode character, so it works wherever you can paste or upload an image.

## Use it in 10 seconds

**GitHub issues, PRs, READMEs** (renders as a small inline emoji): paste this.

```md
<img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/png/flisk-thunder-64.png" width="20" alt="flisk">
```

Result: <img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/png/flisk-thunder-64.png" width="20" alt="flisk"> Flisk is live.

**Slack:** download [flisk-thunder-128.png](https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/png/flisk-thunder-128.png), then Customize workspace, Emoji, Add custom emoji, name it `flisk`. Type `:flisk:` after that.

**Discord:** Server settings, Emoji, Upload emoji, the same 128 px file. Type `:flisk:`.

**Telegram:** send the [512 px file](https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/png/flisk-thunder-512.png) to @Stickers.

**Anywhere else:** right-click the big image above, Copy image, paste.

## The Flisk apps

The icons of the Flisk apps, as images you can paste or upload anywhere, in the same sizes as the bolt.

This repository is the one source of these icons for websites and Mac apps ([ADR 1](docs/adr/0001-one-source-for-icons.md)).

**Change or add an icon:**

1. Edit its drawing in [`design/icons.mjs`](design/icons.mjs). The style is described in [ADR 2](docs/adr/0002-one-icon-style.md). A new icon also needs its name in `design/names.json` and a row below.
2. Run `node scripts/build-icons.mjs`. It makes every SVG, PNG, `.icns` and `.ico` file.
3. Merge. GEL then opens a pull request in every repository listed in [`consumers.json`](consumers.json) ([ADR 3](docs/adr/0003-icons-are-delivered-from-here.md)).

**Which file to use:** `apps/<name>.svg` has a white tile, `apps/dark/<name>.svg` a black tile, and `apps/small/<name>.svg` no tile, for 40 pixels and less. `kinds/`, `site/` and `examples/` have the same folders.

<p><img src="apps/png/citable-64.png" width="40" alt="Citable"> <img src="apps/png/readme-checker-64.png" width="40" alt="README Score"> <img src="apps/png/put-my-page-online-64.png" width="40" alt="Pages"> <img src="apps/png/helpdock-64.png" width="40" alt="Helpdock"> <img src="apps/png/build-me-an-app-64.png" width="40" alt="Build Me an App"> <img src="apps/png/fliskos-64.png" width="40" alt="FliskOS"> <img src="apps/png/flisk-cli-64.png" width="40" alt="Flisk CLI"> <img src="apps/png/browser-64.png" width="40" alt="Browser"> <img src="apps/png/run-my-agents-64.png" width="40" alt="Run My Agents"> <img src="apps/png/flisk-import-64.png" width="40" alt="Flisk Import"> <img src="apps/png/flisk-export-64.png" width="40" alt="Flisk Export"> <img src="apps/png/live-preview-64.png" width="40" alt="Live Preview"> <img src="apps/png/readme-diagram-64.png" width="40" alt="README Diagram"> <img src="apps/png/flisk-tools-64.png" width="40" alt="Flisk Tools"> <img src="apps/png/learn-ai-64.png" width="40" alt="Learn AI"> <img src="apps/png/devex-roadmap-64.png" width="40" alt="DevEx Roadmap"> <img src="apps/png/command-comparer-64.png" width="40" alt="Command Comparer"> <img src="apps/png/compass-flisk-64.png" width="40" alt="Compass Flisk"> <img src="apps/png/personal-demos-64.png" width="40" alt="Personal Demos"> <img src="apps/png/flisk-inference-64.png" width="40" alt="Flisk Inference"> <img src="apps/png/flisk-model-64.png" width="40" alt="Flisk Model"> <img src="apps/png/gardener-64.png" width="40" alt="Gardener"> <img src="apps/png/fleet-64.png" width="40" alt="Fleet"> <img src="apps/png/host-64.png" width="40" alt="Host"> <img src="apps/png/flisk-sandbox-64.png" width="40" alt="Flisk Sandbox"> <img src="apps/png/flisk-agents-64.png" width="40" alt="Flisk for Agents"> <img src="apps/png/flisk-mcp-64.png" width="40" alt="Flisk MCP Servers"> <img src="apps/png/golden-layers-64.png" width="40" alt="Golden Layers"> <img src="apps/png/chat-64.png" width="40" alt="Flisk Chat"> <img src="apps/png/flisk-wolf-64.png" width="40" alt="Flisk Wolf"> <img src="apps/png/jobs-64.png" width="40" alt="Flisk Jobs"> <img src="apps/png/bot-64.png" width="40" alt="Flisk Bot"> <img src="apps/png/grow-64.png" width="40" alt="Grow"> <img src="apps/png/cfworker2browser-64.png" width="40" alt="cfworker2browser"> <img src="apps/png/ranker-64.png" width="40" alt="Ranker"> <img src="apps/png/traces-64.png" width="40" alt="Flisk Traces"> <img src="apps/png/cilytics-64.png" width="40" alt="Cilytics"> <img src="apps/png/studio-64.png" width="40" alt="Studio"> <img src="apps/png/maps-64.png" width="40" alt="Maps"> <img src="apps/png/platform-64.png" width="40" alt="Flisk Platform"> <img src="apps/png/ship-64.png" width="40" alt="Ship"> <img src="apps/png/login-64.png" width="40" alt="Login"> <img src="apps/png/connectors-64.png" width="40" alt="Connectors"> <img src="apps/png/code-64.png" width="40" alt="Code"> <img src="apps/png/gel-64.png" width="40" alt="GEL"> <img src="apps/png/flisk-analytics-64.png" width="40" alt="Flisk Analytics"> <img src="apps/png/control-64.png" width="40" alt="Flisk Control"> <img src="apps/png/flisk-browser-64.png" width="40" alt="Flisk Browser"> <img src="apps/png/websites-64.png" width="40" alt="Websites"> <img src="apps/png/founder-64.png" width="40" alt="Founder"> <img src="apps/png/voto-64.png" width="40" alt="Voto"> <img src="apps/png/search-64.png" width="40" alt="Search"> <img src="apps/png/library-64.png" width="40" alt="Library"> <img src="apps/png/translate-64.png" width="40" alt="Translate"> <img src="apps/png/videos-64.png" width="40" alt="Videos"> <img src="apps/png/games-64.png" width="40" alt="Games"></p>

| Icon | App | Files |
|---|---|---|
| <img src="apps/png/citable-64.png" width="28" alt="Citable"> | [Citable](https://citable.flisk.si) | [citable.svg](apps/citable.svg), [512](apps/png/citable-512.png), [128](apps/png/citable-128.png), [64](apps/png/citable-64.png), [32](apps/png/citable-32.png) |
| <img src="apps/png/readme-checker-64.png" width="28" alt="README Score"> | [README Score](https://readme.flisk.si) | [readme-checker.svg](apps/readme-checker.svg), [512](apps/png/readme-checker-512.png), [128](apps/png/readme-checker-128.png), [64](apps/png/readme-checker-64.png), [32](apps/png/readme-checker-32.png) |
| <img src="apps/png/put-my-page-online-64.png" width="28" alt="Pages"> | [Pages](https://pages.flisk.si) | [put-my-page-online.svg](apps/put-my-page-online.svg), [512](apps/png/put-my-page-online-512.png), [128](apps/png/put-my-page-online-128.png), [64](apps/png/put-my-page-online-64.png), [32](apps/png/put-my-page-online-32.png) |
| <img src="apps/png/helpdock-64.png" width="28" alt="Helpdock"> | [Helpdock](https://helpdock.flisk.si) | [helpdock.svg](apps/helpdock.svg), [512](apps/png/helpdock-512.png), [128](apps/png/helpdock-128.png), [64](apps/png/helpdock-64.png), [32](apps/png/helpdock-32.png) |
| <img src="apps/png/build-me-an-app-64.png" width="28" alt="Build Me an App"> | [Build Me an App](https://build.flisk.si) | [build-me-an-app.svg](apps/build-me-an-app.svg), [512](apps/png/build-me-an-app-512.png), [128](apps/png/build-me-an-app-128.png), [64](apps/png/build-me-an-app-64.png), [32](apps/png/build-me-an-app-32.png) |
| <img src="apps/png/fliskos-64.png" width="28" alt="FliskOS"> | [FliskOS](https://os.flisk.si) | [fliskos.svg](apps/fliskos.svg), [512](apps/png/fliskos-512.png), [128](apps/png/fliskos-128.png), [64](apps/png/fliskos-64.png), [32](apps/png/fliskos-32.png) |
| <img src="apps/png/flisk-cli-64.png" width="28" alt="Flisk CLI"> | [Flisk CLI](https://flisk.sh) | [flisk-cli.svg](apps/flisk-cli.svg), [512](apps/png/flisk-cli-512.png), [128](apps/png/flisk-cli-128.png), [64](apps/png/flisk-cli-64.png), [32](apps/png/flisk-cli-32.png) |
| <img src="apps/png/run-my-agents-64.png" width="28" alt="Run My Agents"> | [Run My Agents](https://run-my-agents.flisk.si) | [run-my-agents.svg](apps/run-my-agents.svg), [512](apps/png/run-my-agents-512.png), [128](apps/png/run-my-agents-128.png), [64](apps/png/run-my-agents-64.png), [32](apps/png/run-my-agents-32.png) |
| <img src="apps/png/flisk-import-64.png" width="28" alt="Flisk Import"> | [Flisk Import](https://github.com/flisk-sh/flisk-import) | [flisk-import.svg](apps/flisk-import.svg), [512](apps/png/flisk-import-512.png), [128](apps/png/flisk-import-128.png), [64](apps/png/flisk-import-64.png), [32](apps/png/flisk-import-32.png) |
| <img src="apps/png/flisk-export-64.png" width="28" alt="Flisk Export"> | [Flisk Export](https://github.com/flisk-sh/flisk-export) | [flisk-export.svg](apps/flisk-export.svg), [512](apps/png/flisk-export-512.png), [128](apps/png/flisk-export-128.png), [64](apps/png/flisk-export-64.png), [32](apps/png/flisk-export-32.png) |
| <img src="apps/png/live-preview-64.png" width="28" alt="Live Preview"> | [Live Preview](https://github.com/flisk-sh/live-preview) | [live-preview.svg](apps/live-preview.svg), [512](apps/png/live-preview-512.png), [128](apps/png/live-preview-128.png), [64](apps/png/live-preview-64.png), [32](apps/png/live-preview-32.png) |
| <img src="apps/png/readme-diagram-64.png" width="28" alt="README Diagram"> | [README Diagram](https://diagram.flisk.si) | [readme-diagram.svg](apps/readme-diagram.svg), [512](apps/png/readme-diagram-512.png), [128](apps/png/readme-diagram-128.png), [64](apps/png/readme-diagram-64.png), [32](apps/png/readme-diagram-32.png) |
| <img src="apps/png/flisk-tools-64.png" width="28" alt="Flisk Tools"> | [Flisk Tools](https://tools.flisk.si) | [flisk-tools.svg](apps/flisk-tools.svg), [512](apps/png/flisk-tools-512.png), [128](apps/png/flisk-tools-128.png), [64](apps/png/flisk-tools-64.png), [32](apps/png/flisk-tools-32.png) |
| <img src="apps/png/learn-ai-64.png" width="28" alt="Flisk Learn"> | [Flisk Learn](https://learn.flisk.si/) | [learn-ai.svg](apps/learn-ai.svg), [512](apps/png/learn-ai-512.png), [128](apps/png/learn-ai-128.png), [64](apps/png/learn-ai-64.png), [32](apps/png/learn-ai-32.png) |
| <img src="apps/png/devex-roadmap-64.png" width="28" alt="DevEx Roadmap"> | [DevEx Roadmap](https://roadmap.flisk.si) | [devex-roadmap.svg](apps/devex-roadmap.svg), [512](apps/png/devex-roadmap-512.png), [128](apps/png/devex-roadmap-128.png), [64](apps/png/devex-roadmap-64.png), [32](apps/png/devex-roadmap-32.png) |
| <img src="apps/png/command-comparer-64.png" width="28" alt="Command Comparer"> | [Command Comparer](https://cmd.flisk.si) | [command-comparer.svg](apps/command-comparer.svg), [512](apps/png/command-comparer-512.png), [128](apps/png/command-comparer-128.png), [64](apps/png/command-comparer-64.png), [32](apps/png/command-comparer-32.png) |
| <img src="apps/png/compass-flisk-64.png" width="28" alt="Compass Flisk"> | Compass Flisk | [compass-flisk.svg](apps/compass-flisk.svg), [512](apps/png/compass-flisk-512.png), [128](apps/png/compass-flisk-128.png), [64](apps/png/compass-flisk-64.png), [32](apps/png/compass-flisk-32.png) |
| <img src="apps/png/personal-demos-64.png" width="28" alt="Personal Demos"> | [Personal Demos](https://demo.flisk.si) | [personal-demos.svg](apps/personal-demos.svg), [512](apps/png/personal-demos-512.png), [128](apps/png/personal-demos-128.png), [64](apps/png/personal-demos-64.png), [32](apps/png/personal-demos-32.png) |
| <img src="apps/png/flisk-inference-64.png" width="28" alt="Flisk Inference"> | [Flisk Inference](https://inference.flisk.si) | [flisk-inference.svg](apps/flisk-inference.svg), [512](apps/png/flisk-inference-512.png), [128](apps/png/flisk-inference-128.png), [64](apps/png/flisk-inference-64.png), [32](apps/png/flisk-inference-32.png) |
| <img src="apps/png/flisk-model-64.png" width="28" alt="Flisk Model"> | [Flisk Model](https://github.com/flisk-sh/flisk-model) | [flisk-model.svg](apps/flisk-model.svg), [512](apps/png/flisk-model-512.png), [128](apps/png/flisk-model-128.png), [64](apps/png/flisk-model-64.png), [32](apps/png/flisk-model-32.png) |
| <img src="apps/png/gardener-64.png" width="28" alt="Gardener"> | [Gardener](https://gardener.flisk.si) | [gardener.svg](apps/gardener.svg), [512](apps/png/gardener-512.png), [128](apps/png/gardener-128.png), [64](apps/png/gardener-64.png), [32](apps/png/gardener-32.png) |
| <img src="apps/png/traces-64.png" width="28" alt="Flisk Traces"> | [Flisk Traces](https://traces.flisk.si) | [traces.svg](apps/traces.svg), [512](apps/png/traces-512.png), [128](apps/png/traces-128.png), [64](apps/png/traces-64.png), [32](apps/png/traces-32.png) |
| <img src="apps/png/cilytics-64.png" width="28" alt="Cilytics"> | [Cilytics](https://cilytics.flisk.si/) | [cilytics.svg](apps/cilytics.svg), [512](apps/png/cilytics-512.png), [128](apps/png/cilytics-128.png), [64](apps/png/cilytics-64.png), [32](apps/png/cilytics-32.png) |
| <img src="apps/png/fleet-64.png" width="28" alt="Fleet"> | [Fleet](https://fleet.flisk.si) | [fleet.svg](apps/fleet.svg), [512](apps/png/fleet-512.png), [128](apps/png/fleet-128.png), [64](apps/png/fleet-64.png), [32](apps/png/fleet-32.png) |
| <img src="apps/png/host-64.png" width="28" alt="Host"> | [Host](https://host.flisk.si) | [host.svg](apps/host.svg), [512](apps/png/host-512.png), [128](apps/png/host-128.png), [64](apps/png/host-64.png), [32](apps/png/host-32.png) |
| <img src="apps/png/cfworker2browser-64.png" width="28" alt="cfworker2browser"> | [cfworker2browser](https://github.com/flisk-sh/cfworker2browser) | [cfworker2browser.svg](apps/cfworker2browser.svg), [512](apps/png/cfworker2browser-512.png), [128](apps/png/cfworker2browser-128.png), [64](apps/png/cfworker2browser-64.png), [32](apps/png/cfworker2browser-32.png) |
| <img src="apps/png/flisk-sandbox-64.png" width="28" alt="Flisk Sandbox"> | [Flisk Sandbox](https://flisk.sh/sandbox/) | [flisk-sandbox.svg](apps/flisk-sandbox.svg), [512](apps/png/flisk-sandbox-512.png), [128](apps/png/flisk-sandbox-128.png), [64](apps/png/flisk-sandbox-64.png), [32](apps/png/flisk-sandbox-32.png) |
| <img src="apps/png/flisk-agents-64.png" width="28" alt="Flisk for Agents"> | [Flisk for Agents](https://flisk.sh/agents/) | [flisk-agents.svg](apps/flisk-agents.svg), [512](apps/png/flisk-agents-512.png), [128](apps/png/flisk-agents-128.png), [64](apps/png/flisk-agents-64.png), [32](apps/png/flisk-agents-32.png) |
| <img src="apps/png/flisk-mcp-64.png" width="28" alt="Flisk MCP Servers"> | [Flisk MCP Servers](https://flisk.sh/mcp/) | [flisk-mcp.svg](apps/flisk-mcp.svg), [512](apps/png/flisk-mcp-512.png), [128](apps/png/flisk-mcp-128.png), [64](apps/png/flisk-mcp-64.png), [32](apps/png/flisk-mcp-32.png) |
| <img src="apps/png/golden-layers-64.png" width="28" alt="Golden Layers"> | [Golden Layers](https://flisk.sh/layers/) | [golden-layers.svg](apps/golden-layers.svg), [512](apps/png/golden-layers-512.png), [128](apps/png/golden-layers-128.png), [64](apps/png/golden-layers-64.png), [32](apps/png/golden-layers-32.png) |
| <img src="apps/png/chat-64.png" width="28" alt="Flisk Chat"> | [Flisk Chat](https://chat.flisk.si) | [chat.svg](apps/chat.svg), [512](apps/png/chat-512.png), [128](apps/png/chat-128.png), [64](apps/png/chat-64.png), [32](apps/png/chat-32.png) |
| <img src="apps/png/flisk-wolf-64.png" width="28" alt="Flisk Wolf"> | [Flisk Wolf](https://inference.flisk.si) | [flisk-wolf.svg](apps/flisk-wolf.svg), [512](apps/png/flisk-wolf-512.png), [128](apps/png/flisk-wolf-128.png), [64](apps/png/flisk-wolf-64.png), [32](apps/png/flisk-wolf-32.png) |
| <img src="apps/png/jobs-64.png" width="28" alt="Flisk Jobs"> | [Flisk Jobs](https://jobs.flisk.si) | [jobs.svg](apps/jobs.svg), [512](apps/png/jobs-512.png), [128](apps/png/jobs-128.png), [64](apps/png/jobs-64.png), [32](apps/png/jobs-32.png) |
| <img src="apps/png/bot-64.png" width="28" alt="Flisk Bot"> | [Flisk Bot](https://bot.flisk.si) | [bot.svg](apps/bot.svg), [512](apps/png/bot-512.png), [128](apps/png/bot-128.png), [64](apps/png/bot-64.png), [32](apps/png/bot-32.png) |
| <img src="apps/png/grow-64.png" width="28" alt="Grow"> | [Grow](https://grow.flisk.si) | [grow.svg](apps/grow.svg), [512](apps/png/grow-512.png), [128](apps/png/grow-128.png), [64](apps/png/grow-64.png), [32](apps/png/grow-32.png) |
| <img src="apps/png/ranker-64.png" width="28" alt="Ranker"> | [Ranker](https://ranker.flisk.si) | [ranker.svg](apps/ranker.svg), [512](apps/png/ranker-512.png), [128](apps/png/ranker-128.png), [64](apps/png/ranker-64.png), [32](apps/png/ranker-32.png) |
| <img src="apps/png/studio-64.png" width="28" alt="Studio"> | [Studio](https://studio.flisk.si) | [studio.svg](apps/studio.svg), [512](apps/png/studio-512.png), [128](apps/png/studio-128.png), [64](apps/png/studio-64.png), [32](apps/png/studio-32.png) |
| <img src="apps/png/maps-64.png" width="28" alt="Maps"> | [Maps](https://maps.flisk.si) | [maps.svg](apps/maps.svg), [512](apps/png/maps-512.png), [128](apps/png/maps-128.png), [64](apps/png/maps-64.png), [32](apps/png/maps-32.png) |
| <img src="apps/png/browser-64.png" width="28" alt="Browser"> | [Browser](https://github.com/flisk-sh/browser) | [browser.svg](apps/browser.svg), [512](apps/png/browser-512.png), [128](apps/png/browser-128.png), [64](apps/png/browser-64.png), [32](apps/png/browser-32.png) |
| <img src="apps/png/platform-64.png" width="28" alt="Flisk Platform"> | [Flisk Platform](https://platform.flisk.si) | [platform.svg](apps/platform.svg), [512](apps/png/platform-512.png), [128](apps/png/platform-128.png), [64](apps/png/platform-64.png), [32](apps/png/platform-32.png) |
| <img src="apps/png/ship-64.png" width="28" alt="Ship"> | [Ship](https://ship.flisk.si) | [ship.svg](apps/ship.svg), [512](apps/png/ship-512.png), [128](apps/png/ship-128.png), [64](apps/png/ship-64.png), [32](apps/png/ship-32.png) |
| <img src="apps/png/login-64.png" width="28" alt="Login"> | [Login](https://login.flisk.si) | [login.svg](apps/login.svg), [512](apps/png/login-512.png), [128](apps/png/login-128.png), [64](apps/png/login-64.png), [32](apps/png/login-32.png) |
| <img src="apps/png/connectors-64.png" width="28" alt="Connectors"> | [Connectors](https://github.com/flisk-sh/connectors) | [connectors.svg](apps/connectors.svg), [512](apps/png/connectors-512.png), [128](apps/png/connectors-128.png), [64](apps/png/connectors-64.png), [32](apps/png/connectors-32.png) |
| <img src="apps/png/code-64.png" width="28" alt="Code"> | [Code](https://code.flisk.si) | [code.svg](apps/code.svg), [512](apps/png/code-512.png), [128](apps/png/code-128.png), [64](apps/png/code-64.png), [32](apps/png/code-32.png) |
| <img src="apps/png/gel-64.png" width="28" alt="GEL"> | [GEL](https://gel.flisk.si) | [gel.svg](apps/gel.svg), [512](apps/png/gel-512.png), [128](apps/png/gel-128.png), [64](apps/png/gel-64.png), [32](apps/png/gel-32.png) |
| <img src="apps/png/flisk-analytics-64.png" width="28" alt="Flisk Analytics"> | [Flisk Analytics](https://analytics.flisk.si) | [flisk-analytics.svg](apps/flisk-analytics.svg), [512](apps/png/flisk-analytics-512.png), [128](apps/png/flisk-analytics-128.png), [64](apps/png/flisk-analytics-64.png), [32](apps/png/flisk-analytics-32.png) |
| <img src="apps/png/control-64.png" width="28" alt="Flisk Control"> | [Flisk Control](https://control.flisk.si) | [control.svg](apps/control.svg), [512](apps/png/control-512.png), [128](apps/png/control-128.png), [64](apps/png/control-64.png), [32](apps/png/control-32.png) |
| <img src="apps/png/flisk-browser-64.png" width="28" alt="Flisk Browser"> | [Flisk Browser](https://browser.flisk.si) | [flisk-browser.svg](apps/flisk-browser.svg), [512](apps/png/flisk-browser-512.png), [128](apps/png/flisk-browser-128.png), [64](apps/png/flisk-browser-64.png), [32](apps/png/flisk-browser-32.png) |
| <img src="apps/png/websites-64.png" width="28" alt="Websites"> | [Websites](https://websites.flisk.si) | [websites.svg](apps/websites.svg), [512](apps/png/websites-512.png), [128](apps/png/websites-128.png), [64](apps/png/websites-64.png), [32](apps/png/websites-32.png) |
| <img src="apps/png/founder-64.png" width="28" alt="Founder"> | [Founder](https://founder.flisk.si) | [founder.svg](apps/founder.svg), [512](apps/png/founder-512.png), [128](apps/png/founder-128.png), [64](apps/png/founder-64.png), [32](apps/png/founder-32.png) |
| <img src="apps/png/voto-64.png" width="28" alt="Voto"> | [Voto](https://voto.flisk.si) | [voto.svg](apps/voto.svg), [512](apps/png/voto-512.png), [128](apps/png/voto-128.png), [64](apps/png/voto-64.png), [32](apps/png/voto-32.png) |
| <img src="apps/png/search-64.png" width="28" alt="Search"> | [Search](https://search.flisk.si) | [search.svg](apps/search.svg), [512](apps/png/search-512.png), [128](apps/png/search-128.png), [64](apps/png/search-64.png), [32](apps/png/search-32.png) |
| <img src="apps/png/library-64.png" width="28" alt="Library"> | [Library](https://library.flisk.si) | [library.svg](apps/library.svg), [512](apps/png/library-512.png), [128](apps/png/library-128.png), [64](apps/png/library-64.png), [32](apps/png/library-32.png) |
| <img src="apps/png/translate-64.png" width="28" alt="Translate"> | [Translate](https://translate.flisk.si) | [translate.svg](apps/translate.svg), [512](apps/png/translate-512.png), [128](apps/png/translate-128.png), [64](apps/png/translate-64.png), [32](apps/png/translate-32.png) |
| <img src="apps/png/videos-64.png" width="28" alt="Videos"> | [Videos](https://videos.flisk.si) | [videos.svg](apps/videos.svg), [512](apps/png/videos-512.png), [128](apps/png/videos-128.png), [64](apps/png/videos-64.png), [32](apps/png/videos-32.png) |
| <img src="apps/png/games-64.png" width="28" alt="Games"> | [Games](https://games.flisk.si) | [games.svg](apps/games.svg), [512](apps/png/games-512.png), [128](apps/png/games-128.png), [64](apps/png/games-64.png), [32](apps/png/games-32.png) |

Use them the same way as the bolt, for example in a GitHub README: `<img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/png/citable-64.png" width="20" alt="Citable">`.

## The kind icons

One icon for each kind of thing the [flisk.si](https://flisk.si) index lists, in the same tile style as the apps, for entries that have no logo of their own (a template, an example, a plugin).

<p><img src="kinds/png/stack-64.png" width="40" alt="Stack"> <img src="kinds/png/plugin-64.png" width="40" alt="Plugin"> <img src="kinds/png/skills-64.png" width="40" alt="Skills"> <img src="kinds/png/template-64.png" width="40" alt="Template"> <img src="kinds/png/example-64.png" width="40" alt="Example"> <img src="kinds/png/lab-64.png" width="40" alt="Lab"> <img src="kinds/png/awesome-64.png" width="40" alt="Awesome list"> <img src="kinds/png/package-64.png" width="40" alt="Package"> <img src="kinds/png/checks-64.png" width="40" alt="Checks"> <img src="kinds/png/download-64.png" width="40" alt="Download"> <img src="kinds/png/doc-64.png" width="40" alt="Document"> <img src="kinds/png/emoji-64.png" width="40" alt="Flisk emoji"> <img src="kinds/png/website-64.png" width="40" alt="Website"> <img src="kinds/png/app-64.png" width="40" alt="Small app"> <img src="kinds/png/answer-64.png" width="40" alt="Answer"> <img src="kinds/png/check-page-64.png" width="40" alt="Check a page"> <img src="kinds/png/video-64.png" width="40" alt="Video"></p>

| Icon | Kind | Files |
|---|---|---|
| <img src="kinds/png/stack-64.png" width="28" alt="Stack"> | Stack | [stack.svg](kinds/stack.svg), [512](kinds/png/stack-512.png), [128](kinds/png/stack-128.png), [64](kinds/png/stack-64.png), [32](kinds/png/stack-32.png) |
| <img src="kinds/png/plugin-64.png" width="28" alt="Plugin"> | Plugin | [plugin.svg](kinds/plugin.svg), [512](kinds/png/plugin-512.png), [128](kinds/png/plugin-128.png), [64](kinds/png/plugin-64.png), [32](kinds/png/plugin-32.png) |
| <img src="kinds/png/skills-64.png" width="28" alt="Skills"> | Skills | [skills.svg](kinds/skills.svg), [512](kinds/png/skills-512.png), [128](kinds/png/skills-128.png), [64](kinds/png/skills-64.png), [32](kinds/png/skills-32.png) |
| <img src="kinds/png/template-64.png" width="28" alt="Template"> | Template | [template.svg](kinds/template.svg), [512](kinds/png/template-512.png), [128](kinds/png/template-128.png), [64](kinds/png/template-64.png), [32](kinds/png/template-32.png) |
| <img src="kinds/png/example-64.png" width="28" alt="Example"> | Example | [example.svg](kinds/example.svg), [512](kinds/png/example-512.png), [128](kinds/png/example-128.png), [64](kinds/png/example-64.png), [32](kinds/png/example-32.png) |
| <img src="kinds/png/lab-64.png" width="28" alt="Lab"> | Lab | [lab.svg](kinds/lab.svg), [512](kinds/png/lab-512.png), [128](kinds/png/lab-128.png), [64](kinds/png/lab-64.png), [32](kinds/png/lab-32.png) |
| <img src="kinds/png/awesome-64.png" width="28" alt="Awesome list"> | Awesome list | [awesome.svg](kinds/awesome.svg), [512](kinds/png/awesome-512.png), [128](kinds/png/awesome-128.png), [64](kinds/png/awesome-64.png), [32](kinds/png/awesome-32.png) |
| <img src="kinds/png/package-64.png" width="28" alt="Package"> | Package | [package.svg](kinds/package.svg), [512](kinds/png/package-512.png), [128](kinds/png/package-128.png), [64](kinds/png/package-64.png), [32](kinds/png/package-32.png) |
| <img src="kinds/png/checks-64.png" width="28" alt="Checks"> | Checks | [checks.svg](kinds/checks.svg), [512](kinds/png/checks-512.png), [128](kinds/png/checks-128.png), [64](kinds/png/checks-64.png), [32](kinds/png/checks-32.png) |
| <img src="kinds/png/download-64.png" width="28" alt="Download"> | Download | [download.svg](kinds/download.svg), [512](kinds/png/download-512.png), [128](kinds/png/download-128.png), [64](kinds/png/download-64.png), [32](kinds/png/download-32.png) |
| <img src="kinds/png/doc-64.png" width="28" alt="Document"> | Document | [doc.svg](kinds/doc.svg), [512](kinds/png/doc-512.png), [128](kinds/png/doc-128.png), [64](kinds/png/doc-64.png), [32](kinds/png/doc-32.png) |
| <img src="kinds/png/emoji-64.png" width="28" alt="Flisk emoji"> | Flisk emoji | [emoji.svg](kinds/emoji.svg), [512](kinds/png/emoji-512.png), [128](kinds/png/emoji-128.png), [64](kinds/png/emoji-64.png), [32](kinds/png/emoji-32.png) |
| <img src="kinds/png/website-64.png" width="28" alt="Website"> | Website | [website.svg](kinds/website.svg), [512](kinds/png/website-512.png), [128](kinds/png/website-128.png), [64](kinds/png/website-64.png), [32](kinds/png/website-32.png) |
| <img src="kinds/png/app-64.png" width="28" alt="Small app"> | Small app | [app.svg](kinds/app.svg), [512](kinds/png/app-512.png), [128](kinds/png/app-128.png), [64](kinds/png/app-64.png), [32](kinds/png/app-32.png) |
| <img src="kinds/png/answer-64.png" width="28" alt="Answer"> | Answer | [answer.svg](kinds/answer.svg), [512](kinds/png/answer-512.png), [128](kinds/png/answer-128.png), [64](kinds/png/answer-64.png), [32](kinds/png/answer-32.png) |
| <img src="kinds/png/check-page-64.png" width="28" alt="Check a page"> | Check a page | [check-page.svg](kinds/check-page.svg), [512](kinds/png/check-page-512.png), [128](kinds/png/check-page-128.png), [64](kinds/png/check-page-64.png), [32](kinds/png/check-page-32.png) |
| <img src="kinds/png/video-64.png" width="28" alt="Video"> | Video | [video.svg](kinds/video.svg), [512](kinds/png/video-512.png), [128](kinds/png/video-128.png), [64](kinds/png/video-64.png), [32](kinds/png/video-32.png) |

## The example repos

One icon for each starter and example repository, so menus and lists do not repeat the generic template and example tiles.

<p><img src="examples/png/flisk-example-64.png" width="40" alt="Flisk Example"> <img src="examples/png/flisk-saas-starter-64.png" width="40" alt="Flisk SaaS Starter"> <img src="examples/png/flisk-ecommerce-example-64.png" width="40" alt="Flisk Ecommerce Example"> <img src="examples/png/flisk-restaurant-example-64.png" width="40" alt="Flisk Restaurant Example"> <img src="examples/png/flisk-auth-queue-email-example-64.png" width="40" alt="Flisk Auth Queue Email Example"> <img src="examples/png/flisk-user-management-64.png" width="40" alt="Flisk User Management"> <img src="examples/png/flisk-erp-system-64.png" width="40" alt="Flisk ERP System"></p>

| Icon | Repository | Files |
|---|---|---|
| <img src="examples/png/flisk-example-64.png" width="28" alt="Flisk Example"> | [Flisk Example](https://github.com/flisk-sh/flisk-example) | [flisk-example.svg](examples/flisk-example.svg), [512](examples/png/flisk-example-512.png), [128](examples/png/flisk-example-128.png), [64](examples/png/flisk-example-64.png), [32](examples/png/flisk-example-32.png) |
| <img src="examples/png/flisk-saas-starter-64.png" width="28" alt="Flisk SaaS Starter"> | [Flisk SaaS Starter](https://github.com/flisk-sh/flisk-saas-starter) | [flisk-saas-starter.svg](examples/flisk-saas-starter.svg), [512](examples/png/flisk-saas-starter-512.png), [128](examples/png/flisk-saas-starter-128.png), [64](examples/png/flisk-saas-starter-64.png), [32](examples/png/flisk-saas-starter-32.png) |
| <img src="examples/png/flisk-ecommerce-example-64.png" width="28" alt="Flisk Ecommerce Example"> | [Flisk Ecommerce Example](https://github.com/flisk-sh/flisk-ecommerce-example) | [flisk-ecommerce-example.svg](examples/flisk-ecommerce-example.svg), [512](examples/png/flisk-ecommerce-example-512.png), [128](examples/png/flisk-ecommerce-example-128.png), [64](examples/png/flisk-ecommerce-example-64.png), [32](examples/png/flisk-ecommerce-example-32.png) |
| <img src="examples/png/flisk-restaurant-example-64.png" width="28" alt="Flisk Restaurant Example"> | [Flisk Restaurant Example](https://github.com/flisk-sh/flisk-restaurant-example) | [flisk-restaurant-example.svg](examples/flisk-restaurant-example.svg), [512](examples/png/flisk-restaurant-example-512.png), [128](examples/png/flisk-restaurant-example-128.png), [64](examples/png/flisk-restaurant-example-64.png), [32](examples/png/flisk-restaurant-example-32.png) |
| <img src="examples/png/flisk-auth-queue-email-example-64.png" width="28" alt="Flisk Auth Queue Email Example"> | [Flisk Auth Queue Email Example](https://github.com/flisk-sh/flisk-auth-queue-email-example) | [flisk-auth-queue-email-example.svg](examples/flisk-auth-queue-email-example.svg), [512](examples/png/flisk-auth-queue-email-example-512.png), [128](examples/png/flisk-auth-queue-email-example-128.png), [64](examples/png/flisk-auth-queue-email-example-64.png), [32](examples/png/flisk-auth-queue-email-example-32.png) |
| <img src="examples/png/flisk-user-management-64.png" width="28" alt="Flisk User Management"> | [Flisk User Management](https://github.com/flisk-sh/flisk-user-management) | [flisk-user-management.svg](examples/flisk-user-management.svg), [512](examples/png/flisk-user-management-512.png), [128](examples/png/flisk-user-management-128.png), [64](examples/png/flisk-user-management-64.png), [32](examples/png/flisk-user-management-32.png) |
| <img src="examples/png/flisk-erp-system-64.png" width="28" alt="Flisk ERP System"> | [Flisk ERP System](https://github.com/flisk-sh/flisk-erp-system) | [flisk-erp-system.svg](examples/flisk-erp-system.svg), [512](examples/png/flisk-erp-system-512.png), [128](examples/png/flisk-erp-system-128.png), [64](examples/png/flisk-erp-system-64.png), [32](examples/png/flisk-erp-system-32.png) |

## The flisk.sh page icons

One icon for each page linked from the Enterprise and Resources menus of [flisk.sh](https://flisk.sh), so no two menu links share a tile.

<p><img src="site/png/enterprise-license-64.png" width="40" alt="Enterprise License"> <img src="site/png/who-uses-flisk-64.png" width="40" alt="Who Uses Flisk"> <img src="site/png/flisk-with-helm-64.png" width="40" alt="Flisk with Helm"> <img src="site/png/no-lock-in-64.png" width="40" alt="No Lock-in"> <img src="site/png/migrate-to-flisk-64.png" width="40" alt="Migrate to Flisk"> <img src="site/png/compare-64.png" width="40" alt="Compare"> <img src="site/png/why-flisk-64.png" width="40" alt="Why Flisk"> <img src="site/png/does-flisk-fit-64.png" width="40" alt="Does Flisk Fit"> <img src="site/png/cut-the-cost-of-waiting-64.png" width="40" alt="Cut the Cost of Waiting"> <img src="site/png/claims-and-benchmarks-64.png" width="40" alt="Claims and Benchmarks"> <img src="site/png/security-contact-64.png" width="40" alt="Security Contact"> <img src="site/png/mit-license-64.png" width="40" alt="MIT License"> <img src="site/png/docs-64.png" width="40" alt="Docs"> <img src="site/png/quickstart-64.png" width="40" alt="Quickstart"> <img src="site/png/faq-64.png" width="40" alt="FAQ"> <img src="site/png/field-notes-64.png" width="40" alt="Field Notes"> <img src="site/png/benchmarks-64.png" width="40" alt="Benchmarks"></p>

| Icon | Page | Files |
|---|---|---|
| <img src="site/png/enterprise-license-64.png" width="28" alt="Enterprise License"> | [Enterprise License](https://flisk.sh/#waitlist) | [enterprise-license.svg](site/enterprise-license.svg), [512](site/png/enterprise-license-512.png), [128](site/png/enterprise-license-128.png), [64](site/png/enterprise-license-64.png), [32](site/png/enterprise-license-32.png) |
| <img src="site/png/who-uses-flisk-64.png" width="28" alt="Who Uses Flisk"> | [Who Uses Flisk](https://flisk.sh/#adopters) | [who-uses-flisk.svg](site/who-uses-flisk.svg), [512](site/png/who-uses-flisk-512.png), [128](site/png/who-uses-flisk-128.png), [64](site/png/who-uses-flisk-64.png), [32](site/png/who-uses-flisk-32.png) |
| <img src="site/png/flisk-with-helm-64.png" width="28" alt="Flisk with Helm"> | [Flisk with Helm](https://flisk.sh/docs/with-helm/) | [flisk-with-helm.svg](site/flisk-with-helm.svg), [512](site/png/flisk-with-helm-512.png), [128](site/png/flisk-with-helm-128.png), [64](site/png/flisk-with-helm-64.png), [32](site/png/flisk-with-helm-32.png) |
| <img src="site/png/no-lock-in-64.png" width="28" alt="No Lock-in"> | [No Lock-in](https://flisk.sh/no-lock-in/) | [no-lock-in.svg](site/no-lock-in.svg), [512](site/png/no-lock-in-512.png), [128](site/png/no-lock-in-128.png), [64](site/png/no-lock-in-64.png), [32](site/png/no-lock-in-32.png) |
| <img src="site/png/migrate-to-flisk-64.png" width="28" alt="Migrate to Flisk"> | [Migrate to Flisk](https://flisk.sh/migrate/) | [migrate-to-flisk.svg](site/migrate-to-flisk.svg), [512](site/png/migrate-to-flisk-512.png), [128](site/png/migrate-to-flisk-128.png), [64](site/png/migrate-to-flisk-64.png), [32](site/png/migrate-to-flisk-32.png) |
| <img src="site/png/compare-64.png" width="28" alt="Compare"> | [Compare](https://flisk.sh/compare/) | [compare.svg](site/compare.svg), [512](site/png/compare-512.png), [128](site/png/compare-128.png), [64](site/png/compare-64.png), [32](site/png/compare-32.png) |
| <img src="site/png/why-flisk-64.png" width="28" alt="Why Flisk"> | [Why Flisk](https://flisk.sh/why/) | [why-flisk.svg](site/why-flisk.svg), [512](site/png/why-flisk-512.png), [128](site/png/why-flisk-128.png), [64](site/png/why-flisk-64.png), [32](site/png/why-flisk-32.png) |
| <img src="site/png/does-flisk-fit-64.png" width="28" alt="Does Flisk Fit"> | [Does Flisk Fit](https://flisk.sh/fit/) | [does-flisk-fit.svg](site/does-flisk-fit.svg), [512](site/png/does-flisk-fit-512.png), [128](site/png/does-flisk-fit-128.png), [64](site/png/does-flisk-fit-64.png), [32](site/png/does-flisk-fit-32.png) |
| <img src="site/png/cut-the-cost-of-waiting-64.png" width="28" alt="Cut the Cost of Waiting"> | [Cut the Cost of Waiting](https://flisk.sh/waiting/) | [cut-the-cost-of-waiting.svg](site/cut-the-cost-of-waiting.svg), [512](site/png/cut-the-cost-of-waiting-512.png), [128](site/png/cut-the-cost-of-waiting-128.png), [64](site/png/cut-the-cost-of-waiting-64.png), [32](site/png/cut-the-cost-of-waiting-32.png) |
| <img src="site/png/claims-and-benchmarks-64.png" width="28" alt="Claims and Benchmarks"> | [Claims and Benchmarks](https://flisk.sh/docs/claims/) | [claims-and-benchmarks.svg](site/claims-and-benchmarks.svg), [512](site/png/claims-and-benchmarks-512.png), [128](site/png/claims-and-benchmarks-128.png), [64](site/png/claims-and-benchmarks-64.png), [32](site/png/claims-and-benchmarks-32.png) |
| <img src="site/png/security-contact-64.png" width="28" alt="Security Contact"> | [Security Contact](https://flisk.sh/.well-known/security.txt) | [security-contact.svg](site/security-contact.svg), [512](site/png/security-contact-512.png), [128](site/png/security-contact-128.png), [64](site/png/security-contact-64.png), [32](site/png/security-contact-32.png) |
| <img src="site/png/mit-license-64.png" width="28" alt="MIT License"> | [MIT License](https://github.com/flisk-sh/flisk-cli/blob/main/LICENSE) | [mit-license.svg](site/mit-license.svg), [512](site/png/mit-license-512.png), [128](site/png/mit-license-128.png), [64](site/png/mit-license-64.png), [32](site/png/mit-license-32.png) |
| <img src="site/png/docs-64.png" width="28" alt="Docs"> | [Docs](https://flisk.sh/docs/) | [docs.svg](site/docs.svg), [512](site/png/docs-512.png), [128](site/png/docs-128.png), [64](site/png/docs-64.png), [32](site/png/docs-32.png) |
| <img src="site/png/quickstart-64.png" width="28" alt="Quickstart"> | [Quickstart](https://flisk.sh/docs/quickstart/) | [quickstart.svg](site/quickstart.svg), [512](site/png/quickstart-512.png), [128](site/png/quickstart-128.png), [64](site/png/quickstart-64.png), [32](site/png/quickstart-32.png) |
| <img src="site/png/faq-64.png" width="28" alt="FAQ"> | [FAQ](https://flisk.sh/#faq) | [faq.svg](site/faq.svg), [512](site/png/faq-512.png), [128](site/png/faq-128.png), [64](site/png/faq-64.png), [32](site/png/faq-32.png) |
| <img src="site/png/field-notes-64.png" width="28" alt="Field Notes"> | [Field Notes](https://flisk.sh/blog/) | [field-notes.svg](site/field-notes.svg), [512](site/png/field-notes-512.png), [128](site/png/field-notes-128.png), [64](site/png/field-notes-64.png), [32](site/png/field-notes-32.png) |
| <img src="site/png/benchmarks-64.png" width="28" alt="Benchmarks"> | [Benchmarks](https://flisk.sh/benchmarks/) | [benchmarks.svg](site/benchmarks.svg), [512](site/png/benchmarks-512.png), [128](site/png/benchmarks-128.png), [64](site/png/benchmarks-64.png), [32](site/png/benchmarks-32.png) |

## The Run My Agents cooks

Twelve more: the agents of [Run My Agents](https://github.com/flisk-sh/run-my-agents), as emoji and 3D models. See [cooks/](cooks/README.md).

<p><img src="cooks/png/code-cook-64.png" width="40"> <img src="cooks/png/bug-cook-64.png" width="40"> <img src="cooks/png/design-cook-64.png" width="40"> <img src="cooks/png/video-cook-64.png" width="40"> <img src="cooks/png/refactor-cook-64.png" width="40"> <img src="cooks/png/feature-cook-64.png" width="40"></p>

## Company logos

The model and computer companies that chat.flisk.si and fleet.flisk.si work with. They are the companies' own logos and trademarks, not ours and not under this repo's MIT license: the SVGs come from [Simple Icons](https://simpleicons.org) or the company's own site icon, the PNGs from the company's site icon. Use one only next to that company's name, to point at it.

<p><img src="providers/png/anthropic-128.png" width="40" alt="Anthropic"> <img src="providers/png/openai-128.png" width="40" alt="OpenAI"> <img src="providers/png/openrouter-128.png" width="40" alt="OpenRouter"> <img src="providers/png/daytona-128.png" width="40" alt="Daytona"> <img src="providers/png/blaxel-128.png" width="40" alt="Blaxel"> <img src="providers/png/upstash-128.png" width="40" alt="Upstash"> <img src="providers/png/e2b-128.png" width="40" alt="E2B"> <img src="providers/png/isorun-128.png" width="40" alt="Isorun"> <img src="providers/png/vercel-128.png" width="40" alt="Vercel"> <img src="providers/png/boat-128.png" width="40" alt="boat"> <img src="providers/png/hopx-128.png" width="40" alt="Hopx"> <img src="providers/png/runloop-128.png" width="40" alt="Runloop"> <img src="providers/png/sprites-128.png" width="40" alt="Fly Sprites"> <img src="providers/png/morph-128.png" width="40" alt="Morph"> <img src="providers/png/tensorlake-128.png" width="40" alt="Tensorlake"> <img src="providers/png/freestyle-128.png" width="40" alt="Freestyle"> <img src="providers/png/langsmith-128.png" width="40" alt="LangSmith"></p>

| Logo | Company | Files |
|---|---|---|
| <img src="providers/png/anthropic-128.png" width="28" alt="Anthropic"> | Anthropic | [anthropic.svg](providers/anthropic.svg), [128](providers/png/anthropic-128.png) |
| <img src="providers/png/openai-128.png" width="28" alt="OpenAI"> | OpenAI | [openai.svg](providers/openai.svg), [128](providers/png/openai-128.png) |
| <img src="providers/png/openrouter-128.png" width="28" alt="OpenRouter"> | OpenRouter | [openrouter.svg](providers/openrouter.svg), [128](providers/png/openrouter-128.png) |
| <img src="providers/png/daytona-128.png" width="28" alt="Daytona"> | Daytona | [daytona.svg](providers/daytona.svg), [128](providers/png/daytona-128.png) |
| <img src="providers/png/blaxel-128.png" width="28" alt="Blaxel"> | Blaxel | [blaxel.svg](providers/blaxel.svg), [128](providers/png/blaxel-128.png) |
| <img src="providers/png/upstash-128.png" width="28" alt="Upstash"> | Upstash | [upstash.svg](providers/upstash.svg), [128](providers/png/upstash-128.png) |
| <img src="providers/png/e2b-128.png" width="28" alt="E2B"> | E2B | [e2b.png](providers/e2b.png), [128](providers/png/e2b-128.png) |
| <img src="providers/png/isorun-128.png" width="28" alt="Isorun"> | Isorun | [isorun.svg](providers/isorun.svg), [128](providers/png/isorun-128.png) |
| <img src="providers/png/vercel-128.png" width="28" alt="Vercel"> | Vercel | [vercel.svg](providers/vercel.svg), [128](providers/png/vercel-128.png) |
| <img src="providers/png/boat-128.png" width="28" alt="boat"> | boat | [boat.svg](providers/boat.svg), [128](providers/png/boat-128.png) |
| <img src="providers/png/hopx-128.png" width="28" alt="Hopx"> | Hopx | [hopx.png](providers/hopx.png), [128](providers/png/hopx-128.png) |
| <img src="providers/png/runloop-128.png" width="28" alt="Runloop"> | Runloop | [runloop.png](providers/runloop.png), [128](providers/png/runloop-128.png) |
| <img src="providers/png/sprites-128.png" width="28" alt="Fly Sprites"> | Fly Sprites | [sprites.png](providers/sprites.png), [128](providers/png/sprites-128.png) |
| <img src="providers/png/morph-128.png" width="28" alt="Morph"> | Morph | [morph.png](providers/morph.png), [128](providers/png/morph-128.png) |
| <img src="providers/png/tensorlake-128.png" width="28" alt="Tensorlake"> | Tensorlake | [tensorlake.svg](providers/tensorlake.svg), [128](providers/png/tensorlake-128.png) |
| <img src="providers/png/freestyle-128.png" width="28" alt="Freestyle"> | Freestyle | [freestyle.png](providers/freestyle.png), [128](providers/png/freestyle-128.png) |
| <img src="providers/png/langsmith-128.png" width="28" alt="LangSmith"> | LangSmith | [langsmith.svg](providers/langsmith.svg), [128](providers/png/langsmith-128.png) |

## Files

| File | Size |
|---|---|
| [flisk-thunder.svg](flisk-thunder.svg) | any |
| [png/flisk-thunder-512.png](png/flisk-thunder-512.png) | 512 px |
| [png/flisk-thunder-128.png](png/flisk-thunder-128.png) | 128 px |
| [png/flisk-thunder-64.png](png/flisk-thunder-64.png) | 64 px |
| [png/flisk-thunder-32.png](png/flisk-thunder-32.png) | 32 px |

Unicode does not accept brand logos, so this cannot be a built-in emoji.

## Export PNGs

To rasterize 128 px and 512 px PNGs for every icon in `apps/`, `kinds/`, and `providers/`:

```bash
./scripts/export-png.sh
```

Writes PNGs into `<folder>/png/<name>-<size>.png`. Requires `rsvg-convert` (librsvg) or `resvg`.

License: MIT, see [LICENSE](LICENSE).
