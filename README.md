# Project Weave start page

The start page for app developers who want to build community apps on the decentralized trust graph. Project Weave brings open protocols to real communities, and brings their feedback back to the protocols.

- **Page:** https://start.projectweave.tech/
- **Use cases:** https://start.projectweave.tech/use-cases/

## Edit

Two static pages, no build step:

| File | What it holds |
|---|---|
| `index.html` | The start page. All words are in the object `T`, in English (`en`) and German (`de`) |
| `use-cases/index.html` | The use case slideshow |
| `use-cases/phones.js`, `phones.css` | The use cases themselves: words in `T`, phone screens in `S`. The start page shows them in a row with arrows, the slideshow one at a time |
| `fonts/` | The Inter typeface, served from here so that visitors' browsers don't contact a font service |

To look at it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

Every push to `main` is published by GitHub Pages, usually within a minute or two.

## Files for AI assistants

`llms.txt` tells an AI assistant how to help someone build on the trust graph, and lists what it can read. It leads to `resources.json`, `prompts/`, `skills/` and `content/`.

Don't edit these files here. They are written in the repository `weave-developer-page`, and this command brings over the current state:

`node scripts/ai-files.mjs <path to a checkout of weave-developer-page>`

The command also writes `developers.md`, the English text of `index.html`. Run it again after changing the words on the page.

## Addresses per language

Every page has an address of its own in English and German: `/en/` and `/de/`, `/de/architectures`, `/de/use-cases`, `/de/faq/`. So does every question in `faq.html`: `/de/faq/nostr`. A chat reads the preview there, a person is led on to the page. The folders `en/` and `de/` are written by this command. Run it after changing a title, an intro or a question:

`node scripts/links.mjs`

It needs Playwright with Chromium. The pages under `q/` are the first links to the questions. They stay, because people have shared them.

## House rules for the words

- Few, plain sentences. No hype.
- Project Weave doesn't build the protocols. Never write "the Weave stack".
- Only say that two projects work together if the [interoperability board](https://project-weave-tech.github.io/dtg-interop/) shows it.
- Change English and German together. Each should read naturally, not like a translation.

## Not ours

The project marks belong to OpenVTC, the P2P Trust Stack and the Real Life Trust Protocol. Inter is under the SIL Open Font License (`fonts/OFL.txt`).

Browsers keep `phones.js` and `phones.css` for ten minutes. After changing either of them, raise the number in `?v=` in both `index.html` files, so that everyone sees the change at once.
