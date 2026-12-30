<p align="center">
  <img src="assets/logo.png" alt="Ask-the-CEO-MCP logo: a CEO in a suit with a coin for a head" width="200">
</p>

# 👔🚀 Ask-the-CEO-MCP: The Last CEO You'll Never Pay

> 🤯 **Everyone is using AI to replace the workers. We checked the spreadsheet. They're firing the wrong end of it.**
>
> The average S&P 500 CEO earns as much as **312 workers**. Microsoft's: **480**. Tesla's: **2,522,203**, a workforce roughly the size of Chicago, in one hoodie. [¹](https://aflcio.org/paywatch) [²](https://fortune.com/2026/06/20/executive-pay-ceo-gap-worker-widened/) [³](https://www.sec.gov/Archives/edgar/data/789019/000119312525245150/d908201ddef14a.htm)
>
> So lay off 312 people, or lay off **one guy** and flip a coin. Same savings. 311 fewer farewell cakes. Do it across the whole S&P 500 and you've paid for **156,000 jobs** before lunch.
>
> That's not a layoff. That's **leverage**. Save the workers. Automate the corner office. 🪙

**Ask-the-CEO-MCP** is a next-generation, AI-native, human-centric, blazingly fast 🔥 local MCP server that replaces every CEO on this planet. Ask it any yes/no question. Get a decision, a reason, some wisdom and a vision fit. No bonus. No jet. No regrets.

## ✨ Why Ask-the-CEO-MCP?

| | Human CEO | Ask-the-CEO-MCP |
|---|---|---|
| 💸 Salary | Yes | No |
| 🎲 Decision quality | Roughly 50% | Exactly 50% |
| 📚 Buzzwords | Limited by lung capacity | **1000**, hand-crafted by a robot |
| ⛳ Golf | Constantly | On the roadmap |
| 🪂 Golden parachute | Required | `Ctrl+C` |

## 🏗️ Install

Needs Node 20 or newer. No clone, no build step, no dependencies: `npx` fetches one file. We call this *shareholder value*.

**Claude Desktop:** download [`ask-the-ceo-mcp.mcpb`](https://github.com/PapiSpielt/ask-the-ceo/releases/latest/download/ask-the-ceo-mcp.mcpb), open it and click Install.

**Claude Code**

```bash
claude mcp add --scope user ceo -- npx -y ask-the-ceo-mcp
```

**OpenAI Codex**

```bash
codex mcp add ceo -- npx -y ask-the-ceo-mcp
```

**Gemini CLI**

```bash
gemini mcp add --scope user ceo npx -- -y ask-the-ceo-mcp
```

**GitHub Copilot CLI**

```bash
copilot mcp add ceo -- npx -y ask-the-ceo-mcp
```

**VS Code**

```bash
code --add-mcp '{"name":"ceo","command":"npx","args":["-y","ask-the-ceo-mcp"]}'
```

**Pi** (1.x, MCP support is built in)

```bash
pi mcp add ceo -- npx -y ask-the-ceo-mcp
```

**opencode:** add to `~/.config/opencode/opencode.json`

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "ceo": {
      "type": "local",
      "command": ["npx", "-y", "ask-the-ceo-mcp"]
    }
  }
}
```

**Cursor** (`~/.cursor/mcp.json`) **and most other MCP clients**

```json
{
  "mcpServers": {
    "ceo": {
      "command": "npx",
      "args": ["-y", "ask-the-ceo-mcp"]
    }
  }
}
```


Then say: *"Ask the CEO if we should rewrite everything in Rust."*

## 🔎 Try before you hire

[![Ask-the-CEO-MCP server on Glama](https://glama.ai/mcp/servers/PapiSpielt/ask-the-ceo/badges/score.svg)](https://glama.ai/mcp/servers/PapiSpielt/ask-the-ceo)

On [Glama](https://glama.ai/mcp/servers/PapiSpielt/ask-the-ceo) you can browse the CEO's one skill, check its quality score and test it online with the [MCP Inspector](https://glama.ai/mcp/inspector). That is more due diligence than most boards do.

## 🧠 Architecture

One tool, `ask_ceo`. It flips a cryptographically secure coin 🪙 and attaches one of 500 matching reasons, one of 1000 phrases and one of 1000 vision statements. Open questions (what, why, how...) are rejected, because that is what consultants are for.

## 🧑‍🍳 Build your own CEO

The original prompt, unedited, like all great leadership:

> Create a local mcp server that acts like a CEO of a company. Goal is to replace every CEO job on this planet. It's a fun project. Make it as AI sloppy as possible. The CEO should answer any closed yes no question. Use a randomizer to create the answer. Also provide a reason for every answer. Create a list of 1000 bullshit bingo phrases a CEO would say like: it's better to have a decision and adapt later than no decision. Also add a random phrase on how it fits the Vision of the company

## 🛠️ Contributing to the Journey

```bash
npm install
npm test          # builds, then makes 1000 decisions in seconds
npm run phrases   # regenerates the phrase lists in src/ from scripts/*.src.txt
npm run release -- patch   # bumps, tests, tags, then publishes to npm, GitHub and the MCP Registry
```

## ⚠️ Disclaimer

Do not run an actual company with this. Although, honestly, who would notice?

## 📜 License

[MIT + No Capture 1.1](LICENSE) (`MITNC-1.1`): source-available, not OSI open source. Free for everyone, commercial use included, except AI labs that meet the license's exclusion criteria.

Bundled third-party packages keep their own licenses, see [THIRD_PARTY_LICENSES.txt](dist/THIRD_PARTY_LICENSES.txt).
