<p align="center"><img src="assets/logo.png" width="96" alt="Automatio logo"></p>

# Automatio power for Kiro

Gives [Kiro](https://kiro.dev) four abilities from [Automatio](https://automatio.ai): search the web, read a public page as text, take a picture of a live page, and hand longer research to the Automatio agent.

It uses Automatio's hosted MCP server, so nothing runs on your machine.

## Install

**Kiro IDE:** Powers panel > **Add Custom Power** > **Import power from a repository URL**, then enter

```
https://github.com/automatio-co/automatio-kiro-power
```

**Kiro CLI:**

```bash
git clone https://github.com/automatio-co/automatio-kiro-power
kiro-cli powers install ./automatio-kiro-power
```

Then sign in once: Kiro says that `automatio` requires OAuth (in the CLI press Ctrl+Y) and opens Automatio in the browser. There you tick what Kiro may do and set a daily limit. **Research and data** covers search, reading and pictures. **Use my Automatio agent for anything** is needed for handing over a task and is off at first. A free account starts with 1,000 credits and needs no card.

## Try it

> Use web search to find what changed in the latest release of Vite and tell me whether it affects this project.

> Take a screenshot of https://example.com on a phone and on a desktop. Is the headline cut off?

> Let the Automatio agent compare the free plans of three hosted Postgres providers and save the table as docs/postgres.md.

## What is inside

| Part | Purpose |
|---|---|
| `plugin.json` | Name, description and the words that activate the power |
| `mcp.json` | The address of the MCP server |
| `skills/research-before-code` | Look up the current documentation before writing code |
| `skills/check-a-live-page` | Compare a deployed page with what was asked for |
| `skills/hand-over-a-task` | Give a longer task to the Automatio agent |

The power follows the [Agent Plugins](https://agent-plugins.org/) format, so other tools that read it can use the same files.

## What is sent

Your search words, the addresses of the pages and the text of a task go to Automatio. The skills tell Kiro not to send source code, keys or customer data. Pages on `localhost` or behind a login cannot be opened. See the [privacy policy](https://automatio.ai/privacy) and the [terms](https://automatio.ai/terms-of-service).

## Development

```bash
npm install
npm test
```

The test checks both JSON files against the published schemas and every skill's header.

Questions: support@automatio.ai

MIT licensed. Kiro is a trademark of Amazon.com, Inc. or its affiliates. This power is made by Automatio.
